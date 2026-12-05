create table public.attraction_images (
  id uuid primary key default gen_random_uuid(),
  attraction_id uuid not null references public.attractions(id) on delete cascade,
  url text not null,
  alt_text text not null,
  position smallint not null default 1 check (position between 1 and 5),
  source_url text not null,
  author text,
  license text not null,
  created_at timestamptz not null default now(),
  unique (attraction_id, position)
);

create index attraction_images_attraction_idx
  on public.attraction_images (attraction_id);

alter table public.attraction_images enable row level security;

create policy "Anyone can read images of approved attractions"
  on public.attraction_images for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.attractions a
      where a.id = attraction_id and a.status = 'approved'
    )
  );
