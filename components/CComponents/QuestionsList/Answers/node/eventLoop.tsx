import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const NodeEventLoop = () => {
	return (
		<Lesson
			title='The Node.js Event Loop & libuv'
			subtitle='الـ Event Loop هو القلب الذي يجعل Node قادرًا على خدمة آلاف الطلبات بخيط واحد. فهمه ضروري لكتابة كود سريع ولأسئلة المقابلات.'
		>
			<Section title='🧠 الفكرة الأساسية'>
				<List
					ordered
					items={[
						'Node ينفذ الكود المتزامن في ملفك أولًا (Call Stack).',
						'العمليات غير المتزامنة تُسلّم إلى libuv (نظام التشغيل أو Thread Pool).',
						'عند انتهاء العملية يوضع الـ callback في طابور (Queue) مناسب.',
						'الـ Event Loop يدور على الطوابير بترتيب ثابت (Phases) ويُنفذ الـ callbacks عندما يكون الـ Call Stack فارغًا.',
					]}
				/>
			</Section>

			<Section title='🔄 مراحل الـ Event Loop (Phases)'>
				<Table
					head={['المرحلة', 'ماذا يُنفّذ فيها؟']}
					rows={[
						['1. timers', <span key='1'>callbacks الخاصة بـ <C>setTimeout</C> و <C>setInterval</C> التي انتهى وقتها</span>],
						['2. pending callbacks', 'callbacks لبعض أخطاء النظام المؤجلة (مثل أخطاء TCP)'],
						['3. idle, prepare', 'داخلية لـ Node فقط'],
						['4. poll', 'استقبال أحداث I/O الجديدة وتنفيذ callbacks الخاصة بها (قراءة ملفات، شبكة). قد ينتظر هنا.'],
						['5. check', <span key='2'>callbacks الخاصة بـ <C>setImmediate</C></span>],
						['6. close callbacks', <span key='3'>مثل <C>{"socket.on('close')"}</C></span>],
					]}
				/>
				<Note type='info'>
					بين كل callback وآخر (وليس فقط بين المراحل)، ينفذ Node طابورين لهما أولوية أعلى: أولًا <C>process.nextTick</C> ثم الـ
					Microtasks (Promises و <C>queueMicrotask</C>).
				</Note>
			</Section>

			<Section title='🧪 مثال: ما هو ترتيب الطباعة؟'>
				<Code title='order.js'>{`
console.log('1: sync');

setTimeout(() => console.log('5: setTimeout'), 0);
setImmediate(() => console.log('6: setImmediate'));

Promise.resolve().then(() => console.log('4: promise (microtask)'));
process.nextTick(() => console.log('3: nextTick'));

console.log('2: sync');

// Output:
// 1: sync
// 2: sync
// 3: nextTick
// 4: promise (microtask)
// 5: setTimeout     <- قد يتبادل مع setImmediate في الملف الرئيسي
// 6: setImmediate
`}</Code>
				<P>
					ترتيب <C>setTimeout(0)</C> و <C>setImmediate</C> في الملف الرئيسي غير مضمون (يعتمد على سرعة الجهاز)، لكن داخل callback
					لعملية I/O يكون <C>setImmediate</C> دائمًا أولًا لأن مرحلة check تأتي مباشرة بعد poll:
				</P>
				<Code>{`
import fs from 'node:fs';

fs.readFile(import.meta.filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate')); // ✅ دائمًا أولًا هنا
});
`}</Code>
			</Section>

			<Section title='🧵 الـ Thread Pool في libuv'>
				<P>
					بعض العمليات لا يوفر نظام التشغيل لها نسخة غير متزامنة، فتنفذها libuv في <b>Thread Pool</b> (افتراضيًا 4 خيوط):
				</P>
				<List
					items={[
						<span key='1'>عمليات الملفات <C>fs</C></span>,
						<span key='2'>
							<C>crypto.pbkdf2</C>, <C>crypto.scrypt</C>, <C>bcrypt</C>
						</span>,
						<span key='3'>
							<C>zlib</C> (الضغط) و <C>dns.lookup</C>
						</span>,
					]}
				/>
				<P>
					أما الشبكة (TCP/HTTP) فتعتمد على آليات نظام التشغيل مثل epoll و kqueue و IOCP مباشرة بدون Thread Pool. يمكن زيادة حجم الـ
					Pool عبر <C>UV_THREADPOOL_SIZE=8</C>.
				</P>
			</Section>

			<Section title='🚫 لا تحجب الـ Event Loop'>
				<Code>{`
// ❌ هذا الـ endpoint يوقف السيرفر بالكامل لكل المستخدمين
app.get('/heavy', (req, res) => {
  let sum = 0;
  for (let i = 0; i < 5e9; i++) sum += i;
  res.send(String(sum));
});

// ✅ الحلول:
// 1. نقل الحساب إلى worker_threads
// 2. تقسيم العمل إلى أجزاء باستخدام setImmediate
// 3. نقله إلى خدمة/طابور منفصل (Queue + Worker مثل BullMQ)
`}</Code>
				<Note type='warn'>
					<C>process.nextTick</C> المتكرر بشكل لا نهائي يمنع الـ Event Loop من الانتقال لأي مرحلة أخرى (I/O starvation). استخدم{' '}
					<C>setImmediate</C> للعمل المؤجل الطويل.
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeEventLoop;
