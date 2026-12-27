# Playwright E2E MVP (`with-bugs`)

Initial TypeScript end-to-end suite configured for **Chromium** against `https://with-bugs.practicesoftwaretesting.com`.

## Prerequisites & Setup
- Node.js LTS managed via `nvm`
- Install dependencies and browser:
  `cd playwright && npm ci && npx playwright install chromium`

## Running Tests
`cd playwright && BASE_URL="https://with-bugs.practicesoftwaretesting.com" npx playwright test --reporter=list`

## MVP Coverage
- `tests/catalog.spec.ts`: initial catalog load and visible product cards.
- `tests/search.spec.ts`: search and filtering behavior on the catalog.
- `tests/login-or-bug.spec.ts`: login form rendering and validation on empty submit.
