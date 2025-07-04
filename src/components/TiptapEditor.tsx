// components/TiptapEditor.tsx
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

type Props = {
  value?: string;
  onChange?: (value: string) => void;
  height?: number;
};

export default function TiptapEditor({ value = '', onChange, height = 300 }: Props) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
  });

  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: 4,
        minHeight: height,
        padding: 10,
        background: '#fff',
      }}
    >
      <EditorContent editor={editor} />
    </div>
  );
}
