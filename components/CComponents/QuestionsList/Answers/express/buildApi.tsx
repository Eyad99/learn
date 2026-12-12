import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const ExpressBuildApi = () => {
	return (
		<Lesson
			title='Build Your First REST API — Step by Step'
			subtitle='مشروع عملي: Todo API كامل (CRUD) نبنيه خطوة بخطوة، ثم نختبره. في الدروس القادمة نضيف عليه Validation وقاعدة بيانات وتسجيل دخول.'
		>
			<Section title='🗺️ تصميم الـ API قبل الكود'>
				<Table
					head={['العملية', 'Method', 'المسار', 'Body', 'الرد']}
					rows={[
						['كل المهام', 'GET', <C key='1'>/api/todos</C>, '—', '200 + [todos]'],
						['مهمة واحدة', 'GET', <C key='2'>/api/todos/:id</C>, '—', '200 / 404'],
						['إنشاء', 'POST', <C key='3'>/api/todos</C>, '{ title }', '201 + todo'],
						['تعديل', 'PATCH', <C key='4'>/api/todos/:id</C>, '{ title?, done? }', '200 / 404'],
						['حذف', 'DELETE', <C key='5'>/api/todos/:id</C>, '—', '204 / 404'],
					]}
				/>
				<P>
					القاعدة: المسار = <b>اسم المورد بالجمع</b>، والـ Method = <b>الفعل</b>. لا نكتب <C>/getTodos</C> أو <C>/deleteTodo</C>.
				</P>
			</Section>

			<Section title='1️⃣ البيانات (مؤقتًا في الذاكرة)'>
				<Code title='src/data/todos.js'>{`
let nextId = 3;

export const todos = [
  { id: 1, title: 'Learn Node.js', done: true },
  { id: 2, title: 'Learn Express', done: false },
];

export const generateId = () => nextId++;
`}</Code>
			</Section>

			<Section title='2️⃣ الـ Router'>
				<Code title='src/routes/todos.routes.js'>{`
import { Router } from 'express';
import { todos, generateId } from '../data/todos.js';

const router = Router();

// GET /api/todos?done=true&search=learn
router.get('/', (req, res) => {
  let result = todos;
  if (req.query.done !== undefined) result = result.filter((t) => String(t.done) === req.query.done);
  if (req.query.search) {
    const q = req.query.search.toLowerCase();
    result = result.filter((t) => t.title.toLowerCase().includes(q));
  }
  res.json(result);
});

// GET /api/todos/:id
router.get('/:id', (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  res.json(todo);
});

// POST /api/todos
router.post('/', (req, res) => {
  const { title } = req.body ?? {};
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'title is required' });
  }
  const todo = { id: generateId(), title: title.trim(), done: false };
  todos.push(todo);
  res.status(201).location('/api/todos/' + todo.id).json(todo);
});

// PATCH /api/todos/:id
router.patch('/:id', (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Todo not found' });

  const { title, done } = req.body ?? {};
  if (title !== undefined) todo.title = String(title).trim();
  if (done !== undefined) todo.done = Boolean(done);
  res.json(todo);
});

// DELETE /api/todos/:id
router.delete('/:id', (req, res) => {
  const index = todos.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Todo not found' });
  todos.splice(index, 1);
  res.sendStatus(204);
});

export default router;
`}</Code>
			</Section>

			<Section title='3️⃣ ربطه في التطبيق'>
				<Code title='src/app.js'>{`
import express from 'express';
import todosRouter from './routes/todos.routes.js';

export const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/todos', todosRouter);

// 404 لأي مسار غير معروف
app.use((req, res) => res.status(404).json({ error: 'Route not found: ' + req.originalUrl }));
`}</Code>
			</Section>

			<Section title='4️⃣ الاختبار بـ curl'>
				<Code lang='bash'>{`
# كل المهام
curl http://localhost:3000/api/todos

# إنشاء
curl -X POST http://localhost:3000/api/todos \\
  -H "Content-Type: application/json" \\
  -d '{"title": "Build an API"}'
# {"id":3,"title":"Build an API","done":false}

# تعديل
curl -X PATCH http://localhost:3000/api/todos/3 -H "Content-Type: application/json" -d '{"done": true}'

# حذف
curl -X DELETE -i http://localhost:3000/api/todos/3
# HTTP/1.1 204 No Content

# خطأ متوقع
curl -X POST http://localhost:3000/api/todos -H "Content-Type: application/json" -d '{}'
# {"error":"title is required"}   (400)
`}</Code>
			</Section>

			<Section title='5️⃣ Pagination و Sorting (إضافة احترافية)'>
				<Code>{`
// GET /api/todos?page=2&limit=10&sort=-id
router.get('/', (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Number(req.query.limit) || 10);
  const sort = req.query.sort ?? 'id';
  const desc = sort.startsWith('-');
  const key = desc ? sort.slice(1) : sort;

  const sorted = [...todos].sort((a, b) => (a[key] > b[key] ? 1 : -1) * (desc ? -1 : 1));
  const data = sorted.slice((page - 1) * limit, page * limit);

  res.json({ data, meta: { page, limit, total: todos.length, pages: Math.ceil(todos.length / limit) } });
});
`}</Code>
				<Note type='info'>
					المشكلة الآن: البيانات تضيع عند إعادة تشغيل السيرفر، والتحقق من المدخلات بدائي. سنحل الأولى بقاعدة بيانات والثانية بـ Zod في
					الدروس القادمة.
				</Note>
			</Section>
		</Lesson>
	);
};

export default ExpressBuildApi;
