# Module 03 — Request, Response and Route Parameters

## Run

From the Express Lab root:

```bash
node 03-request-response-route-parameters-revision.js
```

## Tests

- Browser GET `/users/42` → `User ID: 42`
- Browser GET `/users?name=Rudra` → `User Name: Rudra`
- Browser GET `/api/status` → JSON status response
- Hoppscotch POST `/users` with JSON body `{"name":"Rudra"}` → JSON response

For POST, set `Content-Type: application/json` and use raw JSON in the body.

## Important

This is a learning revision example. It validates basic input but does not persist users to a database.
