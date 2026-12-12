import { C, Code, Lesson, Note, Section, Table } from '../../Lesson';

const ExpressRequestResponse = () => {
	return (
		<Lesson
			title='The Request & Response Objects'
			subtitle='كل handler يستقبل req (معلومات الطلب) و res (أدوات إرسال الرد). Express يضيف عليهما خصائص ودوال كثيرة فوق نسخة Node الأصلية.'
		>
			<Section title='📥 req: ماذا يمكنني أن أقرأ؟'>
				<Table
					head={['الخاصية', 'مثال', 'ملاحظة']}
					rows={[
						[<C key='1'>req.params</C>, '{ id: "42" }', 'من المسار /users/:id'],
						[<C key='2'>req.query</C>, '{ page: "2" }', 'من ?page=2'],
						[<C key='3'>req.body</C>, '{ name: "Ali" }', <span key='b'>يحتاج <C>express.json()</C> أو <C>urlencoded</C></span>],
						[<C key='4'>req.headers / req.get()</C>, "req.get('Authorization')", 'غير حساس لحالة الأحرف'],
						[<C key='5'>req.cookies</C>, '{ token: "..." }', <span key='c'>يحتاج <C>cookie-parser</C></span>],
						[<C key='6'>req.method</C>, "'POST'", ''],
						[<C key='7'>req.path / req.originalUrl</C>, "'/users' / '/api/users?x=1'", ''],
						[<C key='8'>req.ip</C>, "'::1'", <span key='i'>خلف proxy فعّل <C>app.set(&apos;trust proxy&apos;, 1)</C></span>],
						[<C key='9'>req.is(type)</C>, "req.is('json')", 'نوع المحتوى'],
						[<C key='10'>req.file / req.files</C>, '', 'مع multer لرفع الملفات'],
					]}
				/>
				<Code>{`
app.post('/api/users/:id/notes', (req, res) => {
  console.log(req.method, req.originalUrl);   // POST /api/users/5/notes?draft=true
  console.log(req.params.id);                 // '5'
  console.log(req.query.draft);               // 'true'  (نص وليس boolean!)
  console.log(req.body);                      // { text: 'hello' }
  console.log(req.get('content-type'));       // 'application/json'
  res.sendStatus(201);
});
`}</Code>
				<Note type='warn'>
					كل ما يأتي من params و query نصوص؛ حوّلها بنفسك (<C>Number()</C>) وتحقق منها. و <C>req.body</C> يكون <C>undefined</C> إذا نسيت{' '}
					<C>express.json()</C>.
				</Note>
			</Section>

			<Section title='📤 res: كيف أرد؟'>
				<Table
					head={['الدالة', 'الوظيفة']}
					rows={[
						[<C key='1'>res.json(obj)</C>, 'إرسال JSON مع Content-Type المناسب'],
						[<C key='2'>res.send(body)</C>, 'نص أو HTML أو Buffer'],
						[<C key='3'>res.status(code)</C>, 'تحديد الـ status code (قابلة للتسلسل)'],
						[<C key='4'>res.sendStatus(code)</C>, 'status فقط مع نص افتراضي'],
						[<C key='5'>res.set(header, value)</C>, 'تحديد header'],
						[<C key='6'>res.cookie(name, value, opts) / res.clearCookie()</C>, 'الكوكيز'],
						[<C key='7'>res.redirect([status], url)</C>, 'إعادة توجيه'],
						[<C key='8'>res.sendFile(path) / res.download(path)</C>, 'إرسال ملف / تنزيله'],
						[<C key='9'>res.render(view, data)</C>, 'عرض template (EJS, Pug)'],
						[<C key='10'>{'res.format({...})'}</C>, 'رد مختلف حسب Accept header'],
						[<C key='11'>res.locals</C>, 'بيانات مشتركة بين middleware للطلب الحالي'],
					]}
				/>
				<Code>{`
res.status(201).json({ id: 7, name: 'Laptop' });
res.status(204).end();                              // لا محتوى (بعد الحذف)
res.status(404).json({ error: 'Not found' });
res.set('Cache-Control', 'public, max-age=60').json(data);
res.cookie('theme', 'dark', { maxAge: 30 * 24 * 3600 * 1000, httpOnly: true });
res.redirect(301, '/new-url');
res.download('./reports/march.pdf', 'report.pdf');
`}</Code>
			</Section>

			<Section title='⚠️ خطأ شائع: إرسال الرد مرتين'>
				<Code>{`
app.get('/user/:id', async (req, res) => {
  const user = await findUser(req.params.id);
  if (!user) {
    res.status(404).json({ error: 'Not found' });  // ❌ نسينا return
  }
  res.json(user);   // 💥 Error: Cannot set headers after they are sent to the client
});

// ✅ الحل: return دائمًا عند الرد المبكر
if (!user) return res.status(404).json({ error: 'Not found' });
`}</Code>
				<Note type='tip'>
					كل طلب يجب أن ينتهي بإرسال رد واحد بالضبط. إذا لم ترسل أي رد ولم تستدع <C>next()</C> سيبقى الـ client ينتظر حتى انتهاء المهلة
					(timeout).
				</Note>
			</Section>
		</Lesson>
	);
};

export default ExpressRequestResponse;
