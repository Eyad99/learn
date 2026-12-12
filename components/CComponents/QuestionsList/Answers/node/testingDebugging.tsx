import { C, Code, Lesson, List, Note, P, Section } from '../../Lesson';

const NodeTestingDebugging = () => {
	return (
		<Lesson
			title='Testing & Debugging Node Apps'
			subtitle='Node الحديث يأتي مع مشغل اختبارات مدمج (node:test)، ويمكن تصحيح الأخطاء عبر Chrome DevTools أو VS Code مباشرة.'
		>
			<Section title='🧪 مشغل الاختبارات المدمج node:test'>
				<Code title='src/utils/price.js'>{`
export function applyDiscount(price, percent) {
  if (percent < 0 || percent > 100) throw new RangeError('Invalid percent');
  return Math.round(price * (1 - percent / 100) * 100) / 100;
}
`}</Code>
				<Code title='src/utils/price.test.js'>{`
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { applyDiscount } from './price.js';

describe('applyDiscount', () => {
  it('applies a percentage discount', () => {
    assert.equal(applyDiscount(200, 25), 150);
  });

  it('throws on invalid percent', () => {
    assert.throws(() => applyDiscount(100, 120), RangeError);
  });
});
`}</Code>
				<Code lang='bash'>{`
node --test                          # يبحث تلقائيًا عن ملفات *.test.js
node --test --watch                  # يعيد التشغيل عند التعديل
node --test --experimental-test-coverage
`}</Code>
			</Section>

			<Section title='🎭 Mocking'>
				<Code>{`
import { it, mock } from 'node:test';
import assert from 'node:assert/strict';

it('calls the email service once', async () => {
  const sendEmail = mock.fn(async () => true);
  await registerUser({ email: 'a@a.com' }, { sendEmail });
  assert.equal(sendEmail.mock.callCount(), 1);
});
`}</Code>
				<P>
					Dependency Injection (تمرير الاعتماديات كمعاملات) يجعل الـ mocking سهلًا جدًا بدون مكتبات.
				</P>
			</Section>

			<Section title='🌐 اختبار الـ API (Integration Test) باستخدام supertest'>
				<Code>{`
import { it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { app } from '../src/app.js';

it('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { status: 'ok' });
});

it('POST /api/v1/products validates body', async () => {
  const res = await request(app).post('/api/v1/products').send({ name: 'x' });
  assert.equal(res.status, 422);
});
`}</Code>
				<List
					items={[
						'Unit tests: دوال منفصلة (services, utils) — سريعة وكثيرة.',
						'Integration tests: الـ API مع قاعدة بيانات حقيقية للاختبار (Docker).',
						'E2E tests: سيناريو كامل من الواجهة إلى قاعدة البيانات (Cypress / Playwright).',
					]}
				/>
				<Note type='info'>
					Jest و Vitest بدائل شائعة جدًا وتعمل بشكل ممتاز مع Node أيضًا (هذا المشروع يستخدم Jest).
				</Note>
			</Section>

			<Section title='🐞 Debugging'>
				<Code lang='bash'>{`
node --inspect src/index.js       # ثم افتح chrome://inspect في Chrome
node --inspect-brk src/index.js   # يتوقف عند أول سطر
`}</Code>
				<List
					items={[
						<span key='1'>
							في VS Code: افتح <b>JavaScript Debug Terminal</b> وشغّل أي أمر، وستعمل الـ breakpoints مباشرة.
						</span>,
						<span key='2'>
							اكتب <C>debugger;</C> في الكود ليتوقف التنفيذ عنده عند وجود inspector.
						</span>,
						<span key='3'>
							<C>console.table(arr)</C> و <C>console.time(label)</C> / <C>console.timeEnd(label)</C> لقياس الوقت.
						</span>,
						<span key='4'>
							<C>node --cpu-prof</C> و <C>node --heap-prof</C> لتحليل الأداء وتسريب الذاكرة.
						</span>,
					]}
				/>
			</Section>
		</Lesson>
	);
};

export default NodeTestingDebugging;
