import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const MysqlConstraints = () => {
	return (
		<Lesson
			title='Constraints & Keys'
			subtitle='القيود (Constraints) هي قواعد تفرضها القاعدة على البيانات لضمان صحتها، مهما كان الكود الذي يكتب فيها. هي خط الدفاع الأخير ضد البيانات الخاطئة.'
		>
			<Section title='📜 أنواع القيود'>
				<Table
					head={['القيد', 'الوظيفة']}
					rows={[
						[<C key='1'>PRIMARY KEY</C>, 'فريد + NOT NULL، واحد لكل جدول، يعرّف الصف'],
						[<C key='2'>AUTO_INCREMENT</C>, 'يولد رقمًا تلقائيًا متزايدًا'],
						[<C key='3'>NOT NULL</C>, 'لا يقبل قيمة فارغة'],
						[<C key='4'>UNIQUE</C>, 'لا تتكرر القيمة (يسمح بعدة NULL)'],
						[<C key='5'>DEFAULT</C>, 'قيمة افتراضية إن لم تُرسل'],
						[<C key='6'>CHECK</C>, 'شرط منطقي يجب أن يتحقق'],
						[<C key='7'>FOREIGN KEY</C>, 'يجب أن تكون القيمة موجودة في جدول آخر'],
					]}
				/>
			</Section>

			<Section title='🧱 مثال يجمعها كلها'>
				<Code lang='sql'>{`
CREATE TABLE orders (
  id           INT UNSIGNED AUTO_INCREMENT,
  customer_id  INT UNSIGNED NOT NULL,
  status       ENUM('pending','paid','shipped','cancelled') NOT NULL DEFAULT 'pending',
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT pk_orders PRIMARY KEY (id),
  CONSTRAINT fk_orders_customer
    FOREIGN KEY (customer_id) REFERENCES customers(id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
);

CREATE TABLE order_items (
  order_id    INT UNSIGNED NOT NULL,
  product_id  INT UNSIGNED NOT NULL,
  quantity    INT UNSIGNED NOT NULL CHECK (quantity > 0),
  unit_price  DECIMAL(10,2) NOT NULL,

  PRIMARY KEY (order_id, product_id),                 -- Composite Primary Key
  FOREIGN KEY (order_id)   REFERENCES orders(id)   ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);
`}</Code>
			</Section>

			<Section title='🔗 Foreign Key Actions'>
				<P>ماذا يحدث للصفوف المرتبطة عند حذف أو تعديل الصف الأب؟</P>
				<Table
					head={['الخيار', 'عند حذف العميل...']}
					rows={[
						[<C key='1'>RESTRICT / NO ACTION</C>, '❌ يمنع الحذف إذا كان له طلبات (الافتراضي)'],
						[<C key='2'>CASCADE</C>, '🗑️ يحذف كل طلباته معه تلقائيًا'],
						[<C key='3'>SET NULL</C>, 'يجعل customer_id في الطلبات NULL (يجب أن يكون العمود يقبل NULL)'],
						[<C key='4'>SET DEFAULT</C>, 'غير مدعوم في InnoDB'],
					]}
				/>
				<Code lang='sql'>{`
-- سيفشل لأن العميل 999 غير موجود
INSERT INTO orders (customer_id) VALUES (999);
-- ERROR 1452: Cannot add or update a child row: a foreign key constraint fails
`}</Code>
			</Section>

			<Section title='🔑 Natural Key vs Surrogate Key'>
				<Table
					head={['', 'Surrogate Key', 'Natural Key']}
					rows={[
						['مثال', 'id AUTO_INCREMENT أو UUID', 'email، رقم الهوية، ISBN'],
						['المعنى', 'بدون معنى تجاري', 'له معنى حقيقي'],
						['يتغير؟', 'لا أبدًا', 'قد يتغير (المستخدم يغير بريده)'],
					]}
				/>
				<Note type='tip'>
					استخدم Surrogate Key (id) كمفتاح أساسي، وضع <C>UNIQUE</C> على المفتاح الطبيعي (email). وإذا استخدمت UUID فخزّنه بـ{' '}
					<C>BINARY(16)</C> أو استخدم UUIDv7 المرتب زمنيًا لأداء أفضل في الـ Index.
				</Note>
			</Section>

			<Section title='🛠️ إدارة القيود'>
				<Code lang='sql'>{`
ALTER TABLE customers ADD CONSTRAINT uq_email UNIQUE (email);
ALTER TABLE products  ADD CONSTRAINT chk_price CHECK (price >= 0);
ALTER TABLE orders    DROP FOREIGN KEY fk_orders_customer;
ALTER TABLE customers DROP INDEX uq_email;

-- عرض القيود
SELECT CONSTRAINT_NAME, CONSTRAINT_TYPE
FROM information_schema.TABLE_CONSTRAINTS
WHERE TABLE_SCHEMA = 'shop' AND TABLE_NAME = 'orders';
`}</Code>
			</Section>
		</Lesson>
	);
};

export default MysqlConstraints;
