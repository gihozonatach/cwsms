# Car Washing Sales Management System (CWSMS)

This project is a full-stack Car Washing Sales Management System with:
- a Node.js + Express backend API
- a React frontend dashboard
- a MySQL database schema with seed package data

## Project Structure

```text
cwsms/
├── backend-project/      # Express + MySQL API
├── frontend-project/     # React web application
└── cwsms.sql             # Database schema and initial package seed
```

## Tech Stack

- **Frontend:** React, React Router, Axios, Tailwind CSS
- **Backend:** Node.js, Express, MySQL2, CORS, dotenv
- **Database:** MySQL

## Features

- Manage cars (create, read, update, delete)
- Manage wash packages (create, read, update, delete)
- Manage service package records (create, read, update, delete)
- Manage payments (create, read, update, delete)
- Dashboard reports endpoint
- Backend health check endpoint

## Prerequisites

- Node.js (LTS recommended)
- npm
- MySQL Server

## Setup Instructions

### 1) Clone or open the project

Ensure your terminal is in the project root:

```bash
cd cwsms
```

### 2) Setup the database

Create/import the database schema:

```bash
mysql -u root -p < cwsms.sql
```

This creates the `CWSMS` database and required tables:
- `Car`
- `Package`
- `ServicePackage`
- `Payment`

It also inserts default wash packages.

### 3) Configure backend environment variables

In `backend-project`, create a `.env` file using `.env.example` as reference:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=CWSMS
```

### 4) Install dependencies

Backend:

```bash
cd backend-project
npm install
```

Frontend (from project root or a new terminal):

```bash
cd frontend-project
npm install
```

### 5) Run the applications

Backend:

```bash
cd backend-project
npm run dev
```

Frontend:

```bash
cd frontend-project
npm start
```

## Default URLs

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000/api`
- Health check: `http://localhost:5000/api/health`

## Main API Endpoints

- `GET|POST /api/cars`
- `GET|PUT|DELETE /api/cars/:plateNumber`
- `GET|POST /api/packages`
- `GET|PUT|DELETE /api/packages/:packageNumber`
- `GET|POST /api/service-packages`
- `GET|PUT|DELETE /api/service-packages/:recordNumber`
- `GET|POST /api/payments`
- `GET|PUT|DELETE /api/payments/:paymentNumber`
- `GET /api/reports/dashboard`

## Frontend Routes

- `/cars`
- `/packages`
- `/service-packages`
- `/payments`
- `/reports`

## Notes

- Frontend requests use `REACT_APP_API_BASE_URL` when set, otherwise default to `/api`.
- In development, `frontend-project/package.json` proxies `/api` to `http://localhost:5000`.
- If your backend runs on a different host/port, set `REACT_APP_API_BASE_URL` in `frontend-project/.env`.
