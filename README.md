# Toolshop QA Portfolio — End-to-End Functional & API Testing

End-to-end Quality Assurance portfolio built around **Practice Software Testing** (`https://with-bugs.practicesoftwaretesting.com`), demonstrating structured test planning, Gherkin acceptance criteria, test execution in **Zephyr Essential**, atomic defect reporting in **Jira**, and automated REST API testing with root-cause isolation in **Postman**.

---

## 1. Project Overview & Tech Stack

- **System Under Test (SUT):** Practice Software Testing (E-Commerce Web Application — Bug-Injected Environment)
- **Test Management & Defect Tracking:** Jira Cloud (`TOOL` project) & Zephyr Essential
- **API Testing & Isolation:** Postman (Collection Runner & Environment Variables)
- **Environment:** Google Chrome / macOS (with Chrome DevTools Network & Console inspection)
- **Repository Structure:**
  - [`docs/jira-zephyr/`](./docs/jira-zephyr/) — Test Plan, Execution Coverage charts, and full Traceability Matrix (`PDF`).
  - [`docs/bug-evidences/`](./docs/bug-evidences/) — Visual screenshots and console/network captures for all reported defects.
  - [`postman/`](./postman/) — REST API test collection, sanitized environment, runner evidence, and findings documentation.
  - [`playwright/`](./playwright/) — Chromium E2E MVP (`catalog.spec.ts`, `search.spec.ts`, `login-or-bug.spec.ts`) and setup guide ([`playwright/README.md`](./playwright/README.md)).

---

## 2. Test Execution Summary (Cycle 1)

A total of **16 manual test cases** (`SCRUM-T1` through `SCRUM-T16`) mapped across **5 User Stories** (`TOOL-9` through `TOOL-13`) were executed to 100% completion.

| User Story | Module / Scope | Total Cases | Passed | Failed | Pass Rate | Linked Defects |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **TOOL-9** | New User Account Registration | 4 | 4 | 0 | 100.00% | None |
| **TOOL-10** | Customer Login and Authentication | 4 | 3 | 1 | 75.00% | `TOOL-14` |
| **TOOL-11** | Product Filtering, Sorting & Search | 4 | 3 | 1 | 75.00% | `TOOL-15` |
| **TOOL-12** | Shopping Cart (Add, Update, Remove) | 3 | 1 | 2 | 33.33% | `TOOL-16`, `TOOL-17`, `TOOL-18` |
| **TOOL-13** | End-to-End Checkout & Invoices | 1 | 0 | 1 | 0.00% | `TOOL-19` |
| **Total** | **All Modules** | **16** | **11** | **5** | **68.75%** | **6 Bugs** |

### Execution Coverage & Traceability Artifacts
- **Full Traceability Report (Requirements → Test Cases → Execution → Bugs):** [View Traceability Report (PDF)](./docs/jira-zephyr/traceability-report.pdf)

![Test Execution Results by Coverage](./docs/jira-zephyr/execution-coverage-by-story.png)

---

## 3. Defect Summary Log

Six atomic functional bugs were identified, isolated, and documented in Jira with reproducible steps and visual evidence:

| Bug ID | Module | Summary | Severity | Priority | Visual Evidence |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **TOOL-14** | Auth | User is not redirected to `/auth/login` after signing out | Medium | Medium | [Screenshot](./docs/bug-evidences/auth_logout-no-redirect.png) |
| **TOOL-15** | Catalog | Price sort options (`Low - High` and `High - Low`) apply inverted ordering | Medium | Medium | [Low-High](./docs/bug-evidences/catalog_sort-price-low-to-high-inverted.png) / [High-Low](./docs/bug-evidences/catalog_sort-price-high-to-low-inverted.png) |
| **TOOL-16** | Cart | Adding an available product triggers an error toast (`"Oeps, something went wrong."`) despite updating the cart badge | Major | Medium | [Screenshot](./docs/bug-evidences/cart_add-item-displays-error-toast.png) |
| **TOOL-17** | Cart | Individual item line subtotals display `$00.00` instead of calculating `Price × Quantity` | Major | Medium | [Screenshot](./docs/bug-evidences/cart_line-subtotals-display-zero.jpg) |
| **TOOL-18** | Cart | Clicking the remove (`×`) button does not delete items from the cart | Major | High | [Screenshot](./docs/bug-evidences/cart_remove-item-button-unresponsive.png) |
| **TOOL-19** | Checkout | Completed purchase does not generate an invoice record in `My Account > Invoices` | Major | High | [Screenshot](./docs/bug-evidences/invoices_missing-after-purchase.png) |

---

## 4. REST API Testing & Root-Cause Isolation (Postman)

To verify backend behavior directly and separate **Frontend vs. Backend** defects on `https://api-with-bugs.practicesoftwaretesting.com`, a 5-request Postman suite (`TC-API-01` through `TC-API-05`) with 11 automated assertions (`11/11` passed) was executed via Collection Runner using a dynamic `auth_token` stored in the environment (sanitized before export).

* **Frontend-Layer Defects Confirmed (`TOOL-15` & `TOOL-19`):** `GET /products?sort=price,asc` returns products properly sorted by ascending price (`TC-API-03`) and `GET /invoices` returns valid persisted invoice records (`TC-API-05`), isolating both issues to the **Frontend** rather than the API/database layer.
* **Client-Side Cart Architecture (`TOOL-16` / `TOOL-17`):** `POST /carts` returns `404 Not Found` and DevTools shows no cart API requests when adding items, confirming that cart state and subtotal calculations are handled client-side in this `with-bugs` build.
* **Artifacts & Documentation:** [Postman Suite README](./postman/README.md) · [Collection (`toolshop-api-tests.collection.json`)](./postman/toolshop-api-tests.collection.json) · [Sanitized Environment (`toolshop-bug-environment.json`)](./postman/toolshop-bug-environment.json) · [Runner Results](./postman/postman-runner-results.png)

---

## 5. Release Recommendation (Go / No-Go)

**Status:** **NO-GO**

Although core user registration (`TOOL-9`) and keyword/category filtering (`TOOL-11`) operate reliably, critical revenue-impacting defects block the end-to-end purchase flow: users cannot remove unwanted items from the cart (`TOOL-18`), line subtotals render `$00.00` (`TOOL-17`), and completed orders fail to persist invoices under user accounts (`TOOL-19`). Release is not recommended until `TOOL-16` through `TOOL-19` are resolved and verified via regression testing.
