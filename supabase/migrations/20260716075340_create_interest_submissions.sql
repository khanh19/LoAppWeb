-- Interest / waitlist submissions from the public landing page.
create table public.interest_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  locale text,
  created_at timestamptz not null default now(),
  constraint interest_submissions_name_length check (
    char_length(btrim(name)) >= 1 and char_length(name) <= 120
  ),
  constraint interest_submissions_email_length check (
    char_length(email) >= 3 and char_length(email) <= 254
  ),
  constraint interest_submissions_email_format check (
    email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
  )
);

-- Case-insensitive uniqueness for emails (store normalized lowercase).
create unique index interest_submissions_email_unique
  on public.interest_submissions (lower(email));

create index interest_submissions_created_at_idx
  on public.interest_submissions (created_at desc);

alter table public.interest_submissions enable row level security;

-- Browser clients must not read or write this table directly.
-- Inserts happen only from the Edge Function via the service role.
revoke all on table public.interest_submissions from anon, authenticated;
grant select, insert, update, delete on table public.interest_submissions to service_role;

comment on table public.interest_submissions is
  'Landing-page interest form submissions. Writable only via Edge Function service role.';
