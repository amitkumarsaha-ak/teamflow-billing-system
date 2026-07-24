# TeamFlow Billing System

## Overview

TeamFlow Billing System is a full-stack billing application built as part of the assignment requirements.

The system allows organizations to:

- Manage organization members
- Track credit usage
- Generate billing summaries
- Generate invoices
- View invoice history

---

## Tech Stack

### Backend

- NestJS
- PostgreSQL
- Knex.js
- TypeScript

### Frontend

- Next.js
- React
- Tailwind CSS

---

## Project Structure

```
teamflow-billing-system/
├── backend/
├── frontend/
├── docs/
└── README.md
```

---

## Prerequisites

- Node.js
- PostgreSQL
- npm

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=1234
DB_NAME=teamflow_billing
PORT=4000
```

Run migrations:

```bash
npx knex migrate:latest
```

Start backend:

```bash
npm run start:dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
```

Create `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Run frontend:

```bash
npm run dev
```

---

## API Endpoints

### Members

GET

```
/organizations/:organizationId/members
```

POST

```
/organizations/:organizationId/members
```

---

### Credit Usage

POST

```
/organizations/:organizationId/credit-usage
```

---

### Billing

GET

```
/organizations/:organizationId/billing/upcoming-invoice
```

---

### Invoices

GET

```
/organizations/:organizationId/invoices
```

POST

```
/organizations/:organizationId/invoices/generate
```

---

## Frontend

Billing Dashboard

```
http://localhost:3000/settings/billing
```

---

## Documentation

ERD documentation is available in:

```
docs/ERD.md
```

---

## Assumptions

- One organization is used for testing.
- Duplicate invoice generation is prevented for the same billing period.
- Email addresses are unique per organization.

---

## Status

- Database Schema ✔
- Knex Migrations ✔
- Backend APIs ✔
- Billing Calculation ✔
- Invoice Generation ✔
- Frontend Dashboard ✔