# 🏦 Divine Financial Services Platform

> **Your Financial Growth, Our Responsibility** — Smart Financial Solutions, Easy Loan Assistance, Ethical Recovery Services, Interactive EMI Planning, and a Full-Stack Client Portal.

[![Frontend on Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?style=for-the-badge&logo=vercel)](https://divine-financial-services.vercel.app)
[![Backend on Render](https://img.shields.io/badge/Backend-Render-46E3B7?style=for-the-badge&logo=render&logoColor=0B1F3A)](https://divine-financial-services.onrender.com/api/health)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=0B1F3A)](https://react.dev/)
[![Node.js & Express](https://img.shields.io/badge/Node.js-Express_5-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

---

## 🌐 Live Deployment URLs

| Service | Platform | URL |
|---|---|---|
| 🎨 **Frontend Web App** | Vercel | [https://divine-financial-services.vercel.app](https://divine-financial-services.vercel.app) |
| ⚙️ **Backend REST API** | Render | [https://divine-financial-services.onrender.com](https://divine-financial-services.onrender.com) |
| 💚 **API Health Check** | Render | [https://divine-financial-services.onrender.com/api/health](https://divine-financial-services.onrender.com/api/health) |

---

## 📖 Project Overview

**Divine Financial Services** is a full-stack financial consultancy, lending assistance, and ethical loan recovery web platform built from a Google Stitch institutional design system (`#0B1F3A` Navy, `#1E40AF` Royal Blue, `#C8962E` Warm Gold, `Poppins` & `Lato` typography).

It combines a responsive corporate landing experience, a real-time **Loan & EMI Calculator** with yearly amortization schedules, public **Loan Inquiry** and **Direct Contact** forms backed by MongoDB, verified client **Testimonials**, and a JWT-authenticated **Client Portal** where registered users can manage follow-up tasks, track inquiries, and save EMI scenarios.

---

## ✨ Key Features

### 🖥️ Frontend (`frontend/`)
- **🏛️ Corporate Home Experience (`/`)**: Sticky responsive navigation, Hero section with Quick Eligibility Check presets, About Us, 12 specialized Loan Service cards, Ethical Loan Recovery section, Why Choose Us, 4-step How It Works, FAQ accordion, Contact Us with WhatsApp/Call actions, and Legal Policy modals.
- **🧮 Interactive Loan & EMI Calculator (`/loan-calculator`)**: Live monthly EMI, principal vs. total interest breakdown bar, quick category presets, sliders synced with numeric inputs, expandable yearly amortization table, one-click loan inquiry prefill, and scenario saving for signed-in users.
- **🔐 Authentication (`/login`, `/register`)**: Client onboarding and JWT-based sign-in with protected portal routing.
- **📋 Client Portal & Task Manager (`/dashboard`)**:
  - Full **Task CRUD** (create, search, filter by status/priority, cycle status, edit, and delete financial/documentation tasks).
  - View submitted **Loan Inquiries** with unique `DFS-YYYY-XXXXXX` reference codes and statuses.
  - Manage **Saved EMI Scenarios** from the calculator.
- **⭐ Database-Backed Client Feedback**: Fetches published testimonials from MongoDB and lets authenticated clients submit verified reviews.

### ⚙️ Backend (`backend/`)
- **🔒 Secure Authentication & Authorization**: `bcryptjs` password hashing (12 salt rounds), JWT Bearer authentication (`protect`, `optionalAuth`, `authorize` role guards), and ownership checks on private resources.
- **✅ Request Validation & Error Handling**: Input validation via `express-validator`, centralized 404 & error middleware handling Mongoose `ValidationError`, `CastError`, and duplicate key (`11000`) errors cleanly.
- **🛡️ Security & CORS**: `helmet` security headers, `morgan` logging, request body size limits, and configurable `CORS` (`CLIENT_ORIGIN`).
- **🧪 Automated Integration Tests**: End-to-end test suite using `node --test`, `supertest`, and `mongodb-memory-server`.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, React Router DOM 7, Vite 8, Tailwind CSS 3, `@tailwindcss/forms`, Material Symbols Outlined |
| **Backend** | Node.js, Express 5, Mongoose 9, `bcryptjs`, `jsonwebtoken`, `express-validator`, `cors`, `helmet`, `morgan`, `dotenv` |
| **Database** | MongoDB (MongoDB Atlas in production / local MongoDB or in-memory dev fallback) |
| **Testing** | Node built-in test runner (`node --test`), `supertest`, `mongodb-memory-server` |
| **Hosting** | Vercel (Frontend) + Render (Backend) |

---

## 📁 Project Structure

```text
.
├── .gitignore
├── README.md
├── frontend/                          # React + Vite + Tailwind CSS application
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.mjs                # Dev proxy (/api -> http://127.0.0.1:5000)
│   └── src/
│       ├── api/                       # Fetch client & REST endpoint wrappers
│       ├── components/                # Calculator, Home, Layout, and Common UI components
│       ├── context/                   # AuthContext (JWT session state)
│       ├── data/                      # Loan categories & static content
│       ├── pages/                     # HomePage, LoanCalculatorPage, LoginPage, RegisterPage, DashboardPage
│       └── utils/                     # EMI calculation & INR formatting helpers
├── backend/                           # Node.js + Express + MongoDB REST API
│   ├── .env.example
│   ├── README.md
│   ├── package.json
│   ├── src/
│   │   ├── app.js                     # Express app, Helmet, CORS, routes, error handlers
│   │   ├── server.js                  # Env config, MongoDB connection, HTTP server
│   │   ├── config/                    # env.js & db.js
│   │   ├── controllers/               # auth, task, inquiry, contact, domain controllers
│   │   ├── middleware/                # protect, optionalAuth, authorize, validateRequest, errorHandler
│   │   ├── models/                    # User, Task, LoanInquiry, ContactMessage, Testimonial, EmiCalculation
│   │   ├── routes/                    # Express routers
│   │   ├── seeds/                     # seedTestimonials.js
│   │   └── validators/                # express-validator chains
│   └── tests/
│       └── api.test.js                # 9 end-to-end API tests
└── stitch_divine_financial_services_platform/  # Original Google Stitch design artifacts
```

---

## 🔌 REST API Endpoints

| Group | Method & Path | Access | Description |
|---|---|---|---|
| **Health** | `GET /api/health` | Public | Service & MongoDB connection status |
| **Auth** | `POST /api/auth/register` | Public | Register a new client account |
| | `POST /api/auth/login` | Public | Authenticate user and receive JWT |
| | `GET /api/auth/me` | Protected | Fetch current user profile |
| | `PATCH /api/auth/me` | Protected | Update current user's name or phone |
| **Tasks** | `GET /api/tasks` | Protected | List user tasks (`?status=`, `?priority=`, `?category=`, `?search=`) |
| | `POST /api/tasks` | Protected | Create a follow-up task |
| | `GET /api/tasks/:id` | Protected | Get task by ID (owner or advisor/admin) |
| | `PATCH / PUT /api/tasks/:id` | Protected | Update task details or status |
| | `DELETE /api/tasks/:id` | Protected | Delete a task |
| **Inquiries** | `POST /api/inquiries` | Public / Optional Auth | Submit a loan or recovery inquiry (`DFS-YYYY-XXXXXX`) |
| | `GET /api/inquiries` | Protected | List user's inquiries (or all for advisors/admins) |
| | `PATCH /api/inquiries/:id` | Advisor / Admin | Update inquiry status & advisor notes |
| | `DELETE /api/inquiries/:id` | Protected | Delete inquiry |
| **Contacts** | `POST /api/contacts` | Public / Optional Auth | Submit a direct contact message |
| | `GET /api/contacts` | Protected | List contact messages |
| | `PATCH /api/contacts/:id` | Advisor / Admin | Update contact message status |
| **Domain** | `GET /api/testimonials` | Public | Fetch published client testimonials |
| | `POST /api/testimonials` | Protected | Publish a verified client review |
| | `GET / POST /api/calculations` | Protected | List or save EMI calculation scenarios |
| | `DELETE /api/calculations/:id` | Protected | Delete a saved EMI scenario |

---

## 🚀 Local Development Setup

### Prerequisites
- **Node.js** v18+ (tested with Node.js v24)
- **MongoDB** (local MongoDB on `27017` or a [MongoDB Atlas](https://www.mongodb.com/atlas) URI)

### 1️⃣ Backend Setup
```powershell
cd backend
npm.cmd install
copy .env.example .env
```

Update `backend/.env` with your values:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/divine_financial_services
JWT_SECRET=your_strong_random_secret_at_least_32_characters
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

Run tests, optional seed, and start the backend:
```powershell
npm.cmd test       # Runs 9 automated API tests using mongodb-memory-server
npm.cmd run seed   # Seeds 3 initial verified testimonials
npm.cmd run dev    # Starts API server at http://localhost:5000
```

### 2️⃣ Frontend Setup
```powershell
cd frontend
npm.cmd install
npm.cmd run dev    # Starts Vite dev server at http://localhost:5173
```

---

## ☁️ Production Deployment Configuration

### Render (Backend)
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Health Check Path:** `/api/health`
- **Environment Variables:**
  - `NODE_ENV=production`
  - `MONGODB_URI=<your-mongodb-atlas-uri>`
  - `JWT_SECRET=<your-strong-random-secret>`
  - `JWT_EXPIRES_IN=7d`
  - `CLIENT_ORIGIN=https://divine-financial-services.vercel.app`

### Vercel (Frontend)
- **Root Directory:** `frontend`
- **Framework Preset:** `Vite`
- **Environment Variable:**
  - `VITE_API_BASE_URL=https://divine-financial-services.onrender.com/api`

---

## 🔐 Security Notes
- Never commit `.env` files, database passwords, or `JWT_SECRET` values to GitHub.
- `backend/.env` and `node_modules/` are excluded via [.gitignore](.gitignore).

---

## 📄 License
This project is built for **Divine Financial Services**.
