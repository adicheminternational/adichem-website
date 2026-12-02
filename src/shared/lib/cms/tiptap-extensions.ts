import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Youtube from "@tiptap/extension-youtube";
import Underline from "@tiptap/extension-underline";
import Highlight from "@tiptap/extension-highlight";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import type { Extensions } from "@tiptap/core";
import { EditorParagraph } from "./tiptap/editorParagraph";
import { EditorLink } from "./tiptap/editorLink";
import { FootnoteRefMark, KbdMark } from "./tiptap/editorMarks";

/** Shared TipTap schema (Vialdi parity, tanpa PackageCarousel). */
export function createTiptapExtensions(placeholder = "Tulis artikel di sini…"): Extensions {
  return [
    StarterKit.configure({
      heading: { levels: [2, 3] },
      paragraph: false,
      link: false,
      underline: false,
    }),
    EditorParagraph,
    EditorLink.configure({
      openOnClick: false,
      autolink: true,
      linkOnPaste: true,
      HTMLAttributes: {
        rel: "noopener noreferrer nofollow",
      },
    }),
    Image.configure({
      allowBase64: false,
      inline: false,
      HTMLAttributes: {
        class: "tiptap-inline-img",
      },
    }),
    Youtube.configure({
      HTMLAttributes: {
        class: "tiptap-embed-video",
      },
      controls: true,
      nocookie: false,
    }),
    Underline,
    Highlight.configure({ multicolor: false }),
    Subscript,
    Superscript,
    TextAlign.configure({
      types: ["heading", "paragraph"],
    }),
    Placeholder.configure({ placeholder }),
    KbdMark,
    FootnoteRefMark,
  ];
}
