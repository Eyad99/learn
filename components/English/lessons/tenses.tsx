import { E, Examples, Lesson, List, Note, P, QA, Section, Table } from '@/components/CComponents/QuestionsList/Lesson';

export const PresentSimple = () => (
	<Lesson title='Present Simple' subtitle='المضارع البسيط: للعادات، الحقائق الثابتة، والأشياء التي تتكرر.'>
		<Section title='🧱 التكوين'>
			<Table
				head={['', 'I / you / we / they', 'he / she / it']}
				rows={[
					['➕ إثبات', <E key='1'>I work</E>, <E key='2'>She works</E>],
					['➖ نفي', <E key='3'>I don&apos;t work</E>, <E key='4'>She doesn&apos;t work</E>],
					['❓ سؤال', <E key='5'>Do you work?</E>, <E key='6'>Does she work?</E>],
				]}
			/>
			<P>قواعد إضافة s مع he/she/it:</P>
			<List
				items={[
					<span key='1'>أغلب الأفعال: <E>play → plays, read → reads</E></span>,
					<span key='2'>تنتهي بـ s, sh, ch, x, o: + es: <E>watch → watches, go → goes, do → does</E></span>,
					<span key='3'>ساكن + y: <E>study → studies</E> لكن <E>play → plays</E></span>,
					<span key='4'>شاذ: <E>have → has</E></span>,
				]}
			/>
		</Section>

		<Section title='🎯 متى نستخدمه؟'>
			<Examples
				items={[
					{ en: 'I drink coffee every morning.', ar: 'عادة' },
					{ en: 'Water boils at 100 degrees.', ar: 'حقيقة علمية' },
					{ en: 'She works for a tech company.', ar: 'حالة دائمة' },
					{ en: 'The train leaves at 6 p.m.', ar: 'جدول مواعيد ثابت' },
				]}
			/>
		</Section>

		<Section title='⏰ كلمات دالة (Signal words)'>
			<P>
				<E>always, usually, often, sometimes, rarely, never, every day/week, on Mondays, once a week</E>
			</P>
			<Note type='info'>
				ظروف التكرار تأتي قبل الفعل الأساسي وبعد to be: <E>I always wake up early</E> لكن <E>I am always late</E>.
			</Note>
		</Section>

		<Section title='📝 تمرين'>
			<QA
				items={[
					{ q: 'My brother ___ (watch) TV every night.', a: <E>watches</E> },
					{ q: '___ your mother ___ (speak) English?', a: <E>Does ... speak</E> },
					{ q: 'They ___ (not / like) spicy food.', a: <E>don&apos;t like</E> },
				]}
			/>
		</Section>
	</Lesson>
);

export const PresentContinuous = () => (
	<Lesson title='Present Continuous' subtitle='المضارع المستمر: لشيء يحدث الآن في هذه اللحظة، أو في هذه الفترة، أو خطة قريبة.'>
		<Section title='🧱 التكوين: am / is / are + verb-ing'>
			<Table
				head={['', 'مثال']}
				rows={[
					['➕', <E key='1'>I am working. She is coding. They are sleeping.</E>],
					['➖', <E key='2'>He isn&apos;t listening.</E>],
					['❓', <E key='3'>Are you coming?</E>],
				]}
			/>
			<List
				items={[
					<span key='1'>تنتهي بـ e: نحذفها <E>make → making</E></span>,
					<span key='2'>ساكن-علة-ساكن قصير: نضاعف الأخير <E>run → running, sit → sitting</E></span>,
					<span key='3'><E>lie → lying, die → dying</E></span>,
				]}
			/>
		</Section>

		<Section title='🎯 الاستخدامات'>
			<Examples
				items={[
					{ en: "I'm reading an article right now.", ar: 'الآن' },
					{ en: "She's learning Spanish this year.", ar: 'فترة مؤقتة حالية' },
					{ en: "We're meeting the client tomorrow.", ar: 'خطة مرتبة للمستقبل القريب' },
					{ en: 'Prices are increasing.', ar: 'شيء يتغير ويتطور' },
				]}
			/>
			<P>
				كلمات دالة: <E>now, right now, at the moment, today, this week, Look!, Listen!</E>
			</P>
		</Section>

		<Section title='⚖️ Simple vs Continuous'>
			<Examples
				items={[
					{ en: 'I work from home. (عادة دائمة)' },
					{ en: "I'm working from home this week. (مؤقت)" },
				]}
			/>
			<Note type='warn'>
				أفعال الحالة (Stative verbs) لا تأتي عادة بصيغة ing: <E>know, like, love, want, need, believe, understand, own</E>. نقول{' '}
				<E>I know</E> وليس <E>I am knowing</E>.
			</Note>
		</Section>
	</Lesson>
);

