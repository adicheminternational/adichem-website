import { Mark } from "@tiptap/core";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    kbd: {
      toggleKbd: () => ReturnType;
    };
    footnoteRef: {
      toggleFootnoteRef: () => ReturnType;
    };
  }
}

export const KbdMark = Mark.create({
  name: "kbd",
  excludes: "code",
  parseHTML: () => [{ tag: "kbd" }],
  renderHTML: () => ["kbd", { class: "tiptap-kbd" }, 0],
  addCommands() {
    return {
      toggleKbd:
        () =>
        ({ commands }) =>
          commands.toggleMark(this.name),
    };
  },
});

export const FootnoteRefMark = Mark.create({
  name: "footnoteRef",
  excludes: "footnoteRef",
  parseHTML: () => [{ tag: "span.blog-footnote-ref" }],
  renderHTML: () => ["span", { class: "blog-footnote-ref" }, 0],
  addCommands() {
    return {
      toggleFootnoteRef:
        () =>
        ({ commands }) =>
          commands.toggleMark(this.name),
    };
  },
});
