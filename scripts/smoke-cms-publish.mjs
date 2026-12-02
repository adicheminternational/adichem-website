/**
 * Fast CMS smoke: publish one TipTap-rich article + image, assert public read.
 *
 * Requires in .env (or process env):
 *   VITE_SUPABASE_URL
 *   VITE_SUPABASE_ANON_KEY
 *   CMS_ADMIN_EMAIL
 *   CMS_ADMIN_PASSWORD
 *
 * Optional:
 *   SMOKE_BASE_URL=http://localhost:5173
 *
 * Usage:
 *   npm run cms:smoke-publish
 */
import { createClient } from "@supabase/supabase-js";
import { generateHTML } from "@tiptap/html";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Youtube from "@tiptap/extension-youtube";
import Underline from "@tiptap/extension-underline";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import "dotenv/config";

const url = process.env.VITE_SUPABASE_URL?.trim() || process.env.SUPABASE_URL?.trim();
const anon = process.env.VITE_SUPABASE_ANON_KEY?.trim();
const email = process.env.CMS_ADMIN_EMAIL?.trim();
const password = process.env.CMS_ADMIN_PASSWORD?.trim();
const baseUrl = (process.env.SMOKE_BASE_URL || "http://localhost:5173").replace(/\/$/, "");
const coverUrl = `${baseUrl}/products/adicetane.png`;
const stamp = Date.now();
const slug = `smoke-tiptap-adicetane-${stamp}`;
const title = `Smoke TipTap — Adicetane ${stamp}`;

if (!url || !anon) {
  console.error("Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY");
  process.exit(1);
}

const extensions = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    underline: false,
  }),
  Image.configure({ HTMLAttributes: { class: "tiptap-inline-img" } }),
  Youtube.configure({ HTMLAttributes: { class: "tiptap-embed-video" }, controls: true }),
  Underline,
  Highlight,
  TextAlign.configure({ types: ["heading", "paragraph"] }),
];

/** TipTap doc covering the main toolbar surface (lists, quote, code, link, HR, image, marks, align). */
const bodyJson = {
  type: "doc",
  content: [
    {
      type: "heading",
      attrs: { level: 2, textAlign: null },
      content: [{ type: "text", text: "Performa armada dengan Adicetane" }],
    },
    {
      type: "paragraph",
      attrs: { textAlign: null },
      content: [
        { type: "text", marks: [{ type: "bold" }], text: "Teks tebal" },
        { type: "text", text: ", " },
        { type: "text", marks: [{ type: "italic" }], text: "miring" },
        { type: "text", text: ", " },
        { type: "text", marks: [{ type: "underline" }], text: "garis bawah" },
        { type: "text", text: ", " },
        { type: "text", marks: [{ type: "strike" }], text: "coret" },
        { type: "text", text: ", " },
        { type: "text", marks: [{ type: "code" }], text: "inline code" },
        { type: "text", text: ", " },
        { type: "text", marks: [{ type: "highlight" }], text: "sorotan" },
        { type: "text", text: "." },
      ],
    },
    {
      type: "paragraph",
      attrs: { textAlign: "center" },
      content: [{ type: "text", text: "Paragraf rata tengah" }],
    },
    {
      type: "paragraph",
      attrs: { textAlign: "right" },
      content: [{ type: "text", text: "Paragraf rata kanan" }],
    },
    {
      type: "bulletList",
      content: [
        { type: "listItem", content: [{ type: "paragraph", content: [{ type: "text", text: "Poin A" }] }] },
        { type: "listItem", content: [{ type: "paragraph", content: [{ type: "text", text: "Poin B" }] }] },
      ],
    },
    {
      type: "orderedList",
      attrs: { start: 1 },
      content: [
        { type: "listItem", content: [{ type: "paragraph", content: [{ type: "text", text: "Langkah satu" }] }] },
        { type: "listItem", content: [{ type: "paragraph", content: [{ type: "text", text: "Langkah dua" }] }] },
      ],
    },
    {
      type: "blockquote",
      content: [{ type: "paragraph", content: [{ type: "text", text: "Kutipan uji" }] }],
    },
    {
      type: "codeBlock",
      attrs: { language: null },
      content: [{ type: "text", text: "const cetane = 51;" }],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          marks: [{ type: "link", attrs: { href: "https://adichem.com", target: "_blank", class: null } }],
          text: "Tautan ke Adichem",
        },
      ],
    },
    { type: "horizontalRule" },
    {
      type: "heading",
      attrs: { level: 3, textAlign: null },
      content: [{ type: "text", text: "Adicetane packaging" }],
    },
    {
      type: "image",
      attrs: {
        src: coverUrl,
        alt: "Adicetane",
        title: null,
      },
    },
    {
      type: "paragraph",
      content: [{ type: "text", text: "Gambar produk Adicetane di atas." }],
    },
  ],
};

