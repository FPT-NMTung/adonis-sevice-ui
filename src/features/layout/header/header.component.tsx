import ChangeTheme from '@/components/theme/change-theme.tsx';
import { Heart } from 'lucide-react';

const HeaderComponent = () => {
  return (
    <header
      className={
        'dark:bg-dark-mode-bg-1 dark:border-dark-mode-border bg-light-mode-bg-1 border-light-mode-border top-0 z-20 ml-[300px] flex h-14 min-h-14 items-center justify-between gap-4 border-b px-4'
      }
    >
      <div className={'flex items-center gap-2'}>
        <Heart className={'text-primary-500 h-4 w-4'} />
        <span className={'text-sm font-semibold text-gray-700 dark:text-gray-200'}>
          Adonis Service
        </span>
      </div>
      <div className={'flex items-center gap-3'}>
        <ChangeTheme />
      </div>
    </header>
  );
};

export default HeaderComponent;
