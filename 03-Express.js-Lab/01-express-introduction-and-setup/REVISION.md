# Module 01 Revision — Express Introduction and Setup

## Key concepts

- `require('express')` loads Express with CommonJS.
- `express()` creates an Express application.
- `app.listen(port, callback)` starts the server.
- `app.get(path, callback)` handles matching GET requests.
- `req` represents the incoming request; `res` is used to send a response.
- `res.send()` sends the response body.
- `res.status(404).send('404 Not Found')` sets the real HTTP status to 404 and sends text.
- Sending the text `404 Not Found` alone does not set the status code.

## Routes practised

- `/` → `Hello World!`
- `/about` → `Welcome to the About Page!`
- `/contact` → `Contact Us`
- `/random` → deliberate HTTP 404 response

## Browser behaviour

Typing a URL in the address bar normally sends a GET request. Use Hoppscotch or Postman to test POST requests.

## Checkpoint

- [x] Server starts.
- [x] Basic routes work.
- [x] Actual 404 status code understood.
- [x] Basic GET and POST route signatures introduced.

## Next

Module 02 — Routes and HTTP Methods.
