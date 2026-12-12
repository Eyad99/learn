import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const MysqlTransactions = () => {
	return (
		<Lesson
			title='Transactions, ACID & Locking'
			subtitle='الـ Transaction مجموعة أوامر تُنفذ كوحدة واحدة: إما أن تنجح كلها أو تُلغى كلها. هي ما يجعل تحويل الأموال وإنشاء الطلبات آمنًا.'
		>
			<Section title='🏦 لماذا نحتاجها؟'>
				<P>
					تحويل 100$ من حساب Ali إلى Sara يحتاج أمرين: خصم من Ali وإضافة لـ Sara. إذا انقطع الكهرباء بعد الأمر الأول، ضاعت الأموال!
					الـ Transaction يضمن عدم حدوث ذلك.
				</P>
				<Code lang='sql'>{`
START TRANSACTION;

UPDATE accounts SET balance = balance - 100 WHERE id = 1 AND balance >= 100;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;

COMMIT;      -- ✅ حفظ كل التغييرات نهائيًا
-- ROLLBACK; -- ❌ أو إلغاء كل شيء والعودة للحالة السابقة
`}</Code>
			</Section>

			<Section title='🧪 ACID'>
				<Table
					head={['الخاصية', 'المعنى']}
					rows={[
						['Atomicity — الذرية', 'كل شيء أو لا شيء'],
						['Consistency — الاتساق', 'القاعدة تنتقل من حالة صحيحة لحالة صحيحة (القيود محترمة)'],
						['Isolation — العزل', 'المعاملات المتزامنة لا ترى تغييرات بعضها غير المكتملة'],
						['Durability — الديمومة', 'بعد COMMIT البيانات محفوظة حتى لو تعطل السيرفر (redo log)'],
					]}
				/>
			</Section>

			<Section title='📍 SAVEPOINT و autocommit'>
				<Code lang='sql'>{`
START TRANSACTION;
INSERT INTO orders (customer_id) VALUES (1);
SAVEPOINT after_order;
INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (LAST_INSERT_ID(), 99, 1, 10);
ROLLBACK TO SAVEPOINT after_order;   -- إلغاء الجزء الأخير فقط
COMMIT;

SELECT @@autocommit;  -- 1: كل أمر منفرد هو Transaction ويُحفظ فورًا
`}</Code>
				<Note type='warn'>
					أوامر DDL مثل <C>CREATE</C> و <C>ALTER</C> و <C>DROP</C> تنفذ <C>COMMIT</C> ضمنيًا ولا يمكن التراجع عنها بـ ROLLBACK.
				</Note>
			</Section>

			<Section title='👻 مشاكل التزامن ومستويات العزل'>
				<Table
					head={['المشكلة', 'الوصف']}
					rows={[
						['Dirty Read', 'قراءة بيانات من معاملة أخرى لم تُنفذ COMMIT بعد'],
						['Non-repeatable Read', 'قراءة نفس الصف مرتين داخل نفس المعاملة وتعطي قيمًا مختلفة'],
						['Phantom Read', 'نفس الاستعلام يعيد صفوفًا جديدة لم تكن موجودة'],
					]}
				/>
				<Table
					head={['Isolation Level', 'Dirty', 'Non-repeatable', 'Phantom']}
					rows={[
						['READ UNCOMMITTED', '⚠️ ممكن', '⚠️ ممكن', '⚠️ ممكن'],
						['READ COMMITTED', '✅', '⚠️ ممكن', '⚠️ ممكن'],
						[<b key='rr'>REPEATABLE READ (افتراضي InnoDB)</b>, '✅', '✅', '✅ غالبًا (gap locks)'],
						['SERIALIZABLE', '✅', '✅', '✅ (الأبطأ)'],
					]}
				/>
				<Code lang='sql'>{`
SELECT @@transaction_isolation;
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;
`}</Code>
			</Section>

			<Section title='🔒 Locking'>
				<Code lang='sql'>{`
-- مشكلة: مستخدمان يشتريان آخر قطعة في نفس اللحظة (Race condition)
START TRANSACTION;
SELECT stock FROM products WHERE id = 3 FOR UPDATE;  -- 🔒 قفل الصف حتى COMMIT
-- أي معاملة أخرى تحاول FOR UPDATE على نفس الصف ستنتظر
UPDATE products SET stock = stock - 1 WHERE id = 3 AND stock > 0;
COMMIT;

SELECT ... FOR SHARE;                -- قفل مشترك: يسمح بالقراءة ويمنع التعديل
SELECT ... FOR UPDATE NOWAIT;        -- فشل فورًا إذا كان مقفلًا
SELECT ... FOR UPDATE SKIP LOCKED;   -- تخطى الصفوف المقفلة (مثالي لطوابير المهام)
`}</Code>
				<P>
					<b>Optimistic Locking</b>: بدل القفل، نضيف عمود <C>version</C> ونتحقق منه عند التعديل:
				</P>
				<Code lang='sql'>{`
UPDATE products SET stock = 4, version = version + 1
WHERE id = 3 AND version = 7;   -- إذا كان affectedRows = 0 فهناك من عدّل قبلك: أعد المحاولة
`}</Code>
			</Section>

			<Section title='💀 Deadlock'>
				<P>
					يحدث عندما تنتظر معاملة A قفلًا تملكه B، و B تنتظر قفلًا تملكه A. يكتشفه InnoDB تلقائيًا ويلغي إحداهما بخطأ{' '}
					<C>1213 Deadlock found</C>.
				</P>
				<Note type='tip'>
					لتقليل الـ Deadlocks: اجعل المعاملات قصيرة، اقفل الصفوف دائمًا بنفس الترتيب (مثلًا حسب id تصاعديًا)، استخدم Indexes مناسبة،
					وأعد محاولة المعاملة في الكود عند هذا الخطأ. لتحليل آخر deadlock: <C>SHOW ENGINE INNODB STATUS</C>.
				</Note>
			</Section>
		</Lesson>
	);
};

export default MysqlTransactions;
