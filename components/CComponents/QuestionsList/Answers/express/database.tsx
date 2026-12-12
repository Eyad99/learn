import { C, Code, Lesson, Note, P, Section } from '../../Lesson';

const ExpressDatabase = () => {
	return (
		<Lesson
			title='Connecting a Database & MVC Structure'
			subtitle='ننقل الـ Todo API من الذاكرة إلى MySQL، ونعيد ترتيب الكود في طبقات: Routes ← Controllers ← Services ← Repositories.'
		>
			<Section title='🏗️ هيكلة المشروع'>
				<Code lang='text'>{`
src/
├── index.js                 # تشغيل السيرفر
├── app.js                   # إعداد Express
├── config/db.js             # الاتصال بقاعدة البيانات
├── routes/todos.routes.js   # المسارات فقط
├── controllers/todos.controller.js  # قراءة req وإرسال res
├── services/todos.service.js        # منطق العمل
├── repositories/todos.repo.js       # استعلامات SQL
├── schemas/todo.schema.js
├── middlewares/
└── utils/
`}</Code>
				<P>
					كل طبقة لها مسؤولية واحدة. الـ Controller لا يكتب SQL، والـ Repository لا يعرف شيئًا عن <C>req</C> و <C>res</C>.
				</P>
			</Section>

			<Section title='🗄️ الجدول'>
				<Code lang='sql'>{`
CREATE TABLE todos (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title      VARCHAR(200) NOT NULL,
  priority   ENUM('low','medium','high') NOT NULL DEFAULT 'medium',
  done       BOOLEAN NOT NULL DEFAULT FALSE,
  user_id    INT UNSIGNED NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
`}</Code>
			</Section>

			<Section title='🔌 الاتصال'>
				<Code lang='bash'>{`
npm install mysql2
`}</Code>
				<Code title='src/config/db.js'>{`
import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  uri: process.env.DATABASE_URL,  // mysql://user:pass@localhost:3306/todo_db
  connectionLimit: 10,
});
`}</Code>
			</Section>

			<Section title='📦 Repository → Service → Controller → Route'>
				<Code title='src/repositories/todos.repo.js'>{`
import { pool } from '../config/db.js';

export async function findAll({ limit, offset }) {
  const [rows] = await pool.query('SELECT * FROM todos ORDER BY id DESC LIMIT ? OFFSET ?', [limit, offset]);
  return rows;
}
export async function findById(id) {
  const [rows] = await pool.execute('SELECT * FROM todos WHERE id = ?', [id]);
  return rows[0] ?? null;
}
export async function create({ title, priority }) {
  const [r] = await pool.execute('INSERT INTO todos (title, priority) VALUES (?, ?)', [title, priority]);
  return findById(r.insertId);
}
export async function update(id, { title, done }) {
  await pool.execute(
    'UPDATE todos SET title = COALESCE(?, title), done = COALESCE(?, done) WHERE id = ?',
    [title ?? null, done ?? null, id],
  );
  return findById(id);
}
export async function remove(id) {
  const [r] = await pool.execute('DELETE FROM todos WHERE id = ?', [id]);
  return r.affectedRows > 0;
}
`}</Code>
				<Code title='src/services/todos.service.js'>{`
import * as repo from '../repositories/todos.repo.js';
import { NotFound } from '../utils/errors.js';

export const list = ({ page = 1, limit = 20 }) => repo.findAll({ limit, offset: (page - 1) * limit });

export async function get(id) {
  const todo = await repo.findById(id);
  if (!todo) throw NotFound('Todo');
  return todo;
}
export const create = (data) => repo.create(data);
export async function update(id, data) {
  await get(id);                 // يرمي 404 إذا غير موجود
  return repo.update(id, data);
}
export async function remove(id) {
  if (!(await repo.remove(id))) throw NotFound('Todo');
}
`}</Code>
				<Code title='src/controllers/todos.controller.js'>{`
import * as service from '../services/todos.service.js';

export const list   = async (req, res) => res.json(await service.list(req.valid?.query ?? {}));
export const get    = async (req, res) => res.json(await service.get(req.valid.params.id));
export const create = async (req, res) => res.status(201).json(await service.create(req.valid.body));
export const update = async (req, res) => res.json(await service.update(req.valid.params.id, req.valid.body));
export const remove = async (req, res) => { await service.remove(req.valid.params.id); res.sendStatus(204); };
`}</Code>
				<Code title='src/routes/todos.routes.js'>{`
import { Router } from 'express';
import * as ctrl from '../controllers/todos.controller.js';
import { validate } from '../middlewares/validate.js';
import { createTodoSchema, updateTodoSchema, idParamSchema } from '../schemas/todo.schema.js';

const router = Router();
const withId = validate(idParamSchema, 'params');

router.get('/', ctrl.list);
router.get('/:id', withId, ctrl.get);
router.post('/', validate(createTodoSchema), ctrl.create);
router.patch('/:id', withId, validate(updateTodoSchema), ctrl.update);
router.delete('/:id', withId, ctrl.remove);

export default router;
`}</Code>
			</Section>

			<Section title='🍃 نفس الفكرة مع MongoDB (Mongoose)'>
				<Code>{`
import mongoose from 'mongoose';
await mongoose.connect(process.env.MONGODB_URI);

const Todo = mongoose.model('Todo', new mongoose.Schema(
  { title: { type: String, required: true }, done: { type: Boolean, default: false } },
  { timestamps: true },
));

// repository
export const findAll = () => Todo.find().sort({ createdAt: -1 });
export const findById = (id) => Todo.findById(id);
export const create = (data) => Todo.create(data);
`}</Code>
				<Note type='tip'>
					لاحظ: بفضل الطبقات، تغيير قاعدة البيانات يعني تغيير ملف الـ repository فقط. باقي التطبيق لا يتأثر. لتعلم SQL بعمق راجع قسم{' '}
					<b>MySQL from Scratch</b>.
				</Note>
			</Section>
		</Lesson>
	);
};

export default ExpressDatabase;
