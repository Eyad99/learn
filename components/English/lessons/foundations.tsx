import { E, Examples, Lesson, List, Note, P, QA, Section, Table, WordGrid } from '@/components/CComponents/QuestionsList/Lesson';

export const StartHere = () => (
	<Lesson
		title='Start Here: How to Learn English'
		subtitle='هذا المسار يأخذك من الصفر خطوة بخطوة: القواعد (Grammar) والكلمات (Vocabulary). الشرح بالعربية والأمثلة بالإنجليزية مع الترجمة.'
	>
		<Section title='🗺️ كيف صُمم المسار؟'>
			<Table
				head={['القسم', 'ماذا ستتعلم؟']}
				rows={[
					['Foundations — الأساسيات', 'الحروف والأصوات، أقسام الكلام، بناء الجملة، الأسماء والضمائر، فعل to be، الأرقام والوقت'],
					['Tenses — الأزمنة', 'كل الأزمنة من المضارع البسيط إلى الماضي التام والمستقبل، مع جدول مقارنة'],
					['Grammar — القواعد', 'الصفات، حروف الجر، الأسئلة، الأفعال المساعدة، الشرط، المبني للمجهول، الكلام المنقول...'],
					['Vocabulary — الكلمات', 'أهم الكلمات، الحياة اليومية، الأفعال الشاذة، Phrasal verbs، العبارات اليومية، إنجليزي المبرمجين'],
				]}
			/>
		</Section>

		<Section title='📅 خطة دراسة مقترحة'>
			<List
				ordered
				items={[
					'درس واحد يوميًا (20-30 دقيقة) أفضل من 5 دروس مرة في الأسبوع.',
					'اقرأ الأمثلة بصوت عالٍ، ثم اكتب 3 جمل خاصة بك على نفس القاعدة.',
					'احفظ 10 كلمات يوميًا مع جملة لكل كلمة (وليس الكلمة وحدها).',
					'راجع الدروس القديمة كل أسبوع (Spaced repetition) — تطبيق Anki ممتاز لهذا.',
					'استمع يوميًا: بودكاست، يوتيوب، أفلام بترجمة إنجليزية (وليس عربية).',
					'تحدث مبكرًا ولا تخف من الأخطاء: كلّم نفسك، سجّل صوتك، أو ابحث عن شريك محادثة.',
				]}
			/>
		</Section>

		<Section title='🎯 المهارات الأربع'>
			<WordGrid
				words={[
					['Listening', 'الاستماع'],
					['Speaking', 'التحدث'],
					['Reading', 'القراءة'],
					['Writing', 'الكتابة'],
				]}
			/>
			<Note type='tip'>
				القواعد هي الهيكل، والكلمات هي الطوب. تحتاج الاثنين معًا: لا تحفظ القواعد بدون أمثلة، ولا تحفظ الكلمات بدون جمل.
			</Note>
		</Section>

		<Section title='🧰 مصادر مفيدة'>
			<List
				items={[
					'قواميس: Cambridge Dictionary و Oxford Learner’s Dictionaries (مع النطق الصوتي).',
					'النطق: YouGlish لسماع أي كلمة في فيديوهات حقيقية.',
					'القراءة المتدرجة: Graded readers و BBC Learning English.',
					'الكتابة: اكتب يومياتك بالإنجليزية واستخدم أدوات التصحيح لمعرفة أخطائك.',
				]}
			/>
		</Section>
	</Lesson>
);

