# Backend

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the root directory:

```env
# Server
PORT=5000
FRONTEND_URL=http://localhost:6001;http://127.0.0.1:6001

# JWT
JWT_SECRET=abc123
JWT_EXPIRY=7d

# Database
DATABASE_URL="postgresql://neondb_owner:"
DATABASE_URL_POOLED="postgresql://neondb_owner:"

# Emails
RESEND_APIKEY=

VERIFICATION_LINK=http://localhost:6001/verify-account
FORGOT_LINK=http://localhost:6001/reset-password
```

### 3. Configure services

**Database (Neon)**

1. Create an account at [Neon](https://neon.tech).
2. Create a new project.
3. Copy the connection strings provided by Neon.
4. Set `DATABASE_URL` and `DATABASE_URL_POOLED` in your `.env` file.

**Email (Resend)**

1. Create an account at [Resend](https://resend.com).
2. Generate an API key.
3. Set `RESEND_APIKEY` in your `.env` file.

### 4. Generate Prisma client

```bash
npx prisma generate
```

### 5. Start development server

```bash
npm run dev
```

## Build

Compile the project for production:

```bash
npm run build
```

## Requirements

- Node.js
- npm
- PostgreSQL database (Neon)
- Resend account
