import { useCallback, useEffect, useRef, useState } from "react";
import type { Editor } from "@tiptap/core";
import { useEditorState } from "@tiptap/react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Braces,
  Check,
  ChevronDown,
  Code,
  Copy,
  Eraser,
  GripVertical,
  Heading2,
  Heading3,
  Highlighter,
  Image as ImageIcon,
  IndentDecrease,
  IndentIncrease,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  MoreHorizontal,
  Pilcrow,
  Quote,
  Redo2,
  Scissors,
  Sigma,
  Strikethrough,
  Subscript as SubIcon,
  Superscript as SupIcon,
  Type,
  Underline,
  Undo2,
  Video,
} from "lucide-react";
import { resolveCoverUrl, uploadBlogImage } from "../../../shared/lib/cms";
import {
  blockNodeToHtmlFragment,
  copyActiveMarks,
  deleteDocBlock,
  duplicateDocBlock,
  insertParagraphAfter,
  insertParagraphBefore,
  moveDocBlockDown,
  moveDocBlockUp,
  pasteMarks,
  replaceDocBlockFromHtml,
  setParagraphMeta,
  type CopiedMarksState,
} from "../lib/blockCommands";
import { getClosestDocBlockBound, isParagraphBlock } from "../lib/blockRange";
import type { InternalLinkTarget } from "../lib/siteNavLinks";
import { EditorLinkPopover } from "./EditorLinkPopover";

function toolbarButtonMouseDown(e: React.MouseEvent) {
  e.preventDefault();
}

export type TiptapToolbarCopy = {
  undo: string;
  redo: string;
  paragraph: string;
  heading2: string;
  heading3: string;
  more: string;
  highlight: string;
  footnote: string;
  inlineCode: string;
  imageUrl: string;
  videoUrl: string;
  kbd: string;
  math: string;
  strike: string;
  subscript: string;
  superscript: string;
  link: string;
  uploadImage: string;
  uploading: string;
  clearFormat: string;
  insertVideoTitle: string;
  insertVideoHint: string;
  videoUrlLabel: string;
  cancel: string;
  insert: string;
  apply: string;
  block: string;
  copyBlock: string;
  cutBlock: string;
  duplicateBlock: string;
  paraBefore: string;
  paraAfter: string;
  addNote: string;
  copyStyle: string;
  pasteStyle: string;
  groupQuote: string;
  renameBlock: string;
  lockBlock: string;
  hideOnSite: string;
  createPattern: string;
  editHtml: string;
  moveUp: string;
  moveDown: string;
  deleteBlock: string;
  editHtmlTitle: string;
  editHtmlHint: string;
  renameTitle: string;
  renameHint: string;
  renameLabel: string;
  save: string;
  linkPopover: {
    title: string;
    searchOrUrl: string;
    searchPages: string;
    asButton: string;
    asButtonHint: string;
    save: string;
    remove: string;
  };
};

type Props = {
  editor: Editor;
  disabled?: boolean;
  uploadUserId?: string | null;
  labels: TiptapToolbarCopy;
  linkOpen: boolean;
  onLinkOpenChange: (open: boolean) => void;
  internalTargets: InternalLinkTarget[];
};

