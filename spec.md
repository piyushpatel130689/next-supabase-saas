Build a SaaS web application using:

Stack

- Next.js 14 App Router
- TypeScript
- TailwindCSS
- Supabase (PostgreSQL, Auth, Storage)
- Deployment on Vercel

Features

Authentication

- Email signup
- Email login
- Logout
- Protected routes

Pages

- Landing page
- Login
- Signup
- Dashboard
- Projects page
- Profile page
- Settings page

Database

users
id uuid primary key
email text
name text
avatar_url text
created_at timestamp

projects
id uuid primary key
user_id uuid
title text
description text
created_at timestamp

activity_logs
id uuid
user_id uuid
action text
created_at timestamp

Requirements

Dashboard

- Sidebar layout
- List user projects
- Create project
- Edit project
- Delete project

Profile

- Update name
- Upload avatar to Supabase storage

Security

- Supabase Row Level Security
- Users only access their own data

Project Structure

/app
/dashboard
/projects
/profile
/settings
/login
/signup

/components
Navbar
Sidebar
ProjectCard
ProjectForm

/lib
supabaseClient.ts
supabaseServer.ts

Environment Variables

NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY

Output Required

- Full folder structure
- All code files
- Supabase SQL schema
- Setup instructions
- Vercel deployment instructions
