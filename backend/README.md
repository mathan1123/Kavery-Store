# Prism Store API - Express + MongoDB

## Setup
1. Install Node.js 18+ and run MongoDB locally, or create a MongoDB Atlas database.
2. Open a terminal in `backend/` and run `npm install`.
3. Copy `.env.example` to `.env`. Set `MONGODB_URI`, a long random `JWT_SECRET`, and a unique `ADMIN_EMAIL` plus strong `ADMIN_PASSWORD` (12+ characters). The server and seed command do not provide default admin credentials.
4. Run `npm run seed` to create the admin account and import the starter products. Run it again after changing `ADMIN_PASSWORD` to sync the admin account with the new password.
5. Run `npm run dev`. API health check: `http://localhost:5000/api/health`.
6. In another terminal, open `frontend/`, run `npm install`, then `npm run dev`.

## Endpoints
- `POST /api/auth/register` - `{name,email,password}` (minimum 8 characters)
- `POST /api/auth/login` - `{email,password}`; returns JWT + user
- `GET /api/auth/me` - authenticated profile
- `GET /api/products` - public product data (excludes supplier purchase cost); optional `?category=electronics` or `?featured=true`
- `POST /api/products/visual-search` - multipart image upload (`image`, JPEG/PNG/WebP, up to 8 MB); returns ranked catalog product IDs and cosine similarity scores
- `GET /api/products/:id` - public product data (excludes supplier purchase cost)
- `GET /api/products/admin` - admin-only product data, including supplier purchase cost
- `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id` - admin only
- `POST /api/orders` - authenticated checkout
- `GET /api/orders/mine` - customer's orders
- `GET /api/orders` - admin order list
- `PATCH /api/orders/:id/status` - admin status update `{status}`

Protected requests: `Authorization: Bearer <token>`.

Visual search runs the `Xenova/clip-vit-base-patch32` image embedding model in the backend. The model files are downloaded and cached by Transformers.js on first use; no hosted AI API key is required. Product image embeddings are cached in MongoDB by SHA-256 image content, so unchanged images are not re-embedded on subsequent searches. Product images must be local `/uploads/` or `/products/` assets, or publicly reachable HTTPS image URLs.

## Frontend API helper
The project includes `src/lib/api.ts` and root `.env.example`. Create root `.env` with `VITE_API_URL=http://localhost:5000/api` and use `apiRequest()` for frontend calls.

## Frontend integration
The storefront reads products, authenticates users, submits checkout orders, and manages products and order status through this API. Cart, wishlist, and appearance preferences remain in browser storage. The API calculates checkout prices and shipping from current product data. Card/UPI selections are order preferences only; no payment gateway is integrated. For reliable multi-item concurrent stock updates, use MongoDB transactions on a replica set or Atlas.
