import { generateHTML } from "@tiptap/html";
import type { JSONContent } from "@tiptap/core";
import type { Json } from "../supabase";
import { createTiptapExtensions } from "./tiptap-extensions";

const extensions = createTiptapExtensions();

export const emptyDoc: JSONContent = {
  type: "doc",
  content: [{ type: "paragraph" }],
};

export function asJsonContent(value: Json | null | undefined): JSONContent {
  if (value && typeof value === "object" && !Array.isArray(value) && value.type === "doc") {
    return value as JSONContent;
  }
  return emptyDoc;
}

export function htmlFromJson(doc: JSONContent): string {
  try {
    return generateHTML(doc, extensions);
  } catch {
    return "";
  }
}

export function estimateReadMinutes(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const words = text ? text.split(" ").length : 0;
  return Math.max(1, Math.ceil(words / 200));
}

export function slugify(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
