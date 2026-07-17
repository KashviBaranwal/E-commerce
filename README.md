# Provisions — Full-Stack E-Commerce App (MERN)

A complete e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js), with Stripe payments and JWT authentication.

## Features
- Product listing with search and category filters
- Product detail pages
- Shopping cart (persisted in the browser)
- JWT-based user authentication (register/login)
- Checkout flow that creates an order, then hands off to **Stripe Checkout** for payment
- Stripe webhook that marks orders paid when payment completes
- Order history for customers
- Admin dashboard: create/edit/delete products, view all orders, update order status
- Server-side price recalculation on order creation (never trusts client-sent totals)

## Tech stack
React.js (Vite + Tailwind) · Node.js · Express.js · MongoDB (Mongoose) · Stripe API · JWT · bcrypt

## Project structure
```
ecommerce-app/
  backend/    Express API, MongoDB models, JWT auth, Stripe integration
  frontend/   React app (Vite)
```

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
- `MONGO_URI` — your MongoDB connection string (local `mongodb://127.0.0.1:27017/ecommerce`, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)
- `JWT_SECRET` — any long random string
- `STRIPE_SECRET_KEY` — from your [Stripe test dashboard](https://dashboard.stripe.com/test/apikeys)
- `STRIPE_WEBHOOK_SECRET` — from `stripe listen` (see below) or your Stripe webhook settings
- `CLIENT_URL` — `http://localhost:5173` for local dev

Seed sample products + an admin account (`admin@example.com` / `admin123`):
```bash
npm run seed
```

Start the API:
```bash
npm run dev
```
Runs on `http://localhost:5000`.

### Stripe webhook (local testing)
Install the [Stripe CLI](https://stripe.com/docs/stripe-cli), then:
```bash
stripe listen --forward-to localhost:5000/api/payments/webhook
```
This prints a `whsec_...` value — put it in `STRIPE_WEBHOOK_SECRET` in `.env`.

## 2. Frontend setup

```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173` and proxies `/api` requests to the backend.

## 3. Try it out
1. Visit `http://localhost:5173`, register an account, add products to your cart.
2. Go to checkout, fill in a shipping address, and you'll be redirected to Stripe Checkout.
3. Use Stripe's test card `4242 4242 4242 4242`, any future expiry, any CVC.
4. After payment, you're redirected back and (if the webhook is running) the order flips to "paid".
5. Sign in as `admin@example.com` / `admin123` and visit `/admin` to manage products and order statuses.

## Notes on production readiness
This is a strong portfolio/demo build. Before shipping to real users you'd want to add: rate limiting, input validation middleware (e.g. Joi/Zod), refresh tokens, image uploads (e.g. S3 + multer) instead of raw URLs, pagination on the admin views, and automated tests.
