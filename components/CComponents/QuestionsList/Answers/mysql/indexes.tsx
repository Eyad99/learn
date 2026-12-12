import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const MysqlIndexes = () => {
	return (
		<Lesson
			title='Indexes & Query Performance'
			subtitle='الـ Index يشبه فهرس الكتاب: بدل قراءة كل الصفحات للبحث عن كلمة، تذهب مباشرة للصفحة الصحيحة. هو أهم أداة لتسريع الاستعلامات.'
		>
			<Section title='🌳 كيف يعمل الـ Index؟'>
				<P>
					بدون Index، يقرأ MySQL كل صفوف الجدول (<b>Full Table Scan</b>) ليجد ما يطابق الشرط. مع الـ Index (هيكل <b>B+Tree</b> مرتب)
					يصل للنتيجة في خطوات قليلة: البحث في مليون صف يحتاج تقريبًا 3-4 قفزات فقط بدل مليون مقارنة.
				</P>
				<List
					items={[
						<span key='1'>
							<b>Clustered Index</b>: في InnoDB الـ Primary Key هو نفسه ترتيب تخزين البيانات على القرص.
						</span>,
						<span key='2'>
							<b>Secondary Index</b>: أي Index آخر، يخزن قيمة العمود + الـ Primary Key ليعود للصف الكامل.
						</span>,
					]}
				/>
			</Section>

			<Section title='🛠️ إنشاء الـ Indexes'>
				<Code lang='sql'>{`
CREATE INDEX idx_customers_city ON customers (city);
CREATE UNIQUE INDEX uq_customers_email ON customers (email);
CREATE INDEX idx_orders_customer_date ON orders (customer_id, created_at);  -- Composite
CREATE FULLTEXT INDEX ft_products_name ON products (name);
CREATE INDEX idx_email_prefix ON customers (email(20));                    -- Prefix index

SHOW INDEX FROM orders;
DROP INDEX idx_customers_city ON customers;

-- البحث النصي باستخدام FULLTEXT
SELECT * FROM products WHERE MATCH(name) AGAINST('wireless mouse' IN NATURAL LANGUAGE MODE);
`}</Code>
			</Section>

			<Section title='📐 Composite Index وقاعدة Leftmost Prefix'>
				<P>
					الـ Index على <C>(customer_id, created_at)</C> مرتب أولًا حسب customer_id ثم created_at، مثل دليل الهاتف المرتب حسب اسم
					العائلة ثم الاسم الأول.
				</P>
				<Table
					head={['الاستعلام', 'يستخدم الـ Index؟']}
					rows={[
						[<C key='1'>WHERE customer_id = 5</C>, '✅ نعم'],
						[<C key='2'>WHERE customer_id = 5 AND created_at &gt; &apos;2025-01-01&apos;</C>, '✅ نعم بالكامل'],
						[<C key='3'>WHERE customer_id = 5 ORDER BY created_at</C>, '✅ نعم وبدون فرز إضافي'],
						[<C key='4'>WHERE created_at &gt; &apos;2025-01-01&apos;</C>, '❌ لا (تخطى العمود الأول)'],
					]}
				/>
				<Note type='tip'>
					ضع في البداية الأعمدة التي تُستخدم بالمساواة (=)، ثم أعمدة المدى (&gt;, BETWEEN) أو الترتيب.
				</Note>
			</Section>

			<Section title='🔬 EXPLAIN: كيف ينفذ MySQL الاستعلام؟'>
				<Code lang='sql'>{`
EXPLAIN SELECT * FROM orders WHERE customer_id = 5 ORDER BY created_at DESC;
EXPLAIN ANALYZE SELECT ...;   -- ينفذ الاستعلام فعليًا ويعرض الأوقات الحقيقية
`}</Code>
				<Table
					head={['العمود في EXPLAIN', 'ماذا تراقب؟']}
					rows={[
						[<C key='1'>type</C>, 'من الأفضل للأسوأ: const → eq_ref → ref → range → index → ALL (❌ full scan)'],
						[<C key='2'>key</C>, 'الـ Index الذي استخدمه فعلًا (NULL = لا شيء)'],
						[<C key='3'>rows</C>, 'عدد الصفوف المتوقع قراءتها (كلما قل كان أفضل)'],
						[<C key='4'>Extra</C>, 'Using index ✅ (covering) | Using filesort ⚠️ | Using temporary ⚠️'],
					]}
				/>
			</Section>

			<Section title='🚫 متى لا يُستخدم الـ Index؟'>
				<Code lang='sql'>{`
WHERE YEAR(created_at) = 2025          -- ❌ دالة على العمود
WHERE created_at >= '2025-01-01' AND created_at < '2026-01-01'  -- ✅

WHERE name LIKE '%phone'               -- ❌ wildcard في البداية
WHERE name LIKE 'phone%'               -- ✅

WHERE phone = 0991234567               -- ❌ مقارنة نص برقم (تحويل ضمني)
WHERE phone = '0991234567'             -- ✅

WHERE price + 10 > 100                 -- ❌ عملية حسابية على العمود
WHERE price > 90                       -- ✅
`}</Code>
			</Section>

			<Section title='⚖️ ثمن الـ Index'>
				<List
					items={[
						'كل Index يأخذ مساحة على القرص والذاكرة.',
						'كل INSERT / UPDATE / DELETE يجب أن يحدّث كل الـ Indexes، فتصبح الكتابة أبطأ.',
						'الأعمدة قليلة التنوع (مثل gender أو boolean) غالبًا لا تستفيد من Index منفرد.',
					]}
				/>
				<Note type='info'>
					<b>Covering Index</b>: إذا احتوى الـ Index كل الأعمدة التي يطلبها الاستعلام، يجيب MySQL من الـ Index مباشرة دون قراءة الجدول (
					<C>Using index</C>). مثلًا Index على <C>(customer_id, status)</C> يغطي{' '}
					<C>SELECT status FROM orders WHERE customer_id = 5</C>.
				</Note>
			</Section>

			<Section title='🏎️ نصائح أداء عامة'>
				<List
					items={[
						'فعّل slow_query_log لاكتشاف الاستعلامات البطيئة.',
						'تجنب SELECT * واطلب الأعمدة التي تحتاجها فقط.',
						'تجنب مشكلة N+1 في التطبيق: استعلام واحد مع JOIN أو IN بدل استعلام لكل صف.',
						'استخدم Keyset Pagination بدل OFFSET الكبير.',
						'استخدم Batch Insert لعدد كبير من الصفوف.',
						'Cache للنتائج المتكررة (Redis) بدل ضرب القاعدة كل مرة.',
						'اضبط innodb_buffer_pool_size (عادة 50-70% من ذاكرة السيرفر المخصص للقاعدة).',
						'مع نمو البيانات: Read Replicas للقراءة، ثم Partitioning أو Sharding.',
					]}
				/>
			</Section>
		</Lesson>
	);
};

export default MysqlIndexes;
