import { C, Code, Lesson, List, Note, Section } from '../../Lesson';

const ExpressTestingDeploy = () => {
	return (
		<Lesson
			title='Testing, Documentation & Deployment'
			subtitle='آخر خطوة قبل الإطلاق: كتابة اختبارات للـ API، توثيقه بـ Swagger، وتشغيله في الإنتاج.'
		>
			<Section title='🧪 Integration Tests مع supertest'>
				<Code lang='bash'>{`
npm install -D supertest
`}</Code>
				<Code title='test/todos.test.js'>{`
import { describe, it, before } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { app } from '../src/app.js';

let token;

describe('Todos API', () => {
  before(async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'test' + Date.now() + '@mail.com', password: 'password123' });
    token = res.body.token;
  });

  it('rejects requests without a token', async () => {
    const res = await request(app).get('/api/todos');
    assert.equal(res.status, 401);
  });

  it('creates a todo', async () => {
    const res = await request(app)
      .post('/api/todos')
      .set('Authorization', 'Bearer ' + token)
      .send({ title: 'Write tests' });
    assert.equal(res.status, 201);
    assert.equal(res.body.title, 'Write tests');
  });

  it('validates the body', async () => {
    const res = await request(app).post('/api/todos').set('Authorization', 'Bearer ' + token).send({ title: 'x' });
    assert.equal(res.status, 422);
  });
});
`}</Code>
				<Code lang='bash'>{`
node --test          # أو Jest / Vitest
`}</Code>
				<Note type='tip'>
					استخدم قاعدة بيانات منفصلة للاختبارات (مثلًا MySQL في Docker) ولا تختبر أبدًا على قاعدة الإنتاج.
				</Note>
			</Section>

			<Section title='📖 توثيق الـ API بـ Swagger (OpenAPI)'>
				<Code lang='bash'>{`
npm install swagger-ui-express
`}</Code>
				<Code>{`
import swaggerUi from 'swagger-ui-express';
import fs from 'node:fs';

const spec = JSON.parse(fs.readFileSync('./openapi.json', 'utf8'));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));
// افتح http://localhost:3000/docs لتجربة كل الـ endpoints من المتصفح
`}</Code>
			</Section>

			<Section title='🚀 التشغيل في الإنتاج'>
				<Code title='src/index.js'>{`
import { app } from './app.js';
import { pool } from './config/db.js';

const server = app.listen(process.env.PORT ?? 3000, () => console.log('API ready'));

// Graceful shutdown: أنهِ الطلبات الحالية ثم أغلق الاتصالات
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  });
}
`}</Code>
				<Code lang='text' title='Dockerfile'>{`
FROM node:lts-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
ENV NODE_ENV=production
USER node
EXPOSE 3000
CMD ["node", "src/index.js"]
`}</Code>
				<List
					items={[
						<span key='1'>
							<b>VPS</b> (DigitalOcean, Hetzner): Node + PM2 + Nginx كـ reverse proxy مع HTTPS (Let&apos;s Encrypt).
						</span>,
						<span key='2'>
							<b>PaaS</b> (Render, Railway, Fly.io): ارفع الكود أو الـ Docker image ويتولون الباقي.
						</span>,
						<span key='3'>
							<b>Cloud</b> (AWS ECS / App Runner، Google Cloud Run) للمشاريع الكبيرة.
						</span>,
					]}
				/>
			</Section>

			<Section title='✅ Checklist قبل الإطلاق'>
				<List
					items={[
						'NODE_ENV=production وكل الأسرار في متغيرات البيئة.',
						'helmet + cors محدد + rate limit + حدود حجم الطلبات.',
						'Validation لكل المدخلات و errorHandler مركزي.',
						'Logs منظمة (pino) و Error tracking (Sentry).',
						<span key='5'>
							Endpoint <C>/api/health</C> للمراقبة.
						</span>,
						'Graceful shutdown و Process manager أو Container يعيد التشغيل.',
						'اختبارات تعمل في CI قبل كل نشر.',
						'نسخ احتياطية لقاعدة البيانات.',
					]}
				/>
			</Section>
		</Lesson>
	);
};

export default ExpressTestingDeploy;
