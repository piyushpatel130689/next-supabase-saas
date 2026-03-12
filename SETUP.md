# SaaS App Setup Guide

## Overview
This is a fully-featured SaaS application built with:
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **TailwindCSS v4** - Styling
- **Supabase** - Authentication, PostgreSQL, and Storage
- **Vercel** - Deployment

## Prerequisites
- Node.js 18+ and npm
- Supabase account (free tier available at https://supabase.com)
- Vercel account (optional, for deployment)

## Local Setup

### 1. Clone and Install Dependencies
```bash
npm install
```

### 2. Create Supabase Project
1. Go to https://supabase.com and sign up
2. Create a new project
3. Note your **Project URL** and **Anon Key** from Settings → API

### 3. Set Environment Variables
Create a `.env.local` file in the project root:
```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Replace the values with your Supabase credentials.

### 4. Set Up Database Schema
1. In Supabase, go to the SQL Editor
2. Copy the entire content of `database/schema.sql`
3. Paste it into the SQL Editor and run it
4. This will create:
   - `users` table
   - `projects` table
   - `activity_logs` table
   - RLS (Row Level Security) policies
   - Storage bucket for avatars

### 5. Enable Email Authentication
1. In Supabase, go to Authentication → Providers
2. Make sure "Email" provider is enabled
3. (Optional) Configure SMTP for production emails

### 6. Run Development Server
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Features

### 📝 Authentication
- Email/password signup and login
- Secure session management with Supabase Auth
- Protected routes with middleware
- Logout functionality

### 📊 Dashboard
- Overview of user's projects
- Recent activity
- Quick stats

### 📁 Projects
- Create new projects
- Edit project details
- Delete projects
- View all user projects

### 👤 Profile
- Update user name
- Upload avatar to Supabase Storage
- View profile information

### ⚙️ Settings
- Account settings page (extensible)

## Project Structure

```
├── app/
│   ├── api/                  # API routes
│   │   ├── projects/route.ts # Project CRUD endpoints
│   │   └── profile/route.ts  # Profile update endpoint
│   ├── dashboard/            # Protected dashboard
│   │   ├── layout.tsx        # Dashboard layout with sidebar
│   │   └── page.tsx          # Dashboard page
│   ├── projects/             # Projects page
│   ├── profile/              # Profile page
│   ├── settings/             # Settings page
│   ├── login/                # Login page
│   ├── signup/               # Signup page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Landing page
│   └── globals.css           # Global styles
├── components/
│   ├── Navbar.tsx            # Page header component
│   ├── Sidebar.tsx           # Navigation sidebar
│   ├── ProjectCard.tsx       # Project card component
│   └── ProjectForm.tsx       # Project form modal
├── lib/
│   ├── supabaseClient.ts     # Browser Supabase client
│   └── supabaseServer.ts     # Server Supabase client
├── database/
│   └── schema.sql            # Database schema with RLS
├── middleware.ts             # Route protection middleware
├── .env.local.example        # Environment variables template
└── package.json              # Dependencies
```

## Key Technologies

### Supabase Services Used
- **Auth**: Email/password authentication
- **PostgreSQL**: User, projects, and activity logs tables
- **Storage**: Avatar uploads to `avatars` bucket
- **Row Level Security**: Users can only access their own data

### Next.js Features
- **App Router**: Modern file-based routing
- **Server Components**: For data fetching and RLS
- **Client Components**: For interactive features
- **Middleware**: For route protection
- **API Routes**: For backend endpoints

## Database Schema

### users
```sql
id (UUID primary key)
email (text)
name (text)
avatar_url (text)
created_at (timestamp)
```

### projects
```sql
id (UUID primary key)
user_id (UUID, foreign key)
title (text)
description (text)
created_at (timestamp)
```

### activity_logs
```sql
id (UUID primary key)
user_id (UUID, foreign key)
action (text)
created_at (timestamp)
```

## Security Features

### Row Level Security (RLS)
- Users can only view/edit/delete their own data
- Policies enforced at the database level
- Storage policies for avatar uploads

### Authentication
- Session-based authentication with Supabase
- Protected API routes check user authentication
- Middleware redirects unauthenticated users to login

## Deployment to Vercel

### 1. Push to GitHub
```bash
git remote add origin <your-github-repo>
git push -u origin main
```

### 2. Deploy to Vercel
1. Go to https://vercel.com/new
2. Select your GitHub repository
3. Vercel will auto-detect Next.js
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click Deploy

### 3. Update Supabase Settings
In Supabase:
1. Go to Authentication → URL Configuration
2. Add your Vercel domain to "Site URL"
3. Add redirect URLs (e.g., `https://yourdomain.vercel.app/auth/callback`)

## API Endpoints

### Projects
- `GET /api/projects` - Get all user projects
- `POST /api/projects` - Create a new project
- `PUT /api/projects?id=PROJECT_ID` - Update a project
- `DELETE /api/projects?id=PROJECT_ID` - Delete a project

### Profile
- `POST /api/profile` - Update user profile (name, avatar_url)

All endpoints require authentication.

## Testing the App

1. **Sign Up**: Create a new account
2. **Dashboard**: View empty dashboard
3. **Create Project**: Add a new project
4. **Edit Project**: Update project details
5. **Delete Project**: Remove a project
6. **Profile**: Update name and upload avatar
7. **Logout**: Sign out and verify redirect to login

## Troubleshooting

### Supabase Connection Issues
- Verify `.env.local` has correct credentials
- Check Supabase project is active in console
- Ensure Row Level Security policies are applied

### Storage Upload Fails
- Check `avatars` bucket exists in Supabase Storage
- Verify storage policies are set correctly
- Check CORS settings in Supabase

### Authentication Issues
- Clear browser cookies/localStorage
- Check Email provider is enabled in Supabase
- Verify redirect URLs are configured

## Next Steps

### Enhancements
- Add team/organization support
- Implement project sharing
- Add real-time updates with Supabase Realtime
- Add email notifications
- Implement billing with Stripe
- Add 2FA (Two-Factor Authentication)

### Performance
- Add database indexes for common queries
- Implement caching strategies
- Optimize images with Next.js Image component
- Add pagination for large project lists

### Monitoring
- Set up error tracking (e.g., Sentry)
- Add analytics (e.g., PostHog)
- Monitor Supabase usage

## Support

For issues or questions:
- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs
- TailwindCSS Docs: https://tailwindcss.com/docs
