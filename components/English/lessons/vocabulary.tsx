import { E, Examples, Lesson, List, Note, P, Section, Table, WordGrid } from '@/components/CComponents/QuestionsList/Lesson';

export const EssentialWords = () => (
	<Lesson title='The Most Essential Words' subtitle='حوالي 1000 كلمة تغطي معظم الكلام اليومي. هذه البداية: أهم الأفعال والأسماء والصفات.'>
		<Section title='⚡ أهم الأفعال'>
			<WordGrid
				words={[
					['be', 'يكون'],
					['have', 'يملك'],
					['do', 'يفعل'],
					['say', 'يقول'],
					['go', 'يذهب'],
					['get', 'يحصل / يصبح'],
					['make', 'يصنع'],
					['know', 'يعرف'],
					['think', 'يفكر / يعتقد'],
					['take', 'يأخذ'],
					['see', 'يرى'],
					['come', 'يأتي'],
					['want', 'يريد'],
					['look', 'ينظر'],
					['use', 'يستخدم'],
					['find', 'يجد'],
					['give', 'يعطي'],
					['tell', 'يخبر'],
					['work', 'يعمل'],
					['call', 'يتصل / ينادي'],
					['try', 'يحاول'],
					['ask', 'يسأل'],
					['need', 'يحتاج'],
					['feel', 'يشعر'],
					['leave', 'يغادر / يترك'],
					['put', 'يضع'],
					['keep', 'يحتفظ / يستمر'],
					['help', 'يساعد'],
					['start', 'يبدأ'],
					['show', 'يُري / يعرض'],
					['learn', 'يتعلم'],
					['understand', 'يفهم'],
				]}
			/>
		</Section>

		<Section title='📦 أسماء شائعة'>
			<WordGrid
				words={[
					['time', 'وقت'],
					['person / people', 'شخص / ناس'],
					['year', 'سنة'],
					['day', 'يوم'],
					['thing', 'شيء'],
					['world', 'عالم'],
					['life', 'حياة'],
					['work', 'عمل'],
					['way', 'طريقة / طريق'],
					['problem', 'مشكلة'],
					['question', 'سؤال'],
					['place', 'مكان'],
					['job', 'وظيفة'],
					['money', 'مال'],
					['idea', 'فكرة'],
					['friend', 'صديق'],
				]}
			/>
		</Section>

		<Section title='🎨 صفات شائعة (مع أضدادها)'>
			<WordGrid
				words={[
					['good ↔ bad', 'جيد ↔ سيئ'],
					['big ↔ small', 'كبير ↔ صغير'],
					['new ↔ old', 'جديد ↔ قديم'],
					['easy ↔ difficult', 'سهل ↔ صعب'],
					['fast ↔ slow', 'سريع ↔ بطيء'],
					['cheap ↔ expensive', 'رخيص ↔ غالٍ'],
					['happy ↔ sad', 'سعيد ↔ حزين'],
					['hot ↔ cold', 'حار ↔ بارد'],
					['early ↔ late', 'مبكر ↔ متأخر'],
					['right ↔ wrong', 'صحيح ↔ خطأ'],
					['full ↔ empty', 'ممتلئ ↔ فارغ'],
					['strong ↔ weak', 'قوي ↔ ضعيف'],
				]}
			/>
			<Note type='tip'>احفظ الكلمة مع ضدها ومع جملة قصيرة: أسرع للحفظ وأسهل للاستخدام.</Note>
		</Section>
	</Lesson>
);

