# Week 2 Node Express API

## Run locally

```bash
npm install
copy .env.example .env
npm start
```

The static home page is available at `http://localhost:3000/`.

## Endpoints

- `GET /api` returns `My Week 2 API!`.
- `GET /hello?name=Elissa&email=elissa@example.com` returns a greeting.
- `GET /user/:id` returns the requested user profile message.
- `POST /api/users` accepts JSON containing `name` and `email`.

Requests with missing required fields return HTTP 400. Invalid JSON also returns HTTP 400.
