import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const NodeStreams = () => {
	return (
		<Lesson
			title='Streams & Backpressure'
			subtitle='الـ Stream يعالج البيانات على شكل قطع صغيرة (chunks) بدل تحميلها كاملة في الذاكرة. هكذا يستطيع Node نسخ ملف 10GB باستخدام بضعة ميغابايت فقط من الـ RAM.'
		>
			<Section title='🚰 أنواع الـ Streams'>
				<Table
					head={['النوع', 'الوصف', 'أمثلة']}
					rows={[
						['Readable', 'مصدر نقرأ منه', <C key='1'>fs.createReadStream, req (HTTP request), process.stdin</C>],
						['Writable', 'وجهة نكتب إليها', <C key='2'>fs.createWriteStream, res (HTTP response), process.stdout</C>],
						['Duplex', 'قراءة وكتابة معًا', <C key='3'>net.Socket, WebSocket</C>],
						['Transform', 'Duplex يعدّل البيانات أثناء مرورها', <C key='4'>zlib.createGzip, crypto.createCipheriv</C>],
					]}
				/>
			</Section>

			<Section title='📖 قراءة ملف كبير'>
				<Code>{`
import fs from 'node:fs';

const stream = fs.createReadStream('huge.log', { encoding: 'utf8', highWaterMark: 64 * 1024 });

stream.on('data', (chunk) => console.log('got', chunk.length, 'chars'));
stream.on('end', () => console.log('finished'));
stream.on('error', (err) => console.error(err));

// أو بأسلوب حديث
for await (const chunk of fs.createReadStream('huge.log')) {
  // process chunk
}
`}</Code>
			</Section>

			<Section title='🔗 pipeline: ربط الـ Streams بأمان'>
				<P>
					<C>pipeline</C> يربط عدة streams، ويمرر الأخطاء، ويغلق كل شيء عند الانتهاء أو الفشل. هو البديل الآمن لـ <C>.pipe()</C>.
				</P>
				<Code title='compress.js'>{`
import fs from 'node:fs';
import zlib from 'node:zlib';
import { pipeline } from 'node:stream/promises';

// ضغط ملف ضخم بدون تحميله في الذاكرة
await pipeline(
  fs.createReadStream('huge.log'),
  zlib.createGzip(),
  fs.createWriteStream('huge.log.gz'),
);
console.log('Compressed!');
`}</Code>
			</Section>

			<Section title='🔁 كتابة Transform Stream خاص'>
				<Code>{`
import { Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const upperCase = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  },
});

// echo "hello" | node upper.js   ->  HELLO
await pipeline(process.stdin, upperCase, process.stdout);
`}</Code>
			</Section>

			<Section title='🌐 Streaming في HTTP'>
				<Code>{`
import http from 'node:http';
import fs from 'node:fs';
import { pipeline } from 'node:stream/promises';

http.createServer(async (req, res) => {
  res.writeHead(200, { 'Content-Type': 'video/mp4' });
  // ✅ يبدأ الإرسال فورًا والذاكرة ثابتة مهما كان حجم الفيديو
  await pipeline(fs.createReadStream('movie.mp4'), res).catch(console.error);
}).listen(3000);
`}</Code>
			</Section>

			<Section title='🧯 Backpressure'>
				<P>
					عندما يكون المصدر أسرع من الوجهة (قراءة القرص أسرع من إرسال الشبكة)، تمتلئ الذاكرة المؤقتة. <C>write()</C> يُرجع{' '}
					<C>false</C> عندما يجب التوقف، والحدث <C>drain</C> يخبرنا متى نكمل. <C>pipeline</C> و <C>pipe</C> يتعاملون مع هذا تلقائيًا.
				</P>
				<Code>{`
function writeMany(writable, lines) {
  let i = 0;
  function write() {
    let ok = true;
    while (i < lines.length && ok) {
      ok = writable.write(lines[i++] + '\\n');
    }
    if (i < lines.length) writable.once('drain', write); // انتظر حتى تفرغ
  }
  write();
}
`}</Code>
				<Note type='tip'>
					القاعدة: أي شيء أكبر من بضعة ميغابايت (رفع ملفات، تصدير CSV، فيديو، logs) يجب أن يُعالج بالـ Streams.
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeStreams;