export const DailyLife = () => (
	<Lesson title='Daily Life Vocabulary' subtitle='كلمات تحتاجها كل يوم: العائلة، البيت، الطعام، الألوان، الجسم، والطقس.'>
		<Section title='👨‍👩‍👧 العائلة'>
			<WordGrid
				words={[
					['father / mother', 'أب / أم'],
					['parents', 'الوالدان'],
					['brother / sister', 'أخ / أخت'],
					['son / daughter', 'ابن / ابنة'],
					['husband / wife', 'زوج / زوجة'],
					['grandfather / grandmother', 'جد / جدة'],
					['uncle / aunt', 'عم أو خال / عمة أو خالة'],
					['cousin', 'ابن/ابنة العم أو الخال'],
				]}
			/>
		</Section>

		<Section title='🏠 البيت'>
			<WordGrid
				words={[
					['kitchen', 'مطبخ'],
					['bedroom', 'غرفة نوم'],
					['bathroom', 'حمام'],
					['living room', 'غرفة الجلوس'],
					['door / window', 'باب / نافذة'],
					['table / chair', 'طاولة / كرسي'],
					['bed', 'سرير'],
					['fridge', 'ثلاجة'],
				]}
			/>
		</Section>

		<Section title='🍽️ الطعام والشراب'>
			<WordGrid
				words={[
					['bread', 'خبز'],
					['rice', 'أرز'],
					['meat / chicken', 'لحم / دجاج'],
					['fish', 'سمك'],
					['vegetables', 'خضار'],
					['fruit', 'فواكه'],
					['water / juice', 'ماء / عصير'],
					['breakfast / lunch / dinner', 'فطور / غداء / عشاء'],
				]}
			/>
		</Section>

		<Section title='🌈 الألوان'>
			<WordGrid
				words={[
					['red', 'أحمر'],
					['blue', 'أزرق'],
					['green', 'أخضر'],
					['yellow', 'أصفر'],
					['black', 'أسود'],
					['white', 'أبيض'],
					['orange', 'برتقالي'],
					['grey / gray', 'رمادي'],
				]}
			/>
		</Section>

		<Section title='🧍 الجسم'>
			<WordGrid
				words={[
					['head', 'رأس'],
					['face', 'وجه'],
					['eye / ear', 'عين / أذن'],
					['nose / mouth', 'أنف / فم'],
					['hand / arm', 'يد / ذراع'],
					['leg / foot', 'ساق / قدم'],
					['back', 'ظهر'],
					['heart', 'قلب'],
				]}
			/>
		</Section>

		<Section title='⛅ الطقس'>
			<WordGrid
				words={[
					['sunny', 'مشمس'],
					['rainy', 'ممطر'],
					['cloudy', 'غائم'],
					['windy', 'عاصف'],
					['hot / warm', 'حار / دافئ'],
					['cold / cool', 'بارد / منعش'],
				]}
			/>
			<Examples items={[{ en: "What's the weather like today? — It's sunny and warm.", ar: 'كيف الطقس اليوم؟ — مشمس ودافئ' }]} />
		</Section>
	</Lesson>
);

