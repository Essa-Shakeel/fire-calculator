# FIRE Calculator

Your FIRE number, years to freedom, plus Lean, Fat, Coast and Barista FIRE in one view.

**Live demo: [essa-shakeel.github.io/fire-calculator/](https://essa-shakeel.github.io/fire-calculator/)**

[![FIRE Calculator screenshot](assets/preview.png)](https://essa-shakeel.github.io/fire-calculator/)

[![tests](https://github.com/Essa-Shakeel/fire-calculator/actions/workflows/test.yml/badge.svg)](https://github.com/Essa-Shakeel/fire-calculator/actions/workflows/test.yml) ![license: MIT](https://img.shields.io/badge/license-MIT-blue) ![dependencies: 0](https://img.shields.io/badge/dependencies-0-brightgreen)

Tool #38 of **[Finance 100](https://github.com/Essa-Shakeel/finance-100)**: 100 free, open-source money tools by [Essa Shakeel](https://www.essashakeel.com). Category: Investing.

## Features

- FIRE number from spending and a safe withdrawal rate, 4% by default
- Lean and Fat FIRE targets set as percentages of your spending
- Month-by-month simulation of the years until you reach FI
- Coast FIRE amount needed today, and Barista FIRE part-time income gap
- Portfolio chart against the FIRE number, runs in your browser with nothing sent anywhere

## How it works

FIRE number is `spending / withdrawal rate`. Savings are take-home pay minus spending, added monthly at the real return `(1 + real)^(1/12) - 1`. Coast FIRE is `FIRE number / (1 + real)^years to retirement`. Barista income is `spending - invested x withdrawal rate`, never below zero.

The full method, assumptions and limits are on the page under **How it works**.

## Run it locally

No build step and no dependencies. It is plain HTML, CSS and JavaScript modules.

```bash
git clone https://github.com/Essa-Shakeel/fire-calculator.git
cd fire-calculator
npx serve .            # or: python -m http.server 8000
```

Then open the URL it prints. Browsers block JavaScript modules on `file://`, so you need a local server rather than double-clicking `index.html`.

## Tests

```bash
node --test "test/*.test.mjs"
```

All the math lives in `js/calc.js` as pure functions with unit tests in `test/`. `js/app.js` connects them to the page, and GitHub Actions runs the tests on every push.

```
index.html        page and inputs
js/calc.js        the finance math (pure, tested)
js/app.js         UI wiring
js/fin.js         shared finance helpers (PMT, NPV, IRR, ...)
js/ui.js          formatting, forms, CSV, local storage
js/chart.js       tiny canvas charts, no libraries
test/             node:test unit tests
```

## Privacy

Everything runs in your browser. No accounts, no tracking, no server: nothing you type leaves your device.

## Disclaimer

This is an educational tool, not financial, tax, legal or investment advice. Check the results against official sources or a qualified professional before you make decisions.

## Contributing

Issues and pull requests are welcome. Keep the zero-dependency approach and add a test for any change to `js/calc.js`.

## License

[MIT](LICENSE) © 2026 [Essa Shakeel](https://www.essashakeel.com)
