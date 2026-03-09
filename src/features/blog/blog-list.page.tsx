import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { BookOpen, Plus, Lock, Unlock } from 'lucide-react';
import { getEntries, type DiaryEntry } from '@/features/blog/blog.store.ts';
import { getKey, clearKey, isUnlocked } from '@/features/blog/crypto/key-store.ts';
import { decryptContent } from '@/features/blog/crypto/diary-crypto.ts';
import DiaryCardComponent from '@/features/blog/components/diary-card.component.tsx';
import { UnlockModal } from '@/features/blog/components/passphrase-modal.component.tsx';

type Filter = 'all' | 'public' | 'private';

const BlogListPage = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>('all');
  const [unlocked, setUnlocked] = useState(isUnlocked);
  const [decryptedMap, setDecryptedMap] = useState<Record<string, string>>({});
  const [unlockOpened, { open: openUnlock, close: closeUnlock }] = useDisclosure(false);

  const allEntries = getEntries();
  const filtered = allEntries.filter((e) => {
    if (filter === 'public') return !e.isPrivate;
    if (filter === 'private') return e.isPrivate;
    return true;
  });
  const privateEntries = allEntries.filter((e) => e.isPrivate);

  // Decrypt all private entries when diary is unlocked
  useEffect(() => {
    if (!unlocked) { setDecryptedMap({}); return; }
    const key = getKey();
    if (!key) return;
    const map: Record<string, string> = {};
    const run = async () => {
      for (const entry of allEntries.filter((e) => e.isPrivate && e.contentIv)) {
        try {
          map[entry.id] = await decryptContent(entry.content, entry.contentIv!, key);
        } catch { /* wrong key or corrupted */ }
      }
      setDecryptedMap({ ...map });
    };
    void run();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlocked]);

  const handleUnlockSuccess = () => {
    setUnlocked(true);
    closeUnlock();
  };

  const handleLock = () => {
    clearKey();
    setUnlocked(false);
    setDecryptedMap({});
  };

  const filterTabs: { key: Filter; label: string }[] = [
    { key: 'all', label: 'Tất cả' },
    { key: 'public', label: 'Công khai' },
    { key: 'private', label: 'Riêng tư' },
  ];

  return (
    <div className={'max-w-3xl mx-auto px-6 py-8'}>
      {/* Header */}
      <div className={'flex items-center justify-between mb-8'}>
        <div className={'flex items-center gap-3'}>
          <div className={'bg-primary-100 dark:bg-primary-1200 rounded-xl p-2.5'}>
            <BookOpen className={'text-primary-600 dark:text-primary-400 h-6 w-6'} />
          </div>
          <div>
            <h1 className={'text-2xl font-black text-gray-900 dark:text-gray-50'}>Nhật Ký</h1>
            <p className={'text-xs text-gray-500 dark:text-gray-400'}>{allEntries.length} bài viết</p>
          </div>
        </div>
        <div className={'flex items-center gap-2'}>
          {privateEntries.length > 0 && (
            unlocked ? (
              <button
                onClick={handleLock}
                className={'flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors'}
              >
                <Lock className={'h-3 w-3'} /> Khóa lại
              </button>
            ) : (
              <button
                onClick={openUnlock}
                className={'flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-primary-200 dark:border-primary-800 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-1300 transition-colors'}
              >
                <Unlock className={'h-3 w-3'} /> Mở khóa
              </button>
            )
          )}
          <button
            onClick={() => void navigate({ to: '/blog/new' })}
            className={'flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors'}
          >
            <Plus className={'h-4 w-4'} /> Viết mới
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className={'flex gap-1 bg-gray-100 dark:bg-dark-mode-bg-1 rounded-lg p-1 mb-6 w-fit'}>
        {filterTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              filter === tab.key
                ? 'bg-white dark:bg-dark-mode-bg-2 text-primary-600 dark:text-primary-400 shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Entry list */}
      {filtered.length === 0 ? (
        <div className={'flex flex-col items-center justify-center py-20 gap-4 text-center'}>
          <div className={'bg-primary-50 dark:bg-primary-1300 rounded-full p-6'}>
            <BookOpen className={'text-primary-400 h-10 w-10'} />
          </div>
          <p className={'text-gray-500 dark:text-gray-400 text-sm'}>
            {filter === 'all'
              ? 'Chưa có bài viết nào. Hãy bắt đầu viết nhật ký!'
              : 'Không có bài viết nào trong mục này.'}
          </p>
          {filter === 'all' && (
            <button
              onClick={() => void navigate({ to: '/blog/new' })}
              className={'text-sm text-primary-500 hover:underline font-medium'}
            >
              + Viết bài đầu tiên
            </button>
          )}
        </div>
      ) : (
        <div className={'flex flex-col gap-3'}>
          {filtered.map((entry: DiaryEntry) => (
            <DiaryCardComponent
              key={entry.id}
              entry={entry}
              isUnlocked={unlocked}
              decryptedContent={decryptedMap[entry.id]}
            />
          ))}
        </div>
      )}

      {/* Unlock modal */}
      <Modal
        opened={unlockOpened}
        onClose={closeUnlock}
        title={null}
        centered
        withCloseButton={false}
        size={'sm'}
      >
        {privateEntries[0] && (
          <UnlockModal
            sampleEntry={privateEntries[0]}
            onSuccess={handleUnlockSuccess}
            onClose={closeUnlock}
          />
        )}
      </Modal>
    </div>
  );
};

export default BlogListPage;