const IRREGULAR: [string, string, string, string][] = [
	['be', 'was / were', 'been', 'يكون'],
	['become', 'became', 'become', 'يصبح'],
	['begin', 'began', 'begun', 'يبدأ'],
	['break', 'broke', 'broken', 'يكسر'],
	['bring', 'brought', 'brought', 'يُحضر'],
	['build', 'built', 'built', 'يبني'],
	['buy', 'bought', 'bought', 'يشتري'],
	['catch', 'caught', 'caught', 'يمسك'],
	['choose', 'chose', 'chosen', 'يختار'],
	['come', 'came', 'come', 'يأتي'],
	['cost', 'cost', 'cost', 'يكلّف'],
	['cut', 'cut', 'cut', 'يقطع'],
	['do', 'did', 'done', 'يفعل'],
	['draw', 'drew', 'drawn', 'يرسم'],
	['drink', 'drank', 'drunk', 'يشرب'],
	['drive', 'drove', 'driven', 'يقود'],
	['eat', 'ate', 'eaten', 'يأكل'],
	['fall', 'fell', 'fallen', 'يسقط'],
	['feel', 'felt', 'felt', 'يشعر'],
	['find', 'found', 'found', 'يجد'],
	['fly', 'flew', 'flown', 'يطير'],
	['forget', 'forgot', 'forgotten', 'ينسى'],
	['get', 'got', 'got / gotten', 'يحصل'],
	['give', 'gave', 'given', 'يعطي'],
	['go', 'went', 'gone', 'يذهب'],
	['grow', 'grew', 'grown', 'ينمو'],
	['have', 'had', 'had', 'يملك'],
	['hear', 'heard', 'heard', 'يسمع'],
	['hide', 'hid', 'hidden', 'يخفي'],
	['hold', 'held', 'held', 'يمسك'],
	['keep', 'kept', 'kept', 'يحتفظ'],
	['know', 'knew', 'known', 'يعرف'],
	['leave', 'left', 'left', 'يغادر'],
	['lose', 'lost', 'lost', 'يفقد / يخسر'],
	['make', 'made', 'made', 'يصنع'],
	['meet', 'met', 'met', 'يقابل'],
	['pay', 'paid', 'paid', 'يدفع'],
	['put', 'put', 'put', 'يضع'],
	['read', 'read', 'read', 'يقرأ (الماضي يُنطق red)'],
	['ride', 'rode', 'ridden', 'يركب'],
	['run', 'ran', 'run', 'يركض'],
	['say', 'said', 'said', 'يقول'],
	['see', 'saw', 'seen', 'يرى'],
	['sell', 'sold', 'sold', 'يبيع'],
	['send', 'sent', 'sent', 'يرسل'],
	['set', 'set', 'set', 'يضبط'],
	['sing', 'sang', 'sung', 'يغني'],
	['sit', 'sat', 'sat', 'يجلس'],
	['sleep', 'slept', 'slept', 'ينام'],
	['speak', 'spoke', 'spoken', 'يتكلم'],
	['spend', 'spent', 'spent', 'يقضي / ينفق'],
	['stand', 'stood', 'stood', 'يقف'],
	['swim', 'swam', 'swum', 'يسبح'],
	['take', 'took', 'taken', 'يأخذ'],
	['teach', 'taught', 'taught', 'يعلّم'],
	['tell', 'told', 'told', 'يخبر'],
	['think', 'thought', 'thought', 'يفكر'],
	['understand', 'understood', 'understood', 'يفهم'],
	['wake', 'woke', 'woken', 'يستيقظ'],
	['wear', 'wore', 'worn', 'يرتدي'],
	['win', 'won', 'won', 'يفوز'],
	['write', 'wrote', 'written', 'يكتب'],
];

export const IrregularVerbs = () => (
	<Lesson title='Irregular Verbs (V1 – V2 – V3)' subtitle='الأفعال الشاذة لا تأخذ ed في الماضي. V2 للماضي البسيط، و V3 (Past participle) للأزمنة التامة والمبني للمجهول.'>
		<Section title='📋 أهم الأفعال الشاذة'>
			<Table head={['V1 (Base)', 'V2 (Past)', 'V3 (Participle)', 'المعنى']} rows={IRREGULAR.map((row) => [...row])} />
		</Section>
		<Section title='🧠 طريقة ذكية للحفظ: مجموعات متشابهة'>
			<List
				items={[
					<span key='1'>الثلاثة متشابهة: <E>cut-cut-cut, put-put-put, cost-cost-cost</E></span>,
					<span key='2'>V2 = V3: <E>buy-bought-bought, think-thought-thought, teach-taught-taught</E></span>,
					<span key='3'>i → a → u: <E>sing-sang-sung, drink-drank-drunk, swim-swam-swum, begin-began-begun</E></span>,
					<span key='4'>V3 تنتهي بـ en: <E>take-took-taken, write-wrote-written, eat-ate-eaten</E></span>,
				]}
			/>
			<Note type='tip'>احفظ 5 أفعال يوميًا واكتب جملة في الماضي وجملة في Present perfect لكل فعل.</Note>
		</Section>
	</Lesson>
);

