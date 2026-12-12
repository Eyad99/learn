import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const NodeAuthSecurity = () => {
	return (
		<Lesson
			title='Authentication & Security'
			subtitle='كيف تحفظ كلمات المرور بأمان، تسجيل الدخول باستخدام JWT أو Sessions، وكيف تحمي الـ API من أشهر الهجمات (OWASP).'
		>
			<Section title='🔐 Authentication vs Authorization'>
				<Table
					head={['', 'Authentication', 'Authorization']}
					rows={[
						['السؤال', 'من أنت؟', 'ماذا يُسمح لك أن تفعل؟'],
						['مثال', 'تسجيل الدخول بالبريد وكلمة المرور', 'فقط الـ admin يستطيع حذف المستخدمين'],
						['Status عند الفشل', '401 Unauthorized', '403 Forbidden'],
					]}
				/>
			</Section>

			<Section title='🧂 تخزين كلمات المرور: Hashing وليس Encryption'>
				<P>
					لا نخزن كلمة المرور أبدًا كنص عادي. نستخدم دالة Hash بطيئة مع Salt مثل <C>bcrypt</C> أو <C>argon2</C>. الـ Hash اتجاه واحد
					فقط، ولا يمكن استرجاع كلمة المرور منه.
				</P>
				<Code>{`
import bcrypt from 'bcrypt';

// عند التسجيل
const hash = await bcrypt.hash(plainPassword, 12); // 12 = cost factor
await db.users.insert({ email, password_hash: hash });

// عند تسجيل الدخول
const ok = await bcrypt.compare(plainPassword, user.password_hash);
if (!ok) throw new AppError('Invalid email or password', 401); // رسالة عامة لا تكشف أيهما خطأ
`}</Code>
				<Note type='warn'>
					لا تستخدم <C>md5</C> أو <C>sha256</C> لكلمات المرور؛ هي سريعة جدًا ويمكن كسرها بالـ brute force.
				</Note>
			</Section>

			<Section title='🎫 JWT (JSON Web Token)'>
				<P>
					التوكن يتكون من 3 أجزاء: <C>header.payload.signature</C>. السيرفر يوقّعه بمفتاح سري، وعند كل طلب يتحقق من التوقيع بدون الحاجة
					لقاعدة البيانات (Stateless). الـ payload <b>مشفّر Base64 فقط وليس سريًا</b>؛ لا تضع فيه بيانات حساسة.
				</P>
				<Code>{`
import jwt from 'jsonwebtoken';

// Login
app.post('/auth/login', async (req, res) => {
  const user = await verifyCredentials(req.body.email, req.body.password);
  const accessToken = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '15m',
  });
  const refreshToken = jwt.sign({ sub: user.id }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });

  // التوكن في httpOnly cookie لحمايته من سرقة XSS
  res.cookie('refresh_token', refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.json({ accessToken });
});

// Middleware للتحقق
export function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]; // "Bearer <token>"
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}
`}</Code>
			</Section>

			<Section title='🍪 Sessions vs JWT'>
				<Table
					head={['', 'Session (Cookie)', 'JWT']}
					rows={[
						['أين تُخزّن الحالة؟', 'في السيرفر (Redis / DB)', 'داخل التوكن نفسه'],
						['تسجيل الخروج / الإلغاء', 'سهل: احذف الـ session', 'صعب: يحتاج قائمة سوداء أو توكن قصير العمر'],
						['التوسع (Scaling)', 'يحتاج مخزن مشترك', 'سهل جدًا'],
						['مناسب لـ', 'تطبيقات الويب التقليدية', 'APIs و Mobile و Microservices'],
					]}
				/>
			</Section>

			<Section title='🛡️ أهم إجراءات الحماية'>
				<Code>{`
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

app.use(helmet());                                    // Security headers (CSP, HSTS, ...)
app.use(cors({ origin: 'https://myapp.com', credentials: true }));
app.use(express.json({ limit: '100kb' }));            // منع payload ضخم
app.use('/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 })); // ضد brute force
app.disable('x-powered-by');
`}</Code>
				<List
					items={[
						<span key='1'>
							<b>SQL Injection</b>: استخدم دائمًا Prepared Statements (<C>?</C>) وليس دمج النصوص. (شرح كامل في قسم MySQL)
						</span>,
						<span key='2'>
							<b>XSS</b>: لا تُرجع HTML من مدخلات المستخدم بدون escaping، وفعّل CSP.
						</span>,
						<span key='3'>
							<b>CSRF</b>: مع الكوكيز استخدم <C>sameSite</C> أو CSRF token.
						</span>,
						<span key='4'>
							<b>Validation</b>: تحقق من كل مدخل (Zod) — لا تثق بالـ client أبدًا.
						</span>,
						<span key='5'>
							<b>Secrets</b>: في متغيرات البيئة، وليس في Git.
						</span>,
						<span key='6'>
							<b>Dependencies</b>: <C>npm audit</C> وتحديث الحزم دوريًا.
						</span>,
						<span key='7'>
							<b>HTTPS</b> دائمًا في الإنتاج، ولا تُظهر stack trace للمستخدم.
						</span>,
						<span key='8'>
							<b>Least privilege</b>: مستخدم قاعدة البيانات للتطبيق يملك فقط الصلاحيات التي يحتاجها.
						</span>,
					]}
				/>
				<Note type='tip'>
					لتسجيل الدخول عبر Google / GitHub (OAuth 2.0) استخدم مكتبات جاهزة مثل <C>Passport.js</C> أو <C>Auth.js</C> (المستخدمة في هذا
					المشروع نفسه في <C>auth.ts</C>).
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeAuthSecurity;
