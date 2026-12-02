// FIRE math. Pure, no DOM: unit-tested in Node.
// Money is in today's dollars. Returns are real (after inflation), and savings are take-home pay
// minus spending, so no inflating is needed.
import { clamp } from './fin.js';

export const MAX_MONTHS = 1200; // 100 years, the simulation cap

/**
 * Grow a portfolio month by month with a real annual return and an annual saving (added monthly).
 * Returns the month the target is first reached (Infinity if never) and the balance at each year end.
 */
export function grow(start, annualSave, annualReal, target) {
  const m = Math.pow(1 + annualReal, 1 / 12) - 1;
  const save = annualSave / 12;
  const yearEnd = [start];
  let w = start;
  let months = start >= target ? 0 : Infinity;
  for (let t = 1; t <= MAX_MONTHS; t++) {
    w = w * (1 + m) + save;
    if (months === Infinity && w >= target) months = t;
    if (t % 12 === 0) yearEnd.push(w);
  }
  return { months, yearEnd };
}

/** One FIRE target: spending it funds at the safe withdrawal rate, and the years needed to reach it. */
function target(name, spend, p) {
  const number = p.swr > 0 ? spend / p.swr : Infinity;
  const g = grow(p.invested, p.saving, p.real, number);
  return { name, spend, number, years: g.months / 12, yearEnd: g.yearEnd };
}

/**
 * Full FIRE plan from raw form values. Percents are converted to fractions here.
 * x: { age, retAge, income, expenses, invested, real, swr, lean, fat } (lean and fat are % of expenses).
 */
export function plan(x) {
  const age = clamp(Math.floor(x.age ?? 0), 0, 100);
  const retAge = clamp(Math.floor(x.retAge ?? 65), age, 100);
  const expenses = Math.max(0, x.expenses ?? 0);
  const income = Math.max(0, x.income ?? 0);
  const invested = Math.max(0, x.invested ?? 0);
  const p = {
    invested,
    real: (x.real ?? 0) / 100,
    swr: Math.max(0, x.swr ?? 4) / 100,
    saving: Math.max(0, income - expenses),
  };

  const base = target('FIRE', expenses, p);
  const lean = target('Lean FIRE', expenses * Math.max(0, x.lean ?? 70) / 100, p);
  const fat = target('Fat FIRE', expenses * Math.max(0, x.fat ?? 150) / 100, p);

  // Chart runs to five years past FI, or 60 years when FI is never reached.
  const horizon = Number.isFinite(base.years) ? Math.min(100, Math.ceil(base.years) + 5) : 60;
  // Amount invested today that grows to the FIRE number by retirement age, with no more saving.
  const coastNow = base.number / Math.pow(1 + p.real, retAge - age);

  return {
    savings: p.saving,
    savingsRate: income > 0 ? p.saving / income : 0,
    base,
    lean,
    fat,
    coastNow,
    coastReached: invested >= coastNow,
    // Part-time income needed on top of what the portfolio pays out at the withdrawal rate.
    barista: Math.max(0, expenses - invested * p.swr),
    path: base.yearEnd.slice(0, horizon + 1),
    retAge,
  };
}