export const PhrasalVerbs = () => (
	<Lesson title='Phrasal Verbs' subtitle='فعل + حرف (up, out, off...) يعطي معنى جديدًا غالبًا لا يمكن تخمينه. يستخدمها المتحدثون الأصليون باستمرار.'>
		<Section title='📋 الأكثر استخدامًا'>
			<Table
				head={['Phrasal verb', 'المعنى', 'مثال']}
				rows={[
					[<E key='1'>get up</E>, 'يستيقظ / ينهض', <E key='2'>I get up at 7.</E>],
					[<E key='3'>wake up</E>, 'يستيقظ', <E key='4'>Wake up! It&apos;s late.</E>],
					[<E key='5'>turn on / off</E>, 'يشغّل / يطفئ', <E key='6'>Turn off the lights.</E>],
					[<E key='7'>look for</E>, 'يبحث عن', <E key='8'>I&apos;m looking for my keys.</E>],
					[<E key='9'>look after</E>, 'يعتني بـ', <E key='10'>She looks after her brother.</E>],
					[<E key='11'>find out</E>, 'يكتشف / يعرف', <E key='12'>I found out the cause of the bug.</E>],
					[<E key='13'>give up</E>, 'يستسلم / يتوقف عن', <E key='14'>Don&apos;t give up!</E>],
					[<E key='15'>set up</E>, 'يُعدّ / يجهّز', <E key='16'>Let&apos;s set up the project.</E>],
					[<E key='17'>carry on / go on</E>, 'يستمر', <E key='18'>Carry on, please.</E>],
					[<E key='19'>figure out</E>, 'يفهم / يجد حلًا', <E key='20'>I can&apos;t figure out this error.</E>],
					[<E key='21'>pick up</E>, 'يلتقط / يُقلّ شخصًا', <E key='22'>I&apos;ll pick you up at 8.</E>],
					[<E key='23'>put off</E>, 'يؤجّل', <E key='24'>We put off the meeting.</E>],
					[<E key='25'>run out of</E>, 'ينفد', <E key='26'>We ran out of coffee.</E>],
					[<E key='27'>come back</E>, 'يعود', <E key='28'>Come back soon.</E>],
					[<E key='29'>check in / out</E>, 'يسجل الوصول / المغادرة', <E key='30'>We checked in at the hotel.</E>],
					[<E key='31'>log in / log out</E>, 'يسجل الدخول / الخروج', <E key='32'>Log in with your email.</E>],
					[<E key='33'>sign up</E>, 'يُنشئ حسابًا / يشترك', <E key='34'>Sign up for free.</E>],
					[<E key='35'>break down</E>, 'يتعطل', <E key='36'>The server broke down.</E>],
					[<E key='37'>get along (with)</E>, 'يتفاهم مع', <E key='38'>I get along with my team.</E>],
					[<E key='39'>look forward to</E>, 'يتطلع إلى', <E key='40'>I look forward to hearing from you.</E>],
				]}
			/>
		</Section>
		<Section title='✂️ قابل للفصل أم لا؟'>
			<Examples
				items={[
					{ en: 'Turn off the TV. / Turn the TV off. / Turn it off.', ar: 'Separable: مع الضمير يجب الفصل' },
					{ en: 'Turn off it.', wrong: true },
					{ en: 'I look after my kids. (not: look my kids after)', ar: 'Inseparable' },
				]}
			/>
		</Section>
	</Lesson>
);

