import { useEffect, useMemo, useRef, useState } from "react";
import type { Editor } from "@tiptap/core";
import { CornerDownLeft, FileText, Link2, Newspaper } from "lucide-react";
import type { InternalLinkTarget } from "../lib/siteNavLinks";

const BTN_CLASS = "blog-cta-btn";

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizeHref(raw: string): string {
  const t = raw.trim();
  if (!t) return "";
  if (
    /^https?:\/\//i.test(t) ||
    t.startsWith("/") ||
    t.startsWith("#") ||
    t.startsWith("mailto:")
  ) {
    return t;
  }
  return `https://${t}`;
}

type Props = {
  editor: Editor;
  internalTargets: InternalLinkTarget[];
  open: boolean;
  labels: {
    title: string;
    searchOrUrl: string;
    searchPages: string;
    asButton: string;
    asButtonHint: string;
    save: string;
    remove: string;
  };
};

export function EditorLinkPopover({ editor, internalTargets, open, labels }: Props) {
  const active = editor.isActive("link");
  const [url, setUrl] = useState("");
  const [asButton, setAsButton] = useState(false);
  const [q, setQ] = useState("");
  const savedSelectionRef = useRef<{ from: number; to: number } | null>(null);

  useEffect(() => {
    if (!open) return;
    savedSelectionRef.current = {
      from: editor.state.selection.from,
      to: editor.state.selection.to,
    };
    const attrs = editor.getAttributes("link") as { href?: string; class?: string | null };
    setUrl(attrs.href ?? "");
    setAsButton(typeof attrs.class === "string" && attrs.class.split(/\s+/).includes(BTN_CLASS));
    setQ("");
  }, [open, editor]);

  function restoreSelectionIfNeeded() {
    const sel = savedSelectionRef.current;
    if (!sel) return;
    editor.chain().focus().setTextSelection(sel).run();
  }

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return internalTargets;
    return internalTargets.filter(
      (t) =>
        t.title.toLowerCase().includes(s) ||
        t.path.toLowerCase().includes(s) ||
        t.kind.toLowerCase().includes(s),
    );
  }, [internalTargets, q]);

  function applyHref(href: string, button: boolean) {
    const h = normalizeHref(href) || (editor.getAttributes("link") as { href?: string }).href || "";
    if (!h) return;
    restoreSelectionIfNeeded();

    if (button && !editor.isActive("link")) {
      const sel = editor.state.selection;
      const label =
        editor.state.doc.textBetween(sel.from, sel.to, " ").trim() ||
        (editor.getAttributes("link") as { href?: string }).href?.trim() ||
        "Klik di sini";
      editor
        .chain()
        .focus()
        .insertContent(`<a href="${escapeHtml(h)}" class="${BTN_CLASS}">${escapeHtml(label)}</a>`)
        .run();
      return;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({
        href: h,
        class: button ? BTN_CLASS : null,
      })
      .run();
  }

  function removeLink() {
    restoreSelectionIfNeeded();
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
  }

  return (
    <div className="tiptap-link-pop">
      <div className="tiptap-link-pop__head">
        <Link2 size={16} />
        {labels.title}
      </div>
      <label className="tiptap-link-pop__label">
        {labels.searchOrUrl}
        <div className="tiptap-link-pop__url-row">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://… atau /halaman"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                applyHref(url, asButton);
              }
            }}
          />
          <button
            type="button"
            className="tiptap-tool"
            title={labels.save}
            onClick={() => applyHref(url, asButton)}
          >
            <CornerDownLeft size={16} />
          </button>
        </div>
      </label>

      <label className="tiptap-link-pop__switch">
        <span>
          <strong>{labels.asButton}</strong>
          <small>{labels.asButtonHint}</small>
        </span>
        <input
          type="checkbox"
          checked={asButton}
          onChange={(e) => {
            const next = e.target.checked;
            setAsButton(next);
            applyHref(url, next);
          }}
        />
      </label>

      <label className="tiptap-link-pop__label">
        {labels.searchPages}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari judul atau path…"
        />
      </label>
      <ul className="tiptap-link-pop__list">
        {filtered.map((t) => {
          const Icon = t.kind === "Artikel" || t.kind === "Blog home" ? Newspaper : FileText;
          return (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => {
                  setUrl(t.path);
                  applyHref(t.path, asButton);
                }}
              >
                <Icon size={16} />
                <span>
                  <strong>{t.title}</strong>
                  <small>{t.path}</small>
                </span>
                <em>{t.kind}</em>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="tiptap-link-pop__actions">
        <button type="button" className="admin-btn admin-btn--primary" onClick={() => applyHref(url, asButton)}>
          {labels.save}
        </button>
        {active ? (
          <button type="button" className="admin-btn admin-btn--danger" onClick={removeLink}>
            {labels.remove}
          </button>
        ) : null}
      </div>
    </div>
  );
}
