import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const MysqlAggregation = () => {
	return (
		<Lesson
			title='Aggregation: GROUP BY & HAVING'
			subtitle='الدوال التجميعية تحوّل عدة صفوف إلى قيمة واحدة (مجموع، متوسط، عدد). مع GROUP BY نحصل على تقارير وإحصائيات.'
		>
			<Section title='📊 الدوال التجميعية'>
				<Code lang='sql'>{`
SELECT
  COUNT(*)            AS total_products,  -- عدد الصفوف
  COUNT(category_id)  AS with_category,   -- عدد القيم غير NULL
  COUNT(DISTINCT category_id) AS categories,
  SUM(stock)          AS total_stock,
  AVG(price)          AS avg_price,
  MIN(price)          AS cheapest,
  MAX(price)          AS most_expensive
FROM products;
`}</Code>
				<Note type='info'>كل الدوال التجميعية تتجاهل قيم NULL ما عدا COUNT(*).</Note>
			</Section>

			<Section title='🗂️ GROUP BY'>
				<P>يقسم الصفوف إلى مجموعات حسب عمود (أو أكثر) ويطبق الدالة التجميعية على كل مجموعة.</P>
				<Code lang='sql'>{`
-- عدد العملاء في كل مدينة
SELECT city, COUNT(*) AS customers
FROM customers
GROUP BY city
ORDER BY customers DESC;

-- عدد المنتجات ومتوسط السعر لكل تصنيف
SELECT category_id, COUNT(*) AS products, ROUND(AVG(price), 2) AS avg_price
FROM products
GROUP BY category_id;

-- المبيعات الشهرية
SELECT DATE_FORMAT(o.created_at, '%Y-%m') AS month,
       SUM(oi.quantity * oi.unit_price)    AS revenue
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'paid'
GROUP BY month
ORDER BY month;
`}</Code>
				<Note type='warn'>
					كل عمود في <C>SELECT</C> يجب أن يكون إما في <C>GROUP BY</C> أو داخل دالة تجميعية. وضع <C>ONLY_FULL_GROUP_BY</C> (المفعل
					افتراضيًا) يرفض غير ذلك.
				</Note>
			</Section>

			<Section title='🎯 HAVING vs WHERE'>
				<Table
					head={['', 'WHERE', 'HAVING']}
					rows={[
						['متى يُطبق؟', 'قبل التجميع على الصفوف', 'بعد التجميع على المجموعات'],
						['يستخدم دوال تجميعية؟', 'لا', 'نعم'],
					]}
				/>
				<Code lang='sql'>{`
-- المدن التي فيها أكثر من عميل واحد، بدون حساب Dubai
SELECT city, COUNT(*) AS total
FROM customers
WHERE city <> 'Dubai'        -- فلترة الصفوف
GROUP BY city
HAVING COUNT(*) > 1;         -- فلترة المجموعات

-- العملاء الذين أنفقوا أكثر من 1000
SELECT o.customer_id, SUM(oi.quantity * oi.unit_price) AS spent
FROM orders o JOIN order_items oi ON oi.order_id = o.id
GROUP BY o.customer_id
HAVING spent > 1000;
`}</Code>
			</Section>

			<Section title='🧮 WITH ROLLUP و GROUP_CONCAT'>
				<Code lang='sql'>{`
-- مجموع فرعي + مجموع كلي
SELECT category_id, SUM(stock) FROM products GROUP BY category_id WITH ROLLUP;

-- دمج قيم المجموعة في نص واحد
SELECT city, GROUP_CONCAT(name ORDER BY name SEPARATOR ', ') AS people
FROM customers GROUP BY city;
-- Damascus | Ali, Lina
`}</Code>
			</Section>

			<Section title='🔢 ترتيب تنفيذ الاستعلام (مهم جدًا!)'>
				<P>نكتب الاستعلام بترتيب، لكن MySQL ينفذه منطقيًا بترتيب مختلف:</P>
				<List
					ordered
					items={[
						<span key='1'>
							<C>FROM</C> + <C>JOIN</C> — تحديد الجداول ودمجها
						</span>,
						<span key='2'>
							<C>WHERE</C> — فلترة الصفوف
						</span>,
						<span key='3'>
							<C>GROUP BY</C> — التجميع
						</span>,
						<span key='4'>
							<C>HAVING</C> — فلترة المجموعات
						</span>,
						<span key='5'>
							<C>SELECT</C> — اختيار الأعمدة وحساب الـ aliases
						</span>,
						<span key='6'>
							<C>DISTINCT</C>
						</span>,
						<span key='7'>
							<C>ORDER BY</C> — الترتيب
						</span>,
						<span key='8'>
							<C>LIMIT / OFFSET</C>
						</span>,
					]}
				/>
				<P>
					لهذا السبب لا يمكنك استخدام alias من SELECT داخل WHERE (لأنه لم يُحسب بعد)، لكن يمكنك استخدامه في ORDER BY (وMySQL يسمح به
					في HAVING أيضًا).
				</P>
			</Section>
		</Lesson>
	);
};

export default MysqlAggregation;