export const WordFormation = () => (
	<Lesson title='Word Formation: Prefixes & Suffixes' subtitle='بمعرفة البادئات واللواحق يمكنك فهم آلاف الكلمات الجديدة دون قاموس، وتكوين كلمات من كلمة واحدة.'>
		<Section title='⬅️ Prefixes (بادئات)'>
			<Table
				head={['البادئة', 'المعنى', 'أمثلة']}
				rows={[
					[<E key='1'>un-, in-, im-, dis-, ir-</E>, 'عكس / غير', <E key='2'>unhappy, incorrect, impossible, dislike, irregular</E>],
					[<E key='3'>re-</E>, 'مرة أخرى', <E key='4'>redo, rewrite, restart</E>],
					[<E key='5'>pre- / post-</E>, 'قبل / بعد', <E key='6'>preview, postpone</E>],
					[<E key='7'>over- / under-</E>, 'زيادة / نقص', <E key='8'>overload, underestimate</E>],
					[<E key='9'>mis-</E>, 'بشكل خاطئ', <E key='10'>misunderstand, misspell</E>],
					[<E key='11'>multi-, inter-, sub-, co-</E>, 'متعدد، بين، تحت، مع', <E key='12'>multiplayer, international, subfolder, co-worker</E>],
				]}
			/>
		</Section>
		<Section title='➡️ Suffixes (لواحق)'>
			<Table
				head={['اللاحقة', 'تكوّن', 'أمثلة']}
				rows={[
					[<E key='1'>-er, -or, -ist</E>, 'شخص (فاعل)', <E key='2'>developer, editor, designer, scientist</E>],
					[<E key='3'>-tion, -ment, -ness, -ity</E>, 'اسم', <E key='4'>information, development, happiness, security</E>],
					[<E key='5'>-ful / -less</E>, 'صفة: مليء بـ / بدون', <E key='6'>useful / useless, careful / careless</E>],
					[<E key='7'>-able, -ible</E>, 'صفة: قابل لـ', <E key='8'>readable, scalable, flexible</E>],
					[<E key='9'>-al, -ive, -ous</E>, 'صفة', <E key='10'>personal, creative, dangerous</E>],
					[<E key='11'>-ly</E>, 'ظرف', <E key='12'>quickly, easily</E>],
					[<E key='13'>-ize, -ify, -en</E>, 'فعل', <E key='14'>optimize, simplify, shorten</E>],
				]}
			/>
		</Section>
		<Section title='🌳 عائلة كلمة واحدة'>
			<Examples
				items={[
					{ en: 'create (v) → creation (n) → creative (adj) → creatively (adv) → creator (person)' },
					{ en: 'success (n) → succeed (v) → successful (adj) → successfully (adv) → unsuccessful' },
				]}
			/>
		</Section>
	</Lesson>
);

export const EverydayPhrases = () => (
	<Lesson title='Everyday Phrases & Conversation' subtitle='عبارات جاهزة للمواقف اليومية: التحية، التعارف، الطلبات المهذبة، والمحادثة.'>
		<Section title='👋 التحية والوداع'>
			<Examples
				items={[
					{ en: 'Hi! / Hello! / Good morning (afternoon, evening).', ar: 'مرحبًا / صباح الخير (مساء الخير)' },
					{ en: "How are you? — I'm fine, thanks. And you?", ar: 'كيف حالك؟ — بخير شكرًا، وأنت؟' },
					{ en: "How's it going? — Not bad!", ar: 'كيف الأمور؟ — ليست سيئة (غير رسمي)' },
					{ en: 'Nice to meet you. — Nice to meet you too.', ar: 'سررت بلقائك' },
					{ en: 'See you later! / Take care! / Have a nice day!', ar: 'أراك لاحقًا / اعتنِ بنفسك / يومًا سعيدًا' },
				]}
			/>
		</Section>

		<Section title='🙋 التعريف بنفسك'>
			<Examples
				items={[
					{ en: "My name is Ali. I'm from Syria.", ar: '' },
					{ en: "I'm a frontend developer. I work at a startup.", ar: '' },
					{ en: "I've been working as a developer for three years.", ar: '' },
					{ en: 'In my free time, I like reading and playing football.', ar: '' },
				]}
			/>
		</Section>

		<Section title='🙏 طلبات مهذبة'>
			<Examples
				items={[
					{ en: 'Could you help me, please?', ar: 'هل يمكنك مساعدتي من فضلك؟' },
					{ en: "Would you mind closing the window?", ar: 'هل تمانع إغلاق النافذة؟' },
					{ en: "I'd like a coffee, please.", ar: 'أود قهوة من فضلك (أفضل من I want)' },
					{ en: 'Can I ask you a question?', ar: '' },
					{ en: 'Excuse me, where is the station?', ar: 'لو سمحت، أين المحطة؟' },
				]}
			/>
		</Section>

		<Section title='🤔 عندما لا تفهم'>
			<Examples
				items={[
					{ en: 'Sorry, could you repeat that?', ar: 'عذرًا، هل يمكنك الإعادة؟' },
					{ en: 'Could you speak more slowly, please?', ar: '' },
					{ en: 'What does "deadline" mean?', ar: 'ماذا تعني كلمة...؟' },
					{ en: 'How do you say "مرحبا" in English?', ar: '' },
					{ en: 'Do you mean ...?', ar: 'هل تقصد...؟' },
				]}
			/>
		</Section>

		<Section title='💬 الرأي والموافقة'>
			<Table
				head={['الغرض', 'عبارات']}
				rows={[
					['إبداء الرأي', <E key='1'>I think... / In my opinion... / I believe...</E>],
					['الموافقة', <E key='2'>I agree. / Exactly! / That&apos;s a good point.</E>],
					['الاعتراض بلطف', <E key='3'>I see your point, but... / I&apos;m not sure about that.</E>],
					['الشكر', <E key='4'>Thanks a lot. / I really appreciate it. — You&apos;re welcome. / No problem.</E>],
					['الاعتذار', <E key='5'>I&apos;m sorry. / My apologies. — That&apos;s OK. / Don&apos;t worry.</E>],
				]}
			/>
		</Section>
	</Lesson>
);

