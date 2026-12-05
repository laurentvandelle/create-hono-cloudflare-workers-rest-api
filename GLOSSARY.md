# Hono REST API template

The vocabulary of the API template: how requests are authenticated and how responses are shaped.

## Language

**Public route**:
A route served under `/public/...` that any caller can reach without a JWT.

**Auth route**:
A route that requires a valid bearer token. The token payload becomes the request's **User**.

**User**:
The identity carried by the JWT payload: a `userId` and an `email`.

**Success output**:
The response envelope `{ success: true, data }` that wraps a controller's result.

**Error output**:
The response envelope `{ success: false, error: { name } }` returned for any failure. `name` is an `UPPER_SNAKE_CASE` code ending in the error kind, such as `BODY_NOT_PROVIDED_BAD_REQUEST_ERROR`.