export const PastSimple = () => (
	<Lesson title='Past Simple' subtitle='الماضي البسيط: لحدث بدأ وانتهى في وقت محدد في الماضي.'>
		<Section title='🧱 التكوين'>
			<Table
				head={['', 'مثال']}
				rows={[
					['➕ (منتظم: +ed)', <E key='1'>I worked yesterday.</E>],
					['➕ (شاذ)', <E key='2'>She went to Paris last year.</E>],
					["➖ didn't + الفعل الأصلي", <E key='3'>I didn&apos;t go.</E>],
					['❓ Did + subject + الفعل الأصلي', <E key='4'>Did you see the email?</E>],
				]}
			/>
			<Examples items={[{ en: 'Did you went?', wrong: true }, { en: 'Did you go?', ar: 'بعد did الفعل يعود لأصله' }]} />
		</Section>

		<Section title='✍️ قواعد ed'>
			<List
				items={[
					<span key='1'><E>work → worked, play → played</E></span>,
					<span key='2'>تنتهي بـ e: <E>live → lived</E></span>,
					<span key='3'>ساكن + y: <E>study → studied</E></span>,
					<span key='4'>مضاعفة: <E>stop → stopped, plan → planned</E></span>,
				]}
			/>
			<Table
				head={['نطق ed', 'متى', 'أمثلة']}
				rows={[
					['/t/', 'بعد أصوات p, k, s, sh, ch, f', <E key='1'>helped, worked, washed</E>],
					['/d/', 'بعد باقي الأصوات', <E key='2'>played, called, lived</E>],
					['/ɪd/', 'بعد t أو d', <E key='3'>wanted, needed</E>],
				]}
			/>
			<P>الأفعال الشاذة يجب حفظها — شاهد درس Irregular Verbs في قسم الكلمات.</P>
		</Section>

		<Section title='⏰ كلمات دالة'>
			<P>
				<E>yesterday, last night/week/year, ago (two days ago), in 2020, when I was a child</E>
			</P>
			<Examples
				items={[
					{ en: 'I started this job three years ago.', ar: 'بدأت هذه الوظيفة قبل 3 سنوات' },
					{ en: 'We watched a movie last night.', ar: 'شاهدنا فيلمًا البارحة' },
				]}
			/>
			<Note type='info'>
				<E>used to</E> للعادات القديمة التي انتهت: <E>I used to play football every day.</E> (كنت ألعب...)
			</Note>
		</Section>
	</Lesson>
);

export const PastContinuous = () => (
	<Lesson title='Past Continuous' subtitle='الماضي المستمر: لحدث كان مستمرًا في لحظة معينة في الماضي، غالبًا عندما قاطعه حدث آخر.'>
		<Section title='🧱 was / were + verb-ing'>
			<Examples
				items={[
					{ en: 'At 8 p.m. I was having dinner.', ar: 'في الثامنة كنت أتناول العشاء' },
					{ en: 'They were playing when it started to rain.', ar: 'كانوا يلعبون عندما بدأ المطر' },
					{ en: "She wasn't listening.", ar: 'لم تكن تستمع' },
					{ en: 'What were you doing yesterday at 10?', ar: 'ماذا كنت تفعل أمس في العاشرة؟' },
				]}
			/>
		</Section>

		<Section title='🔗 when و while'>
			<Table
				head={['', 'الاستخدام', 'مثال']}
				rows={[
					[<E key='1'>when</E>, 'مع الحدث القصير (Past simple)', <E key='2'>I was cooking when the phone rang.</E>],
					[<E key='3'>while</E>, 'مع الحدث الطويل (Past continuous)', <E key='4'>While I was cooking, the phone rang.</E>],
					['حدثان متوازيان', 'كلاهما مستمر', <E key='5'>I was coding while she was reading.</E>],
				]}
			/>
			<Note type='tip'>تخيّل خطًا طويلًا (Past continuous) تقطعه نقطة (Past simple).</Note>
		</Section>
	</Lesson>
);

