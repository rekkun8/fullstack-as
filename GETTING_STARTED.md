# Full-Stack Authentication App

This is a monorepo containing both the backend and frontend for a role-based authentication application.

## Quick Links

- 📖 [Main Documentation](./README.md)
- 🚀 [Deployment Guide](./DEPLOYMENT.md)
- 🔧 [Backend Setup](./backend/README.md)
- 💻 [Frontend Setup](./frontend/README.md)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd <repo-name>
   ```

2. **Set up backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your configuration
   npm run prisma:generate
   npm run prisma:push
   npm run dev
   ```

3. **Set up frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   cp .env.example .env.local
   # Edit .env.local with backend URL
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

For detailed instructions, see the [full README](./README.md).
