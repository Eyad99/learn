import { C, Code, Lesson, Note, P, Section } from '../../Lesson';

const NodeAsyncPatterns = () => {
	return (
		<Lesson
			title='Async Patterns & Error Handling in Node'
			subtitle='من Callback Hell إلى async/await: كيف تكتب كود غير متزامن واضح، وكيف تتعامل مع الأخطاء حتى لا يسقط السيرفر.'
		>
			<Section title='1️⃣ Error-first Callbacks'>
				<P>
					النمط التقليدي في Node: أول معامل في الـ callback هو الخطأ (أو <C>null</C>) والثاني هو النتيجة.
				</P>
				<Code>{`
fs.readFile('a.txt', 'utf8', (err, a) => {
  if (err) return handle(err);
  fs.readFile('b.txt', 'utf8', (err, b) => {
    if (err) return handle(err);
    fs.writeFile('c.txt', a + b, (err) => {
      if (err) return handle(err);
      console.log('done'); // 😵 Callback Hell (Pyramid of Doom)
    });
  });
});
`}</Code>
			</Section>

			<Section title='2️⃣ Promises و async/await'>
				<Code>{`
import fs from 'node:fs/promises';

async function merge() {
  try {
    const a = await fs.readFile('a.txt', 'utf8');
    const b = await fs.readFile('b.txt', 'utf8');
    await fs.writeFile('c.txt', a + b);
    console.log('done ✅');
  } catch (err) {
    console.error('merge failed', err);
  }
}
`}</Code>
			</Section>

			<Section title='⚡ Sequential vs Parallel'>
				<Code>{`
// ❌ بطيء: 3 ثوانٍ (كل طلب ينتظر الذي قبله)
const user = await getUser();      // 1s
const posts = await getPosts();    // 1s
const stats = await getStats();    // 1s

// ✅ سريع: ثانية واحدة (الطلبات مستقلة)
const [user2, posts2, stats2] = await Promise.all([getUser(), getPosts(), getStats()]);

// Promise.allSettled: لا يفشل إذا فشل أحدها
const results = await Promise.allSettled([getUser(), getPosts()]);
results.forEach((r) => (r.status === 'fulfilled' ? console.log(r.value) : console.error(r.reason)));

// Promise.race / Promise.any
const fastest = await Promise.any([fromCacheA(), fromCacheB()]);

// معالجة قائمة كبيرة بحد أقصى للتوازي (5 في كل مرة)
async function mapLimit(items, limit, fn) {
  const results = [];
  for (let i = 0; i < items.length; i += limit) {
    results.push(...(await Promise.all(items.slice(i, i + limit).map(fn))));
  }
  return results;
}
`}</Code>
			</Section>

			<Section title='⏱️ Timeout والإلغاء باستخدام AbortController'>
				<Code>{`
const controller = new AbortController();
setTimeout(() => controller.abort(), 3000);

try {
  const res = await fetch('https://slow-api.com/data', { signal: controller.signal });
} catch (err) {
  if (err.name === 'AbortError') console.log('Request cancelled (timeout)');
}

// مختصر
await fetch(url, { signal: AbortSignal.timeout(3000) });

// Promisified timers
import { setTimeout as sleep } from 'node:timers/promises';
await sleep(500);
`}</Code>
			</Section>

			<Section title='🔁 Retry مع Exponential Backoff'>
				<Code>{`
async function retry(fn, { retries = 3, delay = 300 } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= retries) throw err;
      await sleep(delay * 2 ** attempt); // 300ms, 600ms, 1200ms ...
    }
  }
}
const data = await retry(() => fetch(url).then((r) => r.json()));
`}</Code>
			</Section>

			<Section title='💥 الأخطاء غير الملتقطة على مستوى العملية'>
				<Code>{`
// Promise رُفض ولم يلتقطه أحد -> Node الحديث يُنهي العملية افتراضيًا
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
  throw reason; // حوّله إلى uncaughtException
});

// خطأ متزامن لم يُلتقط
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  // التطبيق في حالة غير معروفة الآن: سجّل الخطأ وأغلق بأمان، ودع PM2/Docker يعيد التشغيل
  process.exit(1);
});
`}</Code>
				<Note type='warn'>
					لا تستخدم <C>uncaughtException</C> لإبقاء السيرفر يعمل كأن شيئًا لم يحدث. الطريقة الصحيحة: سجّل، أغلق بأمان، ودع مدير العمليات
					يعيد التشغيل.
				</Note>
				<Note type='tip'>
					فرّق بين <b>Operational errors</b> (متوقعة: ملف غير موجود، مدخلات خاطئة، انقطاع DB) التي تعالجها وترد برسالة مناسبة، و{' '}
					<b>Programmer errors</b> (bugs مثل undefined is not a function) التي يجب إصلاحها في الكود.
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeAsyncPatterns;
