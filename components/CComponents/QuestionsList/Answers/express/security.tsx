import { C, Code, Lesson, List, Note, Section, Table } from '../../Lesson';

const ExpressSecurity = () => {
	return (
		<Lesson
			title='Security & Performance Best Practices'
			subtitle='قائمة عملية لتأمين تطبيق Express وتسريعه قبل وضعه على الإنترنت.'
		>
			<Section title='🛡️ إعداد آمن في app.js'>
				<Code title='src/app.js'>{`
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import compression from 'compression';

export const app = express();

app.disable('x-powered-by');                  // لا تكشف أنك تستخدم Express
app.set('trust proxy', 1);                    // خلف Nginx / Load balancer (لـ req.ip الصحيح)

app.use(helmet());                            // CSP, HSTS, X-Frame-Options, ...
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: '100kb' }));    // منع الـ payloads الضخمة
app.use(compression());

// Rate limiting: عام + أشد على تسجيل الدخول
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, message: { error: 'Too many attempts' } }));
`}</Code>
			</Section>

			<Section title='☠️ أشهر الهجمات وكيف تمنعها'>
				<Table
					head={['الهجوم', 'الحماية في Express']}
					rows={[
						['SQL Injection', <span key='1'>Prepared statements (<C>?</C>) دائمًا، وwhitelist لأسماء الأعمدة</span>],
						['NoSQL Injection', <span key='2'>Validation بـ Zod (منع كائنات مثل <C>{'{ "$gt": "" }'}</C>)</span>],
						['XSS', 'escape عند عرض HTML، CSP من helmet، توكن في httpOnly cookie'],
						['CSRF', 'sameSite cookies، أو CSRF token عند استخدام الكوكيز'],
						['Brute force', 'express-rate-limit على /login وكلمات سر قوية'],
						['Broken Access Control (IDOR)', 'تحقق من ملكية المورد في كل طلب (WHERE user_id = ?)'],
						['Mass Assignment', <span key='3'>لا تمرر <C>req.body</C> مباشرة للقاعدة؛ اختر الحقول المسموحة فقط</span>],
						['Path Traversal', 'لا تبنِ مسارات الملفات من مدخلات المستخدم مباشرة'],
						['DoS بالـ payload', <span key='4'>حدود حجم <C>express.json({'{ limit }'})</C> و multer</span>],
						['تسريب المعلومات', 'لا stack traces في الإنتاج، رسائل أخطاء عامة'],
					]}
				/>
				<Code>{`
// ❌ Mass assignment: المستخدم يرسل { "role": "admin" } ويصبح admin!
await User.update(req.user.id, req.body);

// ✅ اختر الحقول المسموحة فقط (أو schema من Zod)
const { name, bio } = req.body;
await User.update(req.user.id, { name, bio });
`}</Code>
			</Section>

			<Section title='🔐 الأسرار والبيئة'>
				<List
					items={[
						<span key='1'>
							كل الأسرار في <C>.env</C> (غير مرفوع على Git) وتحقق منها عند التشغيل.
						</span>,
						<span key='2'>
							<C>NODE_ENV=production</C> في الإنتاج: Express يخزن الـ views مؤقتًا ويخفي تفاصيل الأخطاء.
						</span>,
						'JWT_SECRET طويل وعشوائي (32+ حرف).',
						<span key='4'>
							<C>npm audit</C> بانتظام وتحديث الاعتماديات.
						</span>,
					]}
				/>
			</Section>

			<Section title='🏎️ الأداء'>
				<List
					items={[
						'compression (أو في Nginx) لتقليل حجم الردود.',
						'Cache للبيانات المتكررة باستخدام Redis، و Cache-Control headers للملفات الثابتة.',
						'Pagination دائمًا للقوائم، ولا ترجع آلاف الصفوف مرة واحدة.',
						'Indexes على أعمدة البحث في قاعدة البيانات، وتجنب N+1.',
						'لا تحجب الـ Event Loop بعمليات ثقيلة (استخدم worker_threads أو طابور مهام).',
						'شغّل عدة نسخ (PM2 cluster أو Containers) خلف Load Balancer.',
						'استخدم logger سريع مثل pino بدل console.log في الإنتاج.',
					]}
				/>
				<Code>{`
// كاش بسيط في الذاكرة لـ endpoint يُطلب كثيرًا
const cache = new Map();
app.get('/api/stats', async (req, res) => {
  const hit = cache.get('stats');
  if (hit && hit.expires > Date.now()) return res.json(hit.data);
  const data = await computeStats();
  cache.set('stats', { data, expires: Date.now() + 60_000 });
  res.set('Cache-Control', 'public, max-age=60').json(data);
});
`}</Code>
				<Note type='tip'>راجع دائمًا قائمة OWASP Top 10 لأهم المخاطر الأمنية في تطبيقات الويب.</Note>
			</Section>
		</Lesson>
	);
};

export default ExpressSecurity;
