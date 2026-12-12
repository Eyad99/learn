import { C, Code, Lesson, List, Note, P, Section, Table } from '../../Lesson';

const MysqlRelationships = () => {
	return (
		<Lesson
			title='Relationships & Normalization'
			subtitle='كيف تصمم قاعدة بيانات صحيحة: أنواع العلاقات بين الجداول، وقواعد التطبيع (Normalization) لمنع التكرار والتناقض.'
		>
			<Section title='🔗 أنواع العلاقات'>
				<Table
					head={['العلاقة', 'مثال', 'التنفيذ']}
					rows={[
						['One-to-One (1:1)', 'مستخدم ↔ ملف شخصي', 'Foreign Key مع UNIQUE في أحد الجدولين'],
						['One-to-Many (1:N)', 'عميل ← عدة طلبات', 'Foreign Key في جدول "الكثير" (orders.customer_id)'],
						['Many-to-Many (N:N)', 'طلاب ↔ مواد، منتجات ↔ طلبات', 'جدول وسيط (Junction Table) فيه مفتاحان'],
					]}
				/>
			</Section>

			<Section title='1:1 One-to-One'>
				<Code lang='sql'>{`
CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE profiles (
  user_id INT UNSIGNED PRIMARY KEY,        -- PK و FK معًا = 1:1
  bio TEXT,
  avatar_url VARCHAR(500),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
`}</Code>
			</Section>

			<Section title='1:N One-to-Many'>
				<Code lang='sql'>{`
-- عميل واحد له عدة طلبات: المفتاح الأجنبي دائمًا في جهة "الكثير"
CREATE TABLE orders (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  customer_id INT UNSIGNED NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);
`}</Code>
			</Section>

			<Section title='N:N Many-to-Many'>
				<Code lang='sql'>{`
CREATE TABLE students (id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE courses  (id INT PRIMARY KEY, title VARCHAR(100));

-- جدول وسيط: كل صف = طالب مسجل في مادة
CREATE TABLE enrollments (
  student_id INT,
  course_id  INT,
  enrolled_at DATE DEFAULT (CURRENT_DATE),
  grade CHAR(2),
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id)  REFERENCES courses(id)  ON DELETE CASCADE
);

-- مواد الطالب رقم 1
SELECT c.title, e.grade
FROM enrollments e JOIN courses c ON c.id = e.course_id
WHERE e.student_id = 1;
`}</Code>
				<P>
					في متجرنا، جدول <C>order_items</C> هو جدول وسيط بين <C>orders</C> و <C>products</C>، ويحمل بيانات إضافية (quantity,
					unit_price).
				</P>
			</Section>

			<Section title='🧹 Normalization (التطبيع)'>
				<P>هذا جدول سيئ التصميم:</P>
				<Table
					head={['order_id', 'customer', 'customer_city', 'products']}
					rows={[
						['1', 'Ali', 'Damascus', 'iPhone, Cable'],
						['2', 'Ali', 'Damscus', 'Mouse'],
					]}
				/>
				<List
					items={[
						'تكرار: بيانات Ali مكررة في كل طلب.',
						'تناقض (Update anomaly): المدينة مكتوبة بشكلين مختلفين.',
						'قيم متعددة في خلية واحدة: products.',
						'Delete anomaly: حذف آخر طلب لعميل يحذف معلوماته.',
					]}
				/>
			</Section>

			<Section title='📏 النماذج العادية (Normal Forms)'>
				<Table
					head={['النموذج', 'القاعدة', 'الحل']}
					rows={[
						['1NF', 'كل خلية تحتوي قيمة واحدة (atomic)، ولا توجد أعمدة متكررة (product1, product2)', 'نقل المنتجات إلى جدول order_items'],
						['2NF', '1NF + كل عمود يعتمد على المفتاح الأساسي كاملًا (مهم مع المفاتيح المركبة)', 'اسم المنتج يعتمد على product_id فقط ← جدول products'],
						['3NF', '2NF + لا يعتمد عمود عادي على عمود عادي آخر (Transitive dependency)', 'مدينة العميل تعتمد على العميل ← جدول customers'],
						['BCNF', 'نسخة أقوى من 3NF: كل محدِّد (determinant) هو مفتاح مرشح', 'نادرًا ما نحتاجه عمليًا'],
					]}
				/>
				<Note type='tip'>
					القاعدة المختصرة لـ 3NF: <b>"كل عمود يجب أن يصف المفتاح، كل المفتاح، ولا شيء غير المفتاح"</b>.
				</Note>
			</Section>

			<Section title='⚡ Denormalization'>
				<P>
					أحيانًا نكسر التطبيع عمدًا من أجل الأداء في القراءة. مثلًا نخزن <C>unit_price</C> في <C>order_items</C> رغم وجود السعر في{' '}
					<C>products</C> — وهذا صحيح لأن سعر المنتج قد يتغير لاحقًا ونريد السعر وقت الشراء. ومثال آخر: تخزين <C>orders_count</C> في جدول
					العملاء لتجنب COUNT في كل مرة.
				</P>
				<Note type='warn'>ابدأ دائمًا بتصميم مُطبّع (3NF)، ولا تكسر التطبيع إلا عند وجود مشكلة أداء حقيقية ومقاسة.</Note>
			</Section>
		</Lesson>
	);
};

export default MysqlRelationships;
