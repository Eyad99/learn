import { C, Code, Lesson, List, Note, P, Section } from '../../Lesson';

const NodeEvents = () => {
	return (
		<Lesson
			title='Events & EventEmitter'
			subtitle='الكثير من Node مبني على نمط Observer: كائن يطلق أحداثًا (emit) وكائنات أخرى تستمع لها (on). الـ HTTP Server والـ Streams كلها EventEmitters.'
		>
			<Section title='📣 الاستخدام الأساسي'>
				<Code>{`
import { EventEmitter } from 'node:events';

const emitter = new EventEmitter();

// الاستماع
emitter.on('order:created', (order) => {
  console.log('Send email for order', order.id);
});

// الاستماع مرة واحدة فقط
emitter.once('order:created', () => console.log('first order ever!'));

// إطلاق الحدث مع بيانات
emitter.emit('order:created', { id: 1, total: 99 });
emitter.emit('order:created', { id: 2, total: 15 });
`}</Code>
			</Section>

			<Section title='🏗️ وراثة EventEmitter في كلاس خاص'>
				<Code>{`
import { EventEmitter } from 'node:events';

class Uploader extends EventEmitter {
  upload(file) {
    this.emit('start', file.name);
    let progress = 0;
    const timer = setInterval(() => {
      progress += 25;
      this.emit('progress', progress);
      if (progress === 100) {
        clearInterval(timer);
        this.emit('done', { url: '/files/' + file.name });
      }
    }, 200);
  }
}

const up = new Uploader();
up.on('start', (name) => console.log('Uploading', name));
up.on('progress', (p) => console.log(p + '%'));
up.on('done', ({ url }) => console.log('Uploaded to', url));
up.upload({ name: 'cv.pdf' });
`}</Code>
			</Section>

			<Section title='🧰 دوال مهمة'>
				<List
					items={[
						<span key='1'>
							<C>off(event, fn)</C> / <C>removeListener</C>: إزالة مستمع (مهم لتجنب تسريب الذاكرة).
						</span>,
						<span key='2'>
							<C>removeAllListeners(event)</C>
						</span>,
						<span key='3'>
							<C>listenerCount(event)</C>
						</span>,
						<span key='4'>
							<C>prependListener</C>: إضافة المستمع في بداية القائمة.
						</span>,
						<span key='5'>
							<C>setMaxListeners(n)</C>: الحد الافتراضي 10 مستمعين، بعدها يظهر تحذير MaxListenersExceededWarning.
						</span>,
					]}
				/>
			</Section>

			<Section title='⚠️ حدث error الخاص'>
				<P>
					إذا أُطلق حدث باسم <C>error</C> ولم يكن هناك مستمع له، فإن Node يرمي الخطأ وقد تتوقف العملية بالكامل.
				</P>
				<Code>{`
emitter.on('error', (err) => {
  console.error('Handled:', err.message);
});
emitter.emit('error', new Error('Something failed'));
`}</Code>
			</Section>

			<Section title='⏳ الانتظار لحدث باستخدام Promise'>
				<Code>{`
import { once, on } from 'node:events';

const [data] = await once(emitter, 'ready'); // ينتظر أول مرة يحدث فيها 'ready'

// أو المرور على الأحداث كـ async iterator
for await (const [order] of on(emitter, 'order:created')) {
  console.log(order);
}
`}</Code>
				<Note type='info'>
					الـ callbacks في EventEmitter تُنفّذ <b>بشكل متزامن</b> بترتيب تسجيلها عند استدعاء <C>emit</C>، وليست async تلقائيًا.
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeEvents;
