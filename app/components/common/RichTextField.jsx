import { EditorContent, useEditor } from "@tiptap/react";
import Link from "@tiptap/extension-link";
import StarterKit from "@tiptap/starter-kit";
import { Icon, Text } from "@shopify/polaris";
import { LinkIcon, TextBoldIcon, TextItalicIcon } from "@shopify/polaris-icons";
import PropTypes from "prop-types";
import { useCallback, useEffect, useRef } from "react";
import styles from "./RichTextField.module.css";

// Stable extension instances — defined once at module level so Tiptap never
// detects a "changed" config and re-creates the editor on re-renders.
const EXTENSIONS = [
  StarterKit.configure({
    heading: false,
    codeBlock: false,
    blockquote: false,
    horizontalRule: false,
  }),
  Link.configure({
    openOnClick: false,
    HTMLAttributes: { rel: "noopener noreferrer" },
  }),
];

export default function RichTextField({ label, value, onChange, helpText, placeholder }) {
  // Keep a ref to onChange so the editor's onUpdate closure never goes stale,
  // without needing to recreate the editor when onChange changes.
  const onChangeRef = useRef(onChange);
  useEffect(() => { onChangeRef.current = onChange; });

  const editor = useEditor({
    extensions: EXTENSIONS,
    content: value || "",
    onUpdate({ editor: e }) {
      const html = e.isEmpty ? "" : e.getHTML();
      onChangeRef.current(html);
    },
  });

  // Sync external value only when the change came from outside (tab switch, discard).
  // Skip when the editor is focused — the user is typing and owns the content.
  useEffect(() => {
    if (!editor || editor.isFocused) return;
    const current = editor.isEmpty ? "" : editor.getHTML();
    if (current !== value) {
      editor.commands.setContent(value || "", false);
    }
  }, [editor, value]);

  const toggleBold = useCallback(() => editor?.chain().focus().toggleBold().run(), [editor]);
  const toggleItalic = useCallback(() => editor?.chain().focus().toggleItalic().run(), [editor]);

  const setLink = useCallback(() => {
    const url = window.prompt("URL", editor?.getAttributes("link").href || "");
    if (url === null) return;
    if (url === "") { editor?.chain().focus().unsetLink().run(); return; }
    editor?.chain().focus().setLink({ href: url }).run();
  }, [editor]);

  return (
    <div className={styles.wrapper}>
      {label && <Text variant="bodySm" fontWeight="medium" as="label">{label}</Text>}
      <div className={styles.field}>
        <div className={styles.toolbar}>
          <button
            type="button"
            className={`${styles.toolBtn} ${editor?.isActive("bold") ? styles.active : ""}`}
            onMouseDown={(e) => { e.preventDefault(); toggleBold(); }}
            title="Bold"
          >
            <Icon source={TextBoldIcon} />
          </button>
          <button
            type="button"
            className={`${styles.toolBtn} ${editor?.isActive("italic") ? styles.active : ""}`}
            onMouseDown={(e) => { e.preventDefault(); toggleItalic(); }}
            title="Italic"
          >
            <Icon source={TextItalicIcon} />
          </button>
          <button
            type="button"
            className={`${styles.toolBtn} ${editor?.isActive("link") ? styles.active : ""}`}
            onMouseDown={(e) => { e.preventDefault(); setLink(); }}
            title="Link"
          >
            <Icon source={LinkIcon} />
          </button>
        </div>
        <EditorContent
          editor={editor}
          className={styles.editor}
          data-placeholder={placeholder}
        />
      </div>
      {helpText && <Text variant="bodySm" tone="subdued">{helpText}</Text>}
    </div>
  );
}

RichTextField.propTypes = {
  label: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  helpText: PropTypes.string,
  placeholder: PropTypes.string,
};
