import { E, Examples, Lesson, List, Note, P, QA, Section, Table } from '@/components/CComponents/QuestionsList/Lesson';

export const AdjectivesAdverbs = () => (
	<Lesson title='Adjectives, Adverbs & Comparisons' subtitle='الصفات تصف الأسماء، والظروف تصف الأفعال. ونتعلم هنا المقارنة والتفضيل.'>
		<Section title='🎨 Adjective vs Adverb'>
			<Examples
				items={[
					{ en: 'She is a careful driver.', ar: 'صفة تصف الاسم driver' },
					{ en: 'She drives carefully.', ar: 'ظرف يصف الفعل drives (غالبًا صفة + ly)' },
					{ en: 'He is a good player. He plays well.', ar: 'شاذ: good → well' },
					{ en: 'fast → fast, hard → hard, late → late', ar: 'نفس الكلمة صفة وظرف' },
				]}
			/>
		</Section>

		<Section title='📈 المقارنة والتفضيل'>
			<Table
				head={['الصفة', 'Comparative (أفعل من)', 'Superlative (الأفعل)']}
				rows={[
					['مقطع واحد: small', <E key='1'>smaller than</E>, <E key='2'>the smallest</E>],
					['تنتهي بـ e: large', <E key='3'>larger</E>, <E key='4'>the largest</E>],
					['ساكن-علة-ساكن: big', <E key='5'>bigger</E>, <E key='6'>the biggest</E>],
					['تنتهي بـ y: easy', <E key='7'>easier</E>, <E key='8'>the easiest</E>],
					['مقطعان أو أكثر: expensive', <E key='9'>more expensive</E>, <E key='10'>the most expensive</E>],
					['شاذ: good / bad / far', <E key='11'>better / worse / farther</E>, <E key='12'>the best / the worst / the farthest</E>],
				]}
			/>
			<Examples
				items={[
					{ en: 'Python is easier than C++.', ar: 'بايثون أسهل من ++C' },
					{ en: 'This is the most important feature.', ar: 'هذه الميزة الأهم' },
					{ en: 'My laptop is as fast as yours.', ar: 'as ... as = مثل (مساواة)' },
					{ en: 'The more you practice, the better you get.', ar: 'كلما تدربت أكثر، أصبحت أفضل' },
				]}
			/>
			<Examples items={[{ en: 'more better', wrong: true }]} />
		</Section>

		<Section title='🔢 ترتيب الصفات المتعددة'>
			<P>
				<E>Opinion → Size → Age → Shape → Color → Origin → Material → Purpose + Noun</E>
			</P>
			<Examples items={[{ en: 'a beautiful small old round brown Italian wooden dining table' }, { en: 'a nice new black leather bag' }]} />
		</Section>

		<Section title='💬 -ed vs -ing'>
			<Examples
				items={[
					{ en: 'The movie was boring.', ar: '-ing: الشيء الذي يسبب الشعور' },
					{ en: 'I was bored.', ar: '-ed: الشخص الذي يشعر' },
				]}
			/>
		</Section>
	</Lesson>
);

