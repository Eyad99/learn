import { C, Code, Lesson, Note, P, Section, Table } from '../../Lesson';

const NodeDatabases = () => {
	return (
		<Lesson
			title='Working with Databases in Node'
			subtitle='Node يتعامل مع أي قاعدة بيانات عبر Driver. يمكنك كتابة SQL مباشرة، أو استخدام Query Builder، أو ORM. هذا الدرس يقارن بين الخيارات.'
		>
			<Section title='🧭 SQL vs NoSQL'>
				<Table
					head={['', 'SQL (MySQL, PostgreSQL)', 'NoSQL (MongoDB, Redis)']}
					rows={[
						['شكل البيانات', 'جداول وأعمدة بـ Schema ثابت', 'Documents / Key-Value مرنة'],
						['العلاقات', 'قوية جدًا (JOIN, Foreign Keys)', 'ضعيفة غالبًا (embedding أو references)'],
						['المعاملات ACID', 'كاملة', 'محدودة حسب القاعدة'],
						['مناسب لـ', 'أنظمة مالية، متاجر، أي بيانات مترابطة', 'Cache، Logs، بيانات متغيرة الشكل'],
					]}
				/>
			</Section>

			<Section title='1️⃣ Raw SQL باستخدام mysql2'>
				<Code lang='bash'>{`
npm install mysql2
`}</Code>
				<Code title='db.js'>{`
import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
  uri: process.env.DATABASE_URL,
  connectionLimit: 10,
});

const [rows] = await pool.execute('SELECT id, name FROM users WHERE id = ?', [5]);
console.log(rows[0]);
`}</Code>
				<P>شرح كامل للـ Pool والـ Transactions وبناء CRUD كامل موجود في درس MySQL with Node.js.</P>
			</Section>

			<Section title='2️⃣ ORM باستخدام Prisma'>
				<P>الـ ORM يحوّل الجداول إلى كائنات، ويولد Types تلقائيًا، ويدير الـ Migrations.</P>
				<Code lang='bash'>{`
npm install prisma @prisma/client
npx prisma init --datasource-provider mysql
`}</Code>
				<Code lang='text' title='prisma/schema.prisma'>{`
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  posts     Post[]
  createdAt DateTime @default(now())
}

model Post {
  id       Int    @id @default(autoincrement())
  title    String
  author   User   @relation(fields: [authorId], references: [id])
  authorId Int
}
`}</Code>
				<Code lang='bash'>{`
npx prisma migrate dev --name init   # ينشئ الجداول في MySQL
npx prisma studio                    # واجهة لعرض البيانات
`}</Code>
				<Code>{`
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const user = await prisma.user.create({
  data: { email: 'ali@mail.com', posts: { create: [{ title: 'Hello' }] } },
});

const users = await prisma.user.findMany({
  where: { email: { contains: '@mail.com' } },
  include: { posts: true },
  orderBy: { createdAt: 'desc' },
  take: 10,
});
`}</Code>
			</Section>

			<Section title='3️⃣ MongoDB باستخدام Mongoose'>
				<Code>{`
import mongoose from 'mongoose';

await mongoose.connect(process.env.MONGODB_URI);

const userSchema = new mongoose.Schema(
  { email: { type: String, required: true, unique: true }, name: String },
  { timestamps: true },
);
const User = mongoose.model('User', userSchema);

await User.create({ email: 'sara@mail.com', name: 'Sara' });
const list = await User.find({ name: /sa/i }).limit(10);
`}</Code>
			</Section>

			<Section title='⚖️ أي أداة أختار؟'>
				<Table
					head={['الأداة', 'النوع', 'متى؟']}
					rows={[
						[<C key='1'>mysql2 / pg</C>, 'Driver + Raw SQL', 'تحكم كامل وأداء عالي وتعلم SQL الحقيقي'],
						[<C key='2'>Knex / Kysely</C>, 'Query Builder', 'كتابة SQL بشكل برمجي مع Types'],
						[<C key='3'>Prisma</C>, 'ORM', 'سرعة التطوير و TypeScript ممتاز'],
						[<C key='4'>Drizzle</C>, 'ORM خفيف', 'قريب من SQL و Types قوية'],
						[<C key='5'>Sequelize / TypeORM</C>, 'ORM تقليدي', 'مشاريع قائمة تستخدمها'],
						[<C key='6'>Mongoose</C>, 'ODM', 'MongoDB'],
					]}
				/>
				<Note type='tip'>
					حتى لو استخدمت ORM، تعلّم SQL جيدًا (قسم MySQL في هذا الموقع). الـ ORM يخفي الاستعلامات، وعند مشاكل الأداء ستحتاج لفهم ما يحدث
					فعلًا (N+1 problem, Indexes, EXPLAIN).
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeDatabases;
