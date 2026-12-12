import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const NodeExpress = () => {
	return (
		<Lesson
			title='Express.js — Routing & Middleware'
			subtitle='Express هو أشهر Framework لبناء السيرفرات في Node. بسيط وغير مقيّد (unopinionated)، وفكرته الأساسية: Routing + سلسلة من Middleware.'
		>
			<Section title='🚀 البداية'>
				<Code lang='bash'>{`
npm install express
`}</Code>
				<Code title='src/index.js'>{`
import express from 'express';

const app = express();

app.use(express.json());                         // parse JSON body
app.use(express.urlencoded({ extended: true })); // parse form data
app.use(express.static('public'));               // serve static files

app.get('/', (req, res) => {
  res.send('Hello Express');
});

app.listen(3000, () => console.log('http://localhost:3000'));
`}</Code>
			</Section>

			<Section title='🧭 Routing و قراءة البيانات من الطلب'>
				<Code>{`
// Route params:   GET /users/42
app.get('/users/:id', (req, res) => {
  res.json({ id: req.params.id });
});

// Query string:   GET /products?category=phones&page=2
app.get('/products', (req, res) => {
  const { category, page = 1 } = req.query;
  res.json({ category, page: Number(page) });
});

// Body:           POST /users  { "name": "Sara" }
app.post('/users', (req, res) => {
  const { name } = req.body;
  res.status(201).json({ id: 1, name });
});

// Headers & cookies
app.get('/me', (req, res) => {
  const token = req.get('Authorization');
  res.set('X-Powered-By', 'my-api').json({ token });
});
`}</Code>
				<Table
					head={['دالة الرد', 'الاستخدام']}
					rows={[
						[<C key='1'>res.send()</C>, 'نص أو HTML أو Buffer'],
						[<C key='2'>res.json()</C>, 'كائن JSON'],
						[<C key='3'>res.status(404)</C>, 'تحديد الـ status (قابلة للتسلسل)'],
						[<C key='4'>res.redirect(&apos;/login&apos;)</C>, 'إعادة توجيه'],
						[<C key='5'>res.sendFile() / res.download()</C>, 'إرسال ملف'],
						[<C key='6'>res.cookie() / res.clearCookie()</C>, 'الكوكيز'],
						[<C key='7'>res.sendStatus(204)</C>, 'status فقط بدون محتوى'],
					]}
				/>
			</Section>

			<Section title='🧅 Middleware: قلب Express'>
				<P>
					الـ Middleware هو دالة تستقبل <C>(req, res, next)</C>. يمكنه تعديل الطلب، أو إنهاء الرد، أو استدعاء <C>next()</C> لتمرير الطلب
					للـ middleware التالي. الطلب يمر عبرها بالترتيب الذي سجلتها به.
				</P>
				<Code>{`
// 1) Application-level middleware: يعمل على كل الطلبات
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(req.method, req.originalUrl, res.statusCode, Date.now() - start + 'ms');
  });
  next(); // ⚠️ بدونها يبقى الطلب معلقًا للأبد
});

// 2) Route-level middleware
function requireAuth(req, res, next) {
  if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });
  req.user = { id: 1, role: 'admin' };
  next();
}

function requireRole(role) {
  return (req, res, next) =>
    req.user?.role === role ? next() : res.status(403).json({ error: 'Forbidden' });
}

app.delete('/users/:id', requireAuth, requireRole('admin'), (req, res) => {
  res.sendStatus(204);
});
`}</Code>
				<List
					items={[
						<span key='1'>
							<b>Built-in</b>: <C>express.json</C>, <C>express.static</C>, <C>express.urlencoded</C>
						</span>,
						<span key='2'>
							<b>Third-party</b>: <C>cors</C>, <C>helmet</C>, <C>morgan</C>, <C>cookie-parser</C>, <C>multer</C> (رفع ملفات),{' '}
							<C>express-rate-limit</C>
						</span>,
						<span key='3'>
							<b>Error-handling</b>: تأخذ 4 معاملات <C>(err, req, res, next)</C> وتوضع في النهاية
						</span>,
					]}
				/>
			</Section>

			<Section title='🗂️ Router: تقسيم المسارات لملفات'>
				<Code title='src/routes/users.routes.js'>{`
import { Router } from 'express';
import * as users from '../controllers/users.controller.js';

const router = Router();

router.get('/', users.list);
router.get('/:id', users.getById);
router.post('/', users.create);
router.patch('/:id', users.update);
router.delete('/:id', users.remove);

export default router;
`}</Code>
				<Code title='src/index.js'>{`
import usersRouter from './routes/users.routes.js';

app.use('/api/users', usersRouter); // كل المسارات تبدأ بـ /api/users
`}</Code>
			</Section>

			<Section title='🚨 معالجة الأخطاء و 404'>
				<Code>{`
// Express 5: الأخطاء داخل async handlers تُمرر تلقائيًا إلى error middleware
app.get('/users/:id', async (req, res) => {
  const user = await db.findUser(req.params.id); // لو رمى خطأ -> يذهب للـ error handler
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// 404 لأي مسار غير معروف (بعد كل الـ routes)
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// Error handler (آخر شيء)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status ?? 500).json({ error: err.expose ? err.message : 'Internal Server Error' });
});
`}</Code>
				<Note type='info'>
					في Express 4 كان يجب لفّ كل async handler بـ try/catch واستدعاء <C>next(err)</C> أو استخدام مكتبة <C>express-async-errors</C>.
					Express 5 يقوم بذلك تلقائيًا.
				</Note>
			</Section>

			<Section title='📤 رفع الملفات باستخدام multer'>
				<Code>{`
import multer from 'multer';

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith('image/')),
});

app.post('/avatar', upload.single('avatar'), (req, res) => {
  res.json({ file: req.file.filename });
});
`}</Code>
				<Note type='tip'>
					بدائل حديثة لـ Express: <C>Fastify</C> (أسرع ومع validation مدمج)، <C>Hono</C> (خفيف ويعمل على كل الـ runtimes)، و{' '}
					<C>NestJS</C> (منظم جدًا ومبني على TypeScript للمشاريع الكبيرة).
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeExpress;
