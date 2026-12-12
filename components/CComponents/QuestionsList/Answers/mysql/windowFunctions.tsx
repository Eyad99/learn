import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const MysqlWindowFunctions = () => {
	return (
		<Lesson
			title='Window Functions'
			subtitle='دوال النوافذ (MySQL 8+) تحسب قيمًا عبر مجموعة من الصفوف المرتبطة بالصف الحالي، لكن بدون دمج الصفوف كما يفعل GROUP BY. مثالية للترتيب والمجاميع التراكمية والمقارنات.'
		>
			<Section title='🪟 الصيغة العامة'>
				<Code lang='sql'>{`
function_name(...) OVER (
  PARTITION BY column     -- تقسيم إلى مجموعات (اختياري)
  ORDER BY column         -- الترتيب داخل المجموعة
  ROWS BETWEEN ...        -- حدود النافذة (اختياري)
)
`}</Code>
				<P>الفرق: GROUP BY يُرجع صفًا لكل مجموعة، أما Window Function فتبقي كل الصفوف وتضيف عمودًا محسوبًا.</P>
			</Section>

			<Section title='🏅 دوال الترتيب'>
				<Code lang='sql'>{`
SELECT name, department, salary,
  ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS row_num,
  RANK()       OVER (PARTITION BY department ORDER BY salary DESC) AS rnk,
  DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dense_rnk,
  NTILE(4)     OVER (ORDER BY salary) AS quartile
FROM employees;
`}</Code>
				<Table
					head={['salary', 'ROW_NUMBER', 'RANK', 'DENSE_RANK']}
					rows={[
						['5000', '1', '1', '1'],
						['5000', '2', '1', '1'],
						['4000', '3', '3', '2'],
					]}
				/>
				<Code lang='sql'>{`
-- 🎯 سؤال مقابلات شهير: أعلى راتبين في كل قسم
WITH ranked AS (
  SELECT name, department, salary,
         DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS r
  FROM employees
)
SELECT * FROM ranked WHERE r <= 2;

-- ثاني أعلى راتب في الشركة
SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;
`}</Code>
			</Section>

			<Section title='➕ مجاميع تجميعية كنوافذ'>
				<Code lang='sql'>{`
SELECT name, department, salary,
  SUM(salary) OVER (PARTITION BY department)              AS dept_total,
  ROUND(AVG(salary) OVER (PARTITION BY department), 0)    AS dept_avg,
  ROUND(salary * 100 / SUM(salary) OVER (PARTITION BY department), 1) AS pct_of_dept
FROM employees;

-- مجموع تراكمي (Running total) للمبيعات اليومية
WITH daily AS (
  SELECT DATE(o.created_at) AS day, SUM(oi.quantity * oi.unit_price) AS revenue
  FROM orders o JOIN order_items oi ON oi.order_id = o.id
  GROUP BY day
)
SELECT day, revenue,
  SUM(revenue) OVER (ORDER BY day)                                   AS running_total,
  AVG(revenue) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS moving_avg_7d
FROM daily;
`}</Code>
			</Section>

			<Section title='↔️ LAG و LEAD و FIRST_VALUE'>
				<Code lang='sql'>{`
WITH monthly AS (
  SELECT DATE_FORMAT(created_at, '%Y-%m') AS month, COUNT(*) AS orders
  FROM orders GROUP BY month
)
SELECT month, orders,
  LAG(orders)  OVER (ORDER BY month) AS prev_month,
  LEAD(orders) OVER (ORDER BY month) AS next_month,
  orders - LAG(orders) OVER (ORDER BY month) AS growth,
  FIRST_VALUE(orders) OVER (ORDER BY month) AS first_month
FROM monthly;
`}</Code>
				<Note type='info'>
					يمكن تعريف النافذة مرة واحدة وإعادة استخدامها: <C>... OVER w FROM t WINDOW w AS (PARTITION BY department ORDER BY salary)</C>
				</Note>
			</Section>
		</Lesson>
	);
};

export default MysqlWindowFunctions;
