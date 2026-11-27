# CHWEB-0.1 — Original website recovery

Recovery date: 2026-11-27.
Source: operator-supplied `robotchronograforg(1).zip` (10,205 bytes).
Archive SHA-256: `c06c933fa37ae393e2e870d4ecd2270aac11280314e9c174d468e46565be0bef`.

The two regular files are imported byte-for-byte, including original line endings. No historical wording, source code, layout or interactive behavior has been intentionally changed.

| Path | Bytes | SHA-256 | Git blob |
|---|---:|---|---|
| index.html | 36353 | 269389b1ff164132e59861e67f51850a8714ae098d300a1fc78cb967b64660db | 17f5730284cef5e71d8fa17f645708f7f4bfbcdd |
| js/rgc-time.js | 6304 | 1d4a3fde5a6311bcada5cc44fa33f4b1056676bafd6ac5f303323df6b3e953b2 | 88be71eab1f00abb77476b4fd51d452835f2d3b5 |

## Boundaries and migration checks

- The archive contains the homepage and browser demo, not a backend or a complete hosting backup.
- Tailwind CDN, Google Fonts, Lucide (latest) and qrcodejs are external dependencies; review and pin or package them before production migration.
- RGC-16 demonstration uses browser wall-clock time via Date.now(), a fixed epoch and generated illustrative Kairos/Aion values. It is not a verified time measurement, authenticated anchor or certificate issuer.
- The certificate QR references /rgc/cert; this archive contains no implementation of that route. Preserve as historical source, then validate or replace the public-facing claim before release.
- Historical patent, licensing and readiness claims require owner review. Import does not endorse or change them.
- No hosting, DNS, CMS registration or deployment changes have been made. No browser parity test has been performed.

## Planned next increment

CHWEB-0.2: isolated noindex Next.js preview; preserve visual identity and behavior, verify mobile and desktop, and document differences. CHWEB-0.3/0.4: reuse the existing OpenRGD multisite CMS; register the distinct robotchronograf site and use a reviewed, narrowly scoped public delivery interface. No new database, no browser secret keys, no unfiltered private publications. 