export const PresentPerfect = () => (
	<Lesson title='Present Perfect (& Perfect Continuous)' subtitle='المضارع التام: يربط الماضي بالحاضر. من أكثر الأزمنة إرباكًا للعرب لأنه لا يوجد مثله في العربية.'>
		<Section title='🧱 have / has + past participle (V3)'>
			<Examples
				items={[
					{ en: "I've finished the report.", ar: 'أنهيت التقرير (والنتيجة مهمة الآن)' },
					{ en: 'She has visited Japan twice.', ar: 'زارت اليابان مرتين (خبرة في حياتها)' },
					{ en: "They haven't arrived yet.", ar: 'لم يصلوا بعد' },
					{ en: 'Have you ever eaten sushi?', ar: 'هل سبق أن أكلت السوشي؟' },
				]}
			/>
		</Section>

		<Section title='🎯 متى نستخدمه؟'>
			<Table
				head={['الاستخدام', 'مثال']}
				rows={[
					['خبرة في الحياة (بدون وقت محدد)', <E key='1'>I have been to Turkey.</E>],
					['حدث ماضٍ نتيجته في الحاضر', <E key='2'>I&apos;ve lost my keys. (لا أستطيع الدخول الآن)</E>],
					['شيء بدأ في الماضي ومستمر حتى الآن', <E key='3'>I have lived here since 2019.</E>],
					['حدث للتو', <E key='4'>He has just left.</E>],
				]}
			/>
			<P>
				كلمات دالة: <E>ever, never, already, yet, just, since, for, so far, recently</E>
			</P>
			<List
				items={[
					<span key='1'><E>for</E> + مدة: <E>for two years, for a long time</E></span>,
					<span key='2'><E>since</E> + نقطة بداية: <E>since 2020, since Monday, since I was a child</E></span>,
				]}
			/>
		</Section>

		<Section title='⚖️ Present Perfect vs Past Simple'>
			<Table
				head={['Past Simple', 'Present Perfect']}
				rows={[
					['وقت محدد ومنتهٍ', 'وقت غير محدد أو مستمر حتى الآن'],
					[<E key='1'>I saw that movie last week.</E>, <E key='2'>I have seen that movie.</E>],
					[<E key='3'>I lived in Cairo for 5 years. (لم أعد هناك)</E>, <E key='4'>I have lived in Cairo for 5 years. (ما زلت هناك)</E>],
				]}
			/>
			<Examples items={[{ en: 'I have seen him yesterday.', wrong: true }, { en: 'I saw him yesterday.', ar: 'مع yesterday نستخدم الماضي البسيط' }]} />
		</Section>

		<Section title='⏳ Present Perfect Continuous'>
			<P>
				<E>have/has been + verb-ing</E>: للتركيز على مدة نشاط بدأ في الماضي ومستمر.
			</P>
			<Examples
				items={[
					{ en: "I've been learning English for six months.", ar: 'أتعلم الإنجليزية منذ ستة أشهر' },
					{ en: "She's tired because she has been working all day.", ar: '' },
					{ en: 'How long have you been waiting?', ar: 'منذ متى وأنت تنتظر؟' },
				]}
			/>
		</Section>
	</Lesson>
);

export const PastPerfect = () => (
	<Lesson title='Past Perfect' subtitle='الماضي التام: "الماضي قبل الماضي". نستخدمه لتوضيح أن حدثًا وقع قبل حدث آخر في الماضي.'>
		<Section title='🧱 had + past participle (V3)'>
			<Examples
				items={[
					{ en: 'When I arrived, the meeting had already started.', ar: 'عندما وصلت كان الاجتماع قد بدأ' },
					{ en: "I had never seen snow before I moved to Canada.", ar: 'لم أكن قد رأيت الثلج قبل انتقالي لكندا' },
					{ en: "She didn't come because she hadn't received the invitation.", ar: '' },
				]}
			/>
			<Note type='tip'>
				إذا كان الترتيب واضحًا (بـ before أو after) يمكن استخدام الماضي البسيط للحدثين. Past perfect ضروري عندما يكون الترتيب غير واضح.
			</Note>
		</Section>

		<Section title='⏳ Past Perfect Continuous'>
			<Examples
				items={[
					{ en: 'I had been waiting for an hour when the bus finally came.', ar: 'كنت أنتظر منذ ساعة عندما جاء الباص أخيرًا' },
				]}
			/>
		</Section>
	</Lesson>
);

