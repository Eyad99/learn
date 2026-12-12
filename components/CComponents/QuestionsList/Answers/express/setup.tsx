import { C, Code, Lesson, List, Note, P, Section } from '../../Lesson';

const ExpressSetup = () => {
	return (
		<Lesson
			title='Setup & Your First Express Server'
			subtitle='من مجلد فارغ إلى سيرفر يعمل: تثبيت Express، تشغيل السيرفر، إعادة التشغيل التلقائي، واختبار أول Endpoint.'
		>
			<Section title='📋 المتطلبات'>
				<List
					items={[
						<span key='1'>
							Node.js نسخة LTS مثبتة (تحقق بـ <C>node -v</C>).
						</span>,
						'محرر أكواد مثل VS Code.',
						'أداة لتجربة الـ API: Postman أو Insomnia أو إضافة REST Client / Thunder Client في VS Code، أو curl.',
					]}
				/>
			</Section>

			<Section title='1️⃣ إنشاء المشروع وتثبيت Express'>
				<Code lang='bash'>{`
mkdir todo-api
cd todo-api
npm init -y
npm install express
`}</Code>
				<P>
					عدّل <C>package.json</C> لتفعيل ES Modules وإضافة سكربتات التشغيل:
				</P>
				<Code lang='json' title='package.json'>{`
{
  "name": "todo-api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node --watch --env-file=.env src/index.js",
    "start": "node src/index.js"
  },
  "dependencies": {
    "express": "^5.1.0"
  }
}
`}</Code>
				<Note type='info'>
					<C>--watch</C> يعيد تشغيل السيرفر تلقائيًا عند حفظ أي ملف (بديل nodemon)، و <C>--env-file</C> يقرأ ملف <C>.env</C> (بديل dotenv).
				</Note>
			</Section>

			<Section title='2️⃣ أول سيرفر'>
				<Code title='src/index.js'>{`
import express from 'express';

const app = express();              // 1. إنشاء التطبيق
const PORT = process.env.PORT ?? 3000;

app.use(express.json());            // 2. Middleware لقراءة JSON من الطلبات

app.get('/', (req, res) => {        // 3. تعريف Route
  res.send('Hello Express 👋');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.listen(PORT, () => {            // 4. تشغيل السيرفر
  console.log('🚀 Server running on http://localhost:' + PORT);
});
`}</Code>
				<Code lang='bash'>{`
npm run dev
# 🚀 Server running on http://localhost:3000
`}</Code>
			</Section>

			<Section title='3️⃣ تجربة الـ Endpoints'>
				<Code lang='bash'>{`
curl http://localhost:3000/
# Hello Express 👋

curl http://localhost:3000/api/health
# {"status":"ok","time":"2025-03-15T10:00:00.000Z"}
`}</Code>
				<Code lang='text' title='requests.http (REST Client في VS Code)'>{`
GET http://localhost:3000/api/health

###
POST http://localhost:3000/api/todos
Content-Type: application/json

{ "title": "Learn Express" }
`}</Code>
			</Section>

			<Section title='🔍 ماذا يحدث خلف الكواليس؟'>
				<List
					ordered
					items={[
						<span key='1'>
							<C>express()</C> ينشئ دالة <C>app</C> هي نفسها request handler.
						</span>,
						<span key='2'>
							<C>app.listen()</C> ينشئ <C>http.createServer(app)</C> من Node ويبدأ الاستماع على المنفذ.
						</span>,
						'عند وصول طلب، يمر على كل الـ middleware والـ routes بترتيب تسجيلها حتى يرسل أحدها الرد.',
						'إذا لم يطابق أي route، يرد Express تلقائيًا بـ 404.',
					]}
				/>
			</Section>

			<Section title='🗂️ فصل app عن السيرفر (عادة جيدة من البداية)'>
				<Code title='src/app.js'>{`
import express from 'express';

export const app = express();
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
`}</Code>
				<Code title='src/index.js'>{`
import { app } from './app.js';

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log('http://localhost:' + PORT));
`}</Code>
				<Note type='tip'>
					هذا الفصل يسمح باختبار <C>app</C> لاحقًا (باستخدام supertest) بدون تشغيل سيرفر حقيقي على منفذ.
				</Note>
			</Section>

			<Section title='🙈 .gitignore'>
				<Code lang='text' title='.gitignore'>{`
node_modules
.env
`}</Code>
			</Section>
		</Lesson>
	);
};

export default ExpressSetup;