function assertHtml(html) {
  const needed = [
    ["h2", /<h2[^>]*>Performa armada/],
    ["bold", /<(strong|b)>Teks tebal/],
    ["italic", /<(em|i)>miring/],
    ["underline", /<u>garis bawah/],
    ["strike", /<(s|del|strike)>coret/],
    ["code", /<code>inline code/],
    ["highlight", /<(mark|span)[^>]*>sorotan/],
    ["center", /text-align:\s*center/],
    ["right", /text-align:\s*right/],
    ["ul", /<ul[\s>]/],
    ["ol", /<ol[\s>]/],
    ["blockquote", /<blockquote[\s>]/],
    ["pre", /<pre[\s>]/],
    ["link", /href="https:\/\/adichem\.com"/],
    ["hr", /<hr[\s>/]/],
    ["img", new RegExp(`src="${coverUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`)],
  ];
  const missing = needed.filter(([, re]) => !re.test(html)).map(([name]) => name);
  if (missing.length) {
    throw new Error(`HTML serializer missing: ${missing.join(", ")}`);
  }
}

const bodyHtml = generateHTML(bodyJson, extensions);
assertHtml(bodyHtml);
console.log("OK TipTap JSON → HTML (marks, lists, quote, code, link, hr, image, align)");

if (process.argv.includes("--html-only")) {
  console.log("HTML-only check done (no publish).");
  process.exit(0);
}

if (!email || !password) {
  console.error(
    "Missing CMS_ADMIN_EMAIL / CMS_ADMIN_PASSWORD.\n" +
      "Add them to .env (local only), then re-run: npm run cms:smoke-publish\n" +
      "Or run TipTap-only: node scripts/smoke-cms-publish.mjs --html-only",
  );
  process.exit(1);
}

const admin = createClient(url, anon, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: authData, error: authError } = await admin.auth.signInWithPassword({
  email,
  password,
});
if (authError || !authData.user) {
  console.error("Admin login failed:", authError?.message || "no user");
  process.exit(1);
}

const userId = authData.user.id;
const { data: adminRow, error: adminErr } = await admin
  .from("cms_admins")
  .select("user_id")
  .eq("user_id", userId)
  .maybeSingle();
if (adminErr || !adminRow) {
  console.error("User is not in cms_admins. Run npm run cms:bootstrap-admin first.");
  process.exit(1);
}

const publishedAt = new Date().toISOString();
const words = bodyHtml.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
const readTime = Math.max(1, Math.ceil(words / 200));

const { data: inserted, error: insertError } = await admin
  .from("posts")
  .insert({
    slug,
    title,
    excerpt: "Smoke otomatis: TipTap lengkap + gambar → tayang di /news.",
    status: "published",
    featured: true,
    cover_image_path: null,
    cover_image_url: coverUrl,
    body_json: bodyJson,
    body_html: bodyHtml,
    read_time_minutes: readTime,
    published_at: publishedAt,
    scheduled_at: null,
    created_by: userId,
    updated_by: userId,
  })
  .select("id, slug, status")
  .single();

if (insertError) {
  console.error("Insert failed:", insertError.message);
  process.exit(1);
}
console.log("OK published", inserted.id, inserted.slug);

const anonClient = createClient(url, anon, {
  auth: { autoRefreshToken: false, persistSession: false },
});
const { data: publicRow, error: publicError } = await anonClient
  .from("posts")
  .select("id, slug, title, status, featured, cover_image_url, body_html, published_at")
  .eq("slug", slug)
  .eq("status", "published")
  .maybeSingle();

if (publicError || !publicRow) {
  console.error("Public read failed:", publicError?.message || "row missing (RLS?)");
  process.exit(1);
}
if (!publicRow.body_html?.includes("tiptap-inline-img") && !publicRow.body_html?.includes("<img")) {
  console.error("Public body_html has no image");
  process.exit(1);
}
if (publicRow.cover_image_url !== coverUrl) {
  console.error("Cover URL mismatch");
  process.exit(1);
}

console.log("OK public read via anon");
console.log(`OK open: ${baseUrl}/news/${slug}`);
console.log(`OK list: ${baseUrl}/news`);
console.log(JSON.stringify({ id: inserted.id, slug, title, coverUrl }, null, 2));