export const Prepositions = () => (
	<Lesson title='Prepositions of Time & Place' subtitle='حروف الجر صغيرة لكنها من أصعب الأشياء. أهمها in, on, at.'>
		<Section title='⏰ الزمن: in / on / at'>
			<Table
				head={['الحرف', 'مع', 'أمثلة']}
				rows={[
					[<E key='1'>at</E>, 'وقت محدد (نقطة)', <E key='2'>at 5 o&apos;clock, at night, at noon, at the weekend (UK)</E>],
					[<E key='3'>on</E>, 'أيام وتواريخ', <E key='4'>on Monday, on 5th May, on my birthday</E>],
					[<E key='5'>in</E>, 'فترات أطول', <E key='6'>in May, in 2024, in summer, in the morning</E>],
				]}
			/>
			<Note type='tip'>تخيّل هرمًا: at (الأدق) ← on ← in (الأوسع).</Note>
		</Section>

		<Section title='📍 المكان: in / on / at'>
			<Table
				head={['الحرف', 'المعنى', 'أمثلة']}
				rows={[
					[<E key='1'>in</E>, 'داخل مكان مغلق أو منطقة', <E key='2'>in the room, in Damascus, in the box</E>],
					[<E key='3'>on</E>, 'على سطح', <E key='4'>on the table, on the wall, on the second floor</E>],
					[<E key='5'>at</E>, 'نقطة أو موقع محدد', <E key='6'>at the door, at the bus stop, at work, at home</E>],
				]}
			/>
		</Section>

		<Section title='🧭 حروف أخرى مهمة'>
			<Table
				head={['الحرف', 'المعنى', 'مثال']}
				rows={[
					[<E key='1'>under / above / over</E>, 'تحت / فوق', <E key='2'>The cat is under the bed.</E>],
					[<E key='3'>next to / beside</E>, 'بجانب', <E key='4'>Sit next to me.</E>],
					[<E key='5'>between</E>, 'بين (شيئين)', <E key='6'>between the bank and the shop</E>],
					[<E key='7'>in front of / behind</E>, 'أمام / خلف', <E key='8'>The car is behind the house.</E>],
					[<E key='9'>to / into / from</E>, 'إلى / إلى داخل / من', <E key='10'>I go to work. Get into the car.</E>],
					[<E key='11'>for / during / since / until</E>, 'لمدة / خلال / منذ / حتى', <E key='12'>for 2 hours, during the meeting, until 6</E>],
					[<E key='13'>by / with</E>, 'بواسطة / مع', <E key='14'>by bus, with my friend</E>],
				]}
			/>
			<Examples
				items={[
					{ en: 'I am good in English.', wrong: true },
					{ en: 'I am good at English.', ar: 'good at = جيد في' },
					{ en: 'It depends on you.', ar: 'depend on وليس depend of' },
					{ en: "I'm interested in design.", ar: '' },
				]}
			/>
		</Section>
	</Lesson>
);

export const QuestionsNegatives = () => (
	<Lesson title='Questions & Negatives' subtitle='كيف تسأل وكيف تنفي في كل الأزمنة. القاعدة: الفعل المساعد يتقدم على الفاعل.'>
		<Section title='❓ Yes / No questions'>
			<Table
				head={['الجملة', 'السؤال']}
				rows={[
					[<E key='1'>She is busy.</E>, <E key='2'>Is she busy?</E>],
					[<E key='3'>They can swim.</E>, <E key='4'>Can they swim?</E>],
					[<E key='5'>You like tea.</E>, <E key='6'>Do you like tea?</E>],
					[<E key='7'>He went home.</E>, <E key='8'>Did he go home?</E>],
					[<E key='9'>You have finished.</E>, <E key='10'>Have you finished?</E>],
				]}
			/>
		</Section>

		<Section title='🔎 Wh- questions'>
			<Table
				head={['الأداة', 'المعنى', 'مثال']}
				rows={[
					[<E key='1'>What</E>, 'ماذا / ما', <E key='2'>What do you do?</E>],
					[<E key='3'>Where</E>, 'أين', <E key='4'>Where do you live?</E>],
					[<E key='5'>When</E>, 'متى', <E key='6'>When does it start?</E>],
					[<E key='7'>Who</E>, 'من', <E key='8'>Who called you?</E>],
					[<E key='9'>Why</E>, 'لماذا', <E key='10'>Why are you late?</E>],
					[<E key='11'>How</E>, 'كيف', <E key='12'>How did you fix it?</E>],
					[<E key='13'>Which</E>, 'أي (من خيارات)', <E key='14'>Which one do you prefer?</E>],
					[<E key='15'>Whose</E>, 'لمن', <E key='16'>Whose bag is this?</E>],
					[<E key='17'>How much / many / long / often / old</E>, 'كم (كمية/عدد/مدة/تكرار/عمر)', <E key='18'>How long have you worked here?</E>],
				]}
			/>
			<P>
				الترتيب: <E>Wh- + auxiliary + subject + verb ...?</E>
			</P>
			<Note type='info'>
				عندما يكون السؤال عن الفاعل نفسه لا نستخدم do: <E>Who broke the build?</E> وليس <E>Who did break</E>.
			</Note>
		</Section>

		<Section title='➖ النفي'>
			<Examples
				items={[
					{ en: "I don't know. / She doesn't care. / We didn't go.", ar: 'do/does/did + not' },
					{ en: "He isn't here. / They weren't ready.", ar: 'be + not' },
					{ en: "I can't come. / You shouldn't worry.", ar: 'modal + not' },
					{ en: "I haven't seen it.", ar: 'have + not' },
				]}
			/>
			<Examples items={[{ en: "I don't know nothing.", wrong: true }, { en: "I don't know anything. / I know nothing.", ar: 'لا نفي مزدوج' }]} />
		</Section>

		<Section title='🏷️ Question tags'>
			<Examples
				items={[
					{ en: "It's hot today, isn't it?", ar: 'جملة مثبتة ← tag منفي' },
					{ en: "You don't smoke, do you?", ar: 'جملة منفية ← tag مثبت' },
					{ en: "She finished, didn't she?", ar: '' },
				]}
			/>
		</Section>
	</Lesson>
);

