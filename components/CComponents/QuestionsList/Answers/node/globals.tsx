import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const NodeGlobals = () => {
	return (
		<Lesson
			title='Globals, process, Buffer, os & path'
			subtitle='كائنات ووحدات تستخدمها في كل مشروع Node تقريبًا: process للتعامل مع العملية الحالية، Buffer للبيانات الثنائية، و path و os للتعامل مع النظام.'
		>
			<Section title='🌍 الكائنات العامة (Globals)'>
				<Table
					head={['الكائن', 'الاستخدام']}
					rows={[
						[<C key='1'>globalThis</C>, 'الكائن العام (يساوي window في المتصفح و global في Node)'],
						[<C key='2'>process</C>, 'معلومات وتحكم بالعملية الحالية'],
						[<C key='3'>Buffer</C>, 'التعامل مع البيانات الثنائية (bytes)'],
						[<C key='4'>console</C>, 'الطباعة: log, error, table, time'],
						[<C key='5'>setTimeout / setInterval / setImmediate</C>, 'المؤقتات'],
						[<C key='6'>fetch, URL, AbortController, structuredClone</C>, 'Web APIs مدمجة في Node'],
					]}
				/>
			</Section>

			<Section title='⚙️ process'>
				<Code title='process.js'>{`
// المعاملات من سطر الأوامر: node process.js hello --port=3000
console.log(process.argv);        // ['/usr/bin/node', '/path/process.js', 'hello', '--port=3000']

// متغيرات البيئة
console.log(process.env.NODE_ENV); // 'production' | 'development'
const port = process.env.PORT ?? 3000;

console.log(process.cwd());        // المجلد الذي شُغّل منه الأمر
console.log(process.pid);          // رقم العملية
console.log(process.memoryUsage()); // استهلاك الذاكرة
console.log(process.uptime());     // مدة التشغيل بالثواني

// إنهاء العملية: 0 نجاح، أي رقم آخر = خطأ
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is missing');
  process.exit(1);
}

// أحداث مهمة
process.on('SIGINT', () => {       // Ctrl + C
  console.log('Shutting down...');
  process.exit(0);
});
`}</Code>
			</Section>

			<Section title='🔐 ملفات .env'>
				<P>
					لا نضع الأسرار (كلمات السر، مفاتيح API) داخل الكود أبدًا، بل في ملف <C>.env</C> لا يُرفع على Git.
				</P>
				<Code lang='bash' title='.env'>{`
PORT=4000
DATABASE_URL=mysql://root:secret@localhost:3306/shop
JWT_SECRET=super-long-random-string
`}</Code>
				<Code lang='bash'>{`
# Node الحديث يقرأ الملف مباشرة بدون مكتبة dotenv
node --env-file=.env app.js
`}</Code>
			</Section>

			<Section title='🧮 Buffer'>
				<P>
					الـ Buffer هو مساحة ذاكرة ثابتة الحجم تحتوي bytes خام. نستخدمه عند قراءة الملفات الثنائية (صور، فيديو) أو بيانات الشبكة.
				</P>
				<Code>{`
const buf = Buffer.from('Hello', 'utf8');
console.log(buf);                    // <Buffer 48 65 6c 6c 6f>
console.log(buf.length);             // 5 bytes
console.log(buf.toString('base64')); // SGVsbG8=
console.log(buf.toString('hex'));    // 48656c6c6f

const empty = Buffer.alloc(10);      // 10 bytes كلها أصفار
const joined = Buffer.concat([buf, Buffer.from(' World')]);
console.log(joined.toString());      // Hello World
`}</Code>
			</Section>

			<Section title='🗂️ path'>
				<Code>{`
import path from 'node:path';

path.join('users', 'ali', '..', 'docs', 'a.txt'); // 'users/docs/a.txt'
path.resolve('src', 'index.js');   // مسار مطلق: /home/me/project/src/index.js
path.basename('/a/b/photo.png');   // 'photo.png'
path.extname('photo.png');         // '.png'
path.dirname('/a/b/photo.png');    // '/a/b'
path.parse('/a/b/photo.png');      // { root, dir, base, ext, name }
path.sep;                          // '/' على Linux و '\\\\' على Windows
`}</Code>
				<Note type='tip'>
					لا تبنِ المسارات بدمج النصوص يدويًا مثل <C>{"dir + '/' + file"}</C>؛ استخدم <C>path.join</C> ليعمل الكود على Windows و Linux.
				</Note>
			</Section>

			<Section title='💻 os'>
				<Code>{`
import os from 'node:os';

os.platform();   // 'linux' | 'win32' | 'darwin'
os.cpus().length; // عدد الأنوية (مفيد مع cluster)
os.totalmem();   // الذاكرة الكلية بالبايت
os.freemem();
os.homedir();
os.EOL;          // نهاية السطر حسب النظام
`}</Code>
			</Section>

			<Section title='🔑 crypto و util'>
				<Code>{`
import crypto from 'node:crypto';
import util from 'node:util';

crypto.randomUUID();                                   // 'f3b2c6e4-...'
crypto.randomBytes(32).toString('hex');                // مفتاح عشوائي
crypto.createHash('sha256').update('text').digest('hex');

// تحويل دالة callback قديمة إلى Promise
const sleep = util.promisify(setTimeout);
await sleep(1000);

util.inspect({ deep: { nested: { obj: 1 } } }, { depth: null });
`}</Code>
			</Section>
		</Lesson>
	);
};

export default NodeGlobals;
