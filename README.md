# VI-desk / Conversion28 Workspace v3.3

CP046 is the full browser-local Workspace, based on CP045. The published HTML is a scrubbed, reviewed artifact: no private profiles, personal identifiers or real source reports bundled. It accepts CSV/XLSX locally and offers the same clean HTML for offline use. Synthetic demo data are labeled. Browser storage is optional; avoid using it on shared devices. No automatic Kubov integration, shared database, server-side authentication or production payroll certification is provided. The public build must never contain corporate reports or private motivation profiles.

Deployment: GitHub Pages from `docs/` using GitHub Actions. The release gate checks the audited HTML digest, required UI controls, script syntax and the public file allowlist. Legacy `core.js`, `demo.js`, and `style.css` remain as compatibility artifacts; `index.html` is self-contained and does not load them.
