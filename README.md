# Rocket Finances

A full-stack personal finance dashboard for tracking income and expenses, with secure user authentication and interactive spending visualizations.

Built with React, Node.js, Express, and MySQL.

## Features

- **Secure authentication** — users sign up and log in with passwords hashed using bcrypt; sessions are managed with JSON Web Tokens (JWT).
- **Per-user data isolation** — every user only sees their own transactions; all API queries are scoped to the authenticated user.
- **Transaction tracking** — add, view, and delete income and expense transactions with categories and dates.
- **Live dashboard** — running totals for spending, income, and net balance update as transactions change.
- **Spending visualization** — an interactive donut chart breaks down spending by category, with the aggregation performed in SQL.

## Tech Stack

**Frontend:** React (Vite), Recharts, Axios
**Backend:** Node.js, Express
**Database:** MySQL
**Auth:** bcrypt (password hashing), JSON Web Tokens

## Architecture

The app is split into three layers. The React frontend never talks to the database directly — it sends requests to the Express REST API, which authenticates the user and queries MySQL.

```
React (frontend)  ->  Express REST API (backend)  ->  MySQL (database)
```

## Getting Started

### Prerequisites

- Node.js (LTS)
- MySQL Server

### 1. Set up the database

Run the following in MySQL:

```sql
CREATE DATABASE finance_dashboard;
USE finance_dashboard;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  description VARCHAR(255) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  transaction_date DATE NOT NULL,
  type ENUM('income','expense') NOT NULL DEFAULT 'expense',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=finance_dashboard
JWT_SECRET=your_random_secret_string
PORT=5000
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Set up the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description | Auth required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Create a new account | No |
| POST | `/api/auth/login` | Log in, returns a JWT | No |
| GET | `/api/transactions` | List the user's transactions | Yes |
| POST | `/api/transactions` | Add a transaction | Yes |
| DELETE | `/api/transactions/:id` | Delete a transaction | Yes |
| GET | `/api/transactions/summary/by-category` | Spending totals by category | Yes |

## What I Learned

This was my first full-stack application. Building it taught me how a frontend, backend, and database communicate as separate layers; how to implement authentication securely with hashed passwords and JWTs; how to design a relational schema with foreign keys; and how to write a REST API that keeps each user's data isolated.

## Possible Future Improvements

- Monthly spending trends with a bar chart
- Editing existing transactions
- Budget goals and alerts
- Deploying the app to a live URL
