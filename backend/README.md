# Divine Financial Services — Backend API

Node.js, Express.js, and MongoDB REST API for the Divine Financial Services React frontend.

## Prerequisites

- Node.js v18+ (tested with Node.js v24)
- MongoDB running locally (e.g. `mongodb://127.0.0.1:27017`) or a MongoDB Atlas cluster URI

## Setup Instructions

1. Install dependencies:
   ```powershell
   cd backend
   npm.cmd install
   ```

2. Configure environment variables:
   Copy `.env.example` to `.env` and fill in your values:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://127.0.0.1:27017/divine_financial_services
   JWT_SECRET=<your-strong-random-secret>
   JWT_EXPIRES_IN=7d
   CLIENT_ORIGIN=http://localhost:5173
   ```
   > **Note:** Never commit `.env` or hardcode database credentials or JWT secrets.

3. (Optional) Seed initial verified client testimonials into MongoDB:
   ```powershell
   npm.cmd run seed
   ```

4. Run the server:
   - Development (with auto-reload): `npm.cmd run dev`
   - Production: `npm.cmd start`

5. Run automated API tests (uses an in-memory MongoDB instance via `mongodb-memory-server`):
   ```powershell
   npm.cmd test
   ```

## REST API Endpoints

### Health
- `GET /api/health` — Service and MongoDB connection health check

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register a new client account (bcrypt-hashed password, returns JWT)
- `POST /api/auth/login` — Authenticate user and return JWT
- `GET /api/auth/me` — Get current authenticated user profile (Bearer token required)
- `PATCH /api/auth/me` — Update current user's name/phone (Bearer token required)

### Tasks (`/api/tasks`, Bearer token required)
- `GET /api/tasks` — List tasks (supports `?status=`, `?priority=`, `?category=`, `?search=`)
- `POST /api/tasks` — Create a new follow-up/advisory task
- `GET /api/tasks/:id` — Get a single task (owner or advisor/admin)
- `PATCH /api/tasks/:id` & `PUT /api/tasks/:id` — Update task fields
- `DELETE /api/tasks/:id` — Delete a task

### Loan Inquiries (`/api/inquiries`)
- `POST /api/inquiries` — Submit a loan/recovery inquiry (public, optionally linked to signed-in user)
- `GET /api/inquiries` — List user's inquiries (or all inquiries for advisors/admins)
- `GET /api/inquiries/:id` — View inquiry details
- `PATCH /api/inquiries/:id` — Update inquiry status/advisor notes (`advisor` / `admin` role)
- `DELETE /api/inquiries/:id` — Delete inquiry

### Contact Messages (`/api/contacts`)
- `POST /api/contacts` — Submit a direct message (public, optionally linked to signed-in user)
- `GET /api/contacts` — List contact messages (authenticated)
- `PATCH /api/contacts/:id` — Update message status (`advisor` / `admin` role)

### Testimonials & Saved EMI Calculations (`/api`)
- `GET /api/testimonials` — List published client testimonials
- `POST /api/testimonials` — Publish a verified client testimonial (authenticated)
- `GET /api/calculations` — List user's saved EMI calculations (authenticated)
- `POST /api/calculations` — Save an EMI calculation scenario (authenticated)
- `DELETE /api/calculations/:id` — Delete a saved calculation (authenticated)
