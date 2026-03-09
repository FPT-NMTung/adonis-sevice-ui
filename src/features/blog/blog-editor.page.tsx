import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Modal, Switch, TextInput, TagsInput } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ArrowLeft, Save, Lock, Globe } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  createEntry,
  updateEntry,
  getEntry,
  type CreateDiaryRequest,
} from '@/features/blog/blog.store.ts';
import { getKey } from '@/features/blog/crypto/key-store.ts';
import { encryptContent, decryptContent } from '@/features/blog/crypto/diary-crypto.ts';
import DiaryEditorComponent from '@/features/blog/components/diary-editor.component.tsx';
import {
  CreatePassphraseModal,
  UnlockModal,
} from '@/features/blog/components/passphrase-modal.component.tsx';

interface BlogEditorPageProps {
  entryId?: string;
}

const BlogEditorPage = ({ entryId }: BlogEditorPageProps) => {
  const navigate = useNavigate();
  const existingEntry = entryId ? getEntry(entryId) : null;

  const [title, setTitle] = useState(existingEntry?.title ?? '');
  const [date, setDate] = useState(existingEntry?.date ?? new Date().toISOString().slice(0, 10));
  const [mood, setMood] = useState(existingEntry?.mood ?? '');
  const [tags, setTags] = useState<string[]>(existingEntry?.tags ?? []);
  const [isPrivate, setIsPrivate] = useState(existingEntry?.isPrivate ?? false);
  const [content, setContent] = useState('');
  const [contentReady, setContentReady] = useState(false);

  const [passphraseMode, setPassphraseMode] = useState<'create' | 'unlock' | null>(null);
  const [modalOpened, { open: openModal, close: closeModal }] = useDisclosure(false);

  // Load content once on first render
  if (!contentReady) {
    if (!existingEntry) {
      setContentReady(true);
    } else if (!existingEntry.isPrivate) {
      setContent(existingEntry.content);
      setContentReady(true);
    } else {
      const key = getKey();
      if (key && existingEntry.contentIv) {
        void decryptContent(existingEntry.content, existingEntry.contentIv, key)
          .then((dec) => { setContent(dec); setContentReady(true); })
          .catch(() => setContentReady(true));
      } else {
        setContentReady(true);
      }
    }
  }

  const doSave = async () => {
    if (!title.trim()) { toast.error('Vui lòng nhập tiêu đề'); return; }

    if (isPrivate) {
      const key = getKey();
      if (!key) {
        setPassphraseMode('create');
        openModal();
        return;
      }
      const { ciphertext, iv } = await encryptContent(content, key);
      const data: CreateDiaryRequest = {
        title, date,
        mood: mood || undefined,
        tags: tags.length ? tags : undefined,
        isPrivate: true,
        content: ciphertext,
        contentIv: iv,
      };
      if (existingEntry) { updateEntry(existingEntry.id, data); toast.success('Đã cập nhật'); }
      else { createEntry(data); toast.success('Đã lưu nhật ký riêng tư 🔒'); }
    } else {
      const data: CreateDiaryRequest = {
        title, date,
        mood: mood || undefined,
        tags: tags.length ? tags : undefined,
        isPrivate: false,
        content,
      };
      if (existingEntry) { updateEntry(existingEntry.id, data); toast.success('Đã cập nhật'); }
      else { createEntry(data); toast.success('Đã lưu nhật ký'); }
    }
    void navigate({ to: '/blog' });
  };

  const handlePassphraseSuccess = () => {
    closeModal();
    setPassphraseMode(null);
    setTimeout(() => void doSave(), 50);
  };

  const moodOptions = ['😊', '😢', '😠', '😴', '🤔', '🥰', '😎', '😩', '🎉', '🌧️'];

  return (
    <div className={'max-w-3xl mx-auto px-6 py-8'}>
      {/* Top bar */}
      <div className={'flex items-center justify-between mb-8'}>
        <button
          onClick={() => void navigate({ to: '/blog' })}
          className={'flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors'}
        >
          <ArrowLeft className={'h-4 w-4'} /> Quay lại
        </button>
        <div className={'flex items-center gap-3'}>
          <Switch
            label={
              <span className={'flex items-center gap-1 text-sm'}>
                {isPrivate
                  ? <Lock className={'h-3 w-3 text-amber-500'} />
                  : <Globe className={'h-3 w-3 text-primary-500'} />}
                {isPrivate ? 'Riêng tư' : 'Công khai'}
              </span>
            }
            checked={isPrivate}
            onChange={(e) => setIsPrivate(e.currentTarget.checked)}
            color={'yellow'}
          />
          <button
            onClick={() => void doSave()}
            className={'flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors'}
          >
            <Save className={'h-4 w-4'} /> Lưu
          </button>
        </div>
      </div>

      {/* Metadata */}
      <div className={'flex flex-col gap-4 mb-6'}>
        <TextInput
          placeholder={'Tiêu đề nhật ký...'}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          size={'lg'}
          variant={'unstyled'}
          classNames={{
            input: 'text-2xl font-bold text-gray-900 dark:text-gray-50 placeholder:text-gray-300 dark:placeholder:text-gray-600',
          }}
        />
        <div className={'grid grid-cols-2 gap-4'}>
          <div>
            <label className={'text-xs text-gray-500 dark:text-gray-400 mb-1 block'}>Ngày</label>
            <input
              type={'date'}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={'w-full text-sm bg-transparent border border-gray-200 dark:border-dark-mode-border rounded-lg px-3 py-2 text-gray-800 dark:text-gray-200 focus:outline-none focus:border-primary-400'}
            />
          </div>
          <div>
            <label className={'text-xs text-gray-500 dark:text-gray-400 mb-1 block'}>Tâm trạng</label>
            <div className={'flex gap-1.5 flex-wrap'}>
              {moodOptions.map((m) => (
                <button
                  key={m}
                  type={'button'}
                  onClick={() => setMood(mood === m ? '' : m)}
                  className={`text-lg p-1 rounded-lg transition-colors ${
                    mood === m
                      ? 'bg-primary-100 dark:bg-primary-1200 ring-2 ring-primary-400'
                      : 'hover:bg-gray-100 dark:hover:bg-dark-mode-bg-2'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
        <TagsInput
          label={<span className={'text-xs text-gray-500 dark:text-gray-400'}>Chủ đề / Tags</span>}
          placeholder={'Nhập tag rồi Enter...'}
          value={tags}
          onChange={setTags}
          splitChars={[',', ' ']}
          clearable
        />
      </div>

      <div className={'border-t border-gray-100 dark:border-dark-mode-border pt-6'}>
        {contentReady && <DiaryEditorComponent content={content} onChange={setContent} />}
      </div>

      {/* Passphrase modal */}
      <Modal opened={modalOpened} onClose={closeModal} title={null} centered withCloseButton={false} size={'sm'}>
        {passphraseMode === 'create' && (
          <CreatePassphraseModal onSuccess={handlePassphraseSuccess} onClose={closeModal} />
        )}
        {passphraseMode === 'unlock' && existingEntry && (
          <UnlockModal sampleEntry={existingEntry} onSuccess={handlePassphraseSuccess} onClose={closeModal} />
        )}
      </Modal>
    </div>
  );
};

export default BlogEditorPage;
