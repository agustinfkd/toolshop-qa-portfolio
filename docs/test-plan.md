# Test Plan - Toolshop E-Commerce Platform

## 1. Objective
The objective of this test plan is to define the testing strategy, scope, resources, and schedule for validating the core e-commerce functionalities and REST APIs of the **Toolshop** web application (`with-bugs.practicesoftwaretesting.com`). The goal is to identify critical functional defects and ensure a reliable end-to-end user purchase flow prior to release.

## 2. Scope
### In-Scope (Epics 1 to 4):
* **Epic 1 - User Management & Authentication:** User registration, login, logout, and input field validations.
* **Epic 2 - Product Catalog & Search:** Product listing, filtering by category/brand/price range, sorting, and keyword search.
* **Epic 3 - Shopping Cart Management:** Adding/removing items, updating product quantities, stock validation, and price calculation.
* **Epic 4 - Checkout & Invoicing:** Shipping address confirmation, payment method selection, order placement, and invoice generation.
* **REST API Testing (Postman):** Authentication token handling, product catalog retrieval, and order creation endpoints.
* **UI Test Automation (Playwright):** Automated End-to-End regression suite covering critical user journeys (Happy Paths & key negative scenarios).

### Out-of-Scope:
* Administration panel functionalities (Sprint 5 features: user management, product CRUD, messages).
* Performance, load, and stress testing.
* Penetration and advanced security testing.
* Legacy browser compatibility (e.g., Internet Explorer).

## 3. Test Strategy & Techniques
* **Functional / Black-Box Testing:** Verification of business requirements and Acceptance Criteria from an end-user perspective.
* **Equivalence Partitioning & Boundary Value Analysis (BVA):** Testing valid and invalid input partitions on forms (e.g., email formats, password length boundaries, cart quantities set to `0`, `1`, or exceeding available stock).
* **Negative Testing:** Deliberately entering invalid credentials, missing required fields, or attempting restricted actions to verify graceful error handling.
* **Exploratory Testing:** Time-boxed sessions (20 minutes per module) to uncover usability flaws and edge-case defects.
* **API Integration Testing:** Validating HTTP status codes (`200`, `201`, `400`, `401`, `404`), JSON schema integrity, response times, and chained requests.

## 4. Test Environment & Tools
* **Application Under Test (AUT):** `https://with-bugs.practicesoftwaretesting.com`
* **Reference Baseline:** `https://practicesoftwaretesting.com`
* **API Documentation (Swagger):** `https://api-with-bugs.practicesoftwaretesting.com/api/documentation`
* **Browser & OS:** Google Chrome (Latest Stable) on macOS.
* **Test Management:** Jira & Zephyr Squad/Scale.
* **API & Automation Tools:** Postman, Playwright (TypeScript), GitHub Actions.

## 5. Entry & Exit Criteria
### Entry Criteria:
* Test environment is accessible and responsive.
* User Stories and Acceptance Criteria are defined in Jira.
* Valid test user accounts are created.

### Exit Criteria:
* 100% of designed test cases executed in Zephyr.
* 100% of identified defects logged in Jira with clear reproduction steps, severity/priority classification, and visual evidence.
* Postman collection executed with automated assertions passing for expected endpoints.
* Core Playwright E2E suite integrated and passing in CI/CD.
