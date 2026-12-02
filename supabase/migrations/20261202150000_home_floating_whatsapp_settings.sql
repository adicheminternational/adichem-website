-- Floating WhatsApp button (Vialdi parity): public read, CMS admin write.

create table if not exists public.home_floating_whatsapp_settings (
  web_id text not null primary key
    constraint home_floating_whatsapp_settings_web_id_check
      check (web_id = 'adichem'),
  is_enabled boolean not null default false,
  phone_digits text null
    constraint home_floating_whatsapp_settings_phone_digits_len
      check (
        phone_digits is null
        or (
          phone_digits ~ '^[0-9]+$'
          and length(phone_digits) between 8 and 15
        )
      ),
  prefill_message text not null default ''
    constraint home_floating_whatsapp_settings_prefill_len
      check (length(prefill_message) <= 2000),
  updated_at timestamptz not null default now()
);

drop trigger if exists set_home_floating_whatsapp_settings_updated_at on public.home_floating_whatsapp_settings;
create trigger set_home_floating_whatsapp_settings_updated_at
  before update on public.home_floating_whatsapp_settings
  for each row execute function public.set_updated_at();

alter table public.home_floating_whatsapp_settings enable row level security;

drop policy if exists home_floating_whatsapp_settings_select_public on public.home_floating_whatsapp_settings;
create policy home_floating_whatsapp_settings_select_public
  on public.home_floating_whatsapp_settings for select
  using (true);

drop policy if exists home_floating_whatsapp_settings_insert_admin on public.home_floating_whatsapp_settings;
create policy home_floating_whatsapp_settings_insert_admin
  on public.home_floating_whatsapp_settings for insert
  to authenticated
  with check (public.is_cms_admin());

drop policy if exists home_floating_whatsapp_settings_update_admin on public.home_floating_whatsapp_settings;
create policy home_floating_whatsapp_settings_update_admin
  on public.home_floating_whatsapp_settings for update
  to authenticated
  using (public.is_cms_admin())
  with check (public.is_cms_admin());

grant select on table public.home_floating_whatsapp_settings to anon, authenticated;
grant insert, update on table public.home_floating_whatsapp_settings to authenticated;
grant all on table public.home_floating_whatsapp_settings to service_role;

insert into public.home_floating_whatsapp_settings (web_id, is_enabled, phone_digits, prefill_message)
values (
  'adichem',
  true,
  '628157188879',
  'Halo Adichem, saya ingin bertanya tentang produk aditif bahan bakar.'
)
on conflict (web_id) do nothing;
