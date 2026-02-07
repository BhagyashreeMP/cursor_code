# Antique Jewels — E-commerce Store

A full-stack e-commerce site for an antique jewellery store: browse products (with price and weight), cart, and checkout.

## Stack

- **Backend:** Python, FastAPI, SQLAlchemy, MySQL
- **Frontend:** React (Vite), React Router

## Prerequisites

- Python 3.10+
- Node.js 18+
- MySQL server (user: `root`, password: `Shridhar@1234` — or set `DATABASE_URL` in backend `.env`)

## Setup

### 1. MySQL

Create the database (if it does not exist):

```sql
CREATE DATABASE antique_jewelry;
```

If your MySQL password contains `@`, use URL encoding in `DATABASE_URL` (e.g. `Shridhar@1234` → `Shridhar%401234`).

### 2. Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
# source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
python seed_data.py
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API docs: http://localhost:8000/docs

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:5173

## Environment (optional)

- **Backend** `backend/.env`:
  - `DATABASE_URL` — MySQL connection string (default uses `root` / `Shridhar@1234` with DB `antique_jewelry`)
- **Frontend** `frontend/.env`:
  - `VITE_API_URL` — Backend base URL (default `http://localhost:8000`)

## Screens

- **Home** — Hero, featured products, trust strip
- **Browse** — Product grid with category, price, search filters
- **Product detail** — Image, description, price, weight, add to cart
- **Cart** — Line items, quantity, remove, total, proceed to checkout
- **Checkout** — Shipping and contact form, payment method, place order
- **Order confirmation** — Thank you, order number, summary

## APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | List categories |
| GET | `/api/products` | List products (query: category, min_price, max_price, search) |
| GET | `/api/products/{id}` | Product by ID |
| GET | `/api/cart` | Get cart (header: `X-Cart-Session`) |
| POST | `/api/cart` | Add item (body: `product_id`, `quantity`) |
| PUT | `/api/cart/items/{id}` | Update quantity |
| DELETE | `/api/cart/items/{id}` | Remove item |
| POST | `/api/checkout` | Create order from cart |
| GET | `/api/orders/{id}` | Get order by ID |

Cart is session-based; the frontend stores a session ID in `localStorage` and sends it as `X-Cart-Session`.
