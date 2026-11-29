# Robot Chronograf — website

Source for https://robotchronograf.org.

**CHWEB-0.4A.1 — SEO foundation candidate on the CHWEB-0.2 Next.js baseline.** No production migration. Original HTML/script remain unchanged for recovery and comparison.

```sh
npm ci
npm test
npm run build
npm run start
```

Use `npm ci` for repeatable installs. Browser tests: `npx playwright install chromium` then `npm run test:e2e`.

- [Original recovery](docs/recovery/CHWEB-0.1.md)
- [Preview architecture, decisions and acceptance](docs/recovery/CHWEB-0.2.md)

- [SEO foundation and editorial architecture](docs/seo/CHWEB-0.4A.1.md)

The articles provider is disconnected; no database credentials or unpublished research data. Every preview route stays noindex. Real CMS registration, publication and domain cutover are later gates.
