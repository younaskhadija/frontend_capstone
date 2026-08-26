# Workflow & Prompt Comparison Report: Store Profile Settings

## 1. Overview & Setup
This drill compares AI-assisted development using a single vague prompt versus a structured prompt incorporating file references, explicit constraints, and a test-driven verification loop. The feature selected was the **Store Profile Settings Form** for an e-commerce platform.

## 2. Diff Analysis & Technical Comparison

### Correctness & Edge Cases
- Round One (Vague): The AI generated a basic uncontrolled HTML form without specific validation rules. Edge cases like invalid Tax IDs or non-integer Minimum Order Quantities (MOQ) were completely unhandled.
- Round Two (Precise): The AI implemented explicit validation rules (`storeName` length, regex for `taxId`, positive integer for `minimumOrderQuantity`) and ensured clean controlled input states.

### Accessibility (a11y)
- Round One: Form inputs lacked proper accessibility bindings (`htmlFor` / `id` matching) and standard ARIA attributes for error states.
- Round Two: Proper `<label>` elements were linked using `htmlFor`, and error messages were explicitly configured with `aria-describedby` and accessibility associations.

### AI Mistakes Caught & Fixed
During Round Two, the AI noted that test suites couldn't be executed directly due to the initial repository lacking a test runner setup (`package.json`). However, explicit prompting forced the AI to handle type conversion explicitly (coercing string inputs to numbers for `minimumOrderQuantity`) before submitting payload data.

## 3. Review Effort & Time Efficiency
Round Two required slightly more initial thought to draft the prompt, but it produced complete production-ready code with unit tests included in a single run. Round One generated quick code, but required extensive manual fixes for validation, accessibility, and structural requirements.