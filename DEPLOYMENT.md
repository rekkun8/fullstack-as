# Deployment Guide

This guide provides step-by-step instructions for deploying your full-stack authentication application.

## Prerequisites

- GitHub account
- Vercel account (for frontend)
- Render or Railway account (for backend)
- PostgreSQL database (Supabase or Neon recommended)

## Part 1: Database Setup

### Option A: Supabase (Recommended)

1. Go to [supabase.com](https://supabase.com) and sign up
2. Click "New Project"
3. Fill in project details:
   - Name: `auth-app-db`
   - Database Password: (save this!)
   - Region: Choose closest to you
4. Wait for project to be created (~2 minutes)
5. Go to Settings → Database
6. Copy the "Connection String" (URI format)
7. Save this as your `DATABASE_URL`

### Option B: Neon

1. Go to [neon.tech](https://neon.tech) and sign up
2. Create a new project
3. Copy the connection string
4. Save this as your `DATABASE_URL`

## Part 2: Backend Deployment

### Option A: Deploy to Render

1. **Prepare Repository**
   - Push your code to GitHub
   - Ensure `.env` is in `.gitignore`

2. **Create Web Service**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Grant access to the repository

3. **Configure Service**
   - Name: `auth-app-backend`
   - Root Directory: `backend`
   - Environment: `Node`
   - Region: Choose closest to you
   - Branch: `main`
   - Build Command: `npm install && npm run prisma:generate && npm run build`
   - Start Command: `npm start`

4. **Add Environment Variables**
   Click "Advanced" → "Add Environment Variable":
   ```
   DATABASE_URL=postgresql://...  (from Supabase/Neon)
   JWT_SECRET=your-super-secret-key-min-32-characters-long
   NODE_ENV=production
   PORT=5000
   FRONTEND_URL=https://your-app.vercel.app
   ```
   
   ⚠️ **Important**: Generate a secure JWT_SECRET:
   ```bash
   # Run this locally to generate a secure key
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (~5 minutes)
   - Copy your backend URL (e.g., `https://auth-app-backend.onrender.com`)
   - Test health endpoint: `https://your-backend-url.onrender.com/health`

### Option B: Deploy to Railway

1. **Create Project**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect repository

2. **Add PostgreSQL**
   - Click "New"
   - Select "Database" → "PostgreSQL"
   - Railway will auto-generate DATABASE_URL

3. **Configure Service**
   - Click on your service
   - Settings → Environment:
     - Root Directory: `backend`
   - Add variables:
     ```
     JWT_SECRET=your-super-secret-key
     NODE_ENV=production
     FRONTEND_URL=https://your-app.vercel.app
     ```

4. **Configure Build**
   - Settings → Build:
     - Build Command: `npm install && npm run prisma:generate && npm run build`
     - Start Command: `npm start`

5. **Deploy**
   - Railway auto-deploys on push
   - Copy your service URL from Settings

## Part 3: Frontend Deployment

### Deploy to Vercel

1. **Prepare Environment**
   - Note your backend URL from Part 2

2. **Deploy via Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Click "Import"

3. **Configure Project**
   - Framework Preset: `Next.js` (auto-detected)
   - Root Directory: `frontend`
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

4. **Add Environment Variable**
   - Click "Environment Variables"
   - Add variable:
     ```
     Name: NEXT_PUBLIC_API_URL
     Value: https://your-backend-url.onrender.com
     ```
   - Select all environments (Production, Preview, Development)

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment (~2 minutes)
   - Copy your frontend URL (e.g., `https://your-app.vercel.app`)

6. **Update Backend CORS**
   - Go back to Render/Railway
   - Update `FRONTEND_URL` environment variable with your Vercel URL
   - Trigger a redeploy of the backend

## Part 4: Verification

1. **Test Backend**
   ```bash
   curl https://your-backend-url.onrender.com/health
   # Should return: {"status":"ok","message":"Server is running"}
   ```

2. **Test Frontend**
   - Visit `https://your-app.vercel.app`
   - Should redirect to login page
   - Try creating an account
   - Test login functionality
   - Verify dashboard displays correctly

3. **Test Full Flow**
   - Sign up with a new account
   - Check that you're redirected to dashboard
   - Verify "Welcome, [Name] (ROLE)" header appears
   - Test logout
   - Test login with existing account

## Part 5: Update README

Update your main README.md with live URLs:

```markdown
## 🚀 Live Demo

- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-backend-url.onrender.com
```

## Troubleshooting

### Backend Issues

**Database connection failed**
- Verify DATABASE_URL is correct
- Check if database allows connections from Render/Railway IPs
- Ensure SSL mode is configured: `?sslmode=require`

**Build fails**
- Check build logs in Render/Railway
- Verify all dependencies are in package.json
- Ensure Prisma is generating correctly

**API returns 502**
- Check if service is running
- Verify PORT is set correctly
- Check service logs for errors

### Frontend Issues

**API calls fail with CORS error**
- Verify FRONTEND_URL is set in backend
- Ensure URLs match exactly (no trailing slashes)
- Check browser console for specific CORS error

**Environment variable not defined**
- Ensure NEXT_PUBLIC_API_URL is set
- Redeploy frontend after adding variables
- Clear build cache and redeploy

**Build fails**
- Check build logs in Vercel
- Verify all dependencies are installed
- Ensure tsconfig.json is valid

### Database Issues

**Prisma migrations fail**
- Use `prisma db push` instead of migrate for initial setup
- Check database permissions
- Verify schema.prisma is valid

## Free Tier Limitations

### Render
- App spins down after 15 minutes of inactivity
- First request after spin-down takes ~30 seconds
- 750 hours/month free

### Railway
- $5 free credit/month
- Apps don't spin down
- Better for consistent performance

### Vercel
- Unlimited deployments
- 100GB bandwidth/month
- Serverless functions with generous limits

### Supabase/Neon
- Both offer generous free tiers
- Supabase: 500MB database, unlimited API requests
- Neon: 3GB storage, auto-suspend after inactivity

## Next Steps

1. **Set up CI/CD**
   - Auto-deploy on push to main branch
   - Both Vercel and Render/Railway support this by default

2. **Add Custom Domain**
   - Vercel: Project Settings → Domains
   - Render: Settings → Custom Domain

3. **Monitor Performance**
   - Check Vercel Analytics
   - Review Render/Railway logs
   - Set up error tracking (Sentry, etc.)

4. **Secure Your App**
   - Rotate JWT_SECRET regularly
   - Enable rate limiting
   - Add request logging
   - Implement HTTPS everywhere (default on Vercel/Render)

## Cost Optimization

- Keep backend on Render free tier (spins down when inactive)
- Use Railway if you need always-on backend ($5/month)
- Vercel frontend is always free for personal projects
- Supabase/Neon databases are free with limits

---

**Congratulations! Your app is now live! 🎉**
