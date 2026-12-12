import { C, Code, Lesson, Note, Section, Table } from '../../Lesson';

const MysqlFiltering = () => {
	return (
		<Lesson
			title='Filtering & Sorting: WHERE, ORDER BY, LIMIT'
			subtitle='كيف تختار الصفوف التي تريدها بالضبط وترتبها وتقسمها لصفحات (Pagination).'
		>
			<Section title='⚖️ عوامل المقارنة'>
				<Table
					head={['العامل', 'المعنى', 'مثال']}
					rows={[
						[<C key='1'>= , != أو &lt;&gt;</C>, 'يساوي / لا يساوي', "city = 'Amman'"],
						[<C key='2'>&gt; &lt; &gt;= &lt;=</C>, 'أكبر / أصغر', 'price >= 100'],
						[<C key='3'>BETWEEN a AND b</C>, 'ضمن مدى (يشمل الطرفين)', 'price BETWEEN 20 AND 100'],
						[<C key='4'>IN (...)</C>, 'ضمن قائمة', "city IN ('Amman','Dubai')"],
						[<C key='5'>LIKE</C>, 'نمط نصي', "name LIKE 'Ga%'"],
						[<C key='6'>IS NULL / IS NOT NULL</C>, 'فارغ أو لا', 'city IS NULL'],
						[<C key='7'>AND, OR, NOT</C>, 'دمج الشروط', 'stock > 0 AND price < 50'],
					]}
				/>
			</Section>

			<Section title='🔎 أمثلة'>
				<Code lang='sql'>{`
SELECT * FROM products WHERE category_id = 1 AND price < 950;
SELECT * FROM customers WHERE city IN ('Damascus', 'Amman');
SELECT * FROM customers WHERE city NOT IN ('Dubai');
SELECT * FROM products WHERE price BETWEEN 20 AND 100;
SELECT * FROM orders WHERE created_at BETWEEN '2025-01-01' AND '2025-01-31 23:59:59';

-- الأقواس مهمة! AND تُنفذ قبل OR
SELECT * FROM products WHERE (category_id = 1 OR category_id = 2) AND stock > 0;
`}</Code>
			</Section>

			<Section title='🔤 LIKE والبحث النصي'>
				<Code lang='sql'>{`
SELECT * FROM customers WHERE name LIKE 'S%';       -- يبدأ بـ S
SELECT * FROM customers WHERE email LIKE '%@mail.com'; -- ينتهي بـ
SELECT * FROM products WHERE name LIKE '%cable%';   -- يحتوي (غير حساس للأحرف مع collation _ci)
SELECT * FROM customers WHERE name LIKE '_li';      -- _ = حرف واحد بالضبط: Ali
SELECT * FROM products WHERE name REGEXP '^(iPhone|Galaxy)';  -- Regex
`}</Code>
				<Note type='warn'>
					<C>{"LIKE '%word%'"}</C> لا يستطيع استخدام الـ Index ويقرأ كل الجدول. للبحث النصي في جداول كبيرة استخدم <C>FULLTEXT</C> index
					مع <C>MATCH ... AGAINST</C> أو محرك بحث مثل Elasticsearch / Meilisearch.
				</Note>
			</Section>

			<Section title='🕳️ التعامل مع NULL'>
				<Code lang='sql'>{`
SELECT * FROM customers WHERE city = NULL;    -- ❌ لا يُرجع شيئًا أبدًا!
SELECT * FROM customers WHERE city IS NULL;   -- ✅

-- NULL تعني "قيمة غير معروفة"، وأي مقارنة معها نتيجتها NULL (وليس true/false)
SELECT NULL = NULL;          -- NULL
SELECT NULL <=> NULL;        -- 1  (null-safe equal)
SELECT COALESCE(city, 'Unknown') FROM customers;  -- قيمة بديلة
`}</Code>
			</Section>

			<Section title='↕️ ORDER BY'>
				<Code lang='sql'>{`
SELECT name, price FROM products ORDER BY price;             -- تصاعدي ASC (افتراضي)
SELECT name, price FROM products ORDER BY price DESC;        -- تنازلي
SELECT * FROM products ORDER BY category_id ASC, price DESC; -- ترتيب متعدد
SELECT * FROM orders ORDER BY FIELD(status, 'pending', 'paid', 'shipped'); -- ترتيب مخصص
SELECT * FROM products ORDER BY RAND() LIMIT 1;              -- عشوائي (بطيء في الجداول الكبيرة)
`}</Code>
			</Section>

			<Section title='📄 LIMIT و Pagination'>
				<Code lang='sql'>{`
-- Offset pagination: الصفحة 3 بحجم 10
SELECT * FROM products ORDER BY id LIMIT 10 OFFSET 20;   -- أو LIMIT 20, 10

-- ✅ Keyset (Cursor) pagination: أسرع بكثير في الجداول الضخمة
SELECT * FROM products WHERE id > 120 ORDER BY id LIMIT 10;  -- 120 = آخر id في الصفحة السابقة
`}</Code>
				<Note type='info'>
					<C>OFFSET 1000000</C> يجعل MySQL يقرأ مليون صف ثم يرميها. لهذا تستخدم التطبيقات الكبيرة (Infinite scroll) الـ Keyset Pagination.
				</Note>
			</Section>
		</Lesson>
	);
};

export default MysqlFiltering;
