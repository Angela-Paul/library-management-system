# Library Management System

A NestJS + Prisma + PostgreSQL (Neon) backend for managing a library's book catalog.

## Setup

1. `cd api`
2. `npm install`
3. Copy `.env.example` to `.env` and set `DATABASE_URL` to your hosted PostgreSQL connection string.
4. `npx prisma migrate dev`
5. `npx prisma db seed`
6. `npm run start:dev`

## Schema Decisions

**Why Book references Genre instead of embedding it**

Each Book stores a `genreId` foreign key pointing to a row in the Genre table, instead of copying the genre's name and details inside every book record.

- **No duplicated data:** Genre details live in one place. If a genre is renamed, for example "Biography" to "Biographies", I update one row and every book reflects it. With embedding, I would have to edit every book.
- **Data integrity:** PostgreSQL is a relational database, so the foreign key guarantees a Book can only point to a Genre that exists. This prevents typos like "Fictoin" creating accidental new genres.
- **Easy queries:** Filtering books by genre is a simple lookup on `genreId`, and I can list all books in a genre through the `books` relation on Genre.
- **One genre, many books:** This is a one-to-many relationship, which relations model naturally. Embedding is better suited to document databases like MongoDB, where nested data is the norm.

**Other decisions**

- `Role` is an enum (PATRON, LIBRARIAN) so a User can only ever have a valid role, and it defaults to PATRON.
- `isbn` is unique so the same book cannot be added twice.
- `totalCopies` and `availableCopies` are tracked separately so the system can later know how many copies are currently borrowed.