export const AlphabetSounds = () => (
	<Lesson title='The Alphabet & Sounds' subtitle='الإنجليزية فيها 26 حرفًا: 5 حروف علة (Vowels) و 21 حرفًا ساكنًا (Consonants). لكن النطق لا يطابق الكتابة دائمًا!'>
		<Section title='🔤 الحروف'>
			<P className='text-ltr text-left font-mono text-lg tracking-widest'>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</P>
			<P className='text-ltr text-left font-mono text-lg tracking-widest'>a b c d e f g h i j k l m n o p q r s t u v w x y z</P>
			<List
				items={[
					<span key='1'>
						<b>Vowels (حروف العلة):</b> <E>a, e, i, o, u</E> (وأحيانًا <E>y</E> كما في <E>my, happy</E>).
					</span>,
					<span key='2'>
						<b>Consonants (الحروف الساكنة):</b> باقي الحروف.
					</span>,
				]}
			/>
		</Section>

		<Section title='🔠 متى نستخدم الحرف الكبير (Capital letter)؟'>
			<List
				items={[
					'أول كلمة في الجملة.',
					<span key='2'>
						الضمير <E>I</E> دائمًا: <E>I am happy.</E>
					</span>,
					<span key='3'>
						أسماء الأشخاص والمدن والدول واللغات: <E>Ali, Damascus, Syria, English</E>.
					</span>,
					<span key='4'>
						الأيام والشهور: <E>Monday, January</E>.
					</span>,
				]}
			/>
		</Section>

		<Section title='🗣️ أصوات صعبة على العرب'>
			<Table
				head={['الصوت', 'أمثلة', 'نصيحة']}
				rows={[
					[<E key='1'>p vs b</E>, <E key='2'>park / bark, pen / Ben</E>, 'الـ p تخرج مع نفخة هواء، لا يوجد مثلها في العربية'],
					[<E key='3'>v vs f</E>, <E key='4'>very / ferry, van / fan</E>, 'الـ v مثل f لكن مع اهتزاز الحنجرة'],
					[<E key='5'>th (θ)</E>, <E key='6'>think, three, thank</E>, 'مثل حرف ث'],
					[<E key='7'>th (ð)</E>, <E key='8'>this, the, mother</E>, 'مثل حرف ذ'],
					[<E key='9'>ch / sh</E>, <E key='10'>chair (تش) / share (ش)</E>, ''],
					[<E key='11'>g</E>, <E key='12'>go (ج مصرية) / gym (ج)</E>, 'قبل e, i, y تُنطق غالبًا ج'],
				]}
			/>
		</Section>

		<Section title='🤫 حروف لا تُنطق (Silent letters)'>
			<WordGrid
				words={[
					['know', 'يعرف', 'k صامت'],
					['write', 'يكتب', 'w صامت'],
					['hour', 'ساعة', 'h صامت'],
					['listen', 'يستمع', 't صامت'],
					['island', 'جزيرة', 's صامت'],
					['climb', 'يتسلق', 'b صامت'],
					['night', 'ليل', 'gh صامت'],
					['Wednesday', 'الأربعاء', 'd صامت'],
				]}
			/>
			<Note type='tip'>
				لا تخمّن النطق من الكتابة. عند تعلم كلمة جديدة استمع لها في القاموس دائمًا.
			</Note>
		</Section>
	</Lesson>
);

export const PartsOfSpeech = () => (
	<Lesson title='Parts of Speech' subtitle='كل كلمة في الإنجليزية تنتمي إلى نوع (Part of speech). معرفة نوع الكلمة يساعدك على وضعها في المكان الصحيح في الجملة.'>
		<Section title='📚 الأنواع الثمانية (+ أدوات التعريف)'>
			<Table
				head={['النوع', 'المعنى', 'أمثلة']}
				rows={[
					['Noun', 'اسم: شخص، مكان، شيء، فكرة', <E key='1'>book, Ali, city, love</E>],
					['Pronoun', 'ضمير: بديل عن الاسم', <E key='2'>I, you, he, it, they</E>],
					['Verb', 'فعل: حدث أو حالة', <E key='3'>run, eat, be, think</E>],
					['Adjective', 'صفة: تصف الاسم', <E key='4'>big, happy, red</E>],
					['Adverb', 'ظرف: يصف الفعل أو الصفة', <E key='5'>quickly, very, always</E>],
					['Preposition', 'حرف جر: يوضح المكان أو الزمان أو العلاقة', <E key='6'>in, on, at, with</E>],
					['Conjunction', 'أداة ربط: تربط الكلمات والجمل', <E key='7'>and, but, because, or</E>],
					['Interjection', 'كلمة تعجب أو انفعال', <E key='8'>Wow! Oh! Oops!</E>],
					['Article / Determiner', 'أدوات التعريف والتنكير والمحددات', <E key='9'>a, an, the, this, my</E>],
				]}
			/>
		</Section>

		<Section title='🔍 لنحلل جملة'>
			<Examples items={[{ en: 'Wow, my little brother runs very fast in the park and he never stops!' }]} />
			<Table
				head={['الكلمة', 'النوع']}
				rows={[
					[<E key='1'>Wow</E>, 'Interjection'],
					[<E key='2'>my</E>, 'Determiner (possessive)'],
					[<E key='3'>little</E>, 'Adjective'],
					[<E key='4'>brother, park</E>, 'Noun'],
					[<E key='5'>runs, stops</E>, 'Verb'],
					[<E key='6'>very, fast, never</E>, 'Adverb'],
					[<E key='7'>in</E>, 'Preposition'],
					[<E key='8'>the</E>, 'Article'],
					[<E key='9'>and</E>, 'Conjunction'],
					[<E key='10'>he</E>, 'Pronoun'],
				]}
			/>
			<Note type='info'>
				نفس الكلمة قد تكون أكثر من نوع: <E>I drink water</E> (فعل) و <E>I need a drink</E> (اسم). المكان في الجملة يحدد النوع.
			</Note>
		</Section>
	</Lesson>
);

