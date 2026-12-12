import { useId } from 'react';
import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

function Venn({ left, right, both }: { left: boolean; right: boolean; both: boolean }) {
	const fill = 'fill-primary/70';
	const clipId = useId();
	return (
		<svg viewBox='0 0 120 70' className='h-16 w-28' aria-hidden>
			<defs>
				<clipPath id={clipId}>
					<circle cx='45' cy='35' r='28' />
				</clipPath>
			</defs>
			<circle cx='45' cy='35' r='28' className={left ? fill : 'fill-transparent'} />
			<circle cx='75' cy='35' r='28' className={right ? fill : 'fill-transparent'} />
			<circle cx='75' cy='35' r='28' clipPath={`url(#${clipId})`} className={both ? fill : 'fill-background'} />
			<circle cx='45' cy='35' r='28' className='fill-none stroke-foreground' strokeWidth='1.5' />
			<circle cx='75' cy='35' r='28' className='fill-none stroke-foreground' strokeWidth='1.5' />
		</svg>
	);
}

const MysqlJoins = () => {
	return (
		<Lesson
			title='JOINs — Combining Tables'
			subtitle='البيانات في القواعد العلائقية مقسمة على جداول. الـ JOIN يجمعها مرة أخرى في نتيجة واحدة بناءً على عمود مشترك.'
		>
			<Section title='🧪 بيانات المثال'>
				<Table
					head={['customers', 'orders']}
					rows={[
						['1 Ali', 'order 1 → customer 1'],
						['2 Sara', 'order 2 → customer 1'],
						['3 Omar (بدون طلبات)', 'order 3 → customer 2'],
						['', 'order 4 → customer NULL (طلب ضيف)'],
					]}
				/>
			</Section>

			<Section title='🟣 أنواع الـ JOIN'>
				<Table
					head={['النوع', 'الشكل', 'النتيجة']}
					rows={[
						[<C key='1'>INNER JOIN</C>, <Venn key='v1' left={false} right={false} both />, 'فقط الصفوف المتطابقة في الجدولين'],
						[<C key='2'>LEFT JOIN</C>, <Venn key='v2' left right={false} both />, 'كل صفوف اليسار + المتطابق من اليمين (أو NULL)'],
						[<C key='3'>RIGHT JOIN</C>, <Venn key='v3' left={false} right both />, 'كل صفوف اليمين + المتطابق من اليسار'],
						[<C key='4'>FULL OUTER JOIN</C>, <Venn key='v4' left right both />, 'الكل (غير مدعوم مباشرة في MySQL، نستخدم UNION)'],
					]}
				/>
			</Section>

			<Section title='1️⃣ INNER JOIN'>
				<Code lang='sql'>{`
SELECT c.name, o.id AS order_id, o.status
FROM customers AS c
INNER JOIN orders AS o ON o.customer_id = c.id;
-- Ali  1 | Ali  2 | Sara 3      (Omar والطلب 4 لا يظهران)
`}</Code>
			</Section>

			<Section title='2️⃣ LEFT JOIN'>
				<Code lang='sql'>{`
SELECT c.name, o.id AS order_id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id;
-- Ali 1 | Ali 2 | Sara 3 | Omar NULL

-- 🎯 العملاء الذين لم يطلبوا أبدًا (Anti-join)
SELECT c.*
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;

-- عدد طلبات كل عميل (حتى من لديه صفر)
SELECT c.name, COUNT(o.id) AS orders_count
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name;
`}</Code>
				<Note type='warn'>
					شرط على الجدول الأيمن في <C>WHERE</C> يحوّل LEFT JOIN إلى INNER JOIN فعليًا. ضع الشرط داخل <C>ON</C> إذا أردت الإبقاء على كل
					صفوف اليسار: <C>{"LEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'paid'"}</C>
				</Note>
			</Section>

			<Section title='3️⃣ RIGHT JOIN و FULL OUTER JOIN'>
				<Code lang='sql'>{`
SELECT c.name, o.id FROM customers c RIGHT JOIN orders o ON o.customer_id = c.id;
-- يظهر الطلب 4 مع name = NULL

-- FULL OUTER JOIN في MySQL
SELECT c.name, o.id FROM customers c LEFT JOIN  orders o ON o.customer_id = c.id
UNION
SELECT c.name, o.id FROM customers c RIGHT JOIN orders o ON o.customer_id = c.id;
`}</Code>
			</Section>

			<Section title='4️⃣ JOIN لعدة جداول'>
				<Code lang='sql'>{`
-- تفاصيل كل طلب: العميل، المنتج، التصنيف، والمبلغ
SELECT o.id            AS order_id,
       c.name          AS customer,
       p.name          AS product,
       cat.name        AS category,
       oi.quantity,
       oi.quantity * oi.unit_price AS line_total
FROM orders o
JOIN customers   c   ON c.id  = o.customer_id
JOIN order_items oi  ON oi.order_id = o.id
JOIN products    p   ON p.id  = oi.product_id
LEFT JOIN categories cat ON cat.id = p.category_id
ORDER BY o.id;
`}</Code>
			</Section>

			<Section title='5️⃣ SELF JOIN و CROSS JOIN'>
				<P>Self Join: ربط الجدول بنفسه، مثل الموظف ومديره في نفس جدول employees.</P>
				<Code lang='sql'>{`
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;

-- CROSS JOIN: كل صف مع كل صف (Cartesian product): 3 مقاسات × 4 ألوان = 12
SELECT s.size, col.color FROM sizes s CROSS JOIN colors col;
`}</Code>
				<Note type='tip'>
					استخدم دائمًا Aliases قصيرة (<C>c</C>, <C>o</C>) واكتب اسم الجدول قبل كل عمود في الاستعلامات متعددة الجداول لتجنب الغموض،
					وتأكد من وجود Index على أعمدة الـ JOIN (Foreign Keys تنشئه تلقائيًا في InnoDB).
				</Note>
			</Section>
		</Lesson>
	);
};

export default MysqlJoins;
