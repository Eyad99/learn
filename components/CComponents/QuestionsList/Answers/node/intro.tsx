import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const NodeIntro = () => {
	return (
		<Lesson
			title='Node.js — What & Why'
			subtitle='Node.js هو بيئة تشغيل (Runtime) لـ JavaScript خارج المتصفح، مبنية على محرك V8 من Google، وتسمح لنا بكتابة السيرفرات والأدوات وسكربتات النظام باستخدام JavaScript.'
		>
			<Section title='🤔 ما هي المشكلة التي حلّها Node.js؟'>
				<P>
					قبل Node.js كانت JavaScript تعمل فقط داخل المتصفح. في عام 2009 أخذ Ryan Dahl محرك V8 (نفس المحرك الموجود في Chrome) ووضعه
					داخل برنامج مستقل مكتوب بـ C++، وأضاف له قدرات لا يملكها المتصفح مثل: قراءة الملفات، فتح منافذ الشبكة، وتشغيل العمليات.
				</P>
				<P>
					النتيجة: لغة واحدة (JavaScript) للـ Frontend والـ Backend، ونموذج تشغيل <b>غير حاجب (Non-blocking)</b> ممتاز للتطبيقات التي
					تتعامل مع عدد كبير من الطلبات المتزامنة.
				</P>
			</Section>

			<Section title='🧱 مكونات Node.js الأساسية'>
				<Table
					head={['المكوّن', 'الوظيفة']}
					rows={[
						[<b key='v8'>V8</b>, 'يحوّل كود JavaScript إلى Machine Code ويُنفّذه بسرعة (JIT Compilation).'],
						[<b key='uv'>libuv</b>, 'مكتبة C مسؤولة عن الـ Event Loop والـ Thread Pool والعمليات غير المتزامنة (ملفات، شبكة، DNS...).'],
						[<b key='core'>Core Modules</b>, <span key='c'>وحدات جاهزة مثل <C>fs</C> و <C>http</C> و <C>path</C> و <C>crypto</C>.</span>],
						[<b key='npm'>npm</b>, 'مدير الحزم الذي يأتي مع Node لتثبيت المكتبات ومشاركتها.'],
					]}
				/>
			</Section>

			<Section title='⚡ Single Thread + Non-blocking I/O'>
				<P>
					كود JavaScript في Node يعمل على <b>خيط واحد (Main Thread)</b>. لكن عمليات الإدخال والإخراج (قراءة ملف، طلب لقاعدة بيانات،
					طلب HTTP) لا توقف هذا الخيط؛ بل تُرسل إلى نظام التشغيل أو إلى الـ Thread Pool، وعند انتهائها يُستدعى الـ callback عبر الـ Event
					Loop.
				</P>
				<Code title='blocking-vs-non-blocking.js'>{`
const fs = require('fs');

// ❌ Blocking: الخيط ينتظر حتى تنتهي القراءة
const data = fs.readFileSync('big-file.txt', 'utf8');
console.log('done reading (sync)');

// ✅ Non-blocking: نكمل التنفيذ والقراءة تتم في الخلفية
fs.readFile('big-file.txt', 'utf8', (err, content) => {
  if (err) throw err;
  console.log('done reading (async)');
});
console.log('I run before the async read finishes');
`}</Code>
				<Note type='warn'>
					لأن الخيط واحد، أي عملية حسابية ثقيلة (CPU-bound) مثل تشفير ضخم أو حلقة بمليارات التكرارات ستوقف السيرفر بالكامل. لهذه
					الحالات نستخدم <C>worker_threads</C> (سنشرحها لاحقًا).
				</Note>
			</Section>

			<Section title='✅ متى أستخدم Node.js؟ ومتى لا؟'>
				<Table
					head={['مناسب جدًا ✅', 'غير مناسب ❌']}
					rows={[
						['REST / GraphQL APIs', 'معالجة فيديو وصور ثقيلة على نفس الخيط'],
						['تطبيقات Real-time (Chat, WebSocket)', 'حسابات علمية ضخمة (Machine Learning)'],
						['Microservices و BFF', 'برامج تحتاج Multi-threading مكثف بدون Workers'],
						['أدوات CLI و Build Tools (Vite, Webpack)', ''],
						['Streaming للملفات والبيانات', ''],
					]}
				/>
			</Section>

			<Section title='🛠️ التثبيت وأول برنامج'>
				<List
					ordered
					items={[
						<span key='1'>
							حمّل نسخة <b>LTS</b> من الموقع الرسمي nodejs.org، أو الأفضل استخدم مدير نسخ مثل <C>nvm</C> / <C>fnm</C> للتبديل بين النسخ.
						</span>,
						'تحقق من التثبيت بالأوامر التالية.',
						'أنشئ ملف app.js وشغّله.',
					]}
				/>
				<Code lang='bash'>{`
# التحقق من النسخ
node -v
npm -v

# باستخدام nvm
nvm install --lts
nvm use --lts

# تشغيل ملف
node app.js

# إعادة التشغيل تلقائيًا عند تعديل الملف (مدمج في Node بدون nodemon)
node --watch app.js

# الـ REPL: بيئة تفاعلية لتجربة الكود
node
> 1 + 2
3
`}</Code>
				<Code title='app.js'>{`
console.log('Hello from Node.js 👋');
console.log('Node version:', process.version);
console.log('Platform:', process.platform);
`}</Code>
			</Section>

			<Section title='🌐 الفرق بين JavaScript في المتصفح و Node.js'>
				<Table
					head={['المتصفح', 'Node.js']}
					rows={[
						[<span key='a'>يوجد <C>window</C> و <C>document</C> (DOM)</span>, <span key='b'>لا يوجد DOM، يوجد <C>global</C> و <C>process</C></span>],
						['لا يمكن الوصول لملفات الجهاز', <span key='c'>وصول كامل للملفات عبر <C>fs</C></span>],
						['أنت لا تتحكم بنسخة المتصفح عند المستخدم', 'أنت تختار نسخة Node التي تعمل على السيرفر'],
						['ES Modules افتراضيًا', <span key='d'>CommonJS و ES Modules معًا</span>],
						['ميزات أمان (Sandbox)', 'صلاحيات كاملة على النظام (انتبه للأمان)'],
					]}
				/>
				<Note type='info'>
					النسخ الحديثة من Node تدعم مباشرة: <C>fetch</C>، <C>--watch</C>، <C>--env-file</C>، مشغّل اختبارات <C>node:test</C>، وتشغيل
					ملفات TypeScript البسيطة عبر حذف الأنواع (Type Stripping) — أي أن كثيرًا من المكتبات القديمة لم تعد ضرورية.
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeIntro;