export function TiptapEditorToolbar({
  editor,
  disabled,
  uploadUserId,
  labels,
  linkOpen,
  onLinkOpenChange,
  internalTargets,
}: Props) {
  useEditorState({
    editor,
    selector: (snapshot) => snapshot.transactionNumber,
  });

  const uploadInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [blockOpen, setBlockOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [blokOpen, setBlokOpen] = useState(false);
  const [extraOpen, setExtraOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoValue, setVideoValue] = useState("");
  const [htmlOpen, setHtmlOpen] = useState(false);
  const [htmlValue, setHtmlValue] = useState("");
  const [renameOpen, setRenameOpen] = useState(false);
  const [renameValue, setRenameValue] = useState("");
  const copiedMarks = useRef<CopiedMarksState | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startScroll: number }>({
    active: false,
    startX: 0,
    startScroll: 0,
  });
  const [pinned, setPinned] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const el = barRef.current;
        if (!el) return;
        setPinned(el.getBoundingClientRect().top <= 0);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Wheel vertikal → scroll horizontal; drag untuk geser toolbar.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth) return;
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta === 0) return;
      e.preventDefault();
      el.scrollLeft += delta;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("button, input, a, label, [role='menu']")) return;
      dragRef.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft };
      el.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      el.scrollLeft = dragRef.current.startScroll - (e.clientX - dragRef.current.startX);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      dragRef.current.active = false;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  const closeMenus = () => {
    setBlockOpen(false);
    setMoreOpen(false);
    setBlokOpen(false);
    setExtraOpen(false);
  };

  const onUploadImageFile = useCallback(
    async (file: File | null | undefined) => {
      if (!file || !uploadUserId) return;
      setUploadingImage(true);
      try {
        const path = await uploadBlogImage(file, uploadUserId);
        const src = resolveCoverUrl(path);
        if (!src) return;
        const ok = editor.chain().focus().setImage({ src }).run();
        if (!ok) notify("Gambar tidak bisa disisipkan di posisi ini.");
        else notify("Gambar disisipkan.");
      } catch (err) {
        notify(err instanceof Error ? err.message : "Gagal upload gambar");
      } finally {
        setUploadingImage(false);
      }
    },
    [editor, notify, uploadUserId],
  );

  const [imageUrlOpen, setImageUrlOpen] = useState(false);
  const [imageUrlValue, setImageUrlValue] = useState("");

  const insertImageByUrl = useCallback(() => {
    setImageUrlValue("");
    setImageUrlOpen(true);
  }, []);

  const applyImageUrl = useCallback(() => {
    const src = imageUrlValue.trim();
    setImageUrlOpen(false);
    if (!src) return;
    const ok = editor.chain().focus().setImage({ src }).run();
    if (!ok) notify("Gambar tidak bisa disisipkan di posisi ini.");
    else notify("Gambar disisipkan.");
  }, [editor, imageUrlValue, notify]);

  const applyVideo = useCallback(() => {
    const src = videoValue.trim();
    setVideoOpen(false);
    if (!src) return;
    const ok = editor.chain().focus().setYoutubeVideo({ src }).run();
    notify(ok ? "Video disisipkan" : "URL video tidak valid");
  }, [editor, notify, videoValue]);

  const openHtmlEditor = useCallback(() => {
    const html = blockNodeToHtmlFragment(editor);
    if (html === null) {
      notify("Tidak ada blok untuk diedit");
      return;
    }
    setHtmlValue(html);
    setHtmlOpen(true);
  }, [editor, notify]);

  const openRename = useCallback(() => {
    if (!isParagraphBlock(editor)) {
      notify("Ubah nama hanya untuk paragraf");
      return;
    }
    const b = getClosestDocBlockBound(editor);
    const node = b ? editor.state.doc.nodeAt(b.from) : null;
    setRenameValue(((node?.attrs?.dataLabel as string | null) ?? "") || "");
    setRenameOpen(true);
  }, [editor, notify]);

  if (disabled) return null;

  const btn = (active: boolean) => (active ? "tiptap-tool is-active" : "tiptap-tool");

  return (
    <>
      <div ref={barRef} className={pinned ? "tiptap-toolbar-sticky is-pinned" : "tiptap-toolbar-sticky"}>
        <div ref={scrollRef} className="tiptap-toolbar" role="toolbar">
          <button type="button" className="tiptap-tool" title={labels.undo} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().undo().run()}>
            <Undo2 size={16} />
          </button>
          <button type="button" className="tiptap-tool" title={labels.redo} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().redo().run()}>
            <Redo2 size={16} />
          </button>
          <span className="tiptap-sep" />

          <div className="tiptap-menu">
            <button type="button" className="tiptap-tool tiptap-tool--outline" onMouseDown={toolbarButtonMouseDown} onClick={() => { setBlockOpen((v) => !v); setMoreOpen(false); setBlokOpen(false); }}>
              <Pilcrow size={16} /><ChevronDown size={12} />
            </button>
            {blockOpen ? (
              <div className="tiptap-menu__panel">
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().setParagraph().run(); closeMenus(); }}>
                  <Type size={16} /> {labels.paragraph}
                  {editor.isActive("paragraph") && !editor.isActive("heading") ? <Check size={14} className="tiptap-menu__check" /> : null}
                </button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().setHeading({ level: 2 }).run(); closeMenus(); }}>
                  <Heading2 size={16} /> {labels.heading2}
                  {editor.isActive("heading", { level: 2 }) ? <Check size={14} className="tiptap-menu__check" /> : null}
                </button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().setHeading({ level: 3 }).run(); closeMenus(); }}>
                  <Heading3 size={16} /> {labels.heading3}
                  {editor.isActive("heading", { level: 3 }) ? <Check size={14} className="tiptap-menu__check" /> : null}
                </button>
              </div>
            ) : null}
          </div>

          <button type="button" className={btn(editor.isActive({ textAlign: "left" }))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().setTextAlign("left").run()}><AlignLeft size={16} /></button>
          <button type="button" className={btn(editor.isActive({ textAlign: "center" }))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().setTextAlign("center").run()}><AlignCenter size={16} /></button>
          <button type="button" className={btn(editor.isActive({ textAlign: "right" }))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().setTextAlign("right").run()}><AlignRight size={16} /></button>
          <span className="tiptap-sep" />

          <button type="button" className={btn(editor.isActive("bold"))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().toggleBold().run()}><Bold size={16} /></button>
          <button type="button" className={btn(editor.isActive("italic"))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().toggleItalic().run()}><Italic size={16} /></button>
          <button type="button" className={btn(editor.isActive("underline"))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().toggleUnderline().run()}><Underline size={16} /></button>
          <button type="button" className={btn(editor.isActive("strike"))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().toggleStrike().run()}><Strikethrough size={16} /></button>
          <button type="button" className={btn(editor.isActive("code"))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().toggleCode().run()}><Code size={16} /></button>

          <div className="tiptap-menu">
            <button type="button" className="tiptap-tool tiptap-tool--outline" onMouseDown={toolbarButtonMouseDown} onClick={() => { setMoreOpen((v) => !v); setBlockOpen(false); setBlokOpen(false); }}>
              {labels.more}<ChevronDown size={12} />
            </button>
            {moreOpen ? (
              <div className="tiptap-menu__panel">
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().toggleHighlight().run(); closeMenus(); }}><Highlighter size={16} /> {labels.highlight}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().toggleFootnoteRef().run(); closeMenus(); }}><SupIcon size={16} /> {labels.footnote}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().toggleCode().run(); closeMenus(); }}><Code size={16} /> {labels.inlineCode}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { closeMenus(); insertImageByUrl(); }}><ImageIcon size={16} /> {labels.imageUrl}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { closeMenus(); setVideoValue(""); setVideoOpen(true); }}><Video size={16} /> {labels.videoUrl}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().toggleKbd().run(); closeMenus(); }}><span className="tiptap-kbd-chip">kbd</span> {labels.kbd}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().insertContent(" \\( contoh: x^2 + y^2 = r^2 \\) ").run(); closeMenus(); }}><Sigma size={16} /> {labels.math}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().toggleStrike().run(); closeMenus(); }}><Strikethrough size={16} /> {labels.strike}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().toggleSubscript().run(); closeMenus(); }}><SubIcon size={16} /> {labels.subscript}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().toggleSuperscript().run(); closeMenus(); }}><SupIcon size={16} /> {labels.superscript}</button>
              </div>
            ) : null}
          </div>

          <span className="tiptap-sep" />
          <button type="button" className={btn(editor.isActive("bulletList"))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().toggleBulletList().run()}><List size={16} /></button>
          <button type="button" className={btn(editor.isActive("orderedList"))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().toggleOrderedList().run()}><ListOrdered size={16} /></button>
          <button type="button" className="tiptap-tool" disabled={!editor.isActive("listItem")} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().liftListItem("listItem").run()}><IndentDecrease size={16} /></button>
          <button type="button" className="tiptap-tool" disabled={!editor.isActive("listItem")} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().sinkListItem("listItem").run()}><IndentIncrease size={16} /></button>
          <button type="button" className={btn(editor.isActive("blockquote"))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().toggleBlockquote().run()}><Quote size={16} /></button>
          <button type="button" className="tiptap-tool" onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().setHorizontalRule().run()}><Minus size={16} /></button>
          <button type="button" className={btn(editor.isActive("codeBlock"))} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().toggleCodeBlock().run()}><Braces size={16} /></button>
          <span className="tiptap-sep" />

          <div className="tiptap-menu tiptap-menu--link">
            <button
              type="button"
              className={editor.isActive("link") ? "tiptap-tool tiptap-tool--outline is-active" : "tiptap-tool tiptap-tool--outline"}
              onMouseDown={toolbarButtonMouseDown}
              onClick={() => {
                onLinkOpenChange(!linkOpen);
                closeMenus();
              }}
            >
              <Link2 size={16} /><span className="tiptap-tool__label">{labels.link}</span>
            </button>
            {linkOpen ? (
              <div className="tiptap-menu__panel tiptap-menu__panel--wide">
                <EditorLinkPopover
                  editor={editor}
                  internalTargets={internalTargets}
                  open={linkOpen}
                  labels={labels.linkPopover}
                />
              </div>
            ) : null}
          </div>

          <button type="button" className="tiptap-tool" title={labels.videoUrl} onMouseDown={toolbarButtonMouseDown} onClick={() => { setVideoValue(""); setVideoOpen(true); }}><Video size={16} /></button>
          <input ref={uploadInputRef} type="file" accept="image/*" hidden onChange={(e) => { const file = e.target.files?.[0]; e.target.value = ""; void onUploadImageFile(file); }} />
          <button type="button" className="tiptap-tool" disabled={!uploadUserId || uploadingImage} title={uploadingImage ? labels.uploading : labels.uploadImage} onMouseDown={toolbarButtonMouseDown} onClick={() => uploadInputRef.current?.click()}>
            <ImageIcon size={16} /><span className="tiptap-tool__label">{uploadingImage ? labels.uploading : labels.uploadImage}</span>
          </button>
          <button type="button" className="tiptap-tool" title={labels.clearFormat} onMouseDown={toolbarButtonMouseDown} onClick={() => editor.chain().focus().unsetAllMarks().unsetLink().run()}><Eraser size={16} /></button>
          <span className="tiptap-sep" />

          <div className="tiptap-menu">
            <button type="button" className="tiptap-tool tiptap-tool--outline" onMouseDown={toolbarButtonMouseDown} onClick={() => { setBlokOpen((v) => !v); setMoreOpen(false); setBlockOpen(false); setExtraOpen(false); }}>
              <GripVertical size={16} />{labels.block}<ChevronDown size={12} />
            </button>
            {blokOpen ? (
              <div className="tiptap-menu__panel tiptap-menu__panel--end">
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { const html = blockNodeToHtmlFragment(editor); if (!html) return; void navigator.clipboard.writeText(html).then(() => notify("HTML blok disalin")); closeMenus(); }}><Copy size={16} /> {labels.copyBlock}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { const html = blockNodeToHtmlFragment(editor); if (html) void navigator.clipboard.writeText(html); deleteDocBlock(editor); closeMenus(); }}><Scissors size={16} /> {labels.cutBlock}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { if (duplicateDocBlock(editor)) notify("Blok diduplikasi"); closeMenus(); }}>{labels.duplicateBlock}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { insertParagraphBefore(editor); closeMenus(); }}>{labels.paraBefore}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { insertParagraphAfter(editor); closeMenus(); }}>{labels.paraAfter}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { const b = getClosestDocBlockBound(editor); if (!b) return; editor.chain().focus().insertContentAt(b.to, "<blockquote><p><strong>Catatan:</strong> </p></blockquote>").run(); closeMenus(); }}>{labels.addNote}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { copiedMarks.current = copyActiveMarks(editor); notify("Gaya teks disalin"); closeMenus(); }}>{labels.copyStyle}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { if (pasteMarks(editor, copiedMarks.current)) notify("Gaya ditempel"); else notify("Salin gaya dulu"); closeMenus(); }}>{labels.pasteStyle}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { editor.chain().focus().toggleBlockquote().run(); closeMenus(); }}>{labels.groupQuote}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { closeMenus(); openRename(); }}>{labels.renameBlock}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => {
                  if (!isParagraphBlock(editor)) { notify("Hanya paragraf"); return; }
                  const b = getClosestDocBlockBound(editor);
                  const node = b ? editor.state.doc.nodeAt(b.from) : null;
                  const locked = node?.attrs?.dataLocked === "true";
                  setParagraphMeta(editor, { dataLocked: locked ? "false" : "true" });
                  notify(locked ? "Blok tidak dikunci" : "Blok dikunci (visual)");
                  closeMenus();
                }}>{labels.lockBlock}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => {
                  if (!isParagraphBlock(editor)) { notify("Hanya paragraf"); return; }
                  const b = getClosestDocBlockBound(editor);
                  const node = b ? editor.state.doc.nodeAt(b.from) : null;
                  const hidden = node?.attrs?.dataPublic === "false";
                  setParagraphMeta(editor, { dataPublic: hidden ? "true" : "false" });
                  notify(hidden ? "Blok tampil di situs" : "Blok disembunyikan di situs");
                  closeMenus();
                }}>{labels.hideOnSite}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => {
                  const b = getClosestDocBlockBound(editor);
                  const node = b ? editor.state.doc.nodeAt(b.from) : null;
                  if (!node) return;
                  void navigator.clipboard.writeText(JSON.stringify(node.toJSON(), null, 2)).then(() => notify("Cuplikan JSON blok disalin"));
                  closeMenus();
                }}>{labels.createPattern}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { closeMenus(); openHtmlEditor(); }}>{labels.editHtml}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { if (!moveDocBlockUp(editor)) notify("Sudah di atas"); closeMenus(); }}>{labels.moveUp}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { if (!moveDocBlockDown(editor)) notify("Sudah di bawah"); closeMenus(); }}>{labels.moveDown}</button>
                <button type="button" className="tiptap-menu__danger" onMouseDown={toolbarButtonMouseDown} onClick={() => { if (deleteDocBlock(editor)) notify("Blok dihapus"); closeMenus(); }}>{labels.deleteBlock}</button>
              </div>
            ) : null}
          </div>

          <div className="tiptap-menu">
            <button type="button" className="tiptap-tool" onMouseDown={toolbarButtonMouseDown} onClick={() => { setExtraOpen((v) => !v); setBlokOpen(false); }}>
              <MoreHorizontal size={16} />
            </button>
            {extraOpen ? (
              <div className="tiptap-menu__panel tiptap-menu__panel--end">
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => { closeMenus(); openHtmlEditor(); }}>{labels.editHtml}</button>
                <button type="button" onMouseDown={toolbarButtonMouseDown} onClick={() => {
                  const b = getClosestDocBlockBound(editor);
                  const node = b ? editor.state.doc.nodeAt(b.from) : null;
                  if (!node) return;
                  void navigator.clipboard.writeText(JSON.stringify(node.toJSON(), null, 2));
                  notify("Cuplikan JSON blok disalin");
                  closeMenus();
                }}>{labels.createPattern}</button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {toast ? <div className="tiptap-toast">{toast}</div> : null}

      {videoOpen ? (
        <div className="tiptap-dialog" role="dialog">
          <div className="tiptap-dialog__card">
            <h3>{labels.insertVideoTitle}</h3>
            <p className="admin-muted">{labels.insertVideoHint}</p>
            <label>{labels.videoUrlLabel}<input value={videoValue} onChange={(e) => setVideoValue(e.target.value)} autoFocus onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); applyVideo(); } }} /></label>
            <div className="tiptap-dialog__actions">
              <button type="button" className="admin-btn" onClick={() => setVideoOpen(false)}>{labels.cancel}</button>
              <button type="button" className="admin-btn admin-btn--primary" onClick={applyVideo}>{labels.insert}</button>
            </div>
          </div>
        </div>
      ) : null}

      {imageUrlOpen ? (
        <div className="tiptap-dialog" role="dialog">
          <div className="tiptap-dialog__card">
            <h3>{labels.imageUrl}</h3>
            <label>
              URL
              <input
                value={imageUrlValue}
                onChange={(e) => setImageUrlValue(e.target.value)}
                autoFocus
                placeholder="https://…"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    applyImageUrl();
                  }
                }}
              />
            </label>
            <div className="tiptap-dialog__actions">
              <button type="button" className="admin-btn" onClick={() => setImageUrlOpen(false)}>{labels.cancel}</button>
              <button type="button" className="admin-btn admin-btn--primary" onClick={applyImageUrl}>{labels.insert}</button>
            </div>
          </div>
        </div>
      ) : null}

      {htmlOpen ? (
        <div className="tiptap-dialog" role="dialog">
          <div className="tiptap-dialog__card tiptap-dialog__card--wide">
            <h3>{labels.editHtmlTitle}</h3>
            <p className="admin-muted">{labels.editHtmlHint}</p>
            <textarea className="tiptap-html-area" value={htmlValue} onChange={(e) => setHtmlValue(e.target.value)} />
            <div className="tiptap-dialog__actions">
              <button type="button" className="admin-btn" onClick={() => setHtmlOpen(false)}>{labels.cancel}</button>
              <button type="button" className="admin-btn admin-btn--primary" onClick={() => {
                const ok = replaceDocBlockFromHtml(editor, htmlValue);
                setHtmlOpen(false);
                notify(ok ? "Blok diperbarui" : "HTML tidak valid untuk blok ini");
              }}>{labels.apply}</button>
            </div>
          </div>
        </div>
      ) : null}

      {renameOpen ? (
        <div className="tiptap-dialog" role="dialog">
          <div className="tiptap-dialog__card">
            <h3>{labels.renameTitle}</h3>
            <p className="admin-muted">{labels.renameHint}</p>
            <label>{labels.renameLabel}<input value={renameValue} onChange={(e) => setRenameValue(e.target.value)} autoFocus /></label>
            <div className="tiptap-dialog__actions">
              <button type="button" className="admin-btn" onClick={() => setRenameOpen(false)}>{labels.cancel}</button>
              <button type="button" className="admin-btn admin-btn--primary" onClick={() => {
                const v = renameValue.trim() || null;
                setRenameOpen(false);
                setParagraphMeta(editor, { dataLabel: v });
                notify(v ? "Label disimpan" : "Label dihapus");
              }}>{labels.save}</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
