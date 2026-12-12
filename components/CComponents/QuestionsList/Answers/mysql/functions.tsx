import { C, Code, Lesson, Note, Section } from '../../Lesson';

const MysqlFunctions = () => {
	return (
		<Lesson
			title='Built-in Functions & CASE'
			subtitle='MySQL يحتوي مئات الدوال الجاهزة للتعامل مع النصوص والأرقام والتواريخ، بالإضافة إلى CASE لكتابة منطق شرطي داخل الاستعلام.'
		>
			<Section title='🔤 دوال النصوص'>
				<Code lang='sql'>{`
SELECT
  UPPER(name), LOWER(email),
  LENGTH('مرحبا')        AS bytes,       -- 10 (bytes)
  CHAR_LENGTH('مرحبا')   AS chars,       -- 5 (أحرف) ✅
  CONCAT(name, ' <', email, '>')        AS contact,
  CONCAT_WS(', ', city, 'Earth')        AS address,   -- with separator
  SUBSTRING(email, 1, 3)                AS first3,
  SUBSTRING_INDEX(email, '@', -1)       AS domain,    -- mail.com
  REPLACE(email, 'mail.com', 'gmail.com'),
  TRIM('  hi  '), LPAD(id, 5, '0')      AS code,      -- 00001
  LOCATE('@', email)                    AS at_pos,
  LEFT(name, 1)                         AS initial
FROM customers;
`}</Code>
			</Section>

			<Section title='🔢 دوال الأرقام'>
				<Code lang='sql'>{`
SELECT
  ROUND(19.987, 2),   -- 19.99
  CEIL(4.1),          -- 5
  FLOOR(4.9),         -- 4
  TRUNCATE(4.987, 1), -- 4.9
  ABS(-7),            -- 7
  MOD(10, 3),         -- 1  (أو 10 % 3)
  POWER(2, 10),       -- 1024
  SQRT(81),           -- 9
  RAND();             -- رقم عشوائي بين 0 و 1
`}</Code>
			</Section>

			<Section title='📅 دوال التاريخ'>
				<Code lang='sql'>{`
SELECT
  NOW(),                       -- 2025-03-15 14:30:00
  CURDATE(), CURTIME(),
  YEAR(created_at), MONTH(created_at), DAY(created_at), DAYNAME(created_at),
  DATE(created_at)                              AS only_date,
  DATE_FORMAT(created_at, '%Y-%m')              AS month_key,     -- 2025-03
  DATE_FORMAT(created_at, '%d/%m/%Y %H:%i')     AS formatted,
  DATEDIFF(NOW(), created_at)                   AS days_since,
  TIMESTAMPDIFF(HOUR, created_at, NOW())        AS hours_since,
  DATE_ADD(created_at, INTERVAL 7 DAY)          AS next_week,
  created_at - INTERVAL 1 MONTH                 AS last_month,
  LAST_DAY(created_at)                          AS month_end
FROM orders;

-- طلبات آخر 30 يوم
SELECT * FROM orders WHERE created_at >= NOW() - INTERVAL 30 DAY;
`}</Code>
				<Note type='warn'>
					تجنب الدوال على العمود داخل <C>WHERE</C> مثل <C>WHERE YEAR(created_at) = 2025</C> لأنها تمنع استخدام الـ Index. الأفضل:{' '}
					<C>{"WHERE created_at >= '2025-01-01' AND created_at < '2026-01-01'"}</C>.
				</Note>
			</Section>

			<Section title='🔀 CASE و IF'>
				<Code lang='sql'>{`
SELECT name, price,
  CASE
    WHEN price >= 1000 THEN 'Premium'
    WHEN price >= 100  THEN 'Mid-range'
    ELSE 'Budget'
  END AS tier,
  IF(stock = 0, 'Out of stock', 'Available') AS availability
FROM products;

-- CASE داخل الدوال التجميعية (Pivot)
SELECT
  COUNT(CASE WHEN status = 'paid' THEN 1 END)      AS paid_orders,
  COUNT(CASE WHEN status = 'pending' THEN 1 END)   AS pending_orders
FROM orders;
`}</Code>
			</Section>

			<Section title='🕳️ دوال NULL والتحويل'>
				<Code lang='sql'>{`
SELECT
  IFNULL(city, 'N/A'),               -- قيمة بديلة إذا NULL
  COALESCE(mobile, phone, email),    -- أول قيمة ليست NULL
  NULLIF(stock, 0),                  -- يرجع NULL إذا تساوت القيمتان (يمنع القسمة على صفر)
  CAST('42' AS UNSIGNED),
  CAST(price AS CHAR),
  CONVERT('2025-03-15', DATE)
FROM customers;

SELECT total / NULLIF(quantity, 0) FROM some_table;  -- ✅ بدون خطأ قسمة على صفر
`}</Code>
			</Section>
		</Lesson>
	);
};

export default MysqlFunctions;
