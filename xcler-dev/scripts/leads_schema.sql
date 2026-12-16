-- Contact-form leads for the XCLER admin dashboard.
-- Run once in the Supabase SQL editor (Dashboard -> SQL Editor -> New query -> Run).
-- Only the server (service_role) can read or write; the public anon key has no access.

create table if not exists public.leads (
  id text primary key,
  created_at timestamptz not null default now(),
  status text not null default 'new',
  name text not null,
  email text not null,
  company text,
  service text,
  budget text,
  message text,
  form_source text,
  page_url text,
  email_status text,
  email_error text,
  notification_email_id text,
  customer_email_id text
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;
revoke all on table public.leads from anon, authenticated;
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.leads to service_role;
