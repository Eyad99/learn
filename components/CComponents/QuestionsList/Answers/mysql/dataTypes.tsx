import { C, Code, Lesson, List, Note, Section, Table } from '../../Lesson';

const MysqlDataTypes = () => {
	return (
		<Lesson
			title='MySQL Data Types'
			subtitle='اختيار نوع البيانات الصحيح لكل عمود يؤثر على المساحة والأداء وصحة البيانات. هذا من أهم قرارات تصميم القاعدة.'
		>
			<Section title='🔢 الأرقام'>
				<Table
					head={['النوع', 'الحجم', 'المدى / الملاحظة']}
					rows={[
						[<C key='1'>TINYINT</C>, '1 byte', '-128 إلى 127 (أو 0-255 مع UNSIGNED)'],
						[<C key='2'>SMALLINT</C>, '2 bytes', '±32 ألف'],
						[<C key='3'>INT</C>, '4 bytes', '±2.1 مليار (0 إلى 4.2 مليار UNSIGNED)'],
						[<C key='4'>BIGINT</C>, '8 bytes', 'أرقام ضخمة جدًا (IDs في الأنظمة الكبيرة)'],
						[<C key='5'>DECIMAL(p,s)</C>, 'متغير', '✅ دقيق تمامًا: للأموال. DECIMAL(10,2) = 99999999.99'],
						[<C key='6'>FLOAT / DOUBLE</C>, '4 / 8 bytes', '❌ تقريبي: للقياسات العلمية وليس للمال'],
						[<C key='7'>BOOLEAN</C>, '1 byte', 'اسم بديل لـ TINYINT(1): القيم 0 و 1'],
					]}
				/>
				<Code lang='sql'>{`
SELECT 0.1 + 0.2 = 0.3;                                   -- 1 مع DECIMAL literals
SELECT CAST(0.1 AS DOUBLE) + CAST(0.2 AS DOUBLE) = 0.3;   -- 0 ❌ خطأ التقريب
`}</Code>
			</Section>

			<Section title='🔤 النصوص'>
				<Table
					head={['النوع', 'الوصف', 'متى؟']}
					rows={[
						[<C key='1'>CHAR(n)</C>, 'طول ثابت (يُكمل بمسافات)', 'قيم بطول ثابت: رموز الدول SY, US'],
						[<C key='2'>VARCHAR(n)</C>, 'طول متغير حتى n حرف', 'الأكثر استخدامًا: أسماء، إيميلات'],
						[<C key='3'>TEXT / MEDIUMTEXT / LONGTEXT</C>, 'نصوص طويلة (64KB / 16MB / 4GB)', 'مقالات، وصف'],
						[<C key='4'>ENUM(&apos;a&apos;,&apos;b&apos;)</C>, 'قيمة واحدة من قائمة ثابتة', 'status: pending, paid, shipped'],
						[<C key='5'>SET(...)</C>, 'عدة قيم من قائمة', 'نادر الاستخدام'],
						[<C key='6'>BLOB</C>, 'بيانات ثنائية', 'الأفضل تخزين الملفات خارج القاعدة (S3) وحفظ الرابط'],
					]}
				/>
			</Section>

			<Section title='📅 التاريخ والوقت'>
				<Table
					head={['النوع', 'الصيغة', 'ملاحظة']}
					rows={[
						[<C key='1'>DATE</C>, "'2025-03-15'", 'تاريخ فقط'],
						[<C key='2'>TIME</C>, "'14:30:00'", 'وقت فقط'],
						[<C key='3'>DATETIME</C>, "'2025-03-15 14:30:00'", 'لا يتأثر بالمنطقة الزمنية'],
						[<C key='4'>TIMESTAMP</C>, "'2025-03-15 14:30:00'", 'يُخزن بـ UTC ويحوّل حسب time_zone. مداه حتى 2038'],
						[<C key='5'>YEAR</C>, '2025', 'سنة'],
					]}
				/>
				<Code lang='sql'>{`
created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
`}</Code>
			</Section>

			<Section title='🧾 JSON'>
				<Code lang='sql'>{`
CREATE TABLE product_specs (
  product_id INT PRIMARY KEY,
  specs JSON
);

INSERT INTO product_specs VALUES (1, '{"color": "black", "ram": 16, "ports": ["usb-c", "hdmi"]}');

SELECT specs->>'$.color' AS color,            -- black (نص بدون علامات تنصيص)
       JSON_EXTRACT(specs, '$.ram') AS ram,   -- 16
       JSON_LENGTH(specs, '$.ports') AS ports
FROM product_specs
WHERE specs->>'$.color' = 'black';

UPDATE product_specs SET specs = JSON_SET(specs, '$.ram', 32) WHERE product_id = 1;
`}</Code>
				<Note type='warn'>
					JSON مفيد للبيانات المرنة، لكن لا تستخدمه بديلًا عن التصميم العلائقي؛ البحث والفهرسة والعلاقات أصعب بكثير.
				</Note>
			</Section>

			<Section title='✅ نصائح لاختيار النوع'>
				<List
					items={[
						'المال دائمًا DECIMAL، وليس FLOAT.',
						<span key='2'>
							استخدم <C>UNSIGNED</C> للأرقام التي لا تكون سالبة (id, stock).
						</span>,
						'اختر أصغر نوع يكفي: TINYINT للعمر، وليس BIGINT.',
						'VARCHAR بطول منطقي: email حتى 255، اسم حتى 100.',
						'أرقام الهواتف والرموز البريدية نصوص VARCHAR وليست أرقامًا (لأنها قد تبدأ بصفر أو +).',
						'خزّن الأوقات بـ UTC وحوّلها في التطبيق حسب المستخدم.',
					]}
				/>
			</Section>
		</Lesson>
	);
};

export default MysqlDataTypes;
