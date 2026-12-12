import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const ExpressIntro = () => {
	return (
		<Lesson
			title='What is Express.js? (and how is it different from Node.js)'
			subtitle='Express.js هو Framework صغير وسريع مبني فوق Node.js، يسهّل بناء السيرفرات والـ APIs عبر نظام Routing و Middleware بسيط وواضح.'
		>
			<Section title='🧠 أولًا: ما العلاقة بين Node.js و Express؟'>
				<P>
					أكثر نقطة تسبب التباس للمبتدئين: <b>Express ليس بديلًا عن Node.js</b>، بل هو مكتبة تعمل <b>داخل</b> Node.js.
				</P>
				<List
					items={[
						<span key='1'>
							<b>Node.js</b> = بيئة التشغيل (Runtime): هي التي تشغّل كود JavaScript على السيرفر، وتوفر وحدات أساسية مثل <C>http</C> و{' '}
							<C>fs</C>.
						</span>,
						<span key='2'>
							<b>Express.js</b> = Framework مكتوب بـ JavaScript ويُثبت من npm، يستخدم وحدة <C>http</C> الخاصة بـ Node من الداخل، ويضيف
							فوقها أدوات جاهزة: Routing، Middleware، قراءة الـ body، إرسال JSON، معالجة الأخطاء...
						</span>,
					]}
				/>
				<Note type='info'>
					تشبيه بسيط: Node.js هو <b>المحرك</b>، و Express هو <b>هيكل السيارة والمقود والدواسات</b>. يمكنك القيادة بالمحرك وحده نظريًا، لكن
					بصعوبة كبيرة 😅
				</Note>
			</Section>

			<Section title='⚖️ نفس السيرفر مرتين: Node خام vs Express'>
				<Code title='node-only.js — بدون Express'>{`
import http from 'node:http';

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && url.pathname === '/users') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify([{ id: 1, name: 'Ali' }]));
  }

  if (req.method === 'POST' && url.pathname === '/users') {
    let body = '';
    for await (const chunk of req) body += chunk;      // قراءة الـ body يدويًا
    const user = JSON.parse(body);
    res.writeHead(201, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(user));
  }

  const match = url.pathname.match(/^\\/users\\/(\\d+)$/); // params يدويًا بـ regex
  if (req.method === 'GET' && match) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ id: Number(match[1]) }));
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(3000);
`}</Code>
				<Code title='express.js — مع Express'>{`
import express from 'express';

const app = express();
app.use(express.json());                       // قراءة الـ body تلقائيًا

app.get('/users', (req, res) => res.json([{ id: 1, name: 'Ali' }]));
app.post('/users', (req, res) => res.status(201).json(req.body));
app.get('/users/:id', (req, res) => res.json({ id: Number(req.params.id) }));

app.listen(3000);
`}</Code>
				<P>نفس النتيجة تمامًا، لكن الكود أقصر وأوضح وأسهل في التوسع.</P>
			</Section>

			<Section title='📋 جدول المقارنة'>
				<Table
					head={['', 'Node.js (http module)', 'Express.js']}
					rows={[
						['ما هو؟', 'Runtime لتشغيل JavaScript', 'Framework لبناء سيرفرات الويب'],
						['التثبيت', 'تثبّت Node نفسه', <C key='i'>npm install express</C>],
						['Routing', 'يدوي بـ if و regex', <C key='r'>app.get(&apos;/users/:id&apos;)</C>],
						['قراءة الـ Body', 'يدوي من الـ stream', <C key='b'>express.json()</C>],
						['إرسال JSON', 'writeHead + JSON.stringify', <C key='j'>res.json()</C>],
						['Middleware', 'غير موجود كمفهوم', 'أساس الـ Framework'],
						['معالجة الأخطاء', 'try/catch في كل مكان', 'Error middleware مركزي'],
						['الملفات الثابتة', 'تكتب الكود بنفسك', <C key='s'>express.static()</C>],
						['متى أستخدمه؟', 'أدوات صغيرة جدًا، أو للتعلم وفهم الأساس', 'أي API أو موقع حقيقي'],
					]}
				/>
			</Section>

			<Section title='✨ لماذا Express بالذات؟'>
				<List
					items={[
						'الأكثر شهرة واستخدامًا في عالم Node منذ 2010، مع مجتمع ضخم ومكتبات لا تحصى.',
						'Minimal و Unopinionated: لا يفرض عليك هيكلة معينة، تبني مشروعك كما تريد.',
						'منحنى تعلم سهل جدًا إذا كنت تعرف JavaScript.',
						'آلاف الـ middleware الجاهزة: cors, helmet, morgan, multer, passport...',
						'Express 5 (الإصدار الحالي) يدعم async/await ومعالجة أخطاء Promises تلقائيًا.',
					]}
				/>
			</Section>

			<Section title='🔭 بدائل يجب أن تعرفها'>
				<Table
					head={['Framework', 'الميزة']}
					rows={[
						['Fastify', 'أسرع من Express، validation و serialization مدمجان بـ JSON Schema'],
						['NestJS', 'هيكلة قوية (Modules, DI) مستوحاة من Angular، ممتاز للفرق والمشاريع الكبيرة — ويستخدم Express من الداخل افتراضيًا'],
						['Hono', 'خفيف جدًا ويعمل على Node و Bun و Deno و Edge'],
						['Koa', 'من نفس فريق Express، أبسط ومبني على async/await'],
					]}
				/>
				<Note type='tip'>
					تعلّم Express أولًا: مفاهيمه (Routing, Middleware, Request/Response) موجودة في كل الـ Frameworks الأخرى، فالانتقال لاحقًا يصبح
					سهلًا جدًا.
				</Note>
			</Section>
		</Lesson>
	);
};

export default ExpressIntro;
