# Restaurant Ordering Platform

A full-stack restaurant ordering system built with **NestJS**, **React**, **MongoDB**, and **Tailwind CSS**. Customers can browse the menu, place delivery orders, and track them in real time. Admins manage the catalog, process orders, and view analytics — all from a single dashboard.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS, React Router, TanStack React Query |
| Backend | NestJS 11, Mongoose, Passport JWT, Socket.IO |
| Database | MongoDB |
| File Uploads | Multer (disk storage) |
| Real-time | Socket.IO (WebSockets) |

## Features

### Customer-facing
- Browse products grouped by category
- Add items to cart, adjust quantities
- Register / log in with email & password (JWT auth)
- Save delivery address with apartment, floor, intercom, entrance, phone
- Place orders with cash or terminal payment
- View order history and live status updates

### Admin panel (`/admin`)
- **Analytics dashboard** — KPI cards (revenue, orders, users, products), orders by status, 7-day revenue bar chart, top 5 products, recent orders
- **Categories** — full CRUD
- **Products** — full CRUD with image upload
- **Orders** — view all orders, update status through the pipeline: `pending` → `preparing` → `on_the_way` → `delivered`
- Real-time new-order notifications via WebSockets

### Technical highlights
- Role-based access control (`USER` / `ADMIN`) with guards and decorators
- Auto-seeded admin account on first startup
- MongoDB aggregation pipelines for analytics
- Vite dev proxy for seamless frontend-backend communication
- Zero external chart libraries — analytics visuals are pure Tailwind CSS

## Project Structure

```
restaurant/
├── backend/
│   └── src/
│       ├── auth/           # JWT strategy, guards, decorators, seed service
│       ├── users/          # User schema, profile & address management
│       ├── categories/     # Category CRUD
│       ├── products/       # Product CRUD with image uploads
│       ├── orders/         # Order CRUD, WebSocket gateway
│       ├── analytics/      # Aggregation-based admin stats
│       └── common/enums/   # Role, OrderStatus, PaymentMethod
├── frontend/
│   └── src/
│       ├── api/            # Axios client & endpoint modules
│       ├── components/     # Layout, Navbar, Spinner, Modal, etc.
│       ├── contexts/       # AuthContext, CartContext
│       ├── pages/          # Menu, Cart, Checkout, Profile, Admin/*
│       └── types/          # Shared TypeScript interfaces
└── README.md
```

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **MongoDB** instance (local or remote)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/restaurant.git
cd restaurant
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
MONGODB_URI=mongodb://localhost:27017/restaurant
JWT_SECRET=your-secret-key
ADMIN_EMAIL=admin@restaurant.com
ADMIN_PASSWORD=admin123
```

Start the server:

```bash
npm run start:dev       # http://localhost:3000
```

An admin account is auto-created on first run using the email/password from `.env`.

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev             # http://localhost:5173
```

The Vite dev server proxies `/api`, `/uploads`, and `/socket.io` to the backend automatically.

### 4. Open the app

Visit **http://localhost:5173** to browse the menu. Log in with your admin credentials to access **/admin**.

## API Overview

All endpoints are prefixed with `/api`.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | — | Register a new user |
| POST | `/auth/login` | — | Log in, receive JWT |
| GET | `/users/me` | User | Get current user profile |
| PATCH | `/users/me` | User | Update delivery address |
| GET | `/categories` | — | List all categories |
| POST | `/categories` | Admin | Create category |
| PUT | `/categories/:id` | Admin | Update category |
| DELETE | `/categories/:id` | Admin | Delete category |
| GET | `/products` | — | List products (optional `?category=id`) |
| POST | `/products` | Admin | Create product (multipart form) |
| PUT | `/products/:id` | Admin | Update product |
| DELETE | `/products/:id` | Admin | Delete product |
| POST | `/orders` | User | Place an order |
| GET | `/orders/my` | User | Get own orders |
| GET | `/orders` | Admin | Get all orders |
| PATCH | `/orders/:id/status` | Admin | Update order status |
| GET | `/analytics/stats` | Admin | Dashboard analytics data |

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret for signing JWT tokens |
| `ADMIN_EMAIL` | Yes | Email for the auto-seeded admin account |
| `ADMIN_PASSWORD` | Yes | Password for the auto-seeded admin account |
| `PORT` | No | Backend port (default: `3000`) |

## Scripts

### Backend

| Script | Description |
|--------|-------------|
| `npm run start:dev` | Start in watch mode |
| `npm run build` | Compile to `dist/` |
| `npm run start:prod` | Run compiled build |
| `npm test` | Run unit tests |

### Frontend

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check & build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## License

MIT
