# MCP Test Development Instructions

## Project Context
- This project uses Playwright with TypeScript for end-to-end testing.
- Test files are located in the `tests/page-tests/` directories.
- Page Object Models are in the `pages/` directory.

## Test File Rules
- Place new test files in the `tests/page-tests/` directory.
- Name test files using `.spec.ts` suffix and descriptive names (e.g., `feature-action.spec.ts`).
- Use Playwright test runner syntax and TypeScript.
- For POM-based tests, use `.pom.spec.ts` suffix and import relevant page objects from `pages/`.

## Test Structure
- Each test should be independent and idempotent.
- Use `test.describe`, `test.beforeEach`, and `test.afterEach` for setup/teardown.
- Prefer async/await for all Playwright actions.
- Use assertions from Playwright's expect API.

## Page Object Model (POM)
- Import page objects from the `pages/` directory.
- Encapsulate page interactions in page object methods.
- Do not duplicate selectors or logic in test files—use POM methods.

## Coverage & Best Practices
- Cover main user flows and edge cases.
- Avoid hardcoded waits; use Playwright's built-in waiting mechanisms.
- Use clear, descriptive test names and comments.
- Clean up any created data or state after each test.

## Output & Reporting
- Ensure tests generate Playwright reports in the `playwright-report/` directory.
- On failure, capture error context and screenshots if possible.

## General Guidelines
- Follow TypeScript and Playwright coding standards.
- Keep tests readable and maintainable.
- Do not modify files outside the `tests/`, `tests/page-tests/`, or `pages/` directories unless instructed.

---
These rules are mandatory for all MCP-generated tests in this project.

