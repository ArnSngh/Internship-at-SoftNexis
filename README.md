# MERN Products App

A full-stack MERN (MongoDB, Express, React, Node.js) application covering all 4 tasks:

| Task | Feature |
|------|---------|
| 1 | REST API with Express + MongoDB CRUD |
| 2 | React frontend with Axios, React Router |
| 3 | JWT Authentication (register/login + protected routes) |
| 4 | Pagination, file uploads, text search, Redux Toolkit |

---

## Project Structure

```
mern-products/
├── backend/          ← Express + Mongoose API
│   ├── server.js
│   ├── .env.example
│   ├── models/
│   │   ├── Product.js
│   │   └── User.js
│   ├── controllers/
│   │   ├── productController.js
│   │   └── authController.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── authRoutes.js
│   └── middleware/
│       ├── auth.js
│       ├── validateProduct.js
│       └── upload.js
└── frontend/         ← React + Redux Toolkit
    └── src/
        ├── app/store.js
        ├── features/productsSlice.js
        ├── context/AuthContext.js
        ├── services/api.js
        └── components/
            ├── Navbar.js
            ├── ProductList.js
            ├── AddProduct.js
            ├── ProductDetail.js
            ├── Login.js
            ├── Register.js
            └── ProtectedRoute.js
```

---

## Prerequisites

- **Node.js** v18+
- **MongoDB** (local installation or [MongoDB Atlas](https://www.mongodb.com/atlas))

---

## Setup & Run

### 1. Backend

```bash
cd backend

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env — set MONGODB_URI and JWT_SECRET

# Start development server
npm run dev          # with nodemon (auto-reload)
# or
npm start            # production
```

Backend runs on **http://localhost:3001**

### 2. Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend runs on **http://localhost:3000** and proxies `/api` calls to the backend automatically (via `"proxy"` in package.json).

---

## API Endpoints

### Auth
| Method | Endpoint | Body | Auth |
|--------|----------|------|------|
| POST | `/api/auth/register` | `{ email, password }` | — |
| POST | `/api/auth/login` | `{ email, password }` | — |

### Products
| Method | Endpoint | Params / Body | Auth |
|--------|----------|---------------|------|
| GET | `/api/products` | `?page=1&limit=10&query=term` | — |
| GET | `/api/products/:id` | — | — |
| GET | `/api/products/search` | `?query=term` | — |
| POST | `/api/products` | `FormData (name, price, image…)` | ✅ JWT |
| PUT | `/api/products/:id` | `FormData` | ✅ JWT |
| DELETE | `/api/products/:id` | — | ✅ JWT |

Pass the JWT in the **`x-auth-token`** request header.

---

## Features

### Task 1 — Basic CRUD API
- Express server with Mongoose connection
- Full CRUD for Products (`name`, `price`, `description`, `category`, `inStock`, `image`)
- express-validator input validation
- Global error handling middleware

### Task 2 — React Frontend
- **ProductList** — grid of all products with delete
- **AddProduct** — form with image upload preview
- **ProductDetail** — single view with inline edit
- React Router 6 client-side navigation
- Axios service layer (`src/services/api.js`)

### Task 3 — JWT Authentication
- User model with bcrypt password hashing (`salt rounds = 10`)
- `/register` & `/login` endpoints issuing 1-hour JWTs
- `protect` middleware verifying tokens on write operations
- AuthContext (React Context API) for global auth state
- ProtectedRoute component redirects to login when unauthenticated
- Token stored in `localStorage`, injected via Axios interceptor

### Task 4 — Advanced Features
- **Pagination** — `?page=1&limit=10` with metadata in every list response
- **Text Search** — MongoDB text index on `name` + `description`, sorted by relevance score
- **Image Uploads** — Multer disk storage (`uploads/` folder), 5 MB limit, images/only
- **Redux Toolkit** — `configureStore`, `createSlice`, `createAsyncThunk` for products
- Selective field projection (`.select(...)`) and `.lean()` for performance

---

## Environment Variables (`.env`)

```
MONGODB_URI=mongodb://localhost:27017/mern-products
JWT_SECRET=change_this_to_something_long_and_random
PORT=3001
```

---

## Image Uploads (Cloudinary — Production)

Local disk storage is used by default. To switch to Cloudinary:

1. `npm install cloudinary multer-storage-cloudinary` (inside `backend/`)
2. Add to `.env`:
   ```
   CLOUD_NAME=your_cloud_name
   CLOUD_API_KEY=your_key
   CLOUD_API_SECRET=your_secret
   ```
3. Follow the instructions at the bottom of `backend/middleware/upload.js`.
