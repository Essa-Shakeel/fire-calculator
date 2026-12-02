import { test } from 'node:test';
import assert from 'node:assert/strict';
import { plan } from '../js/calc.js';

const near = (a, b, tol = 0.5) => assert.ok(Math.abs(a - b) <= tol, `expected ${b}, got ${a}`);

// Spending 40000 a year at a 4% withdrawal rate needs 40000 / 0.04 = 1,000,000 invested.
const base = { age: 38, retAge: 65, income: 64000, expenses: 40000, invested: 0, real: 0, swr: 4, lean: 70, fat: 150 };

test('FIRE number is spending divided by the withdrawal rate: 40000 / 0.04 = 1000000', () => {
  const r = plan(base);
  near(r.base.number, 1000000);
});

test('Lean FIRE is 70% of spending (28000 / 0.04 = 700000), Fat FIRE is 150% (60000 / 0.04 = 1500000)', () => {
  const r = plan(base);
  near(r.lean.number, 700000);
  near(r.fat.number, 1500000);
});

test('zero return, 24000 saved a year reaches 1000000 in 500 months, which is 41.67 years', () => {
  // saving 64000 - 40000 = 24000 a year, 2000 a month; 1000000 / 2000 = 500 months
  const r = plan(base);
  near(r.base.years, 500 / 12, 0.0001);
});

test('sample person: 186400 invested, 96000 take-home, 52000 spending, no return reaches 1.3M in 304 months', () => {
  // target 52000 / 0.04 = 1300000. Saving 44000 a year is 3666.67 a month.
  // After 303 months: 186400 + 303 x 3666.67 = 1297400 (short). After 304: 1301066.67 (reached).
  const r = plan({ ...base, income: 96000, expenses: 52000, invested: 186400 });
  near(r.base.number, 1300000);
  near(r.base.years, 304 / 12, 0.0001);
});

test('coast FIRE: 1000000 grown at 5% real over 30 years (age 35 to 65) needs 231377.45 today', () => {
  // 1000000 / 1.05^30 = 1000000 / 4.32194238
  const r = plan({ ...base, age: 35, real: 5 });
  near(r.coastNow, 231377.45);
  assert.equal(r.coastReached, false);
  assert.equal(plan({ ...base, age: 35, real: 5, invested: 300000 }).coastReached, true);
});

test('barista income: spending 40000 less 4% of 500000 (20000) leaves 20000 to earn', () => {
  near(plan({ ...base, invested: 500000 }).barista, 20000);
  near(plan({ ...base, invested: 1000000 }).barista, 0);
});

test('no saving and no return never reaches FI (Infinity, not NaN); zero spending is FI at once', () => {
  // With no return, coast FIRE equals the FIRE number itself: 1000000 / 1 = 1000000.
  const never = plan({ ...base, income: 40000, expenses: 40000 });
  assert.equal(never.base.years, Infinity);
  near(never.coastNow, 1000000);
  const free = plan({ ...base, expenses: 0 });
  assert.equal(free.base.years, 0);
  assert.equal(free.base.number, 0);
});
