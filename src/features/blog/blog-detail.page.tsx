import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ArrowLeft, Edit, Lock, Unlock, Globe, Calendar, Tag, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { getEntry, deleteEntry } from '@/features/blog/blog.store.ts';
import { getKey } from '@/features/blog/crypto/key-store.ts';
import { decryptContent } from '@/features/blog/crypto/diary-crypto.ts';
import { UnlockModal } from '@/features/blog/components/passphrase-modal.component.tsx';

interface BlogDetailPageProps {
  entryId: string;
}

const BlogDetailPage = ({ entryId }: BlogDetailPageProps) => {
  const navigate = useNavigate();
  const entry = getEntry(entryId);
  const [decryptedContent, setDecryptedContent] = useState<string | null>(null);
  const [unlockOpened, { open: openUnlock, close: closeUnlock }] = useDisclosure(false);

  if (!entry) {
    return (
      <div className={'flex flex-col items-center justify-center min-h-[60vh] gap-4'}>
        <p className={'text-gray-500'}>Không tìm thấy bài viết.</p>
        <button onClick={() => void navigate({ to: '/blog' })} className={'text-primary-500 hover:underline text-sm'}>
          ← Quay lại
        </button>
      </div>
    );
  }

  // For public entries, or already decrypted private entries
  const renderedContent = (() => {
    if (!entry.isPrivate) return entry.content;
    if (decryptedContent) return decryptedContent;
    // Try with key already in memory
    const key = getKey();
    if (key && entry.contentIv) {
      void decryptContent(entry.content, entry.contentIv, key)
        .then(setDecryptedContent)
        .catch(() => null);
    }
    return null;
  })();

  const handleUnlockSuccess = () => {
    closeUnlock();
    const key = getKey();
    if (key && entry.contentIv) {
      void decryptContent(entry.content, entry.contentIv, key)
        .then(setDecryptedContent)
        .catch(() => toast.error('Không thể giải mã nội dung'));
    }
  };

  const handleDelete = () => {
    if (!confirm('Xóa bài viết này? Hành động này không thể hoàn tác.')) return;
    deleteEntry(entryId);
    toast.success('Đã xóa bài viết');
    void navigate({ to: '/blog' });
  };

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
        <div className={'flex items-center gap-2'}>
          <button
            onClick={handleDelete}
            className={'flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-800 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors'}
          >
            <Trash2 className={'h-3 w-3'} /> Xóa
          </button>
          <button
            onClick={() => void navigate({ to: '/blog/$id', params: { id: entryId }, search: { edit: true } })}
            className={'flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-primary-200 dark:border-primary-800 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-1300 transition-colors'}
          >
            <Edit className={'h-3 w-3'} /> Chỉnh sửa
          </button>
        </div>
      </div>

      {/* Metadata */}
      <div className={'mb-6'}>
        <div className={'flex items-center gap-2 mb-3'}>
          {entry.isPrivate ? (
            <span className={'flex items-center gap-1 text-xs bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-full px-2 py-0.5 font-medium'}>
              <Lock className={'h-3 w-3'} /> Riêng tư
            </span>
          ) : (
            <span className={'flex items-center gap-1 text-xs bg-primary-50 dark:bg-primary-1300 text-primary-600 dark:text-primary-400 rounded-full px-2 py-0.5 font-medium'}>
              <Globe className={'h-3 w-3'} /> Công khai
            </span>
          )}
        </div>

        <h1 className={'text-3xl font-black text-gray-900 dark:text-gray-50 mb-4 leading-tight'}>
          {entry.mood && <span className={'mr-2'}>{entry.mood}</span>}
          {entry.title || 'Không có tiêu đề'}
        </h1>

        <div className={'flex items-center gap-4 text-sm text-gray-400 dark:text-gray-500'}>
          <span className={'flex items-center gap-1'}>
            <Calendar className={'h-3.5 w-3.5'} />
            {new Date(entry.date).toLocaleDateString('vi-VN', {
              weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
            })}
          </span>
          {entry.tags && entry.tags.length > 0 && (
            <span className={'flex items-center gap-1'}>
              <Tag className={'h-3.5 w-3.5'} />
              {entry.tags.join(', ')}
            </span>
          )}
        </div>
      </div>

      <div className={'border-t border-gray-100 dark:border-dark-mode-border pt-6'}>
        {renderedContent ? (
          <div
            className={'prose prose-sm dark:prose-invert max-w-none text-gray-800 dark:text-gray-200'}
            dangerouslySetInnerHTML={{ __html: renderedContent }}
          />
        ) : entry.isPrivate ? (
          <div className={'flex flex-col items-center gap-4 py-12 text-center'}>
            <div className={'bg-amber-50 dark:bg-amber-900/20 rounded-full p-5'}>
              <Lock className={'text-amber-500 h-8 w-8'} />
            </div>
            <p className={'text-gray-500 dark:text-gray-400 text-sm'}>
              Nội dung này đã được mã hóa và bảo vệ.
            </p>
            <button
              onClick={openUnlock}
              className={'flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors'}
            >
              <Unlock className={'h-4 w-4'} /> Mở khóa nội dung
            </button>
          </div>
        ) : (
          <p className={'text-gray-400 italic text-sm'}>Chưa có nội dung.</p>
        )}
      </div>

      <Modal opened={unlockOpened} onClose={closeUnlock} title={null} centered withCloseButton={false} size={'sm'}>
        <UnlockModal sampleEntry={entry} onSuccess={handleUnlockSuccess} onClose={closeUnlock} />
      </Modal>
    </div>
  );
};

export default BlogDetailPage;