export const ConfusingWords = () => (
	<Lesson title='Confusing Words & Common Mistakes' subtitle='كلمات متشابهة يخلط بينها المتعلمون، وأخطاء شائعة جدًا عند المتحدثين بالعربية.'>
		<Section title='🔀 كلمات متشابهة'>
			<Table
				head={['الكلمات', 'الفرق', 'مثال']}
				rows={[
					[<E key='1'>make / do</E>, 'make: إنتاج شيء — do: مهام وأنشطة', <E key='2'>make a decision, make coffee / do homework, do a favor</E>],
					[<E key='3'>say / tell</E>, 'tell يحتاج شخصًا بعده', <E key='4'>She said hello. She told me the truth.</E>],
					[<E key='5'>its / it&apos;s</E>, 'ملكية / it is', <E key='6'>It&apos;s a bug in its logic.</E>],
					[<E key='7'>your / you&apos;re</E>, 'ملكية / you are', <E key='8'>You&apos;re late for your meeting.</E>],
					[<E key='9'>their / there / they&apos;re</E>, 'ملكية / هناك / they are', <E key='10'>They&apos;re there with their kids.</E>],
					[<E key='11'>lose / loose</E>, 'يخسر / فضفاض', <E key='12'>Don&apos;t lose your keys. The shirt is loose.</E>],
					[<E key='13'>borrow / lend</E>, 'يستعير / يُعير', <E key='14'>Can I borrow your pen? Can you lend me your pen?</E>],
					[<E key='15'>bring / take</E>, 'يحضر (إلى هنا) / يأخذ (إلى هناك)', <E key='16'>Bring it here. Take it there.</E>],
					[<E key='17'>affect / effect</E>, 'فعل / اسم', <E key='18'>Stress affects sleep. It has an effect on sleep.</E>],
					[<E key='19'>then / than</E>, 'ثم / من (مقارنة)', <E key='20'>It&apos;s faster than before. Then we deploy.</E>],
				]}
			/>
		</Section>

		<Section title='🚫 أخطاء شائعة عند العرب'>
			<Examples
				items={[
					{ en: 'He go to work every day.', wrong: true },
					{ en: 'He goes to work every day.', ar: 'لا تنسَ s مع he/she/it' },
					{ en: 'I am agree.', wrong: true },
					{ en: 'I agree.', ar: 'agree فعل، لا يحتاج am' },
					{ en: 'The life is hard.', wrong: true },
					{ en: 'Life is hard.', ar: 'بدون the في الحديث العام' },
					{ en: 'I have 25 years.', wrong: true },
					{ en: 'I am 25 years old.', ar: 'العمر مع to be' },
					{ en: 'She is more taller than me.', wrong: true },
					{ en: 'She is taller than me.', ar: '' },
					{ en: 'I am study English.', wrong: true },
					{ en: "I study English. / I'm studying English.", ar: '' },
					{ en: 'Open the light.', wrong: true },
					{ en: 'Turn on the light.', ar: 'ترجمة حرفية من العربية' },
				]}
			/>
		</Section>
	</Lesson>
);

