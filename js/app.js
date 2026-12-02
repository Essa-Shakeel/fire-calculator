// UI wiring for FIRE Calculator.
import { $, readForm, onInput, money, pct, num, months, kpis, table, ready } from './ui.js';
import { lineChart } from './chart.js';
import { plan } from './calc.js';

// Years are fractional; round to whole months before the months() helper, so 500 months stays 500.
const timeText = (y) => (Number.isFinite(y) ? months(Math.round(y * 12)) : 'Never');

function render() {
  const x = readForm($('#inputs'));
  const r = plan(x);
  const fi = r.base;
  const fiAge = x.age + fi.years;

  kpis($('#kpis'), [
    { label: 'FIRE number', value: money(fi.number, 0), tone: 'main' },
    { label: 'Time to FIRE', value: timeText(fi.years) },
    { label: 'Age at FIRE', value: Number.isFinite(fiAge) ? num(fiAge, 1) : 'Never', tone: Number.isFinite(fiAge) ? '' : 'bad' },
    { label: 'Coast FIRE today', value: money(r.coastNow, 0), tone: r.coastReached ? 'good' : '' },
  ]);

  $('#verdict').textContent = !Number.isFinite(fi.years)
    ? 'At this savings level the portfolio never reaches the FIRE number. Saving more or spending less is the lever that moves it.'
    : fi.years === 0
      ? 'The invested amount already covers this spending at the withdrawal rate.'
      : `You reach the FIRE number at age ${num(fiAge, 1)}, saving ${money(r.savings, 0)} a year (${pct(r.savingsRate, 0)} of take-home pay).`;

  table($('#table'), ['Target', 'Spending per year', 'Portfolio needed', 'Time to reach'], [
    [r.lean.name, money(r.lean.spend, 0), money(r.lean.number, 0), timeText(r.lean.years)],
    [fi.name, money(fi.spend, 0), money(fi.number, 0), timeText(fi.years)],
    [r.fat.name, money(r.fat.spend, 0), money(r.fat.number, 0), timeText(r.fat.years)],
    ['Coast FIRE today', '', money(r.coastNow, 0), `grows to FIRE by age ${r.retAge}`],
    ['Barista FIRE', `${money(r.barista, 0)} a year`, '', 'part-time income needed'],
  ], { num: [1, 2] });

  const age = Math.floor(x.age ?? 0);
  const series = [{ name: 'Portfolio', data: r.path, color: 'var(--accent)' }];
  if (Number.isFinite(fi.number)) series.push({ name: 'FIRE number', data: r.path.map(() => fi.number), color: '#94a3b8' });
  lineChart($('#chart'), {
    labels: r.path.map((_, i) => age + i),
    series,
    y: (v) => money(v, 0),
  });
}

onInput($('#inputs'), render);
render();
ready();
