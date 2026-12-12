import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const NodeModules = () => {
	return (
		<Lesson
			title='Modules — CommonJS & ES Modules'
			subtitle='الـ Module هو ملف مستقل له نطاق (scope) خاص به، نصدّر منه ما نريد ونستورده في ملفات أخرى. هذا ما يسمح لنا بتقسيم المشروع لملفات صغيرة قابلة لإعادة الاستخدام.'
		>
			<Section title='📦 أنواع الـ Modules في Node'>
				<List
					items={[
						<span key='1'>
							<b>Core Modules</b>: مدمجة مع Node مثل <C>fs</C>, <C>path</C>, <C>http</C>, <C>os</C>, <C>crypto</C>. يُفضّل استيرادها مع البادئة{' '}
							<C>node:</C> مثل <C>node:fs</C>.
						</span>,
						<span key='2'>
							<b>Local Modules</b>: ملفات أنت كتبتها، وتستوردها بمسار نسبي <C>./utils.js</C>.
						</span>,
						<span key='3'>
							<b>Third-party Modules</b>: مكتبات من npm مثل <C>express</C> وتوجد في مجلد <C>node_modules</C>.
						</span>,
					]}
				/>
			</Section>

			<Section title='1️⃣ CommonJS (الطريقة القديمة والافتراضية)'>
				<P>
					تستخدم <C>require()</C> للاستيراد و <C>module.exports</C> للتصدير. التحميل يتم بشكل متزامن (synchronous) وقت التنفيذ.
				</P>
				<Code title='math.js'>{`
function add(a, b) {
  return a + b;
}
const PI = 3.14;

// تصدير أكثر من شيء
module.exports = { add, PI };

// أو بشكل مختصر
// exports.add = add;
`}</Code>
				<Code title='app.js'>{`
const { add, PI } = require('./math');   // local module
const fs = require('node:fs');           // core module
const express = require('express');      // third-party module

console.log(add(2, 3), PI);
`}</Code>
				<Note type='warn'>
					لا تكتب <C>exports = {'{...}'}</C> مباشرة؛ لأن <C>exports</C> مجرد مرجع إلى <C>module.exports</C>، وإعادة تعيينه تقطع الرابط.
					استخدم <C>module.exports = ...</C>.
				</Note>
			</Section>

			<Section title='2️⃣ ES Modules (المعيار الحديث)'>
				<P>
					نفس صيغة المتصفح: <C>import</C> / <C>export</C>. لتفعيلها إما أن تسمّي الملف بامتداد <C>.mjs</C> أو تضيف{' '}
					<C>{'"type": "module"'}</C> في <C>package.json</C>.
				</P>
				<Code lang='json' title='package.json'>{`
{
  "name": "my-app",
  "type": "module"
}
`}</Code>
				<Code title='math.js'>{`
export const PI = 3.14;
export function add(a, b) {
  return a + b;
}
export default function multiply(a, b) {
  return a * b;
}
`}</Code>
				<Code title='app.js'>{`
import multiply, { add, PI } from './math.js'; // ⚠️ الامتداد .js إجباري في ESM
import fs from 'node:fs/promises';

// Top-level await مسموح في ESM
const text = await fs.readFile('./notes.txt', 'utf8');

// Dynamic import: تحميل الملف عند الحاجة فقط
const { default: chalk } = await import('chalk');
`}</Code>
			</Section>

			<Section title='⚖️ مقارنة سريعة'>
				<Table
					head={['', 'CommonJS', 'ES Modules']}
					rows={[
						['الصيغة', <C key='a'>require / module.exports</C>, <C key='b'>import / export</C>],
						['التحميل', 'متزامن وقت التشغيل', 'غير متزامن ويُحلّل قبل التشغيل (static)'],
						['Tree Shaking', 'صعب', 'مدعوم'],
						['Top-level await', 'غير مدعوم', 'مدعوم'],
						[<C key='c'>__dirname</C>, 'متوفر', <span key='d'>غير متوفر، نستخدم <C>import.meta.dirname</C></span>],
						['الامتداد في المسار', 'اختياري', 'إجباري'],
					]}
				/>
			</Section>

			<Section title='📁 __dirname و __filename في ESM'>
				<Code>{`
// CommonJS
console.log(__dirname, __filename);

// ES Modules (النسخ الحديثة)
console.log(import.meta.dirname, import.meta.filename);

// الطريقة القديمة في ESM
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const __filename2 = fileURLToPath(import.meta.url);
const __dirname2 = path.dirname(__filename2);
`}</Code>
			</Section>

			<Section title='🔍 كيف يبحث Node عن الـ Module؟ (Module Resolution)'>
				<List
					ordered
					items={[
						<span key='1'>
							إذا كان Core Module مثل <C>fs</C> يُرجعه مباشرة.
						</span>,
						<span key='2'>
							إذا بدأ المسار بـ <C>./</C> أو <C>../</C> أو <C>/</C> يبحث عن الملف (و في CommonJS يجرب <C>.js</C>, <C>.json</C>,{' '}
							<C>index.js</C>).
						</span>,
						<span key='3'>
							غير ذلك يبحث في <C>node_modules</C> للمجلد الحالي ثم الأب ثم الأب... حتى الجذر.
						</span>,
						'الـ Module يُنفّذ مرة واحدة فقط ثم يُخزّن في الـ Cache؛ أي require ثانٍ يُرجع نفس النسخة (وهذا أساس نمط Singleton في Node).',
					]}
				/>
				<Note type='tip'>
					في أي مشروع جديد اختر ES Modules. استخدم CommonJS فقط إذا كنت تعمل على مشروع قديم أو مكتبة تحتاج دعمه.
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeModules;
