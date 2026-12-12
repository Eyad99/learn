import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const MysqlProgrammability = () => {
	return (
		<Lesson
			title='Views, Stored Procedures, Functions, Triggers & Events'
			subtitle='MySQL يسمح بحفظ منطق برمجي داخل القاعدة نفسها: استعلامات محفوظة، إجراءات، دوال، أوامر تُنفذ تلقائيًا، ومهام مجدولة.'
		>
			<Section title='👁️ Views'>
				<P>الـ View هو استعلام محفوظ باسم، نتعامل معه كأنه جدول (لا يخزن بيانات بنفسه).</P>
				<Code lang='sql'>{`
CREATE OR REPLACE VIEW v_order_summary AS
SELECT o.id, c.name AS customer, o.status, o.created_at,
       SUM(oi.quantity * oi.unit_price) AS total
FROM orders o
JOIN customers c    ON c.id = o.customer_id
JOIN order_items oi ON oi.order_id = o.id
GROUP BY o.id, c.name, o.status, o.created_at;

SELECT * FROM v_order_summary WHERE total > 500;
DROP VIEW v_order_summary;
`}</Code>
				<P>
					الفوائد: تبسيط استعلامات معقدة متكررة، وإخفاء أعمدة حساسة (نعطي المستخدم صلاحية على الـ View فقط وليس الجدول).
				</P>
			</Section>

			<Section title='⚙️ Stored Procedures'>
				<Code lang='sql'>{`
DELIMITER //   -- نغير الفاصل مؤقتًا لأن جسم الإجراء يحتوي ;

CREATE PROCEDURE place_order(IN p_customer INT, IN p_product INT, IN p_qty INT, OUT p_order_id INT)
BEGIN
  DECLARE v_price DECIMAL(10,2);
  DECLARE v_stock INT;

  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    RESIGNAL;               -- إعادة رمي الخطأ للمستدعي
  END;

  START TRANSACTION;
  SELECT price, stock INTO v_price, v_stock FROM products WHERE id = p_product FOR UPDATE;

  IF v_stock < p_qty THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Not enough stock';
  END IF;

  INSERT INTO orders (customer_id) VALUES (p_customer);
  SET p_order_id = LAST_INSERT_ID();
  INSERT INTO order_items VALUES (p_order_id, p_product, p_qty, v_price);
  UPDATE products SET stock = stock - p_qty WHERE id = p_product;
  COMMIT;
END //

DELIMITER ;

CALL place_order(1, 3, 2, @new_id);
SELECT @new_id;
`}</Code>
				<Code lang='sql'>{`
-- حلقات وشروط
WHILE i <= 10 DO
  SET i = i + 1;
END WHILE;

CASE WHEN x > 0 THEN ... ELSE ... END CASE;

SHOW PROCEDURE STATUS WHERE Db = 'shop';
DROP PROCEDURE IF EXISTS place_order;
`}</Code>
			</Section>

			<Section title='🧮 Stored Functions'>
				<Code lang='sql'>{`
DELIMITER //
CREATE FUNCTION price_with_tax(p DECIMAL(10,2)) RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
  RETURN ROUND(p * 1.15, 2);
END //
DELIMITER ;

SELECT name, price_with_tax(price) FROM products;
`}</Code>
				<Table
					head={['', 'Procedure', 'Function']}
					rows={[
						['الاستدعاء', <C key='1'>CALL proc()</C>, 'داخل SELECT / WHERE'],
						['القيمة المرجعة', 'عبر OUT params أو result sets', 'قيمة واحدة إجبارية'],
						['Transactions', 'مسموح', 'غير مسموح'],
					]}
				/>
			</Section>

			<Section title='⚡ Triggers'>
				<P>أوامر تُنفذ تلقائيًا قبل أو بعد INSERT / UPDATE / DELETE على جدول.</P>
				<Code lang='sql'>{`
CREATE TABLE price_history (
  product_id INT, old_price DECIMAL(10,2), new_price DECIMAL(10,2),
  changed_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

DELIMITER //
CREATE TRIGGER trg_products_price_audit
AFTER UPDATE ON products
FOR EACH ROW
BEGIN
  IF OLD.price <> NEW.price THEN
    INSERT INTO price_history (product_id, old_price, new_price)
    VALUES (NEW.id, OLD.price, NEW.price);
  END IF;
END //

CREATE TRIGGER trg_customers_normalize
BEFORE INSERT ON customers
FOR EACH ROW
BEGIN
  SET NEW.email = LOWER(TRIM(NEW.email));
END //
DELIMITER ;

SHOW TRIGGERS;
`}</Code>
				<Note type='warn'>
					الـ Triggers "سحرية" ومخفية عن مطوري التطبيق، وقد تبطئ الكتابة وتصعّب الـ Debugging. استخدمها بحذر (Audit logs مثال جيد).
				</Note>
			</Section>

			<Section title='⏰ Events (مهام مجدولة)'>
				<Code lang='sql'>{`
SET GLOBAL event_scheduler = ON;

CREATE EVENT ev_cancel_unpaid_orders
ON SCHEDULE EVERY 1 HOUR
DO
  UPDATE orders SET status = 'cancelled'
  WHERE status = 'pending' AND created_at < NOW() - INTERVAL 24 HOUR;

SHOW EVENTS;
`}</Code>
				<Note type='info'>
					في التطبيقات الحديثة يُفضل غالبًا وضع منطق العمل في كود التطبيق (Node.js) لأنه أسهل في الاختبار والنسخ (Git) والنشر، واستخدام
					هذه الميزات فقط عند وجود سبب واضح (أداء، أمان، أو أنظمة متعددة تكتب في نفس القاعدة).
				</Note>
			</Section>
		</Lesson>
	);
};

export default MysqlProgrammability;
