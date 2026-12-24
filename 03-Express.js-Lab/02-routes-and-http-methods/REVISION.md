# Module 02 Revision — Routes and HTTP Methods

## Current topic: GET vs POST

- `app.get('/tasks', handler)` handles GET requests to `/tasks`.
- `app.post('/tasks', handler)` handles POST requests to `/tasks`.
- The path can be the same because Express matches both the HTTP method and path.
- Typing a URL into the browser address bar normally sends a GET request.
- Use Hoppscotch or Postman to send POST requests.

## Current example

```js
app.get("/tasks", (req, res) => {
  res.send("All tasks");
});

app.post("/tasks", (req, res) => {
  res.send("Create a new task");
});
```

## Verified

- [x] GET `/tasks` returns `All tasks`.
- [x] POST `/tasks` returns `Create a new task`.

## Not implemented yet

The POST route is only a placeholder response. It does not read a request body or create a task yet.

## Next topics

- Why the browser address bar uses GET.
- PUT vs PATCH.
- DELETE.
- Method/path matching and testing with an API client.
