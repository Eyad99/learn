import { C, Code, Lesson, Note, P, Section } from '../../Lesson';

const MysqlCrud = () => {
	return (
		<Lesson
			title='CRUD: INSERT, SELECT, UPDATE, DELETE'
			subtitle='العمليات الأربع الأساسية على البيانات: Create, Read, Update, Delete. ستكتبها يوميًا في أي مشروع.'
		>
			<Section title='➕ INSERT — إضافة بيانات'>
				<Code lang='sql'>{`
-- صف واحد (حدد الأعمدة دائمًا)
INSERT INTO categories (name) VALUES ('Phones');

-- عدة صفوف في أمر واحد (أسرع بكثير)
INSERT INTO categories (name) VALUES ('Laptops'), ('Accessories');

INSERT INTO products (name, price, stock, category_id) VALUES
  ('iPhone 16',       999.00, 10, 1),
  ('Galaxy S25',      899.00, 15, 1),
  ('MacBook Air',    1299.00,  5, 2),
  ('USB-C Cable',      19.99, 200, 3),
  ('Wireless Mouse',   35.50, 60, 3);

INSERT INTO customers (name, email, city) VALUES
  ('Ali',   'ali@mail.com',   'Damascus'),
  ('Sara',  'sara@mail.com',  'Amman'),
  ('Omar',  'omar@mail.com',  'Dubai'),
  ('Lina',  'lina@mail.com',  'Damascus');

SELECT LAST_INSERT_ID();  -- id آخر صف تمت إضافته
`}</Code>
				<Code lang='sql'>{`
-- إذا كان موجودًا (تعارض في UNIQUE/PK) حدّثه بدل الخطأ: Upsert
INSERT INTO products (id, name, price, stock) VALUES (4, 'USB-C Cable', 17.99, 250) AS new
  ON DUPLICATE KEY UPDATE price = new.price, stock = products.stock + 50;
-- (الصيغة القديمة VALUES(price) أصبحت deprecated منذ MySQL 8.0.20)

INSERT IGNORE INTO categories (name) VALUES ('Phones');  -- تجاهل الخطأ إن وُجد

-- الإضافة من نتيجة استعلام
INSERT INTO customers_backup (id, name, email) SELECT id, name, email FROM customers;
`}</Code>
			</Section>

			<Section title='📖 SELECT — قراءة البيانات'>
				<Code lang='sql'>{`
SELECT * FROM products;                       -- كل الأعمدة (تجنبها في الإنتاج)
SELECT name, price FROM products;             -- أعمدة محددة
SELECT name AS product, price * 1.15 AS price_with_tax FROM products;  -- Alias وحسابات
SELECT DISTINCT city FROM customers;          -- قيم بدون تكرار
SELECT * FROM products WHERE price > 100;     -- شرط
SELECT * FROM products ORDER BY price DESC LIMIT 3;  -- أغلى 3 منتجات
`}</Code>
				<Note type='tip'>
					اكتب أسماء الأعمدة بدل <C>SELECT *</C>: أسرع (بيانات أقل)، أوضح، ولا ينكسر الكود إذا أُضيف عمود جديد.
				</Note>
			</Section>

			<Section title='✏️ UPDATE — تعديل البيانات'>
				<Code lang='sql'>{`
UPDATE products SET price = 949.00 WHERE id = 1;

UPDATE products
SET price = price * 0.9,          -- خصم 10%
    stock = stock - 1
WHERE category_id = 3;

-- تعديل باستخدام جدول آخر
UPDATE products p
JOIN categories c ON c.id = p.category_id
SET p.price = p.price * 1.05
WHERE c.name = 'Laptops';
`}</Code>
			</Section>

			<Section title='🗑️ DELETE — حذف البيانات'>
				<Code lang='sql'>{`
DELETE FROM customers WHERE id = 4;
DELETE FROM orders WHERE status = 'cancelled' AND created_at < NOW() - INTERVAL 1 YEAR;
`}</Code>
				<Note type='warn'>
					<C>UPDATE</C> أو <C>DELETE</C> بدون <C>WHERE</C> يطبق على <b>كل صفوف الجدول</b>! قبل التنفيذ اكتب نفس الشرط في{' '}
					<C>SELECT</C> لترى ما سيتأثر، واعمل داخل Transaction عند الشك.
				</Note>
				<Code lang='sql'>{`
SET SQL_SAFE_UPDATES = 1;   -- يمنع UPDATE/DELETE بدون WHERE على مفتاح (مفعل في Workbench)
`}</Code>
			</Section>

			<Section title='🫥 Soft Delete'>
				<P>
					في كثير من الأنظمة لا نحذف البيانات فعليًا (للتدقيق أو الاسترجاع)، بل نضع علامة:
				</P>
				<Code lang='sql'>{`
ALTER TABLE customers ADD COLUMN deleted_at DATETIME NULL;

UPDATE customers SET deleted_at = NOW() WHERE id = 3;     -- "حذف"
SELECT * FROM customers WHERE deleted_at IS NULL;         -- العملاء النشطون فقط
`}</Code>
			</Section>
		</Lesson>
	);
};

export default MysqlCrud;
