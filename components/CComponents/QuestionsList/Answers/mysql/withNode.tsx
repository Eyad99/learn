import { C, Code, Lesson, List, Note, P, Section } from '../../Lesson';

const MysqlWithNode = () => {
	return (
		<Lesson
			title='MySQL with Node.js (mysql2)'
			subtitle='نربط القسمين معًا: الاتصال بـ MySQL من Node باستخدام mysql2، Connection Pool، Prepared Statements، Transactions، وبناء CRUD API كامل بـ Express.'
		>
			<Section title='📦 التثبيت والإعداد'>
				<Code lang='bash'>{`
npm install mysql2 express
`}</Code>
				<Code lang='bash' title='.env'>{`
DB_HOST=localhost
DB_PORT=3306
DB_USER=shop_app
DB_PASSWORD=Str0ng!Passw0rd
DB_NAME=shop
`}</Code>
			</Section>

			<Section title='🏊 Connection Pool'>
				<P>
					فتح اتصال جديد لكل طلب بطيء ومكلف. الـ <b>Pool</b> يحتفظ بعدد من الاتصالات المفتوحة ويعيد استخدامها. أنشئ Pool واحدًا فقط
					لكل التطبيق.
				</P>
				<Code title='src/db.js'>{`
import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,        // أقصى عدد اتصالات متزامنة
  queueLimit: 0,
  decimalNumbers: true,       // DECIMAL كأرقام وليس نصوص
  timezone: 'Z',              // UTC
});

// اختبار الاتصال عند بدء التشغيل
await pool.query('SELECT 1');
console.log('✅ MySQL connected');
`}</Code>
			</Section>

			<Section title='❓ Prepared Statements: execute vs query'>
				<Code>{`
// execute: Prepared Statement حقيقي (يُخزن في السيرفر ويُعاد استخدامه) ✅
const [rows] = await pool.execute(
  'SELECT id, name, price FROM products WHERE category_id = ? AND price < ?',
  [1, 1000],
);

// النتيجة: [rows, fields]
console.log(rows); // [{ id: 1, name: 'iPhone 16', price: 999 }, ...]

// INSERT / UPDATE / DELETE ترجع ResultSetHeader
const [result] = await pool.execute('INSERT INTO categories (name) VALUES (?)', ['Tablets']);
console.log(result.insertId, result.affectedRows);

// Named placeholders
const [r] = await pool.execute(
  { sql: 'SELECT * FROM customers WHERE city = :city', namedPlaceholders: true },
  { city: 'Amman' },
);

// query: escaping على جهة العميل، مفيد مع IN (?) و Bulk insert
await pool.query('SELECT * FROM products WHERE id IN (?)', [[1, 2, 3]]);
await pool.query('INSERT INTO categories (name) VALUES ?', [[['A'], ['B'], ['C']]]);
`}</Code>
				<Note type='warn'>
					لا تدمج قيم المستخدم داخل نص الاستعلام أبدًا (Template literals أو +). استخدم دائمًا <C>?</C> — راجع درس SQL Injection.
				</Note>
			</Section>

			<Section title='🔁 Transactions في الكود'>
				<Code title='src/repositories/orders.repo.js'>{`
import { pool } from '../db.js';

export async function createOrder(customerId, items) {
  const conn = await pool.getConnection();   // نفس الاتصال لكل أوامر المعاملة
  try {
    await conn.beginTransaction();

    const [order] = await conn.execute('INSERT INTO orders (customer_id) VALUES (?)', [customerId]);

    for (const { productId, quantity } of items) {
      const [[product]] = await conn.execute(
        'SELECT price, stock FROM products WHERE id = ? FOR UPDATE',
        [productId],
      );
      if (!product || product.stock < quantity) throw new Error('Out of stock: ' + productId);

      await conn.execute(
        'INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)',
        [order.insertId, productId, quantity, product.price],
      );
      await conn.execute('UPDATE products SET stock = stock - ? WHERE id = ?', [quantity, productId]);
    }

    await conn.commit();
    return order.insertId;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();   // ⚠️ أعد الاتصال للـ Pool دائمًا
  }
}
`}</Code>
			</Section>

			<Section title='🧩 Repository كامل للمنتجات'>
				<Code title='src/repositories/products.repo.js'>{`
import { pool } from '../db.js';

export async function findMany({ limit, offset, categoryId }) {
  const where = categoryId ? 'WHERE p.category_id = ?' : '';
  const params = categoryId ? [categoryId, limit, offset] : [limit, offset];
  const [rows] = await pool.query(
    'SELECT p.id, p.name, p.price, p.stock, c.name AS category ' +
    'FROM products p LEFT JOIN categories c ON c.id = p.category_id ' +
    where + ' ORDER BY p.id LIMIT ? OFFSET ?',
    params,
  );
  return rows;
}

export async function count() {
  const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM products');
  return total;
}

export async function findById(id) {
  const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);
  return rows[0] ?? null;
}

export async function insert({ name, price, stock, categoryId }) {
  const [r] = await pool.execute(
    'INSERT INTO products (name, price, stock, category_id) VALUES (?, ?, ?, ?)',
    [name, price, stock, categoryId ?? null],
  );
  return findById(r.insertId);
}

export async function update(id, fields) {
  const allowed = ['name', 'price', 'stock', 'category_id'];
  const keys = Object.keys(fields).filter((k) => allowed.includes(k));   // whitelist
  if (!keys.length) return findById(id);
  const set = keys.map((k) => k + ' = ?').join(', ');
  await pool.execute('UPDATE products SET ' + set + ' WHERE id = ?', [...keys.map((k) => fields[k]), id]);
  return findById(id);
}

export async function remove(id) {
  const [r] = await pool.execute('DELETE FROM products WHERE id = ?', [id]);
  return r.affectedRows > 0;
}
`}</Code>
			</Section>

			<Section title='🌐 Express Routes'>
				<Code title='src/index.js'>{`
import express from 'express';
import * as products from './repositories/products.repo.js';
import { createOrder } from './repositories/orders.repo.js';
import { pool } from './db.js';

const app = express();
app.use(express.json());

app.get('/api/products', async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Number(req.query.limit) || 20);
  const items = await products.findMany({ limit, offset: (page - 1) * limit, categoryId: req.query.category });
  res.json({ items, page, total: await products.count() });
});

app.get('/api/products/:id', async (req, res) => {
  const product = await products.findById(Number(req.params.id));
  product ? res.json(product) : res.status(404).json({ error: 'Not found' });
});

app.post('/api/products', async (req, res) => res.status(201).json(await products.insert(req.body)));
app.patch('/api/products/:id', async (req, res) => res.json(await products.update(Number(req.params.id), req.body)));
app.delete('/api/products/:id', async (req, res) =>
  (await products.remove(Number(req.params.id))) ? res.sendStatus(204) : res.sendStatus(404),
);

app.post('/api/orders', async (req, res) => {
  const id = await createOrder(req.body.customerId, req.body.items);
  res.status(201).json({ id });
});

app.use((err, req, res, next) => {
  if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Already exists' });
  if (err.code === 'ER_NO_REFERENCED_ROW_2') return res.status(400).json({ error: 'Invalid reference' });
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

const server = app.listen(3000, () => console.log('http://localhost:3000'));
process.on('SIGTERM', () => server.close(() => pool.end()));
`}</Code>
			</Section>

			<Section title='✅ أفضل الممارسات'>
				<List
					items={[
						'Pool واحد لكل التطبيق، وأغلقه (pool.end) عند إيقاف السيرفر.',
						<span key='2'>
							استخدم <C>execute</C> مع <C>?</C> دائمًا، و whitelist لأسماء الأعمدة والترتيب.
						</span>,
						<span key='3'>
							في Transactions: <C>getConnection</C> ثم <C>release()</C> في <C>finally</C>.
						</span>,
						'حوّل أخطاء MySQL (ER_DUP_ENTRY ...) إلى HTTP status مناسب.',
						'تجنب N+1: اجلب البيانات المرتبطة بـ JOIN أو IN بدل استعلام داخل حلقة.',
						'لإدارة بنية القاعدة استخدم Migrations (Knex, Prisma, Drizzle) بدل تعديلها يدويًا.',
					]}
				/>
			</Section>
		</Lesson>
	);
};

export default MysqlWithNode;
