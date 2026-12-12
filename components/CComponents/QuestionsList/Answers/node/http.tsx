import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const NodeHttp = () => {
	return (
		<Lesson
			title='HTTP Server from Scratch'
			subtitle='قبل استخدام Express، يجب أن تفهم كيف يعمل سيرفر HTTP خام باستخدام وحدة http المدمجة. Express ما هو إلا طبقة فوق هذه الوحدة.'
		>
			<Section title='🌐 أبسط سيرفر'>
				<Code title='server.js'>{`
import http from 'node:http';

const server = http.createServer((req, res) => {
  console.log(req.method, req.url, req.headers['user-agent']);

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('Hello World');
});

server.listen(3000, () => console.log('Listening on http://localhost:3000'));
`}</Code>
				<P>
					<C>req</C> هو Readable Stream يحتوي الطلب، و <C>res</C> هو Writable Stream نكتب فيه الرد.
				</P>
			</Section>

			<Section title='🧭 Routing يدوي + JSON API'>
				<Code title='server.js'>{`
import http from 'node:http';

const users = [{ id: 1, name: 'Ali' }];

function sendJSON(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  let body = '';
  for await (const chunk of req) body += chunk;
  return body ? JSON.parse(body) : {};
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://' + req.headers.host);

  try {
    if (req.method === 'GET' && url.pathname === '/users') {
      const q = url.searchParams.get('q') ?? '';           // /users?q=al
      return sendJSON(res, 200, users.filter((u) => u.name.toLowerCase().includes(q)));
    }

    const match = url.pathname.match(/^\\/users\\/(\\d+)$/);   // /users/1
    if (req.method === 'GET' && match) {
      const user = users.find((u) => u.id === Number(match[1]));
      return user ? sendJSON(res, 200, user) : sendJSON(res, 404, { error: 'Not found' });
    }

    if (req.method === 'POST' && url.pathname === '/users') {
      const { name } = await readBody(req);
      if (!name) return sendJSON(res, 400, { error: 'name is required' });
      const user = { id: users.length + 1, name };
      users.push(user);
      return sendJSON(res, 201, user);
    }

    sendJSON(res, 404, { error: 'Route not found' });
  } catch (err) {
    sendJSON(res, 500, { error: 'Internal Server Error' });
  }
});

server.listen(3000);
`}</Code>
				<Note type='info'>لاحظ كم الكود المتكرر (parsing, routing, errors). هذا بالضبط ما يحله Express في الدرس التالي.</Note>
			</Section>

			<Section title='📮 HTTP Methods و Status Codes'>
				<Table
					head={['Method', 'الاستخدام', 'Idempotent؟']}
					rows={[
						['GET', 'جلب بيانات', 'نعم'],
						['POST', 'إنشاء مورد جديد', 'لا'],
						['PUT', 'استبدال مورد كامل', 'نعم'],
						['PATCH', 'تعديل جزئي', 'ليس بالضرورة'],
						['DELETE', 'حذف', 'نعم'],
					]}
				/>
				<Table
					head={['Code', 'المعنى']}
					rows={[
						['200 OK / 201 Created / 204 No Content', 'نجاح'],
						['301 / 302 / 304', 'إعادة توجيه / Not Modified (cache)'],
						['400 Bad Request', 'بيانات غير صحيحة'],
						['401 Unauthorized', 'غير مسجل دخول'],
						['403 Forbidden', 'مسجل لكن لا يملك صلاحية'],
						['404 Not Found', 'المورد غير موجود'],
						['409 Conflict', 'تعارض (مثلًا email مكرر)'],
						['422 Unprocessable Entity', 'فشل التحقق من البيانات'],
						['429 Too Many Requests', 'تجاوز حد الطلبات'],
						['500 / 502 / 503', 'خطأ في السيرفر'],
					]}
				/>
			</Section>

			<Section title='📡 إرسال طلبات من Node (Client)'>
				<Code>{`
// fetch مدمج في Node الحديث
const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Hi' }),
  signal: AbortSignal.timeout(5000), // إلغاء بعد 5 ثوانٍ
});
if (!res.ok) throw new Error('HTTP ' + res.status);
const data = await res.json();
`}</Code>
			</Section>
		</Lesson>
	);
};

export default NodeHttp;
