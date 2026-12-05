# AGENTS.md

Instructions for every coding agent. Humans read `README.md` and `ARCHITECTURE.md`.

## Role

A starter template for a REST API on Hono and Cloudflare Workers: JWT auth, zod-validated routes, and a generated OpenAPI document. The `todo` resource is the example every new resource copies.

## Commands

The package manager is Bun. Local setup is in `README.md` and `CONTRIBUTING.md`.

| Task                    | Command                |
| ----------------------- | ---------------------- |
| Verify before hand-back | `bun run verify`       |
| Start local Worker      | `bun start`            |
| All tests               | `bun run test`         |
| Unit tests              | `bun run unit`         |
| Integration tests       | `bun run integration`  |
| Type check              | `bun run type:check`   |
| Lint check              | `bun run lint:check`   |
| Format check            | `bun run format:check` |
| Lint and format, fixing | `bun run fix`          |
| Generate OpenAPI client | `bun run genapi`       |
| Deploy to `dev`         | `bun run deploy`       |

Run `bun run verify` before handing work back. It runs the lint check, the type check, and all tests.
Never hand back a failure: fix it, then run the command again.

Do not run `deploy` or `undeploy` unless asked.

## Routing

- Before editing `src/**`, read `src/AGENTS.md`.
- Before adding a dependency or crossing a module boundary, read `ARCHITECTURE.md`.
- Before naming a domain concept, read `GLOSSARY.md`.
- Before writing or changing a test, read `docs/testing.md`.
- Before writing an architecture decision, read `docs/adr/README.md`.
- Before changing these instruction files, read `docs/agents.md`.
- Before treating a convention as enforced, read `docs/guardrails.md`.
- Before adding a convention after review, read `docs/maintenance.md`.

## Non-negotiables

- The `AGENTS.md` closest to the file being changed wins over the root file.
- The code is the source of truth. When a document and the code disagree, report the gap. Do not invent a reconciliation in the same task.
- A rule lives in one file. Local rules live in the nearest `AGENTS.md`. The root file keeps shared rules only.
- Never commit `wrangler.toml`, `.dev.vars`, or real secrets. `wrangler.default.toml` holds placeholder values only.

## Boundaries

Imports flow `server.ts → routes.ts → api → services`, with `middlewares`, `models`, and `common` underneath. Details in `ARCHITECTURE.md`. `bun run lint:check` enforces the directions and the `@/` alias, through the `boundaries/dependencies` and `no-restricted-imports` rules in `eslint.config.mjs`. A new top-level folder under `src/` fails lint until it is added there as an element.

## Maintenance

Keep these files current as the code changes.
Read `docs/maintenance.md` before adding a rule after a review.