export const Future = () => (
	<Lesson title='Talking About the Future' subtitle='لا يوجد زمن مستقبل واحد في الإنجليزية، بل عدة طرق حسب المعنى: قرار، خطة، توقع، أو موعد.'>
		<Section title='🔮 الطرق الرئيسية'>
			<Table
				head={['الصيغة', 'المعنى', 'مثال']}
				rows={[
					[<E key='1'>will + verb</E>, 'قرار لحظي، وعد، توقع، عرض مساعدة', <E key='2'>I&apos;ll help you. It will rain tomorrow.</E>],
					[<E key='3'>be going to + verb</E>, 'خطة ونية مسبقة، أو توقع بدليل واضح', <E key='4'>I&apos;m going to buy a laptop. Look at the clouds — it&apos;s going to rain.</E>],
					[<E key='5'>Present continuous</E>, 'ترتيبات مؤكدة (موعد مع أشخاص)', <E key='6'>I&apos;m meeting Sara at 5.</E>],
					[<E key='7'>Present simple</E>, 'جداول ومواعيد رسمية', <E key='8'>The flight leaves at 9:00.</E>],
				]}
			/>
		</Section>

		<Section title='⚖️ will vs going to'>
			<Examples
				items={[
					{ en: "A: We're out of milk. B: Oh, I'll buy some.", ar: 'قرار في نفس اللحظة → will' },
					{ en: "I'm going to buy milk after work.", ar: 'خطة قررتها مسبقًا → going to' },
				]}
			/>
			<P>
				النفي: <E>won&apos;t (will not)</E>، <E>I&apos;m not going to</E>. السؤال: <E>Will you...?</E>، <E>Are you going to...?</E>
			</P>
		</Section>

		<Section title='🚀 أزمنة مستقبل متقدمة'>
			<Examples
				items={[
					{ en: "This time tomorrow I'll be flying to London.", ar: 'Future continuous: سيكون مستمرًا في لحظة مستقبلية' },
					{ en: "By 2030, I will have finished my degree.", ar: 'Future perfect: سيكون قد انتهى قبل وقت معين' },
				]}
			/>
			<Note type='warn'>
				بعد <E>when, if, before, after, as soon as</E> في الحديث عن المستقبل نستخدم المضارع: <E>I&apos;ll call you when I arrive</E> وليس{' '}
				<E>when I will arrive</E>.
			</Note>
		</Section>
	</Lesson>
);

export const TensesSummary = () => (
	<Lesson title='All 12 Tenses — Summary Table' subtitle='جدول مرجعي لكل الأزمنة. كل زمن = وقت (ماضي/حاضر/مستقبل) + شكل (بسيط/مستمر/تام/تام مستمر).'>
		<Section title='📊 الجدول الكامل (الفعل work)'>
			<Table
				head={['', 'Past', 'Present', 'Future']}
				rows={[
					['Simple', <E key='1'>I worked</E>, <E key='2'>I work / she works</E>, <E key='3'>I will work</E>],
					['Continuous', <E key='4'>I was working</E>, <E key='5'>I am working</E>, <E key='6'>I will be working</E>],
					['Perfect', <E key='7'>I had worked</E>, <E key='8'>I have worked</E>, <E key='9'>I will have worked</E>],
					['Perfect Continuous', <E key='10'>I had been working</E>, <E key='11'>I have been working</E>, <E key='12'>I will have been working</E>],
				]}
			/>
		</Section>

		<Section title='🧠 المعنى بكلمة واحدة'>
			<Table
				head={['الشكل', 'الفكرة']}
				rows={[
					['Simple', 'حقيقة، عادة، حدث كامل'],
					['Continuous', 'مستمر في لحظة معينة (be + ing)'],
					['Perfect', 'قبل نقطة زمنية / مرتبط بها (have + V3)'],
					['Perfect Continuous', 'مدة نشاط مستمر حتى نقطة زمنية (have been + ing)'],
				]}
			/>
			<Note type='tip'>
				الأكثر استخدامًا في الحياة اليومية: Present simple، Present continuous، Past simple، Present perfect، و will / going to. أتقنها
				أولًا.
			</Note>
		</Section>

		<Section title='📝 اختبر نفسك'>
			<QA
				items={[
					{ q: 'I ___ (live) in this city since 2018.', a: <E>have lived / have been living</E> },
					{ q: 'Look! It ___ (snow).', a: <E>is snowing</E> },
					{ q: 'She ___ (call) me two hours ago.', a: <E>called</E> },
					{ q: 'When we got to the cinema, the film ___ (start).', a: <E>had started</E> },
					{ q: 'I think our team ___ (win) the match.', a: <E>will win</E> },
					{ q: 'He usually ___ (go) to work by bus.', a: <E>goes</E> },
				]}
			/>
		</Section>
	</Lesson>
);
