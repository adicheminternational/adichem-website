import { useEffect, useMemo, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import type { JSONContent } from "@tiptap/core";
import type { EditorView } from "@tiptap/pm/view";
import { createTiptapExtensions } from "../../../shared/lib/cms/tiptap-extensions";
import { resolveCoverUrl, uploadBlogImage } from "../../../shared/lib/cms";
import type { InternalLinkTarget } from "../lib/siteNavLinks";
import { TiptapBubbleMenu } from "./TiptapBubbleMenu";
import { TiptapEditorToolbar, type TiptapToolbarCopy } from "./TiptapEditorToolbar";
import "./TiptapEditor.css";

function isImageFile(file: File): boolean {
  return /^image\//i.test(file.type);
}

export type TiptapToolbarLabels = TiptapToolbarCopy & { placeholder: string };

type InnerProps = {
  initialJson: JSONContent;
  onChange: (doc: JSONContent) => void;
  disabled?: boolean;
  uploadUserId?: string | null;
  placeholder?: string;
  toolbarLabels: TiptapToolbarLabels;
  internalTargets: InternalLinkTarget[];
};

function TiptapEditorInner({
  initialJson,
  onChange,
  disabled,
  uploadUserId,
  placeholder,
  toolbarLabels,
  internalTargets,
}: InnerProps) {
  const [linkPopoverOpen, setLinkPopoverOpen] = useState(false);
  const { placeholder: _placeholder, ...toolbarCopy } = toolbarLabels;

  const onPasteImage = useMemo(() => {
    return async (view: EditorView, event: ClipboardEvent): Promise<boolean> => {
      const files = Array.from(event.clipboardData?.files ?? []).filter(isImageFile);
      if (files.length === 0) return false;
      if (!uploadUserId) return true;
      const file = files[0]!;
      try {
        const path = await uploadBlogImage(file, uploadUserId);
        const url = resolveCoverUrl(path);
        if (!url || !view.state.schema.nodes.image) return true;
        view.dispatch(
          view.state.tr.replaceSelectionWith(view.state.schema.nodes.image.create({ src: url })),
        );
      } catch (err) {
        console.warn("[tiptap] paste upload", err);
      }
      return true;
    };
  }, [uploadUserId]);

  const editor = useEditor({
    extensions: createTiptapExtensions(placeholder ?? _placeholder),
    editable: !disabled,
    content: initialJson,
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getJSON() as JSONContent);
    },
    editorProps: {
      attributes: { class: "tiptap-editor-root" },
      handlePaste: (view, event) => {
        const files = Array.from(event.clipboardData?.files ?? []).filter(isImageFile);
        if (files.length === 0) return false;
        void onPasteImage(view, event);
        return true;
      },
    },
  });

  useEffect(() => {
    if (!editor) return;
    editor.setEditable(!disabled);
  }, [editor, disabled]);

  if (!editor) {
    return <div className="tiptap-shell tiptap-shell--loading" />;
  }

  return (
    <div className="tiptap-shell">
      {!disabled ? (
        <TiptapBubbleMenu editor={editor} onLinkRequest={() => setLinkPopoverOpen(true)} />
      ) : null}
      <TiptapEditorToolbar
        editor={editor}
        disabled={disabled}
        uploadUserId={uploadUserId}
        labels={toolbarCopy}
        linkOpen={linkPopoverOpen}
        onLinkOpenChange={setLinkPopoverOpen}
        internalTargets={internalTargets}
      />
      <EditorContent editor={editor} className="tiptap-content" />
    </div>
  );
}

type Props = {
  value: JSONContent;
  onChange: (doc: JSONContent) => void;
  placeholder?: string;
  disabled?: boolean;
  uploadUserId?: string | null;
  mountKey?: string;
  toolbarLabels: TiptapToolbarLabels;
  internalTargets?: InternalLinkTarget[];
};

export function TiptapEditor({
  value,
  onChange,
  placeholder,
  disabled,
  uploadUserId,
  mountKey = "editor",
  toolbarLabels,
  internalTargets = [],
}: Props) {
  return (
    <div key={mountKey} className="tiptap-root">
      <TiptapEditorInner
        initialJson={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        uploadUserId={uploadUserId}
        toolbarLabels={toolbarLabels}
        internalTargets={internalTargets}
      />
    </div>
  );
}
