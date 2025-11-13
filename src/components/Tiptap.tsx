'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

const Tiptap = () => {
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>开始编写您的文档...</p><h1>Hello, World</h1>',
    editable: true,
    editorProps: {
      attributes: {
        autocomplete: 'off',
        autocorrect: 'off',
        autocapitalize: 'off',
        class: 'min-h-full',
        spellcheck: 'false',
      },
    },
    immediatelyRender: false,
    shouldRerenderOnTransaction: false,
  });

  return <EditorContent editor={editor} />;
};

export default Tiptap;