export const SentenceStructure = () => (
	<Lesson title='Sentence Structure & Word Order' subtitle='ترتيب الكلمات في الإنجليزية ثابت تقريبًا، بعكس العربية. القاعدة الذهبية: Subject + Verb + Object.'>
		<Section title='🧱 S + V + O'>
			<Table
				head={['Subject (الفاعل)', 'Verb (الفعل)', 'Object (المفعول به)']}
				rows={[
					[<E key='1'>I</E>, <E key='2'>love</E>, <E key='3'>coffee.</E>],
					[<E key='4'>Sara</E>, <E key='5'>writes</E>, <E key='6'>code.</E>],
					[<E key='7'>The children</E>, <E key='8'>are playing</E>, <E key='9'>football.</E>],
				]}
			/>
			<Note type='warn'>
				في العربية نبدأ بالفعل كثيرًا (ذهبَ علي)، لكن في الإنجليزية الفاعل يأتي أولًا دائمًا: <E>Ali went</E> وليس <E>Went Ali</E>.
			</Note>
		</Section>

		<Section title='📐 الترتيب الكامل'>
			<P>
				<E>Subject + Verb + Object + Place + Time</E>
			</P>
			<Examples
				items={[
					{ en: 'I study English at home every evening.', ar: 'أدرس الإنجليزية في البيت كل مساء.' },
					{ en: 'We met our friends in a café yesterday.', ar: 'قابلنا أصدقاءنا في مقهى أمس.' },
				]}
			/>
		</Section>

		<Section title='🎨 الصفة قبل الاسم'>
			<Examples
				items={[
					{ en: 'a red car', ar: 'سيارة حمراء (الصفة أولًا)' },
					{ en: 'a car red', wrong: true },
					{ en: 'a beautiful old house', ar: 'بيت قديم جميل' },
				]}
			/>
		</Section>

		<Section title='❗ كل جملة تحتاج فاعل وفعل'>
			<Examples
				items={[
					{ en: 'Is raining.', wrong: true },
					{ en: 'It is raining.', ar: 'إنها تمطر (نضع It كفاعل شكلي)' },
					{ en: 'He a doctor.', wrong: true },
					{ en: 'He is a doctor.', ar: 'هو طبيب (لا تنسَ فعل to be)' },
				]}
			/>
		</Section>

		<Section title='✏️ علامات الترقيم'>
			<Table
				head={['العلامة', 'الاستخدام']}
				rows={[
					['. Full stop', 'نهاية الجملة'],
					['? Question mark', 'نهاية السؤال'],
					['! Exclamation mark', 'التعجب'],
					[', Comma', 'الفصل بين أجزاء الجملة أو عناصر القائمة'],
					["' Apostrophe", <span key='a'>الاختصار <E>don&apos;t</E> والملكية <E>Ali&apos;s</E></span>],
				]}
			/>
		</Section>
	</Lesson>
);

