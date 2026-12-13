# Nastea — Pure Natural Tea Powder E-Commerce Platform

A full-stack, animated e-commerce storefront and admin studio for **Nastea** (`Pure Natural Tea Powder — Richness in Every Sip`), built with Next.js (App Router), Tailwind CSS, Framer Motion, GSAP + ScrollTrigger, Lenis smooth scrolling, Node.js, Express.js, and MongoDB/Mongoose.

## Folder Structure

```text
nastea-ecommerce/
├── client/
│   ├── public/images/products/   # Full-res product photos (pure-natural, chocolate, lemon, green tea)
│   ├── src/
│   │   ├── app/                  # App Router pages (/, /shop, /products/[slug], /cart, /checkout, /about, /contact, /login, /register, /orders, /admin/*)
│   │   ├── components/           # HeroSection, HomeSections, Navbar, Footer, CartDrawer, TiltProductCard, Preloader, CustomCursor
│   │   ├── lib/                  # Axios client (withCredentials) & formatting helpers
│   │   ├── store/                # Zustand Cart & Auth stores
│   │   └── types/                # Shared TypeScript interfaces
│   ├── .env.example
│   └── package.json
└── server/
    ├── src/
    │   ├── config/               # env, MongoDB (+ dev in-memory fallback), Cloudinary
    │   ├── controllers/          # Auth, Product, Category, Order, Review, Coupon, Message, Settings, Admin
    │   ├── middleware/           # JWT cookie auth, role guard, Zod validation, Multer, sanitizer, error handler
    │   ├── models/               # Mongoose schemas (User, Product, Category, Order, Review, Coupon, Message, SiteSettings, NewsletterSubscriber)
    │   ├── routes/               # REST API routes mounted under /api
    │   ├── seeds/                # Seed runner & CLI script
    │   ├── validators/           # Zod request schemas
    │   ├── app.js
    │   └── server.js
    ├── tests/
    ├── .env.example
    └── package.json
```

## Local Setup & Run

1. **Configure environment files**
   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env.local
   ```
   Fill in your `MONGODB_URI` (MongoDB Atlas or local `mongod`), `JWT_SECRET`, and `CLOUDINARY_*` keys in `server/.env`.  
   *(In `development`, if no local MongoDB server is running, `server/src/config/db.js` automatically starts an isolated in-memory MongoDB instance and seeds sample data so you can preview immediately.)*

2. **Install & seed the backend**
   ```bash
   cd server
   npm install
   npm run seed   # Only needed when using a persistent MongoDB database
   npm run dev    # Starts API on http://localhost:5000
   ```

3. **Install & run the frontend**
   ```bash
   cd client
   npm install
   npm run dev    # Starts storefront on http://localhost:3000
   ```

## Default Seed Credentials
- **Admin (`/admin`)**: `admin@nastea.in` / `ChangeMe@2026!`
- **Customer (`/orders`)**: `ananya@example.com` / `TeaLover@2026`
- **Promo Codes**: `NASTEA10` (10% off), `FIRSTCUP` (₹75 flat off)

## Deployment Guide

### 1. Database (MongoDB Atlas)
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (`0.0.0.0/0` for PaaS hosting).
3. Copy the connection string into `MONGODB_URI` and run `npm run seed` once against it.

### 2. Backend (`server/` on Render or Railway)
1. Create a Web Service pointing to `server/` (Root Directory: `server`).
2. Build Command: `npm install` | Start Command: `npm start`.
3. Set env vars: `NODE_ENV=production`, `PORT=5000`, `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL=https://your-vercel-domain.vercel.app`, and `CLOUDINARY_*` keys.

### 3. Frontend (`client/` on Vercel)
1. Import the repo into Vercel with Root Directory set to `client`.
2. Set `NEXT_PUBLIC_API_URL=https://your-backend-domain.onrender.com/api` and `NEXT_PUBLIC_SITE_URL=https://your-vercel-domain.vercel.app`.
3. Deploy — Next.js App Router, SEO sitemap (`/sitemap.xml`), and `<Image>` optimization are configured out of the box.