export const ModalVerbs = () => (
	<Lesson title='Modal Verbs' subtitle='الأفعال الناقصة تضيف معنى للفعل الأساسي: قدرة، إذن، احتمال، إلزام، نصيحة. بعدها دائمًا الفعل في أصله (بدون to وبدون s).'>
		<Section title='📋 الأفعال ومعانيها'>
			<Table
				head={['Modal', 'المعنى', 'مثال']}
				rows={[
					[<E key='1'>can</E>, 'قدرة / إذن', <E key='2'>I can speak English. Can I sit here?</E>],
					[<E key='3'>could</E>, 'قدرة في الماضي / طلب مهذب / احتمال', <E key='4'>Could you help me? I could swim at 5.</E>],
					[<E key='5'>may</E>, 'إذن رسمي / احتمال', <E key='6'>May I come in? It may rain.</E>],
					[<E key='7'>might</E>, 'احتمال أضعف', <E key='8'>I might be late.</E>],
					[<E key='9'>must</E>, 'إلزام قوي / استنتاج مؤكد', <E key='10'>You must wear a seatbelt. He must be tired.</E>],
					[<E key='11'>have to</E>, 'إلزام من الخارج (قانون، عمل)', <E key='12'>I have to work on Saturday.</E>],
					[<E key='13'>should</E>, 'نصيحة', <E key='14'>You should sleep more.</E>],
					[<E key='15'>would</E>, 'طلب مهذب / افتراض', <E key='16'>Would you like some tea?</E>],
					[<E key='17'>will / shall</E>, 'مستقبل / عرض', <E key='18'>Shall we start?</E>],
				]}
			/>
			<Examples items={[{ en: 'She can sings.', wrong: true }, { en: 'I must to go.', wrong: true }, { en: 'She can sing. I must go.', ar: '' }]} />
		</Section>

		<Section title='⚠️ نفي مختلف المعنى'>
			<Table
				head={['', 'المعنى']}
				rows={[
					[<E key='1'>You mustn&apos;t smoke here.</E>, 'ممنوع'],
					[<E key='2'>You don&apos;t have to come.</E>, 'ليس ضروريًا (لك الخيار)'],
				]}
			/>
		</Section>

		<Section title='🕰️ Modals في الماضي (modal + have + V3)'>
			<Examples
				items={[
					{ en: 'You should have told me.', ar: 'كان يجب أن تخبرني (ولم تفعل)' },
					{ en: 'He might have missed the bus.', ar: 'ربما فاته الباص' },
					{ en: 'She must have forgotten.', ar: 'لا بد أنها نسيت' },
					{ en: "I couldn't have done it without you.", ar: '' },
				]}
			/>
		</Section>
	</Lesson>
);

