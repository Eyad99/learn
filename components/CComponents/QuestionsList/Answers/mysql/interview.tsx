import { C, Code, Lesson, QA, Section } from '../../Lesson';

const MysqlInterview = () => {
	return (
		<Lesson title='MySQL Interview Questions & Cheat Sheet' subtitle='أشهر أسئلة مقابلات SQL و MySQL مع إجابات مختصرة، وورقة مراجعة سريعة لكل الأوامر.'>
			<Section title='🎯 الأسئلة'>
				<QA
					items={[
						{ q: 'ما الفرق بين SQL و MySQL؟', a: 'SQL لغة قياسية للاستعلام. MySQL نظام (RDBMS) ينفذ هذه اللغة ويخزن البيانات.' },
						{
							q: 'ما الفرق بين Primary Key و Unique Key؟',
							a: 'كلاهما يمنع التكرار. Primary Key واحد فقط لكل جدول ولا يقبل NULL وهو الـ Clustered Index. Unique يمكن أن يكون أكثر من واحد ويقبل NULL.',
						},
						{
							q: 'ما الفرق بين DELETE و TRUNCATE و DROP؟',
							a: 'DELETE يحذف صفوفًا (مع WHERE) ويمكن التراجع عنه. TRUNCATE يفرغ الجدول بسرعة ويعيد AUTO_INCREMENT. DROP يحذف الجدول بالكامل مع بنيته.',
						},
						{ q: 'ما الفرق بين WHERE و HAVING؟', a: 'WHERE يفلتر الصفوف قبل التجميع، HAVING يفلتر المجموعات بعد GROUP BY ويستخدم الدوال التجميعية.' },
						{
							q: 'اشرح أنواع JOIN.',
							a: 'INNER: المتطابق فقط. LEFT: كل اليسار + المتطابق. RIGHT: كل اليمين + المتطابق. FULL: الكل (UNION في MySQL). CROSS: كل التركيبات. SELF: الجدول مع نفسه.',
						},
						{ q: 'ما هو الـ Index ومتى يضر؟', a: 'هيكل B+Tree يسرّع البحث. يضر بإبطاء الكتابة وزيادة المساحة، ولا يفيد مع الأعمدة قليلة التنوع أو الجداول الصغيرة.' },
						{ q: 'ما هي قاعدة Leftmost Prefix؟', a: 'Composite index على (a, b, c) يُستخدم للاستعلامات على a، أو a,b، أو a,b,c — وليس b أو c وحدهما.' },
						{ q: 'ما هي خصائص ACID؟', a: 'Atomicity, Consistency, Isolation, Durability.' },
						{ q: 'ما هو مستوى العزل الافتراضي في InnoDB؟', a: 'REPEATABLE READ.' },
						{ q: 'ما الفرق بين InnoDB و MyISAM؟', a: 'InnoDB (الافتراضي): Transactions و Foreign Keys و Row-level locking و Crash recovery. MyISAM قديم: Table-level locking وبدون Transactions.' },
						{ q: 'ما هو Normalization؟ اشرح 1NF, 2NF, 3NF.', a: '1NF: قيم ذرية بدون تكرار أعمدة. 2NF: لا اعتماد جزئي على مفتاح مركب. 3NF: لا اعتماد متعدٍ بين أعمدة غير مفتاحية.' },
						{ q: 'ما الفرق بين UNION و UNION ALL؟', a: 'UNION يحذف المكرر (أبطأ). UNION ALL يبقي كل الصفوف (أسرع).' },
						{ q: 'ما الفرق بين CHAR و VARCHAR؟', a: 'CHAR طول ثابت يُكمل بمسافات، VARCHAR طول متغير يخزن الطول الفعلي + 1-2 bytes.' },
						{ q: 'لماذا DECIMAL للأموال وليس FLOAT؟', a: 'FLOAT تقريبي (0.1 + 0.2 ≠ 0.3)، DECIMAL دقيق تمامًا.' },
						{ q: 'كيف تمنع SQL Injection؟', a: 'Prepared statements مع placeholders، whitelist لأسماء الأعمدة، Validation، وأقل صلاحيات لمستخدم القاعدة.' },
						{ q: 'ما الفرق بين RANK و DENSE_RANK و ROW_NUMBER؟', a: 'ROW_NUMBER رقم فريد دائمًا. RANK يعطي نفس الرقم للتساوي ويقفز (1,1,3). DENSE_RANK بدون قفز (1,1,2).' },
						{ q: 'ما هو N+1 problem؟', a: 'جلب قائمة (استعلام 1) ثم استعلام لكل عنصر (N). الحل: JOIN أو WHERE id IN (...).' },
						{ q: 'ما هو Deadlock وكيف تتعامل معه؟', a: 'معاملتان تنتظران أقفال بعضهما. InnoDB يلغي إحداهما. الحل: معاملات قصيرة، ترتيب ثابت للأقفال، وإعادة المحاولة.' },
						{ q: 'ما هي الـ View؟', a: 'استعلام محفوظ باسم يُستخدم كجدول افتراضي لتبسيط الاستعلامات والتحكم بالصلاحيات.' },
						{
							q: 'اكتب استعلامًا لإيجاد الإيميلات المكررة.',
							a: <C>SELECT email, COUNT(*) c FROM customers GROUP BY email HAVING c &gt; 1;</C>,
						},
						{
							q: 'اكتب استعلامًا لثاني أعلى راتب.',
							a: <C>SELECT MAX(salary) FROM employees WHERE salary &lt; (SELECT MAX(salary) FROM employees);</C>,
						},
					]}
				/>
			</Section>

			<Section title='📋 Cheat Sheet'>
				<Code lang='sql' title='mysql-cheat-sheet.sql'>{`
-- DATABASE
CREATE DATABASE db; USE db; SHOW DATABASES; DROP DATABASE db;

-- TABLE
CREATE TABLE t (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL);
ALTER TABLE t ADD col INT; ALTER TABLE t MODIFY col BIGINT; ALTER TABLE t DROP col;
DESCRIBE t; SHOW CREATE TABLE t; TRUNCATE t; DROP TABLE t;

-- CRUD
INSERT INTO t (name) VALUES ('a'), ('b');
SELECT DISTINCT col FROM t WHERE x = 1 AND y IN (1,2) ORDER BY col DESC LIMIT 10 OFFSET 20;
UPDATE t SET name = 'z' WHERE id = 1;
DELETE FROM t WHERE id = 1;

-- AGGREGATE
SELECT col, COUNT(*), SUM(x), AVG(x), MIN(x), MAX(x) FROM t GROUP BY col HAVING COUNT(*) > 1;

-- JOIN
SELECT * FROM a JOIN b ON b.a_id = a.id;
SELECT * FROM a LEFT JOIN b ON b.a_id = a.id WHERE b.id IS NULL;

-- SUBQUERY / CTE / WINDOW
SELECT * FROM t WHERE x > (SELECT AVG(x) FROM t);
WITH cte AS (SELECT ...) SELECT * FROM cte;
SELECT *, ROW_NUMBER() OVER (PARTITION BY g ORDER BY x DESC) rn FROM t;

-- INDEX
CREATE INDEX idx ON t (a, b); SHOW INDEX FROM t; EXPLAIN SELECT ...;

-- TRANSACTION
START TRANSACTION; ... COMMIT; -- or ROLLBACK;

-- USERS
CREATE USER 'u'@'%' IDENTIFIED BY 'p'; GRANT SELECT ON db.* TO 'u'@'%'; REVOKE ...;
`}</Code>
			</Section>
		</Lesson>
	);
};

export default MysqlInterview;
