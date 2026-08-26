# CLAUDE.md

## Project Overview
This is my capstone project for the Frontend Engineering with AI internship track.
The goal is to practice AI-assisted frontend development, using an AI coding assistant to help build, review, and improve the project throughout the internship.

## Tech Stack
- Language: JavaScript / TypeScript
- Framework: React
- Package manager: npm
- Editor: VS Code
- AI Assistant: Gemini CLI

## Development Commands
These commands are standard for this React/npm setup (and can be run via the package manager):
- **Start Development Server:** `npm start`
- **Build Project:** `npm run build`
- **Run Tests:** `npm test`
- **Lint Code:** `npm run lint` or `npx eslint .`
- **Format Code:** `npx prettier --write .`

## Conventions
- Commit messages follow Conventional Commits format (e.g., `feat:`, `fix:`, `docs:`, `chore:`)
- Code style: Prettier defaults, 2-space indentation
- Branch naming: `main` for stable code, feature branches for new work

## Notes for AI Assistant
- Prefer clear, well-commented code
- Ask before making large structural changes to the project
- Follow the conventions listed above when suggesting commits or code changes

## Development Rules & Conventions

1. **Schema Validation & Error Handling:** All interactive forms MUST enforce explicit input validation schemas (e.g., regex pattern matching, string length, and numeric type coercion) with user-friendly error messages before handling submission payloads.
2. **Accessibility (a11y) Standards:** Every form control must be linked to a dedicated `<label>` element using matching `htmlFor`/`id` attributes. Field-level error messages must be bound using `aria-describedby` and `role="alert"`.
3. **Verification Loop & Testing Environment:** Every new UI feature must include unit tests covering happy path submissions, invalid edge cases, and boundary values. Tests must execute within a configured DOM environment (e.g., Vitest with `jsdom`) and pass clean before code is merged.