export const CountableQuantifiers = () => (
	<Lesson title='Countable, Uncountable & Quantifiers' subtitle='بعض الأسماء تُعد (apple) وبعضها لا يُعد (water). هذا يحدد الكلمات التي نستخدمها معها.'>
		<Section title='🍎 Countable vs 💧 Uncountable'>
			<Table
				head={['Countable (معدود)', 'Uncountable (غير معدود)']}
				rows={[
					['له مفرد وجمع: an apple / apples', 'لا جمع له ولا a/an: water, rice'],
					[<E key='1'>book, car, idea, job, bug</E>, <E key='2'>information, advice, money, music, software, news, furniture, homework</E>],
				]}
			/>
			<Examples
				items={[
					{ en: 'Can you give me some advices?', wrong: true },
					{ en: 'Can you give me some advice? / a piece of advice', ar: '' },
					{ en: 'The news is good.', ar: 'news مفرد رغم الـ s' },
				]}
			/>
		</Section>

		<Section title='📏 Quantifiers'>
			<Table
				head={['', 'Countable', 'Uncountable']}
				rows={[
					['كثير', <E key='1'>many, a lot of</E>, <E key='2'>much, a lot of</E>],
					['قليل (إيجابي: بعض)', <E key='3'>a few</E>, <E key='4'>a little</E>],
					['قليل جدًا (سلبي)', <E key='5'>few</E>, <E key='6'>little</E>],
					['بعض / أي', <E key='7'>some / any</E>, <E key='8'>some / any</E>],
					['كم؟', <E key='9'>How many?</E>, <E key='10'>How much?</E>],
				]}
			/>
			<Examples
				items={[
					{ en: 'How many tickets do you need?', ar: '' },
					{ en: "How much time do we have? — Not much.", ar: '' },
					{ en: "I have a few friends here.", ar: 'لدي بعض الأصدقاء (جيد)' },
					{ en: "He has few friends.", ar: 'لديه أصدقاء قليلون جدًا (سلبي)' },
					{ en: 'There is some milk. / Is there any milk? / There isn’t any milk.', ar: 'some في الإثبات، any في السؤال والنفي' },
				]}
			/>
			<Note type='tip'>
				<E>a lot of</E> تعمل مع النوعين وهي الأكثر طبيعية في الجمل المثبتة. <E>much</E> و <E>many</E> أكثر في الأسئلة والنفي.
			</Note>
		</Section>
	</Lesson>
);

export const Conditionals = () => (
	<Lesson title='Conditionals (If sentences)' subtitle='جمل الشرط: أربعة أنواع أساسية حسب مدى واقعية الشرط.'>
		<Section title='📋 الأنواع'>
			<Table
				head={['النوع', 'التكوين', 'المعنى', 'مثال']}
				rows={[
					['Zero', 'If + present, present', 'حقيقة دائمًا صحيحة', <E key='1'>If you heat ice, it melts.</E>],
					['First', 'If + present, will + verb', 'احتمال حقيقي في المستقبل', <E key='2'>If it rains, I will stay home.</E>],
					['Second', 'If + past, would + verb', 'خيالي / غير محتمل الآن', <E key='3'>If I had a million dollars, I would travel.</E>],
					['Third', 'If + had + V3, would have + V3', 'ماضٍ لم يحدث (ندم)', <E key='4'>If I had studied, I would have passed.</E>],
				]}
			/>
		</Section>

		<Section title='💡 ملاحظات مهمة'>
			<Examples
				items={[
					{ en: 'If I were you, I would accept the offer.', ar: 'في النوع الثاني نستخدم were مع كل الضمائر (أسلوب نصيحة)' },
					{ en: 'I will call you if I have time.', ar: 'يمكن تقديم جواب الشرط (بدون فاصلة)' },
					{ en: "Unless you hurry, you'll miss the train.", ar: 'unless = if not' },
					{ en: 'If I had taken that job, I would be rich now.', ar: 'Mixed: شرط ماضٍ ونتيجة حالية' },
				]}
			/>
			<Examples items={[{ en: 'If it will rain, I will stay home.', wrong: true }]} />
		</Section>

		<Section title='📝 تمرين'>
			<QA
				items={[
					{ q: 'If you ___ (press) this button, the machine starts.', a: <E>press (Zero)</E> },
					{ q: 'If she ___ (have) time, she would learn French.', a: <E>had (Second)</E> },
					{ q: 'If we had left earlier, we ___ (not miss) the flight.', a: <E>wouldn&apos;t have missed (Third)</E> },
				]}
			/>
		</Section>
	</Lesson>
);