export const TechEnglish = () => (
	<Lesson title='English for Developers' subtitle='الإنجليزية التي تحتاجها في العمل التقني: الاجتماعات اليومية، الرسائل، مراجعة الكود، والمقابلات.'>
		<Section title='🧑‍💻 مفردات تقنية شائعة'>
			<WordGrid
				words={[
					['deadline', 'موعد التسليم'],
					['requirement', 'متطلب'],
					['feature', 'ميزة'],
					['bug / issue', 'خطأ / مشكلة'],
					['fix', 'يُصلح / إصلاح'],
					['deploy / release', 'ينشر / إصدار'],
					['estimate', 'يقدّر (الوقت)'],
					['priority', 'أولوية'],
					['blocker', 'عائق'],
					['workaround', 'حل مؤقت'],
					['refactor', 'يعيد هيكلة الكود'],
					['stakeholder', 'صاحب مصلحة'],
					['scalable', 'قابل للتوسع'],
					['maintainable', 'سهل الصيانة'],
					['trade-off', 'مفاضلة'],
					['edge case', 'حالة استثنائية'],
				]}
			/>
		</Section>

		<Section title='🕘 Daily stand-up'>
			<Examples
				items={[
					{ en: 'Yesterday I worked on the login page and fixed two bugs.', ar: 'ماذا فعلت أمس' },
					{ en: "Today I'm going to finish the API integration.", ar: 'ماذا ستفعل اليوم' },
					{ en: "I'm blocked by the missing design for the settings page.", ar: 'العوائق' },
					{ en: "I'll need some help from the backend team.", ar: '' },
				]}
			/>
		</Section>

		<Section title='✉️ رسائل العمل (Email / Slack)'>
			<Examples
				items={[
					{ en: 'Hi team, just a quick update on the release.', ar: 'بداية رسالة' },
					{ en: 'Could you please take a look at my PR when you have a moment?', ar: 'طلب مراجعة' },
					{ en: 'Sorry for the late reply.', ar: '' },
					{ en: 'Please let me know if you have any questions.', ar: 'ختام' },
					{ en: 'Thanks in advance! / Best regards,', ar: '' },
				]}
			/>
		</Section>

		<Section title='🔍 Code review'>
			<Examples
				items={[
					{ en: 'Nice work! Just a few small comments.', ar: '' },
					{ en: 'What do you think about extracting this into a separate function?', ar: 'اقتراح بلطف' },
					{ en: 'Nit: this variable name could be more descriptive.', ar: 'Nit = ملاحظة صغيرة غير مهمة' },
					{ en: "I'm not sure this handles the empty case. Could you add a test?", ar: '' },
					{ en: 'LGTM (Looks good to me) 👍', ar: 'موافقة' },
				]}
			/>
		</Section>

		<Section title='🎤 جمل للمقابلات'>
			<Examples
				items={[
					{ en: "I'm a frontend developer with three years of experience in React and TypeScript.", ar: '' },
					{ en: 'In my last project, I was responsible for improving performance.', ar: '' },
					{ en: 'One challenge I faced was ... and I solved it by ...', ar: '' },
					{ en: "That's a good question. Let me think about it for a second.", ar: 'لكسب وقت للتفكير' },
					{ en: "I'm not 100% sure, but I would approach it like this...", ar: 'عندما لا تعرف الإجابة كاملة' },
				]}
			/>
			<Note type='tip'>
				اقرأ التوثيق (Documentation) بالإنجليزية دائمًا، وشاهد المحاضرات التقنية بدون ترجمة: ستتحسن لغتك ومهاراتك معًا.
			</Note>
			<P>بالتوفيق! 🎉 أنهيت مسار الإنجليزية. راجع جدول الأزمنة وقائمة الأفعال الشاذة باستمرار.</P>
		</Section>
	</Lesson>
);
