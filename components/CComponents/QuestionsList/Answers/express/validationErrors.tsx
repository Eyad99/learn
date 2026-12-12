import { C, Code, Lesson, List, Note, P, Section } from '../../Lesson';

const ExpressValidationErrors = () => {
	return (
		<Lesson
			title='Validation & Error Handling'
			subtitle='لا تثق أبدًا ببيانات الـ client. هذا الدرس يضيف تحققًا احترافيًا بـ Zod، ونظام أخطاء مركزي يعطي ردودًا موحدة.'
		>
			<Section title='✅ Validation باستخدام Zod'>
				<Code lang='bash'>{`
npm install zod
`}</Code>
				<Code title='src/schemas/todo.schema.js'>{`
import { z } from 'zod';

export const createTodoSchema = z.object({
  title: z.string().trim().min(3, 'title must be at least 3 characters').max(200),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  dueDate: z.coerce.date().optional(),
});

export const updateTodoSchema = createTodoSchema.partial().extend({
  done: z.boolean().optional(),
});

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});
`}</Code>
				<Code title='src/middlewares/validate.js'>{`
// middleware عام يتحقق من body أو query أو params
export const validate = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source]);
  if (!result.success) {
    return res.status(422).json({
      error: 'Validation failed',
      details: result.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
    });
  }
  req.valid ??= {};
  req.valid[source] = result.data;   // البيانات بعد التنظيف والتحويل
  next();
};
`}</Code>
				<Code title='src/routes/todos.routes.js'>{`
router.post('/', validate(createTodoSchema), (req, res) => {
  const todo = { id: generateId(), ...req.valid.body, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

router.patch('/:id', validate(idParamSchema, 'params'), validate(updateTodoSchema), handler);
`}</Code>
				<Code lang='json' title='رد 422'>{`
{
  "error": "Validation failed",
  "details": [{ "field": "title", "message": "title must be at least 3 characters" }]
}
`}</Code>
			</Section>

			<Section title='🚨 نظام أخطاء مركزي'>
				<P>بدل كتابة res.status(404).json(...) في كل مكان، نرمي أخطاء ونتركها لمعالج واحد:</P>
				<Code title='src/utils/errors.js'>{`
export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export const NotFound = (what = 'Resource') => new HttpError(404, what + ' not found');
export const BadRequest = (msg) => new HttpError(400, msg);
export const Unauthorized = (msg = 'Unauthorized') => new HttpError(401, msg);
export const Forbidden = (msg = 'Forbidden') => new HttpError(403, msg);
export const Conflict = (msg) => new HttpError(409, msg);
`}</Code>
				<Code title='src/middlewares/errorHandler.js'>{`
import { HttpError } from '../utils/errors.js';

export function notFound(req, res, next) {
  next(new HttpError(404, 'Route not found: ' + req.method + ' ' + req.originalUrl));
}

// ⚠️ 4 معاملات: هكذا يعرف Express أنه error handler
export function errorHandler(err, req, res, next) {
  // JSON غير صالح في الـ body
  if (err.type === 'entity.parse.failed') err = new HttpError(400, 'Invalid JSON body');

  const status = err.status ?? 500;
  if (status >= 500) console.error(err);           // سجّل فقط أخطاء السيرفر

  res.status(status).json({
    error: status >= 500 ? 'Internal Server Error' : err.message, // لا تكشف تفاصيل داخلية
    ...(err.details && { details: err.details }),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
}
`}</Code>
				<Code title='src/app.js'>{`
app.use('/api/todos', todosRouter);
app.use(notFound);       // بعد كل الـ routes
app.use(errorHandler);   // آخر شيء
`}</Code>
			</Section>

			<Section title='⚡ أخطاء async في Express 5'>
				<Code>{`
// Express 5: إذا رفضت الـ Promise يُمرر الخطأ تلقائيًا إلى errorHandler ✅
router.get('/:id', async (req, res) => {
  const todo = await repo.findById(req.params.id);
  if (!todo) throw NotFound('Todo');      // ← يذهب لـ errorHandler مع 404
  res.json(todo);
});

// Express 4 كان يحتاج try/catch في كل handler أو wrapper:
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
`}</Code>
			</Section>

			<Section title='📏 شكل موحّد للردود'>
				<List
					items={[
						<span key='1'>
							نجاح: البيانات مباشرة، أو <C>{'{ data, meta }'}</C> للقوائم مع pagination.
						</span>,
						<span key='2'>
							خطأ: دائمًا <C>{'{ error: string, details?: [] }'}</C> مع status مناسب.
						</span>,
						'400 لبيانات غير مفهومة، 422 لفشل التحقق، 404 لغير موجود، 409 للتعارض، 500 لأخطاء السيرفر.',
					]}
				/>
				<Note type='tip'>
					الـ Frontend يحب الـ APIs المتوقعة: نفس الشكل للأخطاء في كل مكان يعني كود أقل وأخطاء أقل في الواجهة.
				</Note>
			</Section>
		</Lesson>
	);
};

export default ExpressValidationErrors;