export const NounsArticles = () => (
	<Lesson title='Nouns, Plurals & Articles (a / an / the)' subtitle='الأسماء وكيف نجمعها، ومتى نستخدم أدوات النكرة a/an وأداة التعريف the.'>
		<Section title='👥 الجمع (Plurals)'>
			<Table
				head={['القاعدة', 'مثال']}
				rows={[
					['أغلب الكلمات: + s', <E key='1'>book → books, car → cars</E>],
					['تنتهي بـ s, ss, sh, ch, x, o: + es', <E key='2'>bus → buses, box → boxes, watch → watches, potato → potatoes</E>],
					['ساكن + y: نحذف y ونضيف ies', <E key='3'>city → cities, baby → babies</E>],
					['حرف علة + y: + s', <E key='4'>day → days, key → keys</E>],
					['f / fe → ves', <E key='5'>knife → knives, leaf → leaves</E>],
				]}
			/>
			<P>جموع شاذة (Irregular) يجب حفظها:</P>
			<WordGrid
				words={[
					['man → men', 'رجل'],
					['woman → women', 'امرأة'],
					['child → children', 'طفل'],
					['person → people', 'شخص'],
					['tooth → teeth', 'سن'],
					['foot → feet', 'قدم'],
					['mouse → mice', 'فأر'],
					['fish → fish', 'سمك'],
				]}
			/>
		</Section>

		<Section title='🅰️ a / an (نكرة، مفرد، معدود)'>
			<List
				items={[
					<span key='1'>
						<E>a</E> قبل كلمة تبدأ <b>بصوت</b> ساكن: <E>a book, a university</E> (تُنطق يو).
					</span>,
					<span key='2'>
						<E>an</E> قبل كلمة تبدأ <b>بصوت</b> علة: <E>an apple, an hour</E> (h صامتة).
					</span>,
				]}
			/>
			<Examples
				items={[
					{ en: 'She is a teacher.', ar: 'هي معلمة (نستخدم a مع المهن)' },
					{ en: 'I want an orange.', ar: 'أريد برتقالة' },
				]}
			/>
		</Section>

		<Section title='🎯 the (معرفة)'>
			<List
				items={[
					<span key='1'>شيء ذُكر من قبل: <E>I bought a phone. The phone is great.</E></span>,
					<span key='2'>شيء واحد فريد: <E>the sun, the internet, the world</E></span>,
					<span key='3'>شيء معروف للمتحدث والسامع: <E>Close the door, please.</E></span>,
					<span key='4'>مع التفضيل: <E>the best, the biggest</E></span>,
				]}
			/>
		</Section>

		<Section title='🚫 بدون أداة (Zero article)'>
			<Examples
				items={[
					{ en: 'I love music.', ar: 'الحديث العام: لا نقول the music' },
					{ en: 'Dogs are friendly.', ar: 'الجمع العام' },
					{ en: 'She lives in Jordan and speaks Arabic.', ar: 'أغلب الدول واللغات بدون the' },
					{ en: 'I go to school by bus.', ar: '' },
				]}
			/>
			<Note type='warn'>
				خطأ شائع عند العرب: ترجمة "الـ" دائمًا إلى the. <E>Life is beautiful</E> وليس <E>The life is beautiful</E>.
			</Note>
		</Section>
	</Lesson>
);

export const Pronouns = () => (
	<Lesson title='Pronouns & Possessives' subtitle='الضمائر تُستخدم بدل الأسماء لتجنب التكرار. لكل ضمير عدة أشكال حسب موقعه في الجملة.'>
		<Section title='📋 جدول الضمائر الكامل'>
			<Table
				head={['Subject', 'Object', 'Possessive adj.', 'Possessive pron.', 'Reflexive']}
				rows={[
					['I', 'me', 'my', 'mine', 'myself'],
					['you', 'you', 'your', 'yours', 'yourself'],
					['he', 'him', 'his', 'his', 'himself'],
					['she', 'her', 'her', 'hers', 'herself'],
					['it', 'it', 'its', '—', 'itself'],
					['we', 'us', 'our', 'ours', 'ourselves'],
					['they', 'them', 'their', 'theirs', 'themselves'],
				]}
			/>
		</Section>

		<Section title='🔎 كيف أستخدم كل نوع؟'>
			<Examples
				items={[
					{ en: 'She helps me.', ar: 'Subject قبل الفعل، Object بعده' },
					{ en: 'This is my laptop.', ar: 'Possessive adjective: قبل الاسم' },
					{ en: 'This laptop is mine.', ar: 'Possessive pronoun: بدون اسم بعده' },
					{ en: 'He taught himself to code.', ar: 'Reflexive: الفاعل والمفعول نفس الشخص' },
				]}
			/>
		</Section>

		<Section title="🏷️ الملكية بـ 's">
			<Examples
				items={[
					{ en: "Ali's car", ar: 'سيارة علي' },
					{ en: "my parents' house", ar: 'بيت والديّ (جمع ينتهي بـ s: نضع الفاصلة فقط)' },
					{ en: "the children's toys", ar: 'ألعاب الأطفال (جمع شاذ)' },
					{ en: 'the name of the street', ar: 'مع الأشياء نستخدم of غالبًا' },
				]}
			/>
			<Note type='warn'>
				<E>its</E> = ملكية (<E>The cat ate its food</E>)، أما <E>it&apos;s</E> = <E>it is</E>.
			</Note>
		</Section>

		<Section title='👆 أسماء الإشارة'>
			<Table
				head={['', 'قريب', 'بعيد']}
				rows={[
					['مفرد', <E key='1'>this (هذا/هذه)</E>, <E key='2'>that (ذلك/تلك)</E>],
					['جمع', <E key='3'>these (هؤلاء)</E>, <E key='4'>those (أولئك)</E>],
				]}
			/>
		</Section>
	</Lesson>
);

