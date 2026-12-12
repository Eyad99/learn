import { C, Code, Lesson, QA, Section, Table } from '../../Lesson';

const ExpressInterview = () => {
	return (
		<Lesson title='Express 4 vs 5 & Interview Questions' subtitle='ما الذي تغير في Express 5، وأشهر أسئلة المقابلات عن Express مع إجابات مختصرة.'>
			<Section title='🆕 أهم التغييرات في Express 5'>
				<Table
					head={['Express 4', 'Express 5']}
					rows={[
						['أخطاء async تحتاج try/catch أو next(err)', 'Promises المرفوضة تذهب للـ error handler تلقائيًا'],
						[<C key='1'>app.get(&apos;*&apos;)</C>, <C key='2'>app.get(&apos;/*splat&apos;)</C>],
						[<C key='3'>/:id?</C>, <C key='4'>{'/{:id}'}</C>],
						[<C key='5'>req.param(&apos;x&apos;)</C>, 'محذوفة: استخدم req.params / req.query / req.body'],
						[<C key='6'>res.send(200)</C>, <C key='7'>res.sendStatus(200)</C>],
						[<C key='8'>res.redirect(url, 301)</C>, <C key='9'>res.redirect(301, url)</C>],
						[<span key='10'><C>req.body</C> = <C>{'{}'}</C> افتراضيًا</span>, <span key='11'><C>req.body</C> = undefined إذا لم يوجد body parser</span>],
						['Node 0.10+', 'Node 18+'],
					]}
				/>
				<Code lang='bash'>{`
npm install express@latest
npx @expressjs/codemod upgrade    # أداة تساعد بالترحيل تلقائيًا
`}</Code>
			</Section>

			<Section title='🎯 أسئلة المقابلات'>
				<QA
					items={[
						{
							q: 'ما الفرق بين Node.js و Express.js؟',
							a: 'Node.js بيئة تشغيل لـ JavaScript على السيرفر. Express مكتبة/Framework فوق Node يستخدم وحدة http ويضيف Routing و Middleware وأدوات للطلب والرد.',
						},
						{
							q: 'ما هو الـ Middleware؟',
							a: 'دالة (req, res, next) تنفذ بالترتيب لكل طلب. يمكنها تعديل الطلب أو الرد، إنهاء الطلب، أو تمرير التحكم بـ next().',
						},
						{
							q: 'كيف يعرف Express أن الـ middleware هو error handler؟',
							a: 'من عدد المعاملات: 4 معاملات (err, req, res, next). ويوضع بعد كل الـ routes.',
						},
						{ q: 'ما الفرق بين app.use و app.get؟', a: 'app.use يطابق أي method وأي مسار يبدأ بالبادئة (للـ middleware). app.get يطابق GET والمسار بالضبط.' },
						{ q: 'ما الفرق بين req.params و req.query و req.body؟', a: 'params من المسار /users/:id، query من ?key=value، body من جسم الطلب (يحتاج express.json).' },
						{ q: 'ما هو express.Router؟', a: 'تطبيق مصغّر له routes و middleware خاصة، يُستخدم لتقسيم المسارات إلى ملفات ويُركّب بـ app.use(prefix, router).' },
						{ q: 'ماذا يحدث إذا لم تستدع next() ولم ترسل ردًا؟', a: 'يبقى الطلب معلقًا حتى timeout عند الـ client.' },
						{ q: 'لماذا يظهر خطأ Cannot set headers after they are sent؟', a: 'لأن الكود أرسل ردين لنفس الطلب، غالبًا بسبب نسيان return بعد res.json في شرط مبكر.' },
						{ q: 'كيف تتعامل مع أخطاء async؟', a: 'في Express 5 تلقائيًا. في Express 4: try/catch مع next(err) أو wrapper asyncHandler أو مكتبة express-async-errors.' },
						{ q: 'ما هو CORS ولماذا نحتاجه؟', a: 'آلية في المتصفح تمنع الطلبات بين أصول مختلفة إلا إذا سمح السيرفر عبر headers. نستخدم مكتبة cors لتحديد الأصول المسموحة.' },
						{ q: 'كيف تؤمّن تطبيق Express؟', a: 'helmet، cors محدد، rate limit، validation، prepared statements، httpOnly cookies، التحقق من الصلاحيات والملكية، إخفاء الأخطاء، HTTPS.' },
						{ q: 'كيف ترفع الملفات في Express؟', a: 'بمكتبة multer مع حدود للحجم وفلترة للنوع، والأفضل تخزينها في S3 أو خدمة مشابهة.' },
						{ q: 'ما معنى أن Express unopinionated؟', a: 'لا يفرض هيكلة مشروع أو ORM أو أسلوب معين؛ أنت تختار. بعكس NestJS الذي يفرض بنية واضحة.' },
						{ q: 'ما هو app.locals و res.locals؟', a: 'app.locals بيانات متاحة طوال عمر التطبيق. res.locals بيانات خاصة بالطلب الحالي تتشاركها الـ middleware والـ views.' },
						{ q: 'كيف تختبر API مبني بـ Express؟', a: 'بفصل app عن listen ثم استخدام supertest لإرسال طلبات للـ app مباشرة مع Jest أو node:test.' },
						{ q: 'ما الفرق بين PUT و PATCH؟', a: 'PUT يستبدل المورد بالكامل، PATCH يعدّل حقولًا محددة فقط.' },
					]}
				/>
			</Section>
		</Lesson>
	);
};

export default ExpressInterview;
