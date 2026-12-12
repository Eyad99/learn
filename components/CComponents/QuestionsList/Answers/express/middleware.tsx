import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const ExpressMiddleware = () => {
	return (
		<Lesson
			title='Middleware — The Heart of Express'
			subtitle='تطبيق Express هو في الحقيقة سلسلة من دوال Middleware يمر الطلب عبرها بالترتيب. فهم هذا المفهوم يعني فهم Express بالكامل.'
		>
			<Section title='🧅 ما هو الـ Middleware؟'>
				<P>
					دالة تستقبل <C>(req, res, next)</C> وتستطيع أن تفعل واحدًا أو أكثر مما يلي:
				</P>
				<List
					items={[
						'تنفيذ أي كود (تسجيل، قياس وقت...).',
						<span key='2'>
							تعديل <C>req</C> أو <C>res</C> (مثل إضافة <C>req.user</C>).
						</span>,
						'إنهاء الطلب بإرسال رد (مثل 401 إذا لم يكن مسجلًا).',
						<span key='4'>
							استدعاء <C>next()</C> لتمرير الطلب للـ middleware التالي.
						</span>,
					]}
				/>
				<Code lang='text'>{`
Request ──► logger ──► express.json ──► auth ──► route handler ──► Response
              │            │             │
            next()       next()     (401 & stop)
`}</Code>
			</Section>

			<Section title='✍️ كتابة Middleware خاص'>
				<Code>{`
// 1) Logger يقيس مدة كل طلب
function logger(req, res, next) {
  const start = performance.now();
  res.on('finish', () => {
    const ms = (performance.now() - start).toFixed(1);
    console.log(req.method + ' ' + req.originalUrl + ' ' + res.statusCode + ' - ' + ms + 'ms');
  });
  next();
}

// 2) Middleware يضيف معرّف فريد لكل طلب
function requestId(req, res, next) {
  req.id = crypto.randomUUID();
  res.set('X-Request-Id', req.id);
  next();
}

// 3) Middleware factory: دالة ترجع middleware (لتمرير إعدادات)
function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}

app.use(requestId);
app.use(logger);
app.delete('/api/users/:id', auth, requireRole('admin'), deleteUser);
`}</Code>
			</Section>

			<Section title='📚 أنواع الـ Middleware'>
				<Table
					head={['النوع', 'التسجيل', 'مثال']}
					rows={[
						['Application-level', <C key='1'>app.use(fn)</C>, 'logger لكل الطلبات'],
						['Path-specific', <C key='2'>app.use(&apos;/api&apos;, fn)</C>, 'فقط للمسارات التي تبدأ بـ /api'],
						['Route-level', <C key='3'>app.get(&apos;/x&apos;, fn, handler)</C>, 'auth لمسار واحد'],
						['Router-level', <C key='4'>router.use(fn)</C>, 'لكل مسارات Router معيّن'],
						['Built-in', <C key='5'>express.json / urlencoded / static</C>, 'مدمجة مع Express'],
						['Third-party', <C key='6'>cors, helmet, morgan, cookie-parser</C>, 'من npm'],
						['Error-handling', <C key='7'>(err, req, res, next)</C>, '4 معاملات، يوضع آخر شيء'],
					]}
				/>
			</Section>

			<Section title='🔢 الترتيب يصنع الفرق'>
				<Code>{`
// ❌ خطأ: الـ route قبل express.json → req.body = undefined
app.post('/users', (req, res) => res.json(req.body));
app.use(express.json());

// ✅ صحيح
app.use(express.json());
app.post('/users', (req, res) => res.json(req.body));

// الترتيب المقترح في app.js
app.use(helmet());            // 1. الأمان
app.use(cors());              // 2. CORS
app.use(express.json());      // 3. parsers
app.use(logger);              // 4. logging
app.use('/api', apiRouter);   // 5. routes
app.use(notFound);            // 6. 404
app.use(errorHandler);        // 7. الأخطاء (آخر شيء دائمًا)
`}</Code>
			</Section>

			<Section title='⏭️ next() بأشكالها'>
				<Code>{`
next();             // انتقل للـ middleware التالي
next(err);          // تخطَّ كل شيء واذهب مباشرة إلى error handler
next('route');      // تخطَّ باقي handlers هذا الـ route فقط
next('router');     // اخرج من الـ Router الحالي
`}</Code>
			</Section>

			<Section title='🧩 أشهر Middleware من npm'>
				<Code>{`
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import compression from 'compression';

app.use(helmet());                        // Security headers
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(morgan('dev'));                   // GET /api/users 200 12.3 ms
app.use(cookieParser());                  // req.cookies
app.use(compression());                   // gzip للردود
`}</Code>
				<Note type='tip'>
					الـ Middleware يجب أن يفعل <b>شيئًا واحدًا</b> فقط. هذا يجعله قابلًا لإعادة الاستخدام والاختبار، تمامًا مثل الدوال الصغيرة.
				</Note>
			</Section>
		</Lesson>
	);
};

export default ExpressMiddleware;