export const VerbToBe = () => (
	<Lesson title='The Verb "To Be" & There is / There are' subtitle='أهم فعل في الإنجليزية: يعني "يكون". نستخدمه لوصف الأشخاص والأشياء والأماكن والمشاعر.'>
		<Section title='⏱️ المضارع والماضي'>
			<Table
				head={['الضمير', 'Present', 'Past']}
				rows={[
					['I', 'am', 'was'],
					['he / she / it', 'is', 'was'],
					['you / we / they', 'are', 'were'],
				]}
			/>
			<Examples
				items={[
					{ en: "I'm a developer.", ar: 'أنا مطوّر' },
					{ en: 'She is tired.', ar: 'هي متعبة' },
					{ en: 'They were at home yesterday.', ar: 'كانوا في البيت أمس' },
				]}
			/>
		</Section>

		<Section title='➖ النفي و ❓ السؤال'>
			<Table
				head={['', 'الصيغة', 'مثال']}
				rows={[
					['نفي', 'am/is/are + not', <E key='1'>He isn&apos;t (is not) here.</E>],
					['سؤال', 'Am/Is/Are + subject?', <E key='2'>Are you ready?</E>],
					['جواب قصير', "Yes, I am. / No, I'm not.", <E key='3'>Is it cold? — Yes, it is.</E>],
				]}
			/>
			<WordGrid
				words={[
					["I'm", 'I am'],
					["you're", 'you are'],
					["he's", 'he is'],
					["isn't", 'is not'],
					["aren't", 'are not'],
					["wasn't", 'was not'],
					["weren't", 'were not'],
					["it's", 'it is'],
				]}
			/>
		</Section>

		<Section title='📍 There is / There are (يوجد)'>
			<Examples
				items={[
					{ en: 'There is a bug in the code.', ar: 'يوجد خطأ في الكود (مفرد)' },
					{ en: 'There are three meetings today.', ar: 'يوجد ثلاثة اجتماعات اليوم (جمع)' },
					{ en: "There isn't any milk.", ar: 'لا يوجد حليب' },
					{ en: 'Is there a bank near here?', ar: 'هل يوجد بنك قريب من هنا؟' },
					{ en: 'There were many people at the party.', ar: 'كان هناك أناس كثيرون في الحفلة' },
				]}
			/>
		</Section>

		<Section title='📝 تمرين'>
			<QA
				items={[
					{ q: 'My friends ___ (be) happy yesterday.', a: <E>were</E> },
					{ q: '___ there a problem? (present)', a: <E>Is</E> },
					{ q: 'I ___ (not be) late today.', a: <E>am not (I&apos;m not)</E> },
				]}
			/>
		</Section>
	</Lesson>
);

export const HaveDo = () => (
	<Lesson title='Have, Do & Auxiliary Verbs' subtitle='have و do فعلان أساسيان، ويستخدمان أيضًا كأفعال مساعدة (Auxiliary verbs) لبناء الأسئلة والنفي والأزمنة.'>
		<Section title='🎒 have / has (يملك)'>
			<Table
				head={['الضمير', 'Present', 'Past']}
				rows={[
					['I / you / we / they', 'have', 'had'],
					['he / she / it', 'has', 'had'],
				]}
			/>
			<Examples
				items={[
					{ en: 'I have two brothers.', ar: 'لدي أخوان' },
					{ en: 'She has a new job.', ar: 'لديها وظيفة جديدة' },
					{ en: 'We had a meeting this morning.', ar: 'كان لدينا اجتماع هذا الصباح' },
					{ en: "I've got a headache.", ar: 'have got = have (أكثر في البريطانية)' },
				]}
			/>
			<P>
				ونستخدم have مع أفعال يومية كثيرة: <E>have breakfast, have a shower, have fun, have a break</E>.
			</P>
		</Section>

		<Section title='🛠️ do / does / did كفعل مساعد'>
			<P>في المضارع البسيط والماضي البسيط نحتاج do للأسئلة والنفي:</P>
			<Examples
				items={[
					{ en: 'Do you like coffee?', ar: 'هل تحب القهوة؟' },
					{ en: 'Does he work here?', ar: 'هل يعمل هنا؟ (he/she/it → does)' },
					{ en: "I don't understand.", ar: 'لا أفهم' },
					{ en: "She doesn't eat meat.", ar: 'هي لا تأكل اللحم (بعد does الفعل بدون s)' },
					{ en: 'Did you finish the task?', ar: 'هل أنهيت المهمة؟ (الماضي → did)' },
				]}
			/>
			<Examples items={[{ en: "She doesn't eats meat.", wrong: true }]} />
		</Section>

		<Section title='💪 do كفعل أساسي (يفعل)'>
			<Examples
				items={[
					{ en: 'I do my homework every day.', ar: 'أفعل واجبي كل يوم' },
					{ en: 'What do you do?', ar: 'ماذا تعمل؟ (سؤال عن المهنة)' },
				]}
			/>
		</Section>

		<Section title='🧩 الأفعال المساعدة باختصار'>
			<Table
				head={['المساعد', 'يُستخدم في']}
				rows={[
					[<E key='1'>be (am/is/are/was/were)</E>, 'الأزمنة المستمرة والمبني للمجهول'],
					[<E key='2'>do (do/does/did)</E>, 'أسئلة ونفي المضارع والماضي البسيط'],
					[<E key='3'>have (have/has/had)</E>, 'الأزمنة التامة (Perfect)'],
					[<E key='4'>will, can, must ...</E>, 'Modal verbs (درس خاص لاحقًا)'],
				]}
			/>
		</Section>
	</Lesson>
);

