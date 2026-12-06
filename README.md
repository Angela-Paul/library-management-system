# Library Management System

A full-stack library platform where patrons browse and search a book catalog, build a reading list, request to borrow books, and book study spaces, while librarians manage requests, returns and fines.

**SDG alignment:** SDG 4, Quality Education. The system makes books and quiet study spaces easier to find and reserve, supporting access to learning resources.

## Live Demo

- **Frontend:** `PASTE-FRONTEND-URL-HERE`
- **Backend API:** `PASTE-BACKEND-URL-HERE`
- **Librarian test login:** `librarian@library.com` / `Librarian123!`

## Features

**Patrons**
- Browse the catalog in a responsive grid
- Live search by title or author (debounced) and filter by genre
- Book detail page
- Reading list saved in the browser (add, remove, clear)
- Register and log in with JWT authentication
- Book a study space (protected page)
- Submit borrow requests

**Librarians**
- Role-based access (PATRON / LIBRARIAN) enforced on the server with guards
- Create, update and delete books and genres
- Approve borrow requests, mark books borrowed and returned
- Overdue fines calculated automatically on the server
- View all borrow requests and bookings

**Backend rules**
- Booking conflict check: overlapping bookings for the same space return `409 Conflict`
- Passwords hashed with bcrypt
- Request validation with DTOs and `ValidationPipe` (`whitelist: true`)
- Pagination, search and genre filtering on `GET /books`

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, React Router, Context + useReducer |
| Backend | NestJS, TypeScript, Passport JWT |
| Database | PostgreSQL (Neon), Prisma ORM |
| Testing | Jest |
| Deployment | Vercel (frontend), Render (backend) |

## Project Structure

```
library-management-system/
├── api/        NestJS backend (Prisma, auth, books, genres, borrow requests, bookings)
├── client/     React frontend
├── docs/       Postman collection
├── README.md
├── DEPLOYMENT.md
└── CONTRIBUTIONS.md
```

## Setup Instructions

### Prerequisites
- Node.js LTS
- A PostgreSQL database (for example a free Neon project)

### Backend
1. `cd api`
2. `npm install`
3. Copy `.env.example` to `.env` and set:
   - `DATABASE_URL` to your PostgreSQL connection string
   - `JWT_SECRET` to a long random string
4. `npx prisma migrate deploy`
5. `npx prisma db seed`
6. `npm run start:dev` (runs on http://localhost:3000)

### Frontend
1. `cd client`
2. `npm install`
3. Create `client/.env` with `VITE_API_URL=http://localhost:3000`
4. `npm run dev` (runs on http://localhost:5173)

### Tests