import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const NodeFileSystem = () => {
	return (
		<Lesson
			title='File System (fs)'
			subtitle='وحدة fs تسمح بقراءة الملفات والمجلدات وكتابتها وحذفها ومراقبتها. لكل دالة ثلاث نسخ: Sync و Callback و Promises.'
		>
			<Section title='3️⃣ ثلاث طرق لنفس العملية'>
				<Code>{`
import fs from 'node:fs';
import fsp from 'node:fs/promises';

// 1) Synchronous: تحجب الخيط — مناسبة فقط لسكربتات أو عند بدء التشغيل
const a = fs.readFileSync('notes.txt', 'utf8');

// 2) Callback: الأسلوب القديم (error-first callback)
fs.readFile('notes.txt', 'utf8', (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});

// 3) Promises + async/await: ✅ الأسلوب المفضّل
try {
  const data = await fsp.readFile('notes.txt', 'utf8');
  console.log(data);
} catch (err) {
  console.error('Cannot read file:', err.message);
}
`}</Code>
			</Section>

			<Section title='📝 العمليات الأساسية على الملفات'>
				<Code>{`
import fs from 'node:fs/promises';

await fs.writeFile('log.txt', 'first line\\n');        // إنشاء أو استبدال
await fs.appendFile('log.txt', 'second line\\n');      // إضافة للنهاية
const content = await fs.readFile('log.txt', 'utf8');

await fs.rename('log.txt', 'old-log.txt');             // إعادة تسمية / نقل
await fs.copyFile('old-log.txt', 'backup.txt');
await fs.unlink('backup.txt');                         // حذف ملف

// JSON
const config = JSON.parse(await fs.readFile('config.json', 'utf8'));
await fs.writeFile('config.json', JSON.stringify(config, null, 2));
`}</Code>
			</Section>

			<Section title='📁 المجلدات والمعلومات'>
				<Code>{`
import fs from 'node:fs/promises';
import path from 'node:path';

await fs.mkdir('uploads/images', { recursive: true }); // ينشئ كل المجلدات الناقصة
const files = await fs.readdir('uploads');              // ['images', 'a.txt']
const entries = await fs.readdir('uploads', { withFileTypes: true });
for (const e of entries) console.log(e.name, e.isDirectory());

const stats = await fs.stat('package.json');
console.log(stats.size, stats.isFile(), stats.mtime);

await fs.rm('tmp', { recursive: true, force: true });  // حذف مجلد بالكامل

// هل الملف موجود؟
async function exists(p) {
  try { await fs.access(p); return true; } catch { return false; }
}

// قراءة كل الملفات بشكل متكرر (recursive)
const all = await fs.readdir('src', { recursive: true });
const jsFiles = all.filter((f) => path.extname(f) === '.js');
`}</Code>
			</Section>

			<Section title='👀 مراقبة التغييرات'>
				<Code>{`
import { watch } from 'node:fs/promises';

for await (const event of watch('./src', { recursive: true })) {
  console.log(event.eventType, event.filename); // 'change' | 'rename'
}
`}</Code>
			</Section>

			<Section title='🚩 أعلام الفتح (Flags) وأخطاء شائعة'>
				<Table
					head={['Flag / Error', 'المعنى']}
					rows={[
						[<C key='1'>{"'r'"}</C>, 'قراءة (افتراضي في readFile)'],
						[<C key='2'>{"'w'"}</C>, 'كتابة واستبدال (افتراضي في writeFile)'],
						[<C key='3'>{"'a'"}</C>, 'إضافة للنهاية'],
						[<C key='4'>{"'wx'"}</C>, 'كتابة فقط إذا لم يكن الملف موجودًا'],
						[<C key='5'>ENOENT</C>, 'الملف أو المجلد غير موجود'],
						[<C key='6'>EACCES</C>, 'لا توجد صلاحية'],
						[<C key='7'>EEXIST</C>, 'الملف موجود مسبقًا'],
						[<C key='8'>EISDIR</C>, 'المسار مجلد وليس ملف'],
					]}
				/>
				<Note type='warn'>
					<C>readFile</C> يحمّل الملف كاملًا في الذاكرة. لملف حجمه 2GB سيستهلك 2GB من الـ RAM! للملفات الكبيرة استخدم{' '}
					<b>Streams</b> (الدرس القادم بعد Events).
				</Note>
				<P>
					عند استقبال أسماء ملفات من المستخدم، تأكد أن المسار النهائي داخل المجلد المسموح لمنع هجوم <b>Path Traversal</b> مثل{' '}
					<C>../../etc/passwd</C>.
				</P>
				<Code>{`
const base = path.resolve('uploads');
const target = path.resolve(base, req.params.name);
if (!target.startsWith(base + path.sep)) throw new Error('Invalid path');
`}</Code>
			</Section>
		</Lesson>
	);
};

export default NodeFileSystem;
