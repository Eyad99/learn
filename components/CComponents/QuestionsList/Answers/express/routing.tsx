import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const ExpressRouting = () => {
	return (
		<Lesson
			title='Routing in Depth'
			subtitle='الـ Route هو "عنوان + طريقة" (URL + HTTP Method) مرتبط بدالة تنفذ عند وصول طلب مطابق. هذا الدرس يغطي كل أشكال الـ Routing في Express.'
		>
			<Section title='📮 الصيغة الأساسية'>
				<Code>{`
app.METHOD(PATH, ...HANDLERS);

app.get('/products', handler);      // قراءة
app.post('/products', handler);     // إنشاء
app.put('/products/:id', handler);  // استبدال كامل
app.patch('/products/:id', handler);// تعديل جزئي
app.delete('/products/:id', handler); // حذف
app.all('/secret', handler);        // أي method
`}</Code>
			</Section>

			<Section title='🔑 Route Parameters'>
				<Code>{`
// GET /users/42
app.get('/users/:id', (req, res) => {
  res.json({ id: req.params.id });         // '42' ⚠️ دائمًا نص
});

// عدة params:  GET /users/42/orders/7
app.get('/users/:userId/orders/:orderId', (req, res) => {
  const { userId, orderId } = req.params;
  res.json({ userId: Number(userId), orderId: Number(orderId) });
});

// Optional param (Express 5):  /files و /files/report.pdf
app.get('/files{/:name}', (req, res) => res.json({ name: req.params.name ?? 'all' }));

// Wildcard (Express 5 يجب تسميته):  /docs/a/b/c
app.get('/docs/*path', (req, res) => res.json({ path: req.params.path })); // ['a','b','c']
`}</Code>
				<Note type='warn'>
					في Express 5 تغيرت صيغة المسارات: <C>*</C> وحدها لم تعد مسموحة (اكتب <C>*name</C>)، و <C>:id?</C> أصبحت <C>{'{/:id}'}</C>.
				</Note>
			</Section>

			<Section title='❓ Query String'>
				<Code>{`
// GET /products?category=phones&sort=price&page=2
app.get('/products', (req, res) => {
  const { category, sort = 'id', page = '1' } = req.query;
  res.json({ category, sort, page: Number(page) });
});
`}</Code>
				<Table
					head={['', 'Params', 'Query']}
					rows={[
						['الشكل', <C key='1'>/users/42</C>, <C key='2'>/users?role=admin</C>],
						['الوصول', <C key='3'>req.params.id</C>, <C key='4'>req.query.role</C>],
						['الاستخدام', 'تحديد مورد معيّن (إجباري غالبًا)', 'فلترة، ترتيب، صفحات (اختياري)'],
					]}
				/>
			</Section>

			<Section title='⛓️ app.route: تجميع Methods لنفس المسار'>
				<Code>{`
app
  .route('/books/:id')
  .get((req, res) => res.json({ action: 'read', id: req.params.id }))
  .put((req, res) => res.json({ action: 'replace' }))
  .delete((req, res) => res.sendStatus(204));
`}</Code>
			</Section>

			<Section title='🔗 عدة Handlers لنفس الـ Route'>
				<Code>{`
const logRequest = (req, res, next) => { console.log('->', req.url); next(); };
const checkId = (req, res, next) => {
  if (Number.isNaN(Number(req.params.id))) return res.status(400).json({ error: 'id must be a number' });
  next();
};

app.get('/items/:id', logRequest, checkId, (req, res) => {
  res.json({ id: Number(req.params.id) });
});
`}</Code>
			</Section>

			<Section title='🗂️ express.Router: تقسيم المسارات لملفات'>
				<P>مع كبر المشروع نضع مسارات كل مورد في ملف خاص باستخدام Router (تطبيق مصغّر):</P>
				<Code title='src/routes/products.routes.js'>{`
import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => res.json([]));          // GET  /api/products
router.get('/:id', (req, res) => res.json({}));       // GET  /api/products/:id
router.post('/', (req, res) => res.status(201).json(req.body));

export default router;
`}</Code>
				<Code title='src/app.js'>{`
import productsRouter from './routes/products.routes.js';
import usersRouter from './routes/users.routes.js';

app.use('/api/products', productsRouter);
app.use('/api/users', usersRouter);
`}</Code>
				<Code>{`
// Nested routers: /api/users/:userId/posts
const postsRouter = Router({ mergeParams: true }); // للوصول إلى req.params.userId من الأب
postsRouter.get('/', (req, res) => res.json({ userId: req.params.userId }));
usersRouter.use('/:userId/posts', postsRouter);
`}</Code>
			</Section>

			<Section title='🎯 router.param: منطق مشترك لكل param'>
				<Code>{`
router.param('id', async (req, res, next, id) => {
  const product = await db.findProduct(id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  req.product = product;   // متاح لكل الـ routes التي تحتوي :id
  next();
});

router.get('/:id', (req, res) => res.json(req.product));
`}</Code>
				<Note type='tip'>
					ترتيب الـ routes مهم: Express يأخذ أول تطابق. ضع المسارات الثابتة مثل <C>/products/featured</C> قبل الديناميكية مثل{' '}
					<C>/products/:id</C>، وإلا ستُعامل كلمة featured على أنها id.
				</Note>
			</Section>
		</Lesson>
	);
};

export default ExpressRouting;
