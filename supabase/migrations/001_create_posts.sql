create extension if not exists pgcrypto;

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  cid text not null unique,
  file_path text not null default 'proof.json',
  gateway_url text not null,
  sha256 text not null,
  normalization text not null default 'proofpost-text-v1',
  author_label text,
  body_preview text not null,
  body_length integer not null check (body_length >= 0),
  upload_mode text not null check (upload_mode in ('server', 'delegated-client')),
  created_at timestamptz not null default now()
);

create index posts_created_at_idx on public.posts (created_at desc);
create index posts_cid_idx on public.posts (cid);
