# Repository instructions

## Build, test, and lint

Use pnpm from the repository root.

- Run the test suite: `pnpm exec vitest run`
- Run one test file: `pnpm exec vitest run packages/framework/test/reactive.test.ts`
- Lint the repository: `pnpm lint`
- Lint one file: `pnpm exec oxlint --type-aware --type-check <path>`
- Check formatting: `pnpm fmt:check`
- Check formatting for one file: `pnpm exec oxfmt --check <path>`
- Build the Chrome extension: `pnpm --filter @app/translation-chrome build`
- Start the Chrome extension in development: `pnpm --filter @app/translation-chrome dev`
- Start the API server: `pnpm --filter @fpfe/server dev`

Vitest is configured at the root to discover projects under `packages/*`; the current test suite is in `packages/framework/test`.
There is no root build script.

## Architecture

This is a pnpm workspace containing `apps/*`, `packages/*`, and the standalone `server` workspace.

- `packages/framework` is the shared `@xx/framework` package. Its public entrypoint re-exports reactive store APIs and DOM rendering APIs. Store path access and updates are handled by internal utilities.
- `packages/ui` is the shared `@xx/ui` package and depends on `@xx/framework`.
- `apps/translation-chrome` is a WXT browser extension. Its background, content, and popup entrypoints live under `src/entrypoints`; the popup consumes `@xx/framework`.
- `server` is a NestJS API. `src/main.ts` boots the application and configures its global prefix and Swagger docs; feature code is organized under modules, controllers, services, and DTOs.

The framework is still under active development: some reactive lifecycle and rendering APIs are placeholders, so check their implementation before relying on behavior.

## Conventions

- Keep workspace package references on the `workspace:*` protocol.
- In the server, `@/*` resolves to `server/src/*`; relative imports are used elsewhere.
- Follow the repository formatter settings: two-space indentation, single-quoted strings, and no semicolons.
- The root formatter and linter are Oxfmt and Oxlint; their configuration is in `.oxfmtrc.json` and `.oxlintrc.json`.
- WXT-generated TypeScript configuration is consumed by `apps/translation-chrome/tsconfig.json`; make extension TypeScript configuration changes through the WXT setup rather than replacing its generated base.