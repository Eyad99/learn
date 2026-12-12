import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const MysqlIntro = () => {
	return (
		<Lesson
			title='Databases, SQL & MySQL — Getting Started'
			subtitle='MySQL هو نظام إدارة قواعد بيانات علائقية (RDBMS) مفتوح المصدر، من أشهر قواعد البيانات في العالم، ويستخدم لغة SQL للتعامل مع البيانات.'
		>
			<Section title='🗄️ ما هي قاعدة البيانات العلائقية؟'>
				<P>
					قاعدة البيانات هي مكان منظم لتخزين البيانات واسترجاعها بسرعة. في القواعد <b>العلائقية (Relational)</b> تُخزن البيانات في{' '}
					<b>جداول (Tables)</b>، لكل جدول <b>أعمدة (Columns)</b> تحدد نوع البيانات، و <b>صفوف (Rows)</b> تمثل السجلات، وترتبط الجداول
					ببعضها عبر <b>مفاتيح (Keys)</b>.
				</P>
				<Table
					head={['id', 'name', 'email', 'city']}
					rows={[
						['1', 'Ali', 'ali@mail.com', 'Damascus'],
						['2', 'Sara', 'sara@mail.com', 'Amman'],
					]}
				/>
				<P>هذا جدول customers: كل صف عميل، وكل عمود معلومة عنه.</P>
			</Section>

			<Section title='📖 مصطلحات أساسية'>
				<Table
					head={['المصطلح', 'المعنى']}
					rows={[
						['SQL', 'Structured Query Language: اللغة القياسية للتعامل مع القواعد العلائقية'],
						['RDBMS', 'البرنامج الذي يدير القاعدة: MySQL, PostgreSQL, SQL Server, Oracle, SQLite'],
						['Schema / Database', 'مجموعة جداول لمشروع واحد'],
						['Primary Key', 'عمود يعرّف كل صف بشكل فريد (غالبًا id)'],
						['Foreign Key', 'عمود يشير إلى Primary Key في جدول آخر (العلاقة)'],
						['Query', 'استعلام / أمر SQL'],
						['InnoDB', 'محرك التخزين الافتراضي في MySQL: يدعم Transactions و Foreign Keys'],
					]}
				/>
			</Section>

			<Section title='🧩 أقسام لغة SQL'>
				<Table
					head={['القسم', 'الأوامر', 'الوظيفة']}
					rows={[
						['DDL — Definition', <C key='1'>CREATE, ALTER, DROP, TRUNCATE, RENAME</C>, 'تعريف بنية القاعدة والجداول'],
						['DML — Manipulation', <C key='2'>INSERT, UPDATE, DELETE</C>, 'تعديل البيانات'],
						['DQL — Query', <C key='3'>SELECT</C>, 'قراءة البيانات'],
						['DCL — Control', <C key='4'>GRANT, REVOKE</C>, 'الصلاحيات'],
						['TCL — Transaction', <C key='5'>START TRANSACTION, COMMIT, ROLLBACK, SAVEPOINT</C>, 'المعاملات'],
					]}
				/>
			</Section>

			<Section title='🛠️ التثبيت'>
				<List
					items={[
						<span key='1'>
							<b>Windows / Mac</b>: حمّل MySQL Installer من الموقع الرسمي، ومعه <b>MySQL Workbench</b> (واجهة رسومية).
						</span>,
						<span key='2'>
							<b>Linux</b>: <C>sudo apt install mysql-server</C>
						</span>,
						<span key='3'>
							<b>Docker</b> (الطريقة الأسهل والأنظف):
						</span>,
					]}
				/>
				<Code lang='bash'>{`
docker run --name mysql -e MYSQL_ROOT_PASSWORD=secret -p 3306:3306 -d mysql:8

# الدخول إلى سطر أوامر MySQL
docker exec -it mysql mysql -u root -p

# أو بدون docker
mysql -u root -p
mysql -h 127.0.0.1 -P 3306 -u root -p shop   # الاتصال بقاعدة محددة
`}</Code>
				<P>
					أدوات رسومية مفيدة: MySQL Workbench، DBeaver، TablePlus، DataGrip، أو إضافة SQLTools في VS Code.
				</P>
			</Section>

			<Section title='👋 أول أوامر'>
				<Code lang='sql'>{`
SELECT VERSION();          -- نسخة MySQL
SHOW DATABASES;            -- عرض كل القواعد
CREATE DATABASE shop;      -- إنشاء قاعدة
USE shop;                  -- اختيار القاعدة للعمل عليها
SHOW TABLES;               -- عرض الجداول
SELECT 1 + 1 AS result;    -- SQL يمكنه الحساب أيضًا
`}</Code>
				<Note type='info'>
					أوامر SQL لا تتأثر بحالة الأحرف (<C>select</C> = <C>SELECT</C>)، لكن العرف كتابة الكلمات المحجوزة بأحرف كبيرة. كل أمر ينتهي
					بـ <C>;</C>. التعليق بـ <C>--</C> أو <C>{'/* ... */'}</C>.
				</Note>
			</Section>

			<Section title='🗺️ قاعدة البيانات التي سنستخدمها في كل الدروس'>
				<P>سنبني متجرًا بسيطًا (shop) خطوة بخطوة ونستخدمه في كل الأمثلة القادمة:</P>
				<Code lang='text'>{`
categories (id, name)
products   (id, name, price, stock, category_id → categories.id)
customers  (id, name, email, city, created_at)
orders     (id, customer_id → customers.id, status, created_at)
order_items(order_id → orders.id, product_id → products.id, quantity, unit_price)
employees  (id, name, salary, department, manager_id → employees.id)
`}</Code>
			</Section>
		</Lesson>
	);
};

export default MysqlIntro;
