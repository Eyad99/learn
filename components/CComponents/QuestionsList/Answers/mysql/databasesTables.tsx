import { C, Code, Lesson, Note, Section, Table } from '../../Lesson';

const MysqlDatabasesTables = () => {
	return (
		<Lesson
			title='Creating Databases & Tables (DDL)'
			subtitle='أوامر DDL تعرّف بنية القاعدة: إنشاء القواعد والجداول، تعديلها، وحذفها.'
		>
			<Section title='🗄️ القواعد (Databases)'>
				<Code lang='sql'>{`
CREATE DATABASE IF NOT EXISTS shop
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;   -- يدعم العربية والإيموجي 😀

USE shop;
SHOW CREATE DATABASE shop;
DROP DATABASE IF EXISTS old_shop;  -- ⚠️ يحذف القاعدة وكل جداولها نهائيًا
`}</Code>
				<Note type='tip'>
					استخدم دائمًا <C>utf8mb4</C> وليس <C>utf8</C> القديم (الذي لا يدعم كل الأحرف مثل الإيموجي).
				</Note>
			</Section>

			<Section title='📋 إنشاء جدول'>
				<Code lang='sql'>{`
CREATE TABLE customers (
  id          INT UNSIGNED  AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  email       VARCHAR(255)  NOT NULL UNIQUE,
  city        VARCHAR(80),
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE = InnoDB;

CREATE TABLE categories (
  id    INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name  VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE products (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(150)  NOT NULL,
  price        DECIMAL(10,2) NOT NULL CHECK (price >= 0),
  stock        INT UNSIGNED  NOT NULL DEFAULT 0,
  category_id  INT UNSIGNED,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
`}</Code>
			</Section>

			<Section title='🔍 استكشاف الجداول'>
				<Code lang='sql'>{`
SHOW TABLES;
DESCRIBE customers;          -- أو DESC customers
SHOW COLUMNS FROM products;
SHOW CREATE TABLE products;  -- الأمر الكامل الذي أنشأ الجدول
`}</Code>
			</Section>

			<Section title='✏️ تعديل جدول (ALTER TABLE)'>
				<Code lang='sql'>{`
ALTER TABLE customers ADD COLUMN phone VARCHAR(20) AFTER email;  -- إضافة عمود
ALTER TABLE customers MODIFY COLUMN city VARCHAR(120) NOT NULL;  -- تغيير النوع/القيود
ALTER TABLE customers RENAME COLUMN phone TO mobile;             -- إعادة تسمية عمود
ALTER TABLE customers DROP COLUMN mobile;                        -- حذف عمود
ALTER TABLE customers ADD INDEX idx_city (city);                 -- إضافة index
ALTER TABLE customers RENAME TO clients;                         -- إعادة تسمية الجدول
RENAME TABLE clients TO customers;
`}</Code>
			</Section>

			<Section title='🗑️ DROP vs TRUNCATE vs DELETE'>
				<Table
					head={['الأمر', 'ماذا يحذف؟', 'Rollback؟', 'AUTO_INCREMENT']}
					rows={[
						[<C key='1'>DROP TABLE t</C>, 'الجدول بالكامل (البنية + البيانات)', 'لا', '—'],
						[<C key='2'>TRUNCATE TABLE t</C>, 'كل البيانات فقط (سريع جدًا)', 'لا', 'يعود إلى 1'],
						[<C key='3'>DELETE FROM t</C>, 'صفوف (كلها أو حسب WHERE)', 'نعم داخل Transaction', 'يستمر من آخر رقم'],
					]}
				/>
				<Code lang='sql'>{`
DROP TABLE IF EXISTS temp_data;
TRUNCATE TABLE logs;
DELETE FROM logs WHERE created_at < '2024-01-01';
`}</Code>
			</Section>

			<Section title='🧬 نسخ الجداول'>
				<Code lang='sql'>{`
CREATE TABLE customers_backup LIKE customers;            -- نفس البنية فقط
INSERT INTO customers_backup SELECT * FROM customers;    -- نسخ البيانات

CREATE TABLE vip AS SELECT * FROM customers WHERE city = 'Dubai'; -- بنية + بيانات (بدون keys)

CREATE TEMPORARY TABLE tmp_report (id INT);  -- يُحذف تلقائيًا عند انتهاء الاتصال
`}</Code>
				<Note type='info'>
					في المشاريع الحقيقية لا نعدّل بنية القاعدة يدويًا على السيرفر، بل نستخدم <b>Migrations</b> (ملفات مرقّمة تحتوي التغييرات) عبر
					أدوات مثل Prisma Migrate أو Knex أو Flyway، حتى يكون تاريخ التغييرات في Git.
				</Note>
			</Section>
		</Lesson>
	);
};

export default MysqlDatabasesTables;
