import { useState } from 'react';
import { RichTextEditor, Link as TiptapLink } from '@mantine/tiptap';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import { Eye, EyeOff } from 'lucide-react';

interface DiaryEditorProps {
  content: string;
  onChange: (html: string) => void;
}

const DiaryEditorComponent = ({ content, onChange }: DiaryEditorProps) => {
  const [privacyMode, setPrivacyMode] = useState(false);

  const editor = useEditor({
    extensions: [StarterKit, Underline, TiptapLink],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  return (
    <div className={'flex flex-col gap-2'}>
      {/* Privacy mode toggle */}
      <div className={'flex items-center justify-between'}>
        <span className={'text-xs text-gray-500 dark:text-gray-400'}>Nội dung nhật ký</span>
        <button
          type={'button'}
          onClick={() => setPrivacyMode((v) => !v)}
          className={`flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border transition-colors ${
            privacyMode
              ? 'bg-gray-800 text-white border-gray-700 dark:bg-gray-700'
              : 'bg-white dark:bg-dark-mode-bg-1 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-dark-mode-border hover:border-primary-300'
          }`}
        >
          {privacyMode ? (
            <>
              <EyeOff className={'h-3 w-3'} /> Màn hình riêng tư: BẬT
            </>
          ) : (
            <>
              <Eye className={'h-3 w-3'} /> Màn hình riêng tư: TẮT
            </>
          )}
        </button>
      </div>

      {/* Editor with optional blur */}
      <div className={'relative rounded-lg overflow-hidden border border-light-mode-border dark:border-dark-mode-border'}>
        <div
          style={{
            filter: privacyMode ? 'blur(6px)' : 'none',
            opacity: privacyMode ? 0.15 : 1,
            transition: 'filter 0.2s, opacity 0.2s',
            userSelect: privacyMode ? 'none' : undefined,
          }}
        >
          <RichTextEditor editor={editor}>
            <RichTextEditor.Toolbar sticky stickyOffset={0}>
              <RichTextEditor.ControlsGroup>
                <RichTextEditor.Bold />
                <RichTextEditor.Italic />
                <RichTextEditor.Underline />
              </RichTextEditor.ControlsGroup>
              <RichTextEditor.ControlsGroup>
                <RichTextEditor.H1 />
                <RichTextEditor.H2 />
                <RichTextEditor.H3 />
              </RichTextEditor.ControlsGroup>
              <RichTextEditor.ControlsGroup>
                <RichTextEditor.BulletList />
                <RichTextEditor.OrderedList />
              </RichTextEditor.ControlsGroup>
              <RichTextEditor.ControlsGroup>
                <RichTextEditor.Link />
                <RichTextEditor.Unlink />
              </RichTextEditor.ControlsGroup>
              <RichTextEditor.ControlsGroup>
                <RichTextEditor.ClearFormatting />
              </RichTextEditor.ControlsGroup>
            </RichTextEditor.Toolbar>
            <RichTextEditor.Content
              style={{ minHeight: '300px' }}
              className={'dark:bg-dark-mode-bg-1'}
            />
          </RichTextEditor>
        </div>

        {/* Clickable overlay when privacy mode is on */}
        {privacyMode && (
          <div
            className={'absolute inset-0 flex items-center justify-center cursor-pointer'}
            onClick={() => setPrivacyMode(false)}
            title={'Click để tắt màn hình riêng tư'}
          >
            <div className={'bg-gray-800/80 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5'}>
              <EyeOff className={'h-3 w-3'} />
              Click để xem nội dung
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiaryEditorComponent;
