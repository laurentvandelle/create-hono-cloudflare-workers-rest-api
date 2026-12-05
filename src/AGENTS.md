# AGENTS.md — src

Background: `ARCHITECTURE.md` at the repository root.

## Prohibitions

- Do not use the Hono `Context` in a controller or a service. Controllers take the `Input` object that `controller()` builds.
- Do not return error responses by hand. Throw a subclass of `HttpError` from `models/common/error.model.ts` (`BadRequestError`, `NotFoundError`, …) with an `UPPER_SNAKE_CASE` message.
- Do not read `c.env` outside middlewares. Use `getEnv()` from `common/env.ts`, and add each new variable to `envVariablesSchema`.
- Do not use `console`. Use `logger` from `common/logger.ts`.
- Do not use relative imports, even inside one resource folder. Use the `@/` alias. `bun run lint:check` rejects them.

## Shape

A resource lives in `api/<resource>/`:

- `dtos/<action>-<resource>.dto.ts` exports `<action>Input` (`body`, `params`, `queryParams` zod schemas, `satisfies InputDtoObject`), `<action>Output`, and the `Input<>` / `Output<>` types.
- The controller file exports one `<action><Resource>Controller(input)` per endpoint and delegates to `services/<resource>.service.ts`.
- `<resource>.routes.ts` registers each endpoint with `router.openapi(route.<method>(path, '<tag>', { input, output }), controller(fn))`.
- `<resource>-public.routes.ts` holds routes that need no token. They are mounted under `/public/...`.
- Mount every new router in `routes.ts`.

Functions declare their return type (`@typescript-eslint/explicit-function-return-type`).

## Tests

- Tests sit next to the file they test: `<name>.unit.test.ts` or `<name>.integration.test.ts`. The filename picks the Jest run, not a tag.
- Run `bun run unit` or `bun run integration`.

## Example

- `api/todo/todo.routes.ts`
- `api/todo/dtos/create-todo.dto.ts`
- `services/todo.service.unit.test.ts`
