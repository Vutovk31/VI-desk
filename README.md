# VI-desk / Conversion28 Workspace v3.3

## Статус на 22 декабря 2026 года

**Разработка приостановлена на неопределённый срок по решению владельца.** Владелец сообщил, что основной сценарий работает как ожидается. Дата возобновления не назначена.

Рабочая версия [RESET011.1](https://github.com/Vutovk31/VI-desk/commit/285e86bf3d30c8c753811bee946b298d695d8744) доступна на [GitHub Pages](https://vutovk31.github.io/VI-desk/). После загрузки Excel из Кубов показатели за скользящие 28 дней отображаются на главной странице. Выбор сотрудника и даты обновляет карточки. Точные дневные значения из таких срезов не восстанавливаются. Для расчёта KPI нужны план и привязка к отделу.

При возобновлении сверить текущий main с указанным коммитом, запустить `node tests/core.cjs` и `node tests/workspace.cjs`, проверить повторную загрузку Excel и переключение менеджера и даты. Рабочие выгрузки в репозиторий не добавлять.

## Historical notes · CP046

CP046 is the full browser-local Workspace, based on CP045. The published HTML is a scrubbed, reviewed artifact: no private profiles, personal identifiers or real source reports bundled. It accepts CSV/XLSX locally and offers the same clean HTML for offline use. Synthetic demo data are labeled. Browser storage is optional; avoid using it on shared devices. No automatic Kubov integration, shared database, server-side authentication or production payroll certification is provided. The public build must never contain corporate reports or private motivation profiles.

Deployment: GitHub Pages from `docs/` using GitHub Actions. The release gate checks the audited HTML digest, required UI controls, script syntax and the public file allowlist. Legacy `core.js`, `demo.js`, and `style.css` remain as compatibility artifacts; `index.html` is self-contained and does not load them.
