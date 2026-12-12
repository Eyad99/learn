import { C, Code, Lesson, List, Note, Section } from '../../Lesson';

const NodeProduction = () => {
	return (
		<Lesson
			title='Production: Logging, Config, Docker & Deployment'
			subtitle='تشغيل التطبيق على جهازك شيء، وتشغيله في الإنتاج لملايين الطلبات شيء آخر. هذه قائمة بما يجب تجهيزه قبل الإطلاق.'
		>
			<Section title='⚙️ Config مع التحقق عند بدء التشغيل'>
				<Code title='config/env.js'>{`
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
});

export const env = schema.parse(process.env); // ❌ يتوقف فورًا إذا كان هناك متغير ناقص
`}</Code>
			</Section>

			<Section title='📜 Logging منظم'>
				<Code>{`
import pino from 'pino';

export const logger = pino({ level: process.env.LOG_LEVEL ?? 'info' });

logger.info({ userId: 5, orderId: 77 }, 'order created');
logger.error({ err }, 'payment failed');
// الناتج JSON يمكن البحث فيه في أدوات مثل Grafana Loki / ELK / Datadog
`}</Code>
			</Section>

			<Section title='🛑 Graceful Shutdown'>
				<Code>{`
const server = app.listen(env.PORT);

async function shutdown(signal) {
  logger.info(signal + ' received, closing...');
  server.close(async () => {        // يتوقف عن قبول طلبات جديدة وينهي الحالية
    await pool.end();               // إغلاق اتصالات قاعدة البيانات
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref(); // إجبار الإغلاق بعد 10 ثوانٍ
}

process.on('SIGTERM', shutdown); // Docker / Kubernetes
process.on('SIGINT', shutdown);  // Ctrl + C
`}</Code>
			</Section>

			<Section title='♻️ PM2 (Process Manager)'>
				<Code lang='bash'>{`
npm i -g pm2
pm2 start src/index.js --name api -i max   # cluster على كل الأنوية
pm2 logs api
pm2 monit
pm2 reload api                             # إعادة تشغيل بدون توقف (zero-downtime)
pm2 startup && pm2 save                    # التشغيل تلقائيًا عند إعادة تشغيل السيرفر
`}</Code>
			</Section>

			<Section title='🐳 Docker'>
				<Code lang='text' title='Dockerfile'>{`
FROM node:lts-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

FROM node:lts-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY . .
USER node
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "src/index.js"]
`}</Code>
				<Code lang='text' title='docker-compose.yml'>{`
services:
  api:
    build: .
    ports: ["3000:3000"]
    env_file: .env
    depends_on: [db]
  db:
    image: mysql:8
    environment:
      MYSQL_ROOT_PASSWORD: secret
      MYSQL_DATABASE: shop
    volumes: [db-data:/var/lib/mysql]
volumes:
  db-data:
`}</Code>
			</Section>

			<Section title='✅ Checklist قبل الإطلاق'>
				<List
					items={[
						<span key='1'>
							<C>NODE_ENV=production</C> (Express يصبح أسرع ولا يُظهر الأخطاء التفصيلية).
						</span>,
						'كل الأسرار في متغيرات البيئة و HTTPS عبر Nginx / Load Balancer.',
						'Endpoint للصحة /health ومراقبة (Monitoring + Alerts).',
						'Logs منظمة و Error tracking (Sentry).',
						'Rate limiting, helmet, CORS مضبوط.',
						'Compression (gzip/brotli) عادة في الـ reverse proxy.',
						'Cache باستخدام Redis للبيانات المتكررة.',
						'Backups لقاعدة البيانات ومهاجرات (Migrations) مُدارة.',
						'CI/CD: lint + test + build قبل كل نشر.',
						'خيارات الاستضافة: VPS (DigitalOcean) + PM2، أو Containers (Railway, Render, Fly.io, AWS ECS)، أو Serverless (Vercel, AWS Lambda).',
					]}
				/>
				<Note type='tip'>
					استخدم دائمًا نسخة LTS (الأرقام الزوجية) من Node في الإنتاج.
				</Note>
			</Section>
		</Lesson>
	);
};

export default NodeProduction;
