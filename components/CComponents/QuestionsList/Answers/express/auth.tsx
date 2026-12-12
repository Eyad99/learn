import { C, Code, Lesson, List, Note, Section } from '../../Lesson';

const ExpressAuth = () => {
	return (
		<Lesson
			title='Authentication with JWT (Register, Login, Protect Routes)'
			subtitle='نضيف نظام مستخدمين كامل للـ API: تسجيل، تسجيل دخول، حماية المسارات، صلاحيات (Roles)، وربط كل مهمة بصاحبها.'
		>
			<Section title='🔄 التدفق (Flow)'>
				<List
					ordered
					items={[
						'المستخدم يرسل email و password إلى /auth/register ← نحفظ hash لكلمة المرور.',
						'يرسل بياناته إلى /auth/login ← نتحقق ونرجع JWT موقّع.',
						<span key='3'>
							في كل طلب لاحق يرسل الهيدر <C>Authorization: Bearer &lt;token&gt;</C>.
						</span>,
						<span key='4'>
							middleware اسمه <C>auth</C> يتحقق من التوكن ويضع <C>req.user</C>.
						</span>,
					]}
				/>
				<Code lang='bash'>{`
npm install bcrypt jsonwebtoken
`}</Code>
				<Code lang='sql'>{`
CREATE TABLE users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('user','admin') NOT NULL DEFAULT 'user',
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
);
`}</Code>
			</Section>

			<Section title='📝 Register & Login'>
				<Code title='src/routes/auth.routes.js'>{`
import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { pool } from '../config/db.js';
import { validate } from '../middlewares/validate.js';
import { Conflict, Unauthorized } from '../utils/errors.js';

const router = Router();
const credentials = z.object({ email: z.string().email().toLowerCase(), password: z.string().min(8) });

const signToken = (user) =>
  jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });

router.post('/register', validate(credentials), async (req, res) => {
  const { email, password } = req.valid.body;
  const hash = await bcrypt.hash(password, 12);
  try {
    const [r] = await pool.execute('INSERT INTO users (email, password_hash) VALUES (?, ?)', [email, hash]);
    const user = { id: r.insertId, email, role: 'user' };
    res.status(201).json({ user, token: signToken(user) });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') throw Conflict('Email already registered');
    throw err;
  }
});

router.post('/login', validate(credentials), async (req, res) => {
  const { email, password } = req.valid.body;
  const [[user]] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
  // نفس الرسالة في الحالتين حتى لا نكشف إن كان الإيميل موجودًا
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    throw Unauthorized('Invalid email or password');
  }
  res.json({ user: { id: user.id, email: user.email, role: user.role }, token: signToken(user) });
});

export default router;
`}</Code>
			</Section>

			<Section title='🛡️ Middleware الحماية والصلاحيات'>
				<Code title='src/middlewares/auth.js'>{`
import jwt from 'jsonwebtoken';
import { Forbidden, Unauthorized } from '../utils/errors.js';

export function auth(req, res, next) {
  const header = req.get('Authorization') ?? '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) throw Unauthorized('Missing token');

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.sub, role: payload.role };
    next();
  } catch {
    throw Unauthorized('Invalid or expired token');
  }
}

export const allow = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : next(Forbidden());
`}</Code>
				<Code title='src/app.js'>{`
app.use('/api/auth', authRouter);                      // عام
app.use('/api/todos', auth, todosRouter);              // يحتاج تسجيل دخول
app.use('/api/admin', auth, allow('admin'), adminRouter); // admin فقط
`}</Code>
			</Section>

			<Section title='👤 كل مستخدم يرى مهامه فقط'>
				<Code>{`
// repository
export async function findAllForUser(userId) {
  const [rows] = await pool.execute('SELECT * FROM todos WHERE user_id = ? ORDER BY id DESC', [userId]);
  return rows;
}

// controller
export const list = async (req, res) => res.json(await repo.findAllForUser(req.user.id));

// عند التعديل/الحذف تحقق من الملكية دائمًا
const [r] = await pool.execute('DELETE FROM todos WHERE id = ? AND user_id = ?', [id, req.user.id]);
if (r.affectedRows === 0) throw NotFound('Todo');
`}</Code>
				<Note type='warn'>
					نسيان شرط <C>user_id</C> يسمح لأي مستخدم بتعديل بيانات غيره بمجرد تغيير الـ id في الرابط (ثغرة IDOR / Broken Access Control —
					الأولى في قائمة OWASP).
				</Note>
			</Section>

			<Section title='🍪 بديل: التوكن في httpOnly Cookie'>
				<Code>{`
res.cookie('token', signToken(user), {
  httpOnly: true,      // JavaScript في المتصفح لا يستطيع قراءته (حماية من XSS)
  secure: true,        // HTTPS فقط
  sameSite: 'lax',
  maxAge: 60 * 60 * 1000,
});

// في auth middleware (مع cookie-parser)
const token = req.cookies.token;
`}</Code>
				<Note type='tip'>
					للمشاريع الحقيقية: Access token قصير (15 دقيقة) + Refresh token طويل في httpOnly cookie، أو استخدم Sessions مع Redis. وللدخول عبر
					Google/GitHub استخدم Passport.js.
				</Note>
			</Section>
		</Lesson>
	);
};

export default ExpressAuth;
