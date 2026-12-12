import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const NodeScaling = () => {
	return (
		<Lesson
			title='Child Processes, Worker Threads & Cluster'
			subtitle='Node يعمل على خيط واحد، لكن هذا لا يعني أنه لا يستطيع استغلال كل أنوية المعالج. هنا نتعلم الأدوات الثلاث لتنفيذ العمل بالتوازي.'
		>
			<Section title='⚖️ المقارنة أولًا'>
				<Table
					head={['الأداة', 'ماذا تنشئ؟', 'الذاكرة', 'الاستخدام']}
					rows={[
						[<C key='1'>child_process</C>, 'عملية (Process) منفصلة', 'منفصلة', 'تشغيل أوامر النظام أو برامج أخرى (ffmpeg, python)'],
						[<C key='2'>worker_threads</C>, 'خيط داخل نفس العملية', 'يمكن مشاركتها (SharedArrayBuffer)', 'حسابات ثقيلة CPU-bound'],
						[<C key='3'>cluster</C>, 'عدة نسخ من السيرفر', 'منفصلة', 'استغلال كل الأنوية لخدمة طلبات HTTP'],
					]}
				/>
			</Section>

			<Section title='1️⃣ child_process'>
				<Code>{`
import { exec, execFile, spawn, fork } from 'node:child_process';
import { promisify } from 'node:util';

// exec: يشغل أمر في shell ويُرجع الناتج كاملًا (للأوامر القصيرة)
const { stdout } = await promisify(exec)('git --version');

// spawn: stream للناتج (للعمليات الطويلة أو الناتج الكبير)
const ff = spawn('ffmpeg', ['-i', 'in.mp4', 'out.webm']);
ff.stderr.on('data', (d) => process.stdout.write(d));
ff.on('close', (code) => console.log('exited with', code));

// fork: تشغيل ملف Node آخر مع قناة رسائل
const child = fork('./worker.js');
child.send({ task: 'report' });
child.on('message', (msg) => console.log('from child:', msg));
`}</Code>
				<Note type='warn'>
					لا تمرر مدخلات المستخدم إلى <C>exec</C> (Command Injection). استخدم <C>execFile</C> أو <C>spawn</C> مع مصفوفة معاملات.
				</Note>
			</Section>

			<Section title='2️⃣ worker_threads'>
				<Code title='fib-worker.js'>{`
import { parentPort, workerData } from 'node:worker_threads';

function fib(n) {
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}
parentPort.postMessage(fib(workerData.n));
`}</Code>
				<Code title='server.js'>{`
import { Worker } from 'node:worker_threads';

function runFib(n) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./fib-worker.js', import.meta.url), { workerData: { n } });
    worker.once('message', resolve);
    worker.once('error', reject);
  });
}

app.get('/fib/:n', async (req, res) => {
  // ✅ الـ Event Loop حر لخدمة الطلبات الأخرى أثناء الحساب
  res.json({ result: await runFib(Number(req.params.n)) });
});
`}</Code>
				<P>
					في الإنتاج، إنشاء Worker لكل طلب مكلف؛ استخدم <b>Worker Pool</b> مثل مكتبة <C>piscina</C>.
				</P>
			</Section>

			<Section title='3️⃣ cluster'>
				<Code title='cluster.js'>{`
import cluster from 'node:cluster';
import os from 'node:os';
import http from 'node:http';

if (cluster.isPrimary) {
  const cpus = os.availableParallelism();
  console.log('Primary', process.pid, 'starting', cpus, 'workers');
  for (let i = 0; i < cpus; i++) cluster.fork();

  cluster.on('exit', (worker) => {
    console.log('Worker', worker.process.pid, 'died, restarting...');
    cluster.fork();
  });
} else {
  // كل worker يشارك نفس المنفذ 3000
  http.createServer((req, res) => res.end('handled by ' + process.pid)).listen(3000);
}
`}</Code>
				<Note type='tip'>
					عمليًا نادرًا ما نكتب cluster يدويًا: نستخدم <C>pm2 start app.js -i max</C>، أو نشغّل عدة Containers خلف Load Balancer
					(Kubernetes / Docker). وتذكر أن العمليات لا تتشارك الذاكرة؛ الـ sessions والـ cache يجب أن تكون في Redis.
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeScaling;
