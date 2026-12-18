-- Restore the Admin-only product publishing path on the Houtly Supabase project.
-- Keep product media Telegram-backed; image_url stores only the existing proxy URL.

alter table public.products
  add column if not exists location text not null default '',
  add column if not exists condition text not null default 'ប្រើរួចស្អាត',
  add column if not exists youtube_video_url text;

alter table public.product_images
  add column if not exists image_url text;

-- The server uses the service-role client to read the Admin allowlist.
-- RLS remains enabled; service_role is server-only and bypasses RLS by design.
grant select on table public.user_roles to service_role;
