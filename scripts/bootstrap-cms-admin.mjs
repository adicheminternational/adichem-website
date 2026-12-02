/**
 * Create (or reuse) an Auth user and insert into cms_admins.
 *
 * Usage (PowerShell):
 *   $env:SUPABASE_URL="https://affjrls….supabase.co"
 *   $env:SUPABASE_SERVICE_ROLE_KEY="sb_secret_… or legacy service_role"
 *   $env:CMS_ADMIN_EMAIL="you@example.com"
 *   $env:CMS_ADMIN_PASSWORD="strong-password"
 *   node scripts/bootstrap-cms-admin.mjs
 *
 * Never put the service role key in VITE_* or commit it.
 */
import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

const url = process.env.SUPABASE_URL?.trim() || process.env.VITE_SUPABASE_URL?.trim();
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
const email = process.env.CMS_ADMIN_EMAIL?.trim();
const password = process.env.CMS_ADMIN_PASSWORD?.trim();

if (!url || !serviceKey || !email || !password) {
  console.error(
    "Need SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, CMS_ADMIN_EMAIL, CMS_ADMIN_PASSWORD",
  );
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: listed, error: listError } = await admin.auth.admin.listUsers({
  page: 1,
  perPage: 200,
});
if (listError) {
  console.error(listError.message);
  process.exit(1);
}

let user = listed.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());

if (!user) {
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error) {
    console.error(error.message);
    process.exit(1);
  }
  user = data.user;
  console.log("Created auth user", user.id);
} else {
  console.log("Auth user already exists", user.id);
}

const { error: upsertError } = await admin.from("cms_admins").upsert({
  user_id: user.id,
});
if (upsertError) {
  console.error(upsertError.message);
  process.exit(1);
}

console.log("cms_admins row ready for", email);
