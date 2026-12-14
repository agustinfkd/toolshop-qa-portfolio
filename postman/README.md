# 🧪 REST API Testing Suite — Practice Software Testing (Toolshop)

Automated REST API test suite built in **Postman** to validate core backend endpoints, verify authentication flows, and isolate **Frontend vs. Backend** root causes for defects detected during exploratory testing on the `with-bugs` build.

---

## 📁 Repository Artifacts

* `toolshop-api-tests.collection.json` — Postman Collection (v2.1) organized into 4 functional modules with 5 automated test cases and 11 JavaScript assertions (`pm.test`).
* `toolshop-bug-environment.json` — Sanitized environment configuration (`base_url` and dynamic `auth_token` placeholder).
* `postman-runner-results.png` — Collection Runner execution report (`11/11` assertions passed, `0` errors).

---

## 📋 Test Suite Coverage & Automated Assertions

| Test ID | Module | Method & Endpoint | Validations (`pm.test`) |
| :--- | :--- | :--- | :--- |
| **TC-API-01** | `01 - Auth` | `POST /users/login` | Verifies `200 OK`, validates non-empty JWT `access_token`, and dynamically stores `auth_token` in the environment. |
| **TC-API-02** | `01 - Auth` | `POST /users/login` | Negative test with invalid credentials; verifies `401 Unauthorized` and structured `error` payload. |
| **TC-API-03** | `02 - Catalog & Products` | `GET /products?sort=price,asc` | Verifies `200 OK`, response latency `< 3000ms`, and ascending numerical sorting of product prices. |
| **TC-API-04** | `03 - Users & Profile` | `GET /users/me` | Authenticates via `Bearer Token` (`{{auth_token}}`); verifies `200 OK` and matching user email. |
| **TC-API-05** | `04 - Invoices` | `GET /invoices` | Authenticates via `Bearer Token` (`{{auth_token}}`); verifies `200 OK` and invoice history array structure. |

---

## 🔍 Root Cause Isolation (Frontend vs. Backend Findings)

Executing direct API tests against `https://api-with-bugs.practicesoftwaretesting.com` isolated the architectural layer of defects logged during UI testing:

* **Catalog Price Sorting (`TOOL-15`):** `GET /products?sort=price,asc` returns items strictly ordered by ascending price (`TC-API-03`), confirming the defect originates in the **Frontend** rendering/sorting logic rather than the database query.
* **Invoice History Display (`TOOL-19`):** `GET /invoices` returns `200 OK` with complete persisted invoice records (`TC-API-05`), isolating the missing/broken invoice history behavior to the **Frontend** view layer.
* **Shopping Cart Architecture (`TOOL-16` / `TOOL-17`):** Probing `POST /carts` returns `404 Not Found` (`Resource not found`), and Chrome DevTools network inspection confirms no cart API calls are dispatched when adding items. In this build, cart state and subtotal calculations are handled entirely in **Frontend storage**, explaining why cart calculation errors occur client-side.

---

## 🚀 How to Run Locally

1. Import `toolshop-api-tests.collection.json` and `toolshop-bug-environment.json` into **Postman**.
2. Select **Toolshop - Bug Environment** in the top-right environment selector.
3. Open **Collection Runner** on **Toolshop REST API Tests** and click **Start run** (ensure `TC-API-01` runs first so `auth_token` is populated automatically for `TC-API-04` and `TC-API-05`).

---

## ✅ Execution Evidence

![Postman Collection Runner Results](./postman-runner-results.png)
