# Repository Guidelines

## Project Structure & Module Organization

This repository is a TypeScript VS Code extension for converting ASCII text and hexadecimal values.

- `src/extension.ts` contains activation logic and the `asciioo.hexToAscii` and `asciioo.asciiToHex` commands.
- `src/test/extension.test.ts` contains extension-host tests.
- `out/` is generated JavaScript output; do not edit it directly.
- `package.json` contains extension metadata, contributed commands, and development scripts.
- `.vscode/` and `.vscode-test.mjs` contain VS Code test-launch configuration.

## Build, Test, and Development Commands

Run `npm install` after cloning to install the pinned development dependencies.

- `npm run compile` — compile TypeScript using `tsconfig.json`.
- `npm run lint` — run ESLint against `src`.
- `npm test` — compile, lint, and run the VS Code integration test suite through `vscode-test`.
- `npm run watch` — continuously recompile TypeScript while editing.
- `npm run vscode:prepublish` — perform the compile step used before publishing.

Use the VS Code Extension Development Host (F5) to manually exercise command registration and editor replacement behavior.

## Coding Style & Naming Conventions

Use TypeScript with tabs matching the existing source style, semicolons, and single-quoted imports/strings where consistent with nearby code. Prefer `camelCase` for variables and functions, `PascalCase` for types and classes, and descriptive command identifiers under the `asciioo.*` namespace. Keep extension resources disposable by registering them in `context.subscriptions`. Run `npm run lint` before submitting changes; ESLint currently checks TypeScript naming, curly braces, equality, thrown literals, and semicolons.

## Testing Guidelines

Tests use Mocha through `@vscode/test-cli` and execute inside a VS Code extension host. Add focused cases to `src/test/extension.test.ts` (or nearby test files), using descriptive test names. Cover both conversion directions, selection replacement, whitespace handling, and invalid input behavior when changing conversion logic. `npm test` is the authoritative local check; no separate coverage threshold is configured.

## Commit & Pull Request Guidelines

Existing history is minimal and uses short imperative-style subjects such as `Initial commit`. Keep commits focused and use concise imperative messages (for example, `Handle spaced hex input`). Pull requests should explain the user-visible behavior, summarize implementation choices, list validation commands run, and include screenshots or a short recording when editor behavior or command UX changes. Link a related issue when one exists.

## Security & Configuration Tips

Do not commit secrets, local VS Code settings, generated build output, or new packaged VSIX files unless a release task explicitly requires them. Validate user-selected input before converting it, especially when modifying hex parsing behavior.
