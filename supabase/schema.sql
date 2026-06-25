-- Users (extends Supabase auth.users)
create table public.profiles (
  id uuid references auth.users primary key,
  email text,
  full_name text,
  stripe_customer_id text,
  plan text default 'none', -- none | starter | builder | studio
  credits integer default 0,
  apps_used_this_month integer default 0,
  apple_team_id text,
  apple_key_id text,
  apple_key_p8 text, -- encrypted
  x_access_token text, -- for social posting
  created_at timestamptz default now()
);

-- Apps built
create table public.apps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles not null,
  name text not null,
  description text,
  category text,
  monetization text, -- subscription | one_time | free
  complexity text, -- simple | standard | complex
  model_used text,
  status text default 'generating', -- generating | compiling | ready | submitted | live | rejected
  swift_code text,
  project_yml text,
  bundle_id text,
  app_store_id text,
  icon_url text,
  build_log text,
  ipa_url text,
  revenue_share_pct integer default 15,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Build jobs
create table public.build_jobs (
  id uuid primary key default gen_random_uuid(),
  app_id uuid references public.apps not null,
  github_run_id bigint,
  status text default 'queued', -- queued | running | success | failed
  log text,
  started_at timestamptz,
  finished_at timestamptz,
  created_at timestamptz default now()
);

-- Social posts (auto-scheduled)
create table public.social_posts (
  id uuid primary key default gen_random_uuid(),
  app_id uuid references public.apps not null,
  platform text, -- x | instagram
  content text,
  scheduled_at timestamptz,
  posted_at timestamptz,
  status text default 'scheduled', -- scheduled | posted | failed
  created_at timestamptz default now()
);

-- Subscriptions
create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles not null,
  stripe_subscription_id text unique,
  stripe_customer_id text,
  plan text, -- starter | builder | studio
  status text, -- active | canceled | past_due
  current_period_end timestamptz,
  created_at timestamptz default now()
);

-- Revenue share tracking
create table public.revenue_events (
  id uuid primary key default gen_random_uuid(),
  app_id uuid references public.apps not null,
  user_id uuid references public.profiles not null,
  gross_amount_cents integer,
  share_pct integer default 15,
  share_amount_cents integer,
  apple_transaction_id text,
  created_at timestamptz default now()
);

-- RLS policies
alter table public.profiles enable row level security;
alter table public.apps enable row level security;
alter table public.build_jobs enable row level security;
alter table public.social_posts enable row level security;

create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can read own apps" on public.apps for select using (auth.uid() = user_id);
create policy "Users can insert own apps" on public.apps for insert with check (auth.uid() = user_id);
create policy "Users can update own apps" on public.apps for update using (auth.uid() = user_id);
create policy "Users can read own build jobs" on public.build_jobs for select using (
  auth.uid() = (select user_id from public.apps where id = app_id)
);
create policy "Users can read own social posts" on public.social_posts for select using (
  auth.uid() = (select user_id from public.apps where id = app_id)
);

-- Auto-update updated_at on apps
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger apps_updated_at
  before update on public.apps
  for each row execute procedure public.set_updated_at();