export const PassiveVoice = () => (
	<Lesson title='Passive Voice' subtitle='المبني للمجهول: نركّز على الحدث أو المفعول به، وليس على من قام بالفعل.'>
		<Section title='🔁 Active → Passive'>
			<Examples
				items={[
					{ en: 'Active: The team built the app.', ar: 'المبني للمعلوم' },
					{ en: 'Passive: The app was built (by the team).', ar: 'المبني للمجهول: be + V3' },
				]}
			/>
		</Section>

		<Section title='📋 في كل الأزمنة'>
			<Table
				head={['الزمن', 'Passive']}
				rows={[
					['Present simple', <E key='1'>English is spoken here.</E>],
					['Present continuous', <E key='2'>The road is being repaired.</E>],
					['Past simple', <E key='3'>The email was sent yesterday.</E>],
					['Present perfect', <E key='4'>The bug has been fixed.</E>],
					['Future (will)', <E key='5'>The results will be announced tomorrow.</E>],
					['Modals', <E key='6'>The form must be signed.</E>],
				]}
			/>
		</Section>

		<Section title='🎯 متى نستخدمه؟'>
			<List
				items={[
					<span key='1'>الفاعل غير معروف: <E>My phone was stolen.</E></span>,
					<span key='2'>الفاعل غير مهم أو واضح: <E>The meeting has been cancelled.</E></span>,
					<span key='3'>الكتابة الرسمية والعلمية والتقنية: <E>The data is stored in an encrypted database.</E></span>,
				]}
			/>
			<Note type='tip'>في الكتابة اليومية والمراسلات، Active voice أوضح وأقصر غالبًا. استخدم Passive عندما يكون له سبب.</Note>
		</Section>
	</Lesson>
);

export const ReportedSpeech = () => (
	<Lesson title='Reported Speech' subtitle='الكلام المنقول: نقل ما قاله شخص آخر بدون علامات التنصيص، مع إرجاع الزمن خطوة للخلف غالبًا.'>
		<Section title='⏪ تغيير الأزمنة'>
			<Table
				head={['Direct (مباشر)', 'Reported (منقول)']}
				rows={[
					[<E key='1'>&quot;I am tired.&quot;</E>, <E key='2'>He said (that) he was tired.</E>],
					[<E key='3'>&quot;I work here.&quot;</E>, <E key='4'>She said she worked there.</E>],
					[<E key='5'>&quot;I finished.&quot;</E>, <E key='6'>He said he had finished.</E>],
					[<E key='7'>&quot;I will call.&quot;</E>, <E key='8'>She said she would call.</E>],
					[<E key='9'>&quot;I can help.&quot;</E>, <E key='10'>He said he could help.</E>],
				]}
			/>
			<P>
				وتتغير كلمات الزمان والمكان: <E>now → then, today → that day, tomorrow → the next day, here → there, this → that</E>.
			</P>
		</Section>

		<Section title='❓ الأسئلة والأوامر'>
			<Examples
				items={[
					{ en: '"Where do you live?" → She asked me where I lived.', ar: 'لا يوجد ترتيب سؤال في المنقول' },
					{ en: '"Are you ready?" → He asked if I was ready.', ar: 'if / whether للأسئلة yes/no' },
					{ en: '"Close the door." → She told me to close the door.', ar: 'الأمر → told + to' },
				]}
			/>
			<Note type='info'>
				<E>say</E> بدون مفعول: <E>He said that...</E>. <E>tell</E> مع شخص: <E>He told me that...</E>
			</Note>
		</Section>
	</Lesson>
);

export const RelativeClauses = () => (
	<Lesson title='Relative Clauses (who, which, that...)' subtitle='الأسماء الموصولة تربط جملتين وتعطي معلومات إضافية عن اسم.'>
		<Section title='🔗 الأدوات'>
			<Table
				head={['الأداة', 'تُستخدم مع', 'مثال']}
				rows={[
					[<E key='1'>who</E>, 'الأشخاص', <E key='2'>The developer who wrote this code left.</E>],
					[<E key='3'>which</E>, 'الأشياء', <E key='4'>The laptop which I bought is fast.</E>],
					[<E key='5'>that</E>, 'أشخاص أو أشياء (غير رسمي)', <E key='6'>The book that you gave me is great.</E>],
					[<E key='7'>whose</E>, 'الملكية', <E key='8'>The man whose car was stolen called the police.</E>],
					[<E key='9'>where</E>, 'المكان', <E key='10'>This is the café where we met.</E>],
					[<E key='11'>when</E>, 'الزمان', <E key='12'>I remember the day when I started coding.</E>],
				]}
			/>
		</Section>

		<Section title='📌 Defining vs Non-defining'>
			<Examples
				items={[
					{ en: 'The students who passed got a certificate.', ar: 'Defining: تحدد أي طلاب (بدون فواصل)' },
					{ en: 'My brother, who lives in Dubai, is an engineer.', ar: 'Non-defining: معلومة إضافية بين فواصل، ولا نستخدم that' },
					{ en: 'The movie (that) we watched was long.', ar: 'يمكن حذف الأداة إذا كانت مفعولًا به' },
				]}
			/>
		</Section>
	</Lesson>
);

