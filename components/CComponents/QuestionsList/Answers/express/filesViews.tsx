import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const ExpressFilesViews = () => {
	return (
		<Lesson
			title='Static Files, Uploads, CORS & Templates'
			subtitle='ميزات يحتاجها كل مشروع تقريبًا: تقديم الملفات الثابتة، رفع الصور، السماح للـ Frontend بالاتصال (CORS)، وعرض صفحات HTML من السيرفر.'
		>
			<Section title='📁 الملفات الثابتة'>
				<Code>{`
import path from 'node:path';

// كل ما في public/ متاح مباشرة:  public/logo.png  →  /logo.png
app.use(express.static('public'));

// مع بادئة وكاش
app.use('/assets', express.static(path.join(import.meta.dirname, 'public'), { maxAge: '7d' }));

// تقديم تطبيق React/Vite مبني (SPA) من نفس السيرفر
app.use(express.static('client/dist'));
app.get('/*splat', (req, res) => res.sendFile(path.resolve('client/dist/index.html')));
`}</Code>
			</Section>

			<Section title='📤 رفع الملفات مع multer'>
				<Code lang='bash'>{`
npm install multer
`}</Code>
				<Code>{`
import multer from 'multer';
import path from 'node:path';
import crypto from 'node:crypto';

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, crypto.randomUUID() + path.extname(file.originalname)),
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },                       // 2MB
  fileFilter: (req, file, cb) =>
    ['image/png', 'image/jpeg', 'image/webp'].includes(file.mimetype)
      ? cb(null, true)
      : cb(new HttpError(400, 'Only images are allowed')),
});

app.post('/api/avatar', auth, upload.single('avatar'), (req, res) => {
  res.status(201).json({ url: '/uploads/' + req.file.filename, size: req.file.size });
});

app.post('/api/gallery', upload.array('photos', 5), (req, res) => res.json(req.files.length));
app.use('/uploads', express.static('uploads'));
`}</Code>
				<Code lang='bash'>{`
curl -F "avatar=@./me.png" -H "Authorization: Bearer <token>" http://localhost:3000/api/avatar
`}</Code>
				<Note type='tip'>
					في الإنتاج خزّن الملفات في خدمة مثل S3 أو Cloudinary بدل قرص السيرفر (السيرفرات قد تُستبدل أو تتعدد)، واحفظ الرابط فقط في قاعدة
					البيانات.
				</Note>
			</Section>

			<Section title='🌍 CORS'>
				<P>
					المتصفح يمنع صفحة على <C>http://localhost:5173</C> من طلب API على <C>http://localhost:3000</C> (أصل مختلف) إلا إذا سمح السيرفر
					بذلك عبر headers خاصة.
				</P>
				<Code>{`
import cors from 'cors';

app.use(cors());  // ⚠️ يسمح للجميع — مقبول للتطوير أو API عام فقط

app.use(cors({
  origin: ['http://localhost:5173', 'https://myapp.com'],
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  credentials: true,        // للسماح بإرسال الكوكيز
}));
`}</Code>
				<Note type='info'>CORS حماية في المتصفح فقط؛ أدوات مثل curl و Postman لا تتأثر به. إنه ليس بديلًا عن المصادقة.</Note>
			</Section>

			<Section title='🖼️ Server-side Templates (EJS)'>
				<Code lang='bash'>{`
npm install ejs
`}</Code>
				<Code>{`
app.set('view engine', 'ejs');
app.set('views', './views');

app.get('/todos', async (req, res) => {
  const todos = await repo.findAll({ limit: 50, offset: 0 });
  res.render('todos', { title: 'My Todos', todos });
});
`}</Code>
				<Code lang='text' title='views/todos.ejs'>{`
<h1><%= title %></h1>
<ul>
  <% todos.forEach(t => { %>
    <li><%= t.title %> <%= t.done ? '✅' : '' %></li>
  <% }) %>
</ul>
`}</Code>
				<Table
					head={['', 'REST API + Frontend', 'Server-rendered (EJS)']}
					rows={[
						['الرد', 'JSON', 'HTML جاهز'],
						['الواجهة', 'React / Vue / Mobile', 'Express نفسه'],
						['مناسب لـ', 'تطبيقات تفاعلية وعدة منصات', 'لوحات تحكم بسيطة، صفحات سريعة'],
					]}
				/>
			</Section>
		</Lesson>
	);
};

export default ExpressFilesViews;
