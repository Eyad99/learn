import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const MysqlSecurityBackup = () => {
	return (
		<Lesson
			title='Users, Privileges, SQL Injection & Backups'
			subtitle='حماية القاعدة: من يستطيع الوصول ولماذا، كيف تمنع SQL Injection، وكيف تحفظ نسخة احتياطية وتستعيدها، بالإضافة إلى مقدمة عن الـ Replication.'
		>
			<Section title='👤 المستخدمون والصلاحيات (DCL)'>
				<Code lang='sql'>{`
-- مستخدم للتطبيق: يتصل من أي مكان (%) أو من IP محدد
CREATE USER 'shop_app'@'%' IDENTIFIED BY 'Str0ng!Passw0rd';

-- صلاحيات CRUD فقط على قاعدة shop (بدون DROP أو ALTER)
GRANT SELECT, INSERT, UPDATE, DELETE ON shop.* TO 'shop_app'@'%';

-- مستخدم للتقارير: قراءة فقط
CREATE USER 'analyst'@'10.0.0.%' IDENTIFIED BY '...';
GRANT SELECT ON shop.v_order_summary TO 'analyst'@'10.0.0.%';

SHOW GRANTS FOR 'shop_app'@'%';
REVOKE DELETE ON shop.* FROM 'shop_app'@'%';
ALTER USER 'shop_app'@'%' IDENTIFIED BY 'NewPassword!';
DROP USER 'analyst'@'10.0.0.%';

-- Roles: مجموعة صلاحيات قابلة لإعادة الاستخدام
CREATE ROLE 'read_only';
GRANT SELECT ON shop.* TO 'read_only';
GRANT 'read_only' TO 'analyst'@'10.0.0.%';
`}</Code>
				<Note type='tip'>
					مبدأ <b>Least Privilege</b>: لا يتصل التطبيق أبدًا بالمستخدم <C>root</C>. كل خدمة لها مستخدم بأقل الصلاحيات الممكنة.
				</Note>
			</Section>

			<Section title='💉 SQL Injection'>
				<P>
					أخطر وأشهر ثغرة: عندما يُدمج إدخال المستخدم مباشرة داخل نص الاستعلام، يستطيع المهاجم تغيير معنى الاستعلام.
				</P>
				<Code title='❌ vulnerable.js'>{`
// المستخدم يرسل في حقل email:   ' OR '1'='1
const sql = "SELECT * FROM users WHERE email = '" + email + "' AND password = '" + pass + "'";
// يصبح: SELECT * FROM users WHERE email = '' OR '1'='1' AND ...  -> دخول بدون كلمة مرور!
// أو:   '; DROP TABLE users; --
`}</Code>
				<Code title='✅ safe.js'>{`
// Prepared Statement: القيم تُرسل منفصلة عن الاستعلام ولا تُفسر أبدًا كـ SQL
const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);

// أسماء الأعمدة لا يمكن تمريرها كـ ? ... استخدم قائمة مسموحة (whitelist)
const allowedSort = ['price', 'name', 'created_at'];
const sort = allowedSort.includes(req.query.sort) ? req.query.sort : 'created_at';
await pool.execute('SELECT * FROM products ORDER BY ' + sort + ' LIMIT ?', [20]);
`}</Code>
			</Section>

			<Section title='🛡️ إجراءات أمان إضافية'>
				<List
					items={[
						<span key='1'>
							شغّل <C>mysql_secure_installation</C> بعد التثبيت (حذف المستخدمين المجهولين وقاعدة test).
						</span>,
						'لا تعرض المنفذ 3306 على الإنترنت؛ اجعله في شبكة خاصة أو خلف Firewall.',
						'فعّل TLS للاتصالات بين التطبيق والقاعدة.',
						'شفّر البيانات الحساسة جدًا في التطبيق قبل تخزينها، وكلمات المرور bcrypt.',
						'حدّث MySQL دوريًا لسد الثغرات.',
					]}
				/>
			</Section>

			<Section title='💾 النسخ الاحتياطي والاستعادة'>
				<Code lang='bash'>{`
# نسخة منطقية (SQL) لقاعدة كاملة
mysqldump -u root -p --single-transaction --routines --triggers shop > shop_2025-03-15.sql

# كل القواعد مع الضغط
mysqldump -u root -p --all-databases --single-transaction | gzip > all.sql.gz

# جدول واحد أو البنية فقط
mysqldump -u root -p shop products > products.sql
mysqldump -u root -p --no-data shop > schema.sql

# الاستعادة
mysql -u root -p shop < shop_2025-03-15.sql
gunzip < all.sql.gz | mysql -u root -p
`}</Code>
				<Code lang='sql'>{`
-- استيراد/تصدير CSV
LOAD DATA INFILE '/var/lib/mysql-files/products.csv'
INTO TABLE products
FIELDS TERMINATED BY ',' ENCLOSED BY '"'
LINES TERMINATED BY '\\n'
IGNORE 1 ROWS (name, price, stock, category_id);
`}</Code>
				<Table
					head={['النوع', 'الأدوات', 'متى؟']}
					rows={[
						['Logical backup', 'mysqldump, mysqlpump, MySQL Shell dump', 'قواعد صغيرة ومتوسطة، النقل بين السيرفرات'],
						['Physical backup', 'Percona XtraBackup, MySQL Enterprise Backup', 'قواعد ضخمة واستعادة سريعة'],
						['Point-in-time recovery', 'Binary logs (binlog)', 'الاستعادة لأي لحظة قبل خطأ (DELETE بالخطأ)'],
					]}
				/>
				<Note type='warn'>النسخة الاحتياطية التي لم تجرب استعادتها ليست نسخة احتياطية! جرّب الاستعادة دوريًا وخزّن النسخ في مكان مختلف.</Note>
			</Section>

			<Section title='🔁 Replication و High Availability'>
				<List
					items={[
						<span key='1'>
							<b>Source → Replica</b>: السيرفر الأساسي يكتب التغييرات في الـ binlog، والنسخ (Replicas) تقرأها وتطبقها. نوجه القراءة للـ
							Replicas والكتابة للأساسي.
						</span>,
						<span key='2'>
							<b>InnoDB Cluster / Group Replication</b>: عدة سيرفرات مع تحويل تلقائي عند سقوط أحدها (Failover).
						</span>,
						<span key='3'>
							<b>Managed services</b>: AWS RDS / Aurora، Google Cloud SQL، PlanetScale — تدير النسخ الاحتياطية والـ Replication عنك.
						</span>,
					]}
				/>
			</Section>
		</Lesson>
	);
};

export default MysqlSecurityBackup;