export const GerundsInfinitives = () => (
	<Lesson title='Gerunds (-ing) & Infinitives (to + verb)' subtitle='بعض الأفعال يأتي بعدها فعل بصيغة ing، وبعضها بصيغة to، وبعضها الاثنان.'>
		<Section title='📋 القوائم الأساسية'>
			<Table
				head={['+ -ing', '+ to + verb']}
				rows={[
					[<E key='1'>enjoy, finish, avoid, mind, suggest, keep, practice, consider, miss</E>, <E key='2'>want, need, decide, hope, plan, promise, learn, agree, refuse, would like</E>],
					[<E key='3'>I enjoy reading.</E>, <E key='4'>I want to learn Go.</E>],
					[<E key='5'>She finished writing the report.</E>, <E key='6'>We decided to move.</E>],
				]}
			/>
		</Section>

		<Section title='📌 قواعد أخرى'>
			<Examples
				items={[
					{ en: 'Swimming is good exercise.', ar: '-ing كفاعل' },
					{ en: "I'm interested in learning Japanese.", ar: 'بعد حرف الجر دائمًا -ing' },
					{ en: 'I look forward to meeting you.', ar: 'to هنا حرف جر → -ing' },
					{ en: 'I came here to study.', ar: 'to للغرض (لكي)' },
					{ en: "It's easy to use.", ar: 'بعد الصفات غالبًا to' },
				]}
			/>
		</Section>

		<Section title='🔀 أفعال يتغير معناها'>
			<Examples
				items={[
					{ en: 'I stopped smoking.', ar: 'توقفت عن التدخين' },
					{ en: 'I stopped to smoke.', ar: 'توقفت (عن عمل آخر) لكي أدخن' },
					{ en: 'Remember to lock the door.', ar: 'تذكر أن تقفل (مستقبل)' },
					{ en: 'I remember locking the door.', ar: 'أتذكر أنني أقفلته (ماضٍ)' },
					{ en: 'like / love / start / begin + -ing or to', ar: 'بنفس المعنى تقريبًا' },
				]}
			/>
		</Section>
	</Lesson>
);

export const LinkingWords = () => (
	<Lesson title='Linking Words & Conjunctions' subtitle='أدوات الربط تجعل كلامك وكتابتك مترابطة وطبيعية بدل جمل قصيرة منفصلة.'>
		<Section title='🔗 حسب المعنى'>
			<Table
				head={['المعنى', 'الكلمات', 'مثال']}
				rows={[
					['إضافة', <E key='1'>and, also, too, in addition, moreover, as well as</E>, <E key='2'>She speaks English and French.</E>],
					['تناقض', <E key='3'>but, however, although, though, even though, while, despite</E>, <E key='4'>Although it was late, we kept working.</E>],
					['سبب', <E key='5'>because, since, as, because of, due to</E>, <E key='6'>I stayed home because I was sick.</E>],
					['نتيجة', <E key='7'>so, therefore, as a result, that&apos;s why</E>, <E key='8'>It was raining, so we took a taxi.</E>],
					['غرض', <E key='9'>to, in order to, so that</E>, <E key='10'>I saved money so that I could travel.</E>],
					['ترتيب', <E key='11'>first, then, next, after that, finally</E>, <E key='12'>First, install Node. Then, run the app.</E>],
					['مثال', <E key='13'>for example, for instance, such as, like</E>, <E key='14'>languages such as Go and Rust</E>],
					['شرط', <E key='15'>if, unless, as long as, in case</E>, <E key='16'>Take an umbrella in case it rains.</E>],
					['تلخيص', <E key='17'>in conclusion, overall, in short, to sum up</E>, <E key='18'>Overall, the project was a success.</E>],
				]}
			/>
		</Section>

		<Section title='⚠️ despite / although'>
			<Examples
				items={[
					{ en: 'Although it was raining, we went out.', ar: 'although + جملة كاملة' },
					{ en: 'Despite the rain, we went out.', ar: 'despite + اسم أو -ing' },
					{ en: 'Despite it was raining.', wrong: true },
				]}
			/>
			<Note type='tip'>
				<E>However</E> تأتي غالبًا في بداية جملة جديدة بعدها فاصلة: <E>The plan is good. However, it is expensive.</E>
			</Note>
		</Section>
	</Lesson>
);
