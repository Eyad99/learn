import { C, Lesson, P, QA, Section } from '../../Lesson';

const NodeInterview = () => {
	return (
		<Lesson title='Node.js Interview Questions' subtitle='أشهر أسئلة مقابلات Node.js مع إجابات مختصرة. اضغط على السؤال لعرض الإجابة.'>
			<Section title='🎯 الأسئلة'>
				<QA
					items={[
						{
							q: 'ما هو Node.js؟ وهل هو لغة برمجة أو Framework؟',
							a: 'ليس لغة ولا Framework؛ هو Runtime لتشغيل JavaScript خارج المتصفح، مبني على V8 و libuv.',
						},
						{
							q: 'كيف يتعامل Node مع آلاف الطلبات بخيط واحد؟',
							a: 'عبر Non-blocking I/O والـ Event Loop: العمليات البطيئة تُسلم لنظام التشغيل أو Thread Pool، والخيط الرئيسي يكمل خدمة طلبات أخرى، وعند انتهاء العملية يُنفذ الـ callback.',
						},
						{
							q: 'ما هي مراحل الـ Event Loop؟',
							a: 'timers → pending callbacks → idle/prepare → poll → check → close callbacks. وبين كل callback يتم تفريغ process.nextTick ثم الـ Microtasks.',
						},
						{
							q: 'ما الفرق بين process.nextTick و setImmediate و setTimeout(0)؟',
							a: (
								<span>
									<C>nextTick</C> يُنفذ فورًا بعد العملية الحالية وقبل الـ Promises. <C>setImmediate</C> في مرحلة check. <C>setTimeout(0)</C>{' '}
									في مرحلة timers.
								</span>
							),
						},
						{
							q: 'ما هو libuv وما هو الـ Thread Pool؟',
							a: 'مكتبة C توفر الـ Event Loop والعمليات غير المتزامنة. الـ Thread Pool (4 خيوط افتراضيًا) ينفذ عمليات fs و crypto و zlib و dns.lookup.',
						},
						{
							q: 'ما الفرق بين CommonJS و ES Modules؟',
							a: 'CommonJS: require/module.exports متزامن. ESM: import/export ثابت يُحلل مسبقًا، يدعم tree-shaking و top-level await، والامتداد إجباري.',
						},
						{
							q: 'ما هو الـ Middleware في Express؟',
							a: 'دالة (req, res, next) تُنفذ بالترتيب لكل طلب، يمكنها تعديل الطلب، إنهاء الرد، أو تمرير التحكم بـ next(). Error middleware يأخذ 4 معاملات.',
						},
						{
							q: 'ما هي الـ Streams ولماذا نستخدمها؟',
							a: 'معالجة البيانات على شكل chunks بدل تحميلها كاملة في الذاكرة. أنواعها Readable و Writable و Duplex و Transform. وتستخدم pipeline لربطها مع معالجة Backpressure.',
						},
						{
							q: 'ما هو Backpressure؟',
							a: 'عندما يكون المنتج أسرع من المستهلك. write() يرجع false فننتظر حدث drain. pipeline يعالجه تلقائيًا.',
						},
						{
							q: 'كيف تستفيد من كل أنوية المعالج؟',
							a: 'cluster أو PM2 بوضع cluster لعدة نسخ من السيرفر، worker_threads للحسابات الثقيلة، أو عدة Containers خلف Load Balancer.',
						},
						{
							q: 'الفرق بين spawn و exec و fork؟',
							a: 'exec يشغل أمر shell ويعيد الناتج كاملًا في buffer. spawn يعطي streams ومناسب للناتج الكبير. fork حالة خاصة من spawn لتشغيل ملف Node مع قناة IPC للرسائل.',
						},
						{
							q: 'كيف تتعامل مع الأخطاء في async/await؟',
							a: 'try/catch، أو error middleware مركزي (Express 5 يمرر أخطاء async تلقائيًا)، ومراقبة unhandledRejection و uncaughtException للتسجيل ثم إغلاق آمن.',
						},
						{
							q: 'كيف تحفظ كلمات المرور؟',
							a: 'Hash باستخدام bcrypt أو argon2 مع salt و cost مناسب. لا تشفير قابل للعكس ولا md5/sha.',
						},
						{
							q: 'ما الفرق بين JWT و Session؟',
							a: 'Session: الحالة في السيرفر وسهلة الإلغاء. JWT: الحالة في التوكن، Stateless وسهل التوسع لكن صعب الإلغاء، لذلك يُجعل قصير العمر مع refresh token.',
						},
						{
							q: 'ما هو package-lock.json؟',
							a: 'يثبت الإصدارات الدقيقة لكل الحزم وتبعياتها لضمان تثبيت مطابق على كل الأجهزة. يُرفع على Git و npm ci يعتمد عليه.',
						},
						{
							q: 'كيف تكتشف تسريب الذاكرة (Memory Leak)؟',
							a: 'مراقبة process.memoryUsage، أخذ Heap Snapshots ومقارنتها في Chrome DevTools عبر --inspect. أسباب شائعة: متغيرات global، listeners لا تُزال، cache بلا حد، closures تحتفظ بكائنات كبيرة.',
						},
						{
							q: 'ما هو REPL؟',
							a: 'Read-Eval-Print-Loop: بيئة تفاعلية تفتح بكتابة node في الطرفية لتجربة الكود.',
						},
						{
							q: 'ما هو Buffer؟',
							a: 'مساحة ذاكرة ثابتة خارج الـ V8 heap لتخزين بيانات ثنائية خام (bytes)، تستخدم مع الملفات والشبكة.',
						},
					]}
				/>
				<P className='mt-4'>بعد إتقان هذه الأسئلة انتقل إلى قسم MySQL لتكمل جانب الـ Backend.</P>
			</Section>
		</Lesson>
	);
};

export default NodeInterview;
