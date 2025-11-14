# Full-Stack Authentication Application

A full-stack web application with role-based authentication built with Next.js, Express, Prisma, and PostgreSQL.

## 🚀 Live Demo

- **Frontend**: [Your Vercel URL here]
- **Backend**: [Your Render/Railway URL here]

## 📋 Features

- ✅ User signup with role selection (User/Admin)
- ✅ Secure login with JWT authentication
- ✅ Protected dashboard routes
- ✅ Role-based UI displays
- ✅ Password hashing with bcrypt
- ✅ Form validation with Zod
- ✅ Responsive design with TailwindCSS
- ✅ TypeScript for type safety
- ✅ Logout functionality

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 with TypeScript
- **Styling**: TailwindCSS
- **Form Handling**: React Hook Form with Zod validation
- **HTTP Client**: Axios
- **State Management**: React Hooks

### Backend
- **Runtime**: Node.js with Express
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Validation**: Zod

## 📁 Project Structure

```
.
├── backend/
│   ├── prisma/
│   │   └── schema.prisma       # Database schema
│   ├── src/
│   │   ├── routes/
│   │   │   └── auth.ts         # Authentication routes
│   │   ├── middleware/
│   │   │   └── auth.ts         # JWT middleware
│   │   └── index.ts            # Server entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── signup/
    │   │   │   └── page.tsx    # Signup page
    │   │   ├── login/
    │   │   │   └── page.tsx    # Login page
    │   │   ├── dashboard/
    │   │   │   └── page.tsx    # Protected dashboard
    │   │   ├── layout.tsx
    │   │   └── page.tsx
    │   └── lib/
    │       └── api.ts           # API client
    ├── package.json
    ├── tsconfig.json
    └── .env.example
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database (local or cloud-based like Supabase/Neon)
- Git

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL="http://localhost:3000"
   ```

   **Getting a PostgreSQL Database:**
   - **Supabase** (Recommended): 
     - Sign up at [supabase.com](https://supabase.com)
     - Create a new project
     - Go to Settings → Database → Connection String (URI)
     - Copy the connection string and replace in `.env`
   - **Neon**: Sign up at [neon.tech](https://neon.tech)
   - **Local**: Install PostgreSQL locally

5. **Generate Prisma client and push schema:**
   ```bash
   npm run prisma:generate
   npm run prisma:push
   ```

6. **Start the development server:**
   ```bash
   npm run dev
   ```

   Backend should now be running at `http://localhost:5000`

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env.local` file:**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure environment variables in `.env.local`:**
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

   Frontend should now be running at `http://localhost:3000`

## 🌐 Deployment

### Backend Deployment (Render/Railway)

#### Using Render:

1. **Create a new Web Service** on [Render](https://render.com)
2. **Connect your GitHub repository**
3. **Configure:**
   - Root Directory: `backend`
   - Build Command: `npm install && npm run prisma:generate && npm run build`
   - Start Command: `npm start`
4. **Add Environment Variables:**
   - `DATABASE_URL` (from Supabase/Neon)
   - `JWT_SECRET`
   - `NODE_ENV=production`
   - `FRONTEND_URL` (your Vercel URL)
5. **Deploy**

#### Using Railway:

1. **Create a new project** on [Railway](https://railway.app)
2. **Add PostgreSQL database** (Railway provides one-click setup)
3. **Connect GitHub repository**
4. **Configure:**
   - Root Directory: `backend`
   - Build Command: `npm install && npm run prisma:generate && npm run build`
   - Start Command: `npm start`
5. **Add Environment Variables** (Railway auto-configures DATABASE_URL)
6. **Deploy**

### Frontend Deployment (Vercel)

1. **Install Vercel CLI** (optional):
   ```bash
   npm install -g vercel
   ```

2. **Deploy via Vercel Dashboard:**
   - Go to [Vercel](https://vercel.com)
   - Import your GitHub repository
   - Set Root Directory: `frontend`
   - Framework Preset: Next.js
   - Add Environment Variable:
     - `NEXT_PUBLIC_API_URL` = your deployed backend URL
   - Deploy

3. **Or deploy via CLI:**
   ```bash
   cd frontend
   vercel
   ```

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/signup` | Create new user account | No |
| POST | `/auth/login` | Login existing user | No |
| GET | `/auth/me` | Get current user info | Yes |

### Request/Response Examples

**POST /auth/signup**
```json
// Request
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "USER" // or "ADMIN"
}

// Response
{
  "message": "User created successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "clx...",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**POST /auth/login**
```json
// Request
{
  "email": "user@example.com",
  "password": "password123"
}

// Response
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": { /* user object */ }
}
```

**GET /auth/me**
```json
// Headers
Authorization: Bearer eyJhbGc...

// Response
{
  "user": {
    "id": "clx...",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## 🔐 Security Features

- Passwords are hashed using bcrypt with salt rounds
- JWT tokens for stateless authentication
- Protected routes require valid JWT token
- CORS configured to accept requests only from frontend URL
- Environment variables for sensitive data
- SQL injection prevention via Prisma ORM

## 🧪 Testing the Application

1. **Start both servers** (backend on :5000, frontend on :3000)
2. **Navigate to** `http://localhost:3000`
3. **Create an account:**
   - Click "create a new account"
   - Fill in the form with name, email, password
   - Select a role (User or Admin)
   - Click "Sign up"
4. **View the dashboard:**
   - After signup, you'll be redirected to the dashboard
   - You should see: "Welcome, [Your Name] (USER)" or "Welcome, [Your Name] (ADMIN)"
   - Role-specific content will be displayed based on your selection
5. **Test logout:**
   - Click the "Logout" button
   - You should be redirected to the login page
6. **Test login:**
   - Use your credentials to log back in
   - You should be redirected to the dashboard

## 🐛 Troubleshooting

### Backend Issues

**Database connection failed:**
- Verify DATABASE_URL is correct
- Ensure database server is running
- Check network/firewall settings

**Port already in use:**
- Change PORT in .env
- Kill process using port: `npx kill-port 5000`

**Prisma errors:**
- Run `npm run prisma:generate`
- Run `npm run prisma:push` to sync schema

### Frontend Issues

**API calls failing:**
- Verify NEXT_PUBLIC_API_URL is correct
- Check if backend server is running
- Check browser console for CORS errors

**Build errors:**
- Delete `.next` folder and `node_modules`
- Run `npm install` again
- Clear npm cache: `npm cache clean --force`

## 📝 Environment Variables Reference

### Backend (.env)
```env
DATABASE_URL=         # PostgreSQL connection string
JWT_SECRET=           # Secret key for JWT signing
PORT=                 # Server port (default: 5000)
NODE_ENV=             # development or production
FRONTEND_URL=         # Frontend URL for CORS
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=  # Backend API URL
```

## 🎯 Assignment Compliance

This project meets all the mandatory requirements:

- ✅ **Authentication with Roles**: Signup and login with User/Admin role selection
- ✅ **Secure Password Storage**: bcrypt with 10 salt rounds
- ✅ **JWT Authentication**: Tokens with 7-day expiration
- ✅ **Dashboard**: Protected route with role-based header "Welcome, [Name] (Role)"
- ✅ **Deployment Ready**: Includes .env.example and deployment instructions
- ✅ **Required Endpoints**: POST /auth/signup, POST /auth/login, GET /auth/me
- ✅ **Tech Stack**: Next.js, TypeScript, Express, PostgreSQL, Prisma, TailwindCSS

### Optional Enhancements Implemented:
- ✅ Logout functionality
- ✅ Form validation with Zod
- ✅ Different UI for Admin vs User dashboards
- ✅ Clean code organization
- ✅ Comprehensive error handling

## 📄 License

This project is created for educational purposes as part of a full-stack assignment.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)

---

**Note**: Remember to update the live demo URLs and author information after deployment!
