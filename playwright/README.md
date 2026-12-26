# Playwright E2E MVP (`with-bugs`)

Suite inicial en TypeScript configurada para **Chromium** contra `[https://with-bugs.practicesoftwaretesting.com](https://with-bugs.practicesoftwaretesting.com)`.

## Requisitos y setup
- Node.js LTS gestionado con `nvm`
- Dependencias: `cd playwright && npm ci && npx playwright install chromium`

## Ejecución
`cd playwright && BASE_URL="[https://with-bugs.practicesoftwaretesting.com](https://with-bugs.practicesoftwaretesting.com)" npx playwright test --reporter=list`

## Cobertura del MVP
- `tests/catalog.spec.ts`: carga inicial del catálogo y visibilidad de productos.
- `tests/search.spec.ts`: búsqueda y filtrado sobre el listado.
- `tests/login-or-bug.spec.ts`: render del formulario de login y validación ante envío vacío.
