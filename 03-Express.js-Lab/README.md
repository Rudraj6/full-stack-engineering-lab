# Express.js Revision Files

These are runnable revision examples for the first two Express.js modules.

## Requirements

Install Express in the shared Express Lab root:

```bash
npm install express
```

## Run Module 01

```bash
node 01-express-introduction-revision.js
```

Open `/`, `/about`, `/contact`, and `/random` on `http://localhost:3000`.

## Run Module 02

Stop the first server with Ctrl+C, then run:

```bash
node 02-routes-and-http-methods-revision.js
```

- Browser GET: `http://localhost:3000/tasks`
- Test POST with Hoppscotch/Postman: `POST http://localhost:3000/tasks`
- PUT/PATCH/DELETE examples use `/tasks/:id`, e.g. `/tasks/3`.

Both files use port 3000, so run them one at a time unless you change the port in one file.
