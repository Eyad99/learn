import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const NodeNpm = () => {
	return (
		<Lesson
			title='npm & package.json'
			subtitle='npm (Node Package Manager) هو أكبر مستودع مكتبات في العالم، وأداة سطر أوامر لتثبيت الحزم وإدارة إصداراتها وتشغيل السكربتات.'
		>
			<Section title='🚀 إنشاء مشروع جديد'>
				<Code lang='bash'>{`
mkdir my-api && cd my-api
npm init -y        # ينشئ package.json بالقيم الافتراضية
`}</Code>
				<Code lang='json' title='package.json'>{`
{
  "name": "my-api",
  "version": "1.0.0",
  "type": "module",
  "main": "src/index.js",
  "scripts": {
    "dev": "node --watch --env-file=.env src/index.js",
    "start": "node src/index.js",
    "test": "node --test"
  },
  "dependencies": {
    "express": "^5.1.0"
  },
  "devDependencies": {
    "eslint": "^9.0.0"
  },
  "engines": {
    "node": ">=22"
  }
}
`}</Code>
			</Section>

			<Section title='📥 تثبيت الحزم'>
				<Code lang='bash'>{`
npm install express          # dependency (تحتاجها في الإنتاج)
npm install -D nodemon       # devDependency (فقط وقت التطوير)
npm install -g pm2           # تثبيت عام على الجهاز (أداة CLI)
npm install                  # تثبيت كل الحزم الموجودة في package.json
npm ci                       # تثبيت نظيف ومطابق تمامًا للـ lock file (يُستخدم في CI)
npm uninstall express        # حذف حزمة
npm update                   # تحديث ضمن المدى المسموح في package.json
npm outdated                 # عرض الحزم القديمة
npm audit                    # فحص الثغرات الأمنية
npx create-next-app my-app   # تشغيل حزمة بدون تثبيتها
`}</Code>
			</Section>

			<Section title='🔢 Semantic Versioning (SemVer)'>
				<P>
					كل إصدار يتكون من <C>MAJOR.MINOR.PATCH</C> مثل <C>4.18.2</C>:
				</P>
				<Table
					head={['الجزء', 'متى يزيد؟', 'هل يكسر الكود؟']}
					rows={[
						['MAJOR', 'تغييرات جذرية (Breaking changes)', 'نعم غالبًا'],
						['MINOR', 'ميزات جديدة متوافقة', 'لا'],
						['PATCH', 'إصلاح أخطاء', 'لا'],
					]}
				/>
				<Table
					head={['الرمز', 'المعنى', 'مثال']}
					rows={[
						[<C key='1'>^4.18.2</C>, 'يسمح بتحديث MINOR و PATCH', '4.x.x'],
						[<C key='2'>~4.18.2</C>, 'يسمح بتحديث PATCH فقط', '4.18.x'],
						[<C key='3'>4.18.2</C>, 'إصدار ثابت تمامًا', '4.18.2'],
						[<span key='4'><C>*</C> / <C>latest</C></span>,'أي إصدار (خطر!)', '-'],
					]}
				/>
			</Section>

			<Section title='🔒 package-lock.json و node_modules'>
				<List
					items={[
						<span key='1'>
							<C>package-lock.json</C> يسجل الإصدار <b>الدقيق</b> لكل حزمة وكل حزمة فرعية، لضمان أن كل فريق العمل والسيرفر يثبتون نفس
							الشيء. <b>يجب رفعه على Git.</b>
						</span>,
						<span key='2'>
							<C>node_modules</C> يحتوي الحزم الفعلية، وهو ضخم جدًا؛ <b>لا يُرفع على Git</b> ويُضاف إلى <C>.gitignore</C>.
						</span>,
					]}
				/>
			</Section>

			<Section title='⚙️ npm scripts'>
				<Code lang='bash'>{`
npm run dev        # يشغل سكربت dev
npm start          # start و test لا تحتاج run
npm test

# Hooks تلقائية: pre<name> و post<name>
# "prebuild": "rm -rf dist"  -> يعمل تلقائيًا قبل "build"
`}</Code>
				<Note type='info'>
					بدائل لـ npm: <C>pnpm</C> (أسرع ويوفر المساحة عبر روابط مشتركة) و <C>yarn</C> و <C>bun</C>. الأوامر متشابهة جدًا.
				</Note>
			</Section>

			<Section title='📤 نشر حزمتك الخاصة على npm'>
				<Code lang='bash'>{`
npm login
npm version patch    # يرفع الإصدار 1.0.0 -> 1.0.1 وينشئ git tag
npm publish --access public
`}</Code>
				<Note type='tip'>
					استخدم حقل <C>files</C> في package.json أو ملف <C>.npmignore</C> لتحديد الملفات التي تُنشر فقط.
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeNpm;
