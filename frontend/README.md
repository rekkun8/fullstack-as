# Frontend README

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your backend API URL
```

3. Start development server:
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Pages

- `/` - Home (redirects to login or dashboard)
- `/signup` - User registration with role selection
- `/login` - User authentication
- `/dashboard` - Protected dashboard (requires authentication)

## Features

- Form validation with Zod
- JWT token storage in cookies
- Protected routes with automatic redirect
- Role-based UI rendering
- Responsive design with TailwindCSS
- Type-safe API calls with TypeScript

## Project Structure

```
src/
├── app/              # Next.js app directory
│   ├── signup/      # Signup page
│   ├── login/       # Login page
│   ├── dashboard/   # Protected dashboard
│   ├── layout.tsx   # Root layout
│   ├── page.tsx     # Home page
│   └── globals.css  # Global styles
└── lib/             # Utility functions
    ├── api.ts       # API client and auth functions
    └── utils.ts     # Helper functions
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel dashboard
3. Set Root Directory: `frontend`
4. Framework Preset: Next.js
5. Add environment variable: `NEXT_PUBLIC_API_URL`
6. Deploy

### Manual Deployment

```bash
npm run build
npm start
```

## Environment Variables

Required:
- `NEXT_PUBLIC_API_URL` - Backend API URL

## Customization

### Styling
- TailwindCSS configuration: `tailwind.config.js`
- Global styles: `src/app/globals.css`

### API Client
- Modify `src/lib/api.ts` to add new API methods
- Axios instance is pre-configured with auth headers
