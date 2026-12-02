-- CMS admin writes need table GRANTs; RLS alone is not enough.
-- Without these, insert/update fails with: permission denied for table posts

grant select, insert, update, delete on table public.posts to authenticated;
grant select, insert, update, delete on table public.post_tags to authenticated;
grant select, insert, update, delete on table public.blog_categories to authenticated;
grant select, insert, update, delete on table public.blog_tags to authenticated;
