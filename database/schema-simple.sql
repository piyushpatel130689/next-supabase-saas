-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users table
create table public.users (
  id uuid primary key,
  email text not null,
  name text,
  avatar_url text,
  created_at timestamp with time zone not null default now()
);

-- Projects table
create table public.projects (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  description text,
  created_at timestamp with time zone not null default now()
);

-- Activity logs table
create table public.activity_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  action text not null,
  created_at timestamp with time zone not null default now()
);

-- Indexes
create index projects_user_id_idx on public.projects(user_id);
create index activity_logs_user_id_idx on public.activity_logs(user_id);

-- Enable RLS
alter table public.users enable row level security;
alter table public.projects enable row level security;
alter table public.activity_logs enable row level security;

-- RLS Policies for users
create policy "Users can view their own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.users for update
  using (auth.uid() = id) with check (auth.uid() = id);

-- RLS Policies for projects
create policy "Users can view their own projects"
  on public.projects for select
  using (auth.uid() = user_id);

create policy "Users can insert their own projects"
  on public.projects for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own projects"
  on public.projects for update
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can delete their own projects"
  on public.projects for delete
  using (auth.uid() = user_id);

-- RLS Policies for activity logs
create policy "Users can view their own activity"
  on public.activity_logs for select
  using (auth.uid() = user_id);

create policy "Users can insert their own activity"
  on public.activity_logs for insert
  with check (auth.uid() = user_id);
