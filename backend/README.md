# Backend README

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database URL and JWT secret
```

3. Initialize database:
```bash
npm run prisma:generate
npm run prisma:push
```

4. Start development server:
```bash
npm run dev
```

Server will run on http://localhost:5000

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Create and apply migrations
- `npm run prisma:push` - Push schema changes to database

## API Documentation

See main README.md for detailed API endpoint documentation.

## Database Schema

The application uses a single User model with the following fields:

- `id` - Unique identifier (cuid)
- `email` - User email (unique)
- `password` - Hashed password
- `name` - User's full name
- `role` - USER or ADMIN
- `createdAt` - Account creation timestamp
- `updatedAt` - Last update timestamp

## Deployment

### Render
1. Create new Web Service
2. Connect GitHub repository
3. Root Directory: `backend`
4. Build Command: `npm install && npm run prisma:generate && npm run build`
5. Start Command: `npm start`
6. Add environment variables

### Railway
1. Create new project
2. Add PostgreSQL service
3. Connect GitHub repository
4. Configure build and start commands
5. Deploy

## Environment Variables

Required:
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for JWT signing

Optional:
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `FRONTEND_URL` - Frontend URL for CORS
