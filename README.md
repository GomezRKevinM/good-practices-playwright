# Good Practices for Playwright with TS

## Content

| # | link                      | resume                    |
|---|---------------------------|---------------------------|
| 1 | [modulo 1](./modulo-1.md) | fundaments and pro config |
| 2 | [modulo 2](./modulo-2.md) | POM and Fixtures          |


## Commands

Inside that directory, you can run several commands:

Runs the end-to-end tests:

```bash
npx playwright test
```


Starts the interactive UI mode: 

```bash
npx playwright test --ui
```

Runs the tests only on Desktop Chrome: 

```bash
npx playwright test --project=chromium
```

Runs the tests in a specific file: 

```bash
npx playwright test example
```

Runs the tests in debug mode:

```bash
npx playwright test --debug
```

Auto generate tests with Codegen:

```bash
npx playwright codegen
```


We suggest that you begin by typing:

```bash
npx playwright test
```



And check out the following files:

&#x20; - .\\e2e\\example.spec.ts - Example end-to-end test

&#x20; - .\\playwright.config.ts - Playwright Test configuration



Visit https://playwright.dev/docs/intro for more information. ?



Happy hacking! ??

