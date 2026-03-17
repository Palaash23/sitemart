# SiteMart — Backend API

A RESTful API for the SiteMart website template marketplace, built with **Node.js**, **Express**, **Prisma**, and **PostgreSQL**.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
```bash
cp .env.example .env
```
Fill in your values in `.env`:
- `DATABASE_URL` — PostgreSQL connection string (Supabase or Neon)
- `JWT_SECRET` — a long random string (see `.env.example` for generation command)
- `CLOUDINARY_*` — credentials from [console.cloudinary.com](https://console.cloudinary.com/)
- `FRONTEND_URL` — your React app's URL (default: `http://localhost:5173`)

### 3. Set Up the Database
```bash
# Push schema to your database
npm run db:push

# (Optional) Run seed data — creates 3 users + 6 listings
npm run db:seed
```

### 4. Start the Server
```bash
npm run dev        # development (with nodemon hot-reload)
npm start          # production
```

The API will be live at `http://localhost:5000`.

---

## 📁 Project Structure

```
sitemart-backend/
├── prisma/
│   ├── schema.prisma      # Database schema (User, Listing, Order, Inquiry)
│   └── seed.js            # Test data seed script
├── src/
│   ├── controllers/
│   │   ├── auth.controller.js       # Register, login, /me
│   │   ├── listings.controller.js   # CRUD for listings
│   │   ├── orders.controller.js     # Mock payment, purchase history
│   │   └── inquiries.controller.js  # Contact seller messaging
│   ├── lib/
│   │   ├── prisma.js        # Prisma client singleton
│   │   └── cloudinary.js    # Cloudinary + Multer config
│   ├── middleware/
│   │   ├── auth.middleware.js       # JWT verification
│   │   ├── error.middleware.js      # Global error handler
│   │   └── validate.middleware.js   # express-validator helper
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── listings.routes.js
│   │   ├── orders.routes.js
│   │   └── inquiries.routes.js
│   └── index.js           # App entry point
├── .env.example
└── package.json
```

---

## 🔌 API Reference

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Create a new account |
| POST | `/api/auth/login` | ❌ | Login and get JWT |
| GET | `/api/auth/me` | ✅ | Get current user profile |

### Listings
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/listings` | ❌ | Browse listings (filterable) |
| GET | `/api/listings/:id` | ❌ | Get single listing details |
| GET | `/api/listings/mine` | ✅ | Get my listings (dashboard) |
| POST | `/api/listings` | ✅ | Create a new listing |
| PUT | `/api/listings/:id` | ✅ | Update my listing |
| DELETE | `/api/listings/:id` | ✅ | Delete my listing |

**GET /api/listings query params:**
- `category` — e.g. `E-commerce`, `Portfolio`, `Blog`, `Landing Page`
- `minPrice` / `maxPrice` — decimal values
- `page` / `limit` — pagination (default: page=1, limit=12)

### Orders (Mock Payment)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/orders` | ✅ | Purchase a listing → returns `downloadUrl` |
| GET | `/api/orders` | ✅ | View purchase history |

### Inquiries
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/inquiries` | ✅ | Send message to seller |
| GET | `/api/inquiries/received` | ✅ | Messages on my listings |
| GET | `/api/inquiries/sent` | ✅ | Messages I've sent |

---

## 🔐 Security Notes

- Passwords are hashed with **bcrypt** (12 salt rounds).
- All protected routes require `Authorization: Bearer <token>` header.
- `downloadUrl` is **never** returned in public listing endpoints — only after a confirmed purchase.
- Sellers cannot purchase their own listings.
- Duplicate purchases are prevented via a unique constraint.

---

## ☁️ Deployment (Render)

1. Create a new **Web Service** on [render.com](https://render.com).
2. Set the **Start Command** to: `npm start`
3. Add all environment variables from `.env.example`.
4. Run `npm run db:push` via Render's Shell after first deploy.

---

## 🌱 Seed Credentials (Development)

| Email | Password |
|-------|----------|
| alice@example.com | password123 |
| bob@example.com | password123 |
| charlie@example.com | password123 |