export const NumbersTime = () => (
	<Lesson title='Numbers, Days, Months, Dates & Time' subtitle='الأرقام والتواريخ والوقت تحتاجها في كل محادثة تقريبًا.'>
		<Section title='🔢 الأرقام الأساسية (Cardinal)'>
			<WordGrid
				words={[
					['1 one', ''],
					['2 two', ''],
					['3 three', ''],
					['11 eleven', ''],
					['12 twelve', ''],
					['13 thirteen', 'تنتهي بـ teen'],
					['20 twenty', 'تنتهي بـ ty'],
					['21 twenty-one', ''],
					['100 a hundred', ''],
					['1,000 a thousand', ''],
					['1,000,000 a million', ''],
					['350 three hundred and fifty', ''],
				]}
			/>
			<Note type='warn'>
				انتبه للفرق في النطق: <E>thirteen (13)</E> النبرة في الآخر، و <E>thirty (30)</E> النبرة في الأول.
			</Note>
		</Section>

		<Section title='🥇 الأرقام الترتيبية (Ordinal)'>
			<WordGrid
				words={[
					['1st first', 'الأول'],
					['2nd second', 'الثاني'],
					['3rd third', 'الثالث'],
					['4th fourth', 'الرابع'],
					['5th fifth', 'الخامس'],
					['12th twelfth', ''],
					['20th twentieth', ''],
					['21st twenty-first', ''],
				]}
			/>
		</Section>

		<Section title='📅 الأيام والشهور'>
			<WordGrid
				words={[
					['Monday', 'الإثنين'],
					['Tuesday', 'الثلاثاء'],
					['Wednesday', 'الأربعاء'],
					['Thursday', 'الخميس'],
					['Friday', 'الجمعة'],
					['Saturday', 'السبت'],
					['Sunday', 'الأحد'],
				]}
			/>
			<P className='text-ltr text-left'>
				January · February · March · April · May · June · July · August · September · October · November · December
			</P>
			<Examples
				items={[
					{ en: 'My birthday is on the 5th of May. / on May 5th.', ar: 'عيد ميلادي في 5 أيار' },
					{ en: 'I was born in 1998.', ar: 'وُلدت عام 1998 (تُقرأ nineteen ninety-eight)' },
				]}
			/>
		</Section>

		<Section title='🕒 قراءة الوقت'>
			<Table
				head={['الوقت', 'الطريقة 1', 'الطريقة 2']}
				rows={[
					['7:00', "seven o'clock", ''],
					['7:15', 'seven fifteen', 'a quarter past seven'],
					['7:30', 'seven thirty', 'half past seven'],
					['7:45', 'seven forty-five', 'a quarter to eight'],
					['7:10', 'seven ten', 'ten past seven'],
					['7:50', 'seven fifty', 'ten to eight'],
				]}
			/>
			<Examples
				items={[
					{ en: 'What time is it? — It’s half past three.', ar: 'كم الساعة؟ — الثالثة والنصف' },
					{ en: 'The meeting is at 10 a.m.', ar: 'a.m. = صباحًا، p.m. = بعد الظهر/مساءً' },
				]}
			/>
		</Section>
	</Lesson>
);
