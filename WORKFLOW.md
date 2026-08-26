# Workflow & Prompt Comparison Report: Store Profile Settings

## 1. Overview & Setup
This drill compares AI-assisted development using a single vague prompt versus a structured prompt incorporating file references, explicit constraints, and a test-driven verification loop. The target feature was a Store Profile Settings form designed for an e-commerce platform.

## 2. Diff Analysis & Technical Comparison

### Correctness & Edge Cases
- **Round One (Vague):** The AI generated a quick React component but omitted custom validation schemas. Edge cases—such as inputting non-integer values for Minimum Order Quantity (MOQ) or entering malformed Tax IDs—were ignored, leading to invalid local state.
- **Round Two (Precise):** The AI implemented strict boundary rules: string length limits (3–50 characters for Store Name), exact regex verification (`^[A-Z0-9]{8,12}$` for Tax ID), and positive integer coercion (`>= 1` for MOQ). Invalid inputs prevent submission and trigger instant feedback.

### Accessibility (a11y)
- **Round One:** Generated inputs lacked explicitly linked `<label>` tags and neglected ARIA attributes for dynamic error states.
- **Round Two:** Form controls were built with linked `htmlFor`/`id` pairs, `aria-invalid` state bindings, and dynamic error messages linked via `aria-describedby`.

### AI Mistakes Caught & Fixed
During Round Two test execution using Vitest, running the initial test suite produced a `ReferenceError: document is not defined`. Because React components require a browser DOM interface, running tests in a standard Node environment failed. Caught during the verification loop, this issue was resolved by introducing a `vitest.config.js` configuration specifying `environment: 'jsdom'`, allowing all 5 unit test cases to execute and pass.

## 3. Review Effort & Time Efficiency
Writing the precise prompt in Round Two required ~3 minutes of front-loaded planning. However, it generated production-ready code complete with a full unit test suite (`StoreProfileSettings.test.jsx`). Round One delivered code faster initially, but retrofitting basic edge-case handling, test suites, and WCAG accessibility standards would have required significantly more manual refactoring time. Structured prompting with verification loops reduces total development time end-to-end.