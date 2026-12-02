import type { Editor } from "@tiptap/core";
import type { MouseEvent } from "react";
import { BubbleMenu } from "@tiptap/react/menus";
import { Bold, Italic, Link2, Underline } from "lucide-react";

function toolbarButtonMouseDown(e: MouseEvent) {
  e.preventDefault();
}

type Props = {
  editor: Editor;
  onLinkRequest: () => void;
};

export function TiptapBubbleMenu({ editor, onLinkRequest }: Props) {
  return (
    <BubbleMenu
      editor={editor}
      options={{ placement: "top-start" }}
      shouldShow={({ state, editor: ed }) => !state.selection.empty || ed.isActive("link")}
    >
      <div className="tiptap-bubble">
        <button
          type="button"
          className={editor.isActive("bold") ? "tiptap-tool is-active" : "tiptap-tool"}
          onMouseDown={toolbarButtonMouseDown}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold size={16} />
        </button>
        <button
          type="button"
          className={editor.isActive("italic") ? "tiptap-tool is-active" : "tiptap-tool"}
          onMouseDown={toolbarButtonMouseDown}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic size={16} />
        </button>
        <button
          type="button"
          className={editor.isActive("underline") ? "tiptap-tool is-active" : "tiptap-tool"}
          onMouseDown={toolbarButtonMouseDown}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <Underline size={16} />
        </button>
        <span className="tiptap-sep" />
        <button
          type="button"
          className={editor.isActive("link") ? "tiptap-tool is-active" : "tiptap-tool"}
          onMouseDown={toolbarButtonMouseDown}
          onClick={() => onLinkRequest()}
        >
          <Link2 size={16} />
        </button>
      </div>
    </BubbleMenu>
  );
}
