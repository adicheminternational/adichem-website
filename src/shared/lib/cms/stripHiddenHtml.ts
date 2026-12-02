/** Hapus blok tersembunyi + atribut editor-only sebelum HTML disimpan. */
export function stripHiddenFromBodyHtml(html: string): string {
  if (typeof document === "undefined") {
    return html
      .replace(/<p\b[^>]*data-public="false"[^>]*>[\s\S]*?<\/p>/gi, "")
      .replace(/\sdata-label="[^"]*"/gi, "")
      .replace(/\sdata-locked="[^"]*"/gi, "");
  }
  const wrap = document.createElement("div");
  wrap.innerHTML = html;
  wrap.querySelectorAll('[data-public="false"]').forEach((el) => el.remove());
  wrap.querySelectorAll("[data-label]").forEach((el) => el.removeAttribute("data-label"));
  wrap.querySelectorAll("[data-locked]").forEach((el) => el.removeAttribute("data-locked"));
  return wrap.innerHTML;
}
