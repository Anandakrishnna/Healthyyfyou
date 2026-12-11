-- Add optional family_details column to public.leads for family member summary
alter table public.leads
  add column if not exists family_details text not null default '';
