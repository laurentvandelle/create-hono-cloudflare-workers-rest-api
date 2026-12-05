# Architecture

Operational rules for agents live in `AGENTS.md`. This file is background.

## Intent

A starter template for a REST API built with Hono and deployed to Cloudflare Workers. It ships one example resource (`todo`), JWT authentication, zod validation, and an OpenAPI document served through Swagger UI. Projects are created from it with `npx degit`.

## Modules

| Path                  | Role                                                                                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/server.ts`       | Worker entry point. Registers the error handler, the JWT and env middlewares, the Swagger UI (`/public/api`) and the OpenAPI document (`/public/api-json`), then mounts `routes.ts`. |
| `src/routes.ts`       | Mounts each resource router under its base path: public routers under `/public/...`, authenticated routers at the root.                                                              |
| `src/api/<resource>/` | One folder per resource: `*.routes.ts` (OpenAPI routes), `*-public.routes.ts` (routes without auth), a controller file, and `dtos/` with one zod input/output pair per endpoint.     |
| `src/services/`       | Business logic called by controllers. No Hono types.                                                                                                                                 |
| `src/middlewares/`    | Hono middlewares and the `controller()` / `route` helpers that wrap controllers and build OpenAPI route configs.                                                                     |
| `src/models/`         | Shared types and zod schemas: env variables, HTTP errors, success/error envelopes, DTO input/output types, `User`.                                                                   |
| `src/common/`         | Process-wide helpers: the env holder (`getEnv` / `setEnv`) and the pino logger.                                                                                                      |
| `src/swagger.ts`      | Bun script behind `bun run genapi`: writes `swagger.json` and runs the OpenAPI generator configured in `openapitools.json` into `dist/`.                                             |

## Boundaries

Imports point in one direction:

```
server.ts → routes.ts → api/<resource>/*.routes.ts → controller → services
                                      ↘ middlewares ↘ models, common
```

- Controllers receive a plain `Input` object (`body`, `params`, `queryParams`, `user`) built by `controller()`. They do not touch the Hono `Context`.
- Services take plain values and return plain values.
- `models/` and `common/` import nothing from `api/`, `services/`, or `middlewares/`.
- Every import inside `src/` uses the `@/` alias for `src/`, including imports within one resource folder (configured in `tsconfig.json` and `jest.config.json`).

ESLint enforces these directions and the alias (`eslint.config.mjs`, run by `bun run lint:check` and `bun run verify`). Each top-level folder of `src/` is a boundaries element, and files directly in `src/` are entry files. Only test files may import Jest.

## Runtime

1. `jwtMiddleware` runs on every request. A URL containing `public` skips it. Otherwise it verifies the `Authorization: Bearer` token with `JWT_SECRET` and stores the payload as `user` on the context.
2. `envMiddleware` validates the Worker bindings against `envVariablesSchema` once and stores them for `getEnv()`.
3. The route runs through `controller()`, which parses the input, logs input and output, calls the controller, and wraps the result as `{ success: true, data }` unless `useCustomOutput` is set.
4. A thrown `HttpError` becomes an `HTTPException` with its status. Anything else becomes a 500 `UNKNOWN_ERROR`. `errorHandler` renders `{ success: false, error: { name } }`.

Environment variables come from `wrangler.toml` (`env.local`, `env.dev`, `env.prod`). `wrangler.toml` is git-ignored and copied from `wrangler.default.toml`.

## Out of scope

No database or persistence: `todo.service.ts` returns strings. No integration tests exist yet, although the `integration` script is wired.
