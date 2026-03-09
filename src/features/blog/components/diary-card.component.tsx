import { Link } from '@tanstack/react-router';
import { Lock, Globe, Calendar, Tag } from 'lucide-react';
import type { DiaryEntry } from '@/features/blog/blog.store.ts';

interface DiaryCardProps {
  entry: DiaryEntry;
  isUnlocked: boolean;
  decryptedContent?: string;
}

const DiaryCardComponent = ({ entry, isUnlocked, decryptedContent }: DiaryCardProps) => {
  const snippet = (() => {
    const source = entry.isPrivate ? decryptedContent : entry.content;
    if (!source) return null;
    const plain = source.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return plain.length > 120 ? plain.slice(0, 120) + '…' : plain;
  })();

  return (
    <Link to={'/blog/$id'} params={{ id: entry.id }}>
      <div
        className={
          'bg-light-mode-bg-1 dark:bg-dark-mode-bg-1 border border-light-mode-border dark:border-dark-mode-border rounded-xl p-5 hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700 transition-all group cursor-pointer'
        }
      >
        {/* Header row */}
        <div className={'flex items-start justify-between gap-3 mb-3'}>
          <h3
            className={
              'font-bold text-gray-800 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors truncate flex-1 min-w-0'
            }
          >
            {entry.mood && <span className={'mr-2'}>{entry.mood}</span>}
            {entry.title || 'Không có tiêu đề'}
          </h3>
          <div className={'shrink-0'}>
            {entry.isPrivate ? (
              <span
                className={
                  'flex items-center gap-1 text-xs bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-full px-2 py-0.5 font-medium'
                }
              >
                <Lock className={'h-3 w-3'} /> Riêng tư
              </span>
            ) : (
              <span
                className={
                  'flex items-center gap-1 text-xs bg-primary-50 dark:bg-primary-1300 text-primary-600 dark:text-primary-400 rounded-full px-2 py-0.5 font-medium'
                }
              >
                <Globe className={'h-3 w-3'} /> Công khai
              </span>
            )}
          </div>
        </div>

        {/* Snippet */}
        <div className={'mb-3 min-h-[2.5rem]'}>
          {entry.isPrivate && !isUnlocked ? (
            <p className={'text-xs text-gray-400 dark:text-gray-500 italic flex items-center gap-1'}>
              <Lock className={'h-3 w-3'} /> Nội dung đã được mã hóa
            </p>
          ) : snippet ? (
            <p className={'text-sm text-gray-500 dark:text-gray-400 line-clamp-2'}>{snippet}</p>
          ) : (
            <p className={'text-xs text-gray-400 italic'}>Chưa có nội dung</p>
          )}
        </div>

        {/* Footer row */}
        <div className={'flex items-center gap-4 text-xs text-gray-400 dark:text-gray-500'}>
          <span className={'flex items-center gap-1'}>
            <Calendar className={'h-3 w-3'} />
            {new Date(entry.date).toLocaleDateString('vi-VN', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
            })}
          </span>
          {entry.tags && entry.tags.length > 0 && (
            <span className={'flex items-center gap-1 truncate'}>
              <Tag className={'h-3 w-3 shrink-0'} />
              {entry.tags.slice(0, 3).join(', ')}
              {entry.tags.length > 3 && ` +${entry.tags.length - 3}`}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default DiaryCardComponent;
