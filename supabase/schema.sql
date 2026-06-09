-- Sadhana Saarthi — initial schema (run in Supabase SQL Editor)

create extension if not exists vector;

create table documents (
  id uuid primary key default gen_random_uuid(),
  content text not null,
  embedding vector(1536),
  metadata jsonb default '{}',
  source_file text,
  chunk_index int,
  created_at timestamptz default now()
);

create index on documents
  using ivfflat (embedding vector_cosine_ops)
  with (lists = 100);

create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  phone text,
  experience_level text check (experience_level in ('beginner','intermediate','advanced')),
  city text,
  goals text[],
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table teachers (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles on delete set null,
  display_name text not null,
  bio text,
  specializations text[],
  city text,
  state text,
  lat float,
  lng float,
  instagram_url text,
  website_url text,
  is_verified boolean default false,
  created_at timestamptz default now()
);

create table enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles on delete cascade,
  program_type text not null check (
    program_type in ('48_day_1on1','group_monthly','private_bundle','inperson_intensive')
  ),
  status text default 'pending' check (status in ('pending','active','completed','refunded')),
  amount_paid int,
  razorpay_payment_id text,
  razorpay_order_id text,
  started_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz default now()
);

create table trip_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  destination text not null check (destination in ('isha','kailash','kashi')),
  preferred_month text,
  group_size int default 1,
  message text,
  is_contacted boolean default false,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
alter table enrollments enable row level security;

create policy "Users manage own profile"
  on profiles for all using (auth.uid() = id);

create policy "Users view own enrollments"
  on enrollments for select using (auth.uid() = user_id);

create policy "Teachers are publicly readable"
  on teachers for select using (true);

create or replace function match_documents(
  query_embedding vector(1536),
  match_threshold float default 0.72,
  match_count int default 5
)
returns table (
  id uuid,
  content text,
  metadata jsonb,
  source_file text,
  similarity float
)
language sql stable
as $$
  select
    documents.id,
    documents.content,
    documents.metadata,
    documents.source_file,
    1 - (documents.embedding <=> query_embedding) as similarity
  from documents
  where 1 - (documents.embedding <=> query_embedding) > match_threshold
  order by documents.embedding <=> query_embedding
  limit match_count;
$$;
