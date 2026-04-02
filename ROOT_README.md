# Project Overview

This Laravel application (`app/`, `routes/`, etc.) exposes a JSON API under `/api`.
A separate React front‑end lives inside `frontend/learn_react/` and consumes the API.

## Development steps

1. Start Laravel backend (calls the API routes in `routes/api.php`):
   ```bash
   php artisan migrate --seed
   php artisan serve --host=127.0.0.1 --port=8000
   ```
2. Open a second terminal and CD into `frontend/learn_react`:
   ```bash
   npm install   # once, or after editing package.json
   npm run dev   # starts Vite server on port 5173
   ```

The React code uses `apiFetch()` (see `src/api/apiFetch.jsx`) to call the Laravel endpoints.  The default base URL is `http://127.0.0.1:8000/api`; it can be overridden using the `VITE_API_BASE` environment variable in the frontend.

CORS is configured in `config/cors.php` and now permits all origins during development (set `CORS_ALLOWED_ORIGINS` in `.env` for production restrictions).

## API/Frontend mapping

The following table shows each API route that the frontend touches:

| Frontend call                | HTTP verb & URL                      | Controller method
|------------------------------|--------------------------------------|------------------
| login/register              | POST `/api/login`, `/api/register`   | `ApiAuthController@...`
| `/categories`               | GET `/api/categories`                | `CategoryController@index`
| `/products`                 | GET `/api/products`                  | `ProductController@index`
| `/products/:id`             | GET `/api/products/{id}`             | `ProductController@show`
| `/products/:id/reviews`     | GET, POST `/api/products/{id}/reviews` | `ReviewController@index|store`
| `/cart`                    | GET/POST/PUT/DELETE `/api/cart/*`     | `CartController`
| `/orders`, `/orders/:id`   | GET/POST `/api/orders*`              | `OrderController`
| admin endpoints (`/api/admin/...`) | various | admin versions of controllers

All routes exist in `routes/api.php` and are protected by `auth:sanctum` or `is_admin` middleware as appropriate.

## Fixes applied

* Added support for Vite environment variables in `apiFetch.jsx`.
* Created a `vite.config.js` inside the React project with a `/api` proxy so that the dev server can forward requests to Laravel and avoid CORS errors.
* Updated `package.json` to include `@vitejs/plugin-react`.
* Made CORS origins configurable and default to `*` in `config/cors.php`.
* Added documentation on running both servers and troubleshooting a "page unavailable" error.

With these changes the backend and frontend are fully wired together; loading `http://localhost:5173` with both servers running should show the React UI and API calls succeed.  If you still see a blank or "invalid page" message, inspect the browser console/network tab as described in the documentation.