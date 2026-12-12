import { C, Code, Lesson, List, Note, Section, Table } from '../../Lesson';

const NodeRestApi = () => {
	return (
		<Lesson
			title='Building a REST API (Structure, Validation, Errors)'
			subtitle='لنجمع ما تعلمناه في مشروع حقيقي منظم: هيكلة مجلدات بطبقات، تحقق من البيانات، معالجة أخطاء مركزية، Pagination، وتوثيق.'
		>
			<Section title='📐 مبادئ REST'>
				<Table
					head={['العملية', 'Method + URL', 'Status']}
					rows={[
						['جلب كل المنتجات', <C key='1'>GET /api/products?page=1&limit=20</C>, '200'],
						['جلب منتج', <C key='2'>GET /api/products/:id</C>, '200 / 404'],
						['إنشاء', <C key='3'>POST /api/products</C>, '201'],
						['تعديل جزئي', <C key='4'>PATCH /api/products/:id</C>, '200'],
						['حذف', <C key='5'>DELETE /api/products/:id</C>, '204'],
						['علاقات', <C key='6'>GET /api/users/:id/orders</C>, '200'],
					]}
				/>
				<List
					items={[
						'استخدم أسماء (nouns) بصيغة الجمع وليس أفعالًا: /products وليس /getProducts.',
						'Stateless: كل طلب يحمل كل ما يحتاجه (مثل التوكن).',
						<span key='v'>
							إدارة الإصدارات: <C>/api/v1/...</C>
						</span>,
						'ردود أخطاء بشكل موحّد دائمًا.',
					]}
				/>
			</Section>

			<Section title='🗂️ هيكلة المشروع (Layered Architecture)'>
				<Code lang='text'>{`
src/
├── index.js               # تشغيل السيرفر
├── app.js                 # إعداد express و middleware
├── config/
│   └── env.js             # قراءة والتحقق من متغيرات البيئة
├── routes/                # تعريف المسارات فقط
│   └── products.routes.js
├── controllers/           # قراءة req وإرسال res
│   └── products.controller.js
├── services/              # منطق العمل (Business logic)
│   └── products.service.js
├── repositories/          # التعامل مع قاعدة البيانات
│   └── products.repo.js
├── middlewares/
│   ├── validate.js
│   └── errorHandler.js
├── schemas/               # Zod schemas
│   └── product.schema.js
└── utils/
    └── AppError.js
`}</Code>
				<Note type='tip'>
					الفصل بين الطبقات يجعل الكود قابلًا للاختبار: الـ Service لا يعرف شيئًا عن Express، ويمكن اختباره بدون سيرفر.
				</Note>
			</Section>

			<Section title='✅ Validation باستخدام Zod'>
				<Code title='schemas/product.schema.js'>{`
import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(2).max(100),
  price: z.number().positive(),
  stock: z.number().int().min(0).default(0),
  category: z.enum(['phones', 'laptops', 'accessories']),
});

export const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});
`}</Code>
				<Code title='middlewares/validate.js'>{`
export const validate = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source]);
  if (!result.success) {
    return res.status(422).json({
      error: 'Validation failed',
      details: result.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
    });
  }
  req.validated = result.data;
  next();
};
`}</Code>
			</Section>

			<Section title='🚨 أخطاء مخصصة ومعالجة مركزية'>
				<Code title='utils/AppError.js'>{`
export class AppError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
    this.expose = status < 500; // نعرض الرسالة للمستخدم فقط إذا كانت خطأ client
  }
}
export const NotFound = (what = 'Resource') => new AppError(what + ' not found', 404);
`}</Code>
				<Code title='middlewares/errorHandler.js'>{`
export function errorHandler(err, req, res, next) {
  if (err.code === 'ER_DUP_ENTRY') err = new AppError('Already exists', 409); // MySQL duplicate
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);   // سجل الأخطاء الحقيقية فقط
  res.status(status).json({ error: err.expose ? err.message : 'Internal Server Error' });
}
`}</Code>
			</Section>

			<Section title='🔗 ربط الطبقات'>
				<Code title='services/products.service.js'>{`
import * as repo from '../repositories/products.repo.js';
import { NotFound } from '../utils/AppError.js';

export async function list({ page, limit }) {
  const offset = (page - 1) * limit;
  const [items, total] = await Promise.all([repo.findMany({ limit, offset }), repo.count()]);
  return { items, meta: { page, limit, total, pages: Math.ceil(total / limit) } };
}

export async function getById(id) {
  const product = await repo.findById(id);
  if (!product) throw NotFound('Product');
  return product;
}

export const create = (data) => repo.insert(data);
`}</Code>
				<Code title='controllers/products.controller.js'>{`
import * as service from '../services/products.service.js';

export const list = async (req, res) => res.json(await service.list(req.validated));
export const getById = async (req, res) => res.json(await service.getById(Number(req.params.id)));
export const create = async (req, res) => res.status(201).json(await service.create(req.validated));
`}</Code>
				<Code title='routes/products.routes.js'>{`
import { Router } from 'express';
import * as ctrl from '../controllers/products.controller.js';
import { validate } from '../middlewares/validate.js';
import { createProductSchema, listQuerySchema } from '../schemas/product.schema.js';

const router = Router();
router.get('/', validate(listQuerySchema, 'query'), ctrl.list);
router.get('/:id', ctrl.getById);
router.post('/', validate(createProductSchema), ctrl.create);
export default router;
`}</Code>
				<Code title='app.js'>{`
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import productsRouter from './routes/products.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';

export const app = express();
app.use(helmet());
app.use(cors({ origin: ['http://localhost:5173'] }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/v1/products', productsRouter);

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use(errorHandler);
`}</Code>
				<Note type='info'>
					الـ repository يتعامل مع MySQL — شاهد درس <b>MySQL with Node.js</b> في قسم MySQL لكتابة <C>products.repo.js</C>. ولتوثيق
					الـ API استخدم <b>OpenAPI / Swagger</b>.
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeRestApi;
