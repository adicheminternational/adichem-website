-- Align posts with Vialdi Wedding CMS: monolingual content + scheduled status.
-- Safe to re-run. Works whether the table still has title_id/en or already has title.
-- Apply on the Adichem website Supabase project only (affjrls…).

alter table public.posts
  add column if not exists title text not null default '',
  add column if not exists excerpt text not null default '',
  add column if not exists body_json jsonb not null default '{"type":"doc","content":[{"type":"paragraph"}]}'::jsonb,
  add column if not exists body_html text not null default '',
  add column if not exists scheduled_at timestamptz null;

do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'posts'
      and column_name = 'title_id'
  ) then
    execute $migrate$
      update public.posts
      set
        title = coalesce(nullif(trim(title_id), ''), nullif(trim(title_en), ''), title),
        excerpt = coalesce(nullif(trim(excerpt_id), ''), nullif(trim(excerpt_en), ''), excerpt),
        body_json = case
          when body_json_id is not null and body_json_id::text not in ('null', '""') then body_json_id
          else coalesce(body_json_en, body_json)
        end,
        body_html = coalesce(nullif(body_html_id, ''), nullif(body_html_en, ''), body_html)
    $migrate$;
  end if;
end $$;

alter table public.posts
  drop column if exists title_id,
  drop column if exists title_en,
  drop column if exists excerpt_id,
  drop column if exists excerpt_en,
  drop column if exists body_json_id,
  drop column if exists body_json_en,
  drop column if exists body_html_id,
  drop column if exists body_html_en;

alter table public.posts drop constraint if exists posts_status_check;
alter table public.posts
  add constraint posts_status_check
  check (status in ('draft', 'published', 'scheduled', 'archived'));

alter table public.posts drop constraint if exists posts_published_requires_published_at;
alter table public.posts
  add constraint posts_published_requires_published_at
  check (status <> 'published' or published_at is not null);

alter table public.posts drop constraint if exists posts_scheduled_requires_scheduled_at;
alter table public.posts
  add constraint posts_scheduled_requires_scheduled_at
  check (status <> 'scheduled' or scheduled_at is not null);

create index if not exists idx_posts_scheduled_at
  on public.posts (scheduled_at)
  where status = 'scheduled';

drop policy if exists "posts_select_public" on public.posts;
create policy "posts_select_public"
  on public.posts for select
  using (
    (
      status = 'published'
      and published_at is not null
      and published_at <= now()
    )
    or (
      status = 'scheduled'
      and scheduled_at is not null
      and scheduled_at <= now()
    )
  );

drop policy if exists "post_tags_select_public" on public.post_tags;
create policy "post_tags_select_public"
  on public.post_tags for select
  using (
    exists (
      select 1 from public.posts p
      where p.id = post_tags.post_id
        and (
          (
            p.status = 'published'
            and p.published_at is not null
            and p.published_at <= now()
          )
          or (
            p.status = 'scheduled'
            and p.scheduled_at is not null
            and p.scheduled_at <= now()
          )
        )
    )
    or public.is_cms_admin()
  );
