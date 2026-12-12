import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const MysqlSubqueries = () => {
	return (
		<Lesson
			title='Subqueries, CTEs & UNION'
			subtitle='الاستعلامات الفرعية تسمح باستخدام نتيجة استعلام داخل استعلام آخر. والـ CTE تجعلها أوضح وأسهل في القراءة.'
		>
			<Section title='1️⃣ Scalar Subquery (قيمة واحدة)'>
				<Code lang='sql'>{`
-- المنتجات الأغلى من متوسط السعر
SELECT name, price
FROM products
WHERE price > (SELECT AVG(price) FROM products);

-- كعمود
SELECT name, price, price - (SELECT AVG(price) FROM products) AS diff_from_avg
FROM products;
`}</Code>
			</Section>

			<Section title='2️⃣ IN و EXISTS'>
				<Code lang='sql'>{`
-- العملاء الذين لديهم طلبات مدفوعة
SELECT name FROM customers
WHERE id IN (SELECT customer_id FROM orders WHERE status = 'paid');

-- نفس النتيجة بـ EXISTS (يتوقف عند أول تطابق)
SELECT name FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.status = 'paid');

-- المنتجات التي لم تُبع أبدًا
SELECT name FROM products p
WHERE NOT EXISTS (SELECT 1 FROM order_items oi WHERE oi.product_id = p.id);
`}</Code>
				<Note type='warn'>
					احذر من <C>NOT IN</C> إذا كان الاستعلام الفرعي قد يرجع NULL: النتيجة ستكون فارغة دائمًا! استخدم <C>NOT EXISTS</C> بدلًا منه.
				</Note>
			</Section>

			<Section title='3️⃣ Correlated Subquery'>
				<P>استعلام فرعي يعتمد على الصف الحالي من الاستعلام الخارجي، فيُنفذ (منطقيًا) لكل صف.</P>
				<Code lang='sql'>{`
-- أغلى منتج في كل تصنيف
SELECT p.category_id, p.name, p.price
FROM products p
WHERE p.price = (
  SELECT MAX(p2.price) FROM products p2 WHERE p2.category_id = p.category_id
);
`}</Code>
			</Section>

			<Section title='4️⃣ Derived Table (Subquery في FROM)'>
				<Code lang='sql'>{`
SELECT AVG(order_total) AS avg_order_value
FROM (
  SELECT order_id, SUM(quantity * unit_price) AS order_total
  FROM order_items
  GROUP BY order_id
) AS totals;
`}</Code>
			</Section>

			<Section title='5️⃣ CTE — WITH'>
				<P>Common Table Expression: نعطي الاستعلام الفرعي اسمًا في البداية فيصبح الكود مقروءًا كخطوات.</P>
				<Code lang='sql'>{`
WITH order_totals AS (
  SELECT o.id, o.customer_id, SUM(oi.quantity * oi.unit_price) AS total
  FROM orders o
  JOIN order_items oi ON oi.order_id = o.id
  GROUP BY o.id, o.customer_id
),
customer_spend AS (
  SELECT customer_id, SUM(total) AS spent, COUNT(*) AS orders
  FROM order_totals
  GROUP BY customer_id
)
SELECT c.name, cs.spent, cs.orders
FROM customer_spend cs
JOIN customers c ON c.id = cs.customer_id
WHERE cs.spent > 500
ORDER BY cs.spent DESC;
`}</Code>
			</Section>

			<Section title='6️⃣ Recursive CTE'>
				<P>مثالي للبيانات الشجرية: الهيكل الإداري، التصنيفات المتداخلة، التعليقات والردود.</P>
				<Code lang='sql'>{`
-- كل الموظفين تحت المدير رقم 1 مع مستواهم
WITH RECURSIVE team AS (
  SELECT id, name, manager_id, 0 AS level
  FROM employees
  WHERE id = 1                              -- نقطة البداية (anchor)
  UNION ALL
  SELECT e.id, e.name, e.manager_id, t.level + 1
  FROM employees e
  JOIN team t ON e.manager_id = t.id        -- الخطوة المتكررة
)
SELECT CONCAT(REPEAT('  ', level), name) AS org_chart FROM team;

-- توليد أرقام من 1 إلى 10
WITH RECURSIVE nums AS (SELECT 1 AS n UNION ALL SELECT n + 1 FROM nums WHERE n < 10)
SELECT n FROM nums;
`}</Code>
			</Section>

			<Section title='7️⃣ UNION و UNION ALL'>
				<Code lang='sql'>{`
-- دمج نتائج استعلامين (نفس عدد الأعمدة وأنواع متوافقة)
SELECT email, 'customer' AS type FROM customers
UNION ALL
SELECT email, 'employee' FROM employees;
`}</Code>
				<Table
					head={['', 'UNION', 'UNION ALL']}
					rows={[
						['التكرار', 'يحذف الصفوف المكررة', 'يبقي كل الصفوف'],
						['الأداء', 'أبطأ (يحتاج فرز)', '✅ أسرع'],
					]}
				/>
				<P>
					MySQL 8 يدعم أيضًا <C>INTERSECT</C> و <C>EXCEPT</C> (منذ 8.0.31).
				</P>
			</Section>
		</Lesson>
	);
};

export default MysqlSubqueries;
