import packageJson from '../../../../package.json';
import { CsParagraph } from '@/components/text/cs-paragraph.tsx';
import { Heart } from 'lucide-react';

const LogoComponent = () => {
  return (
    <div
      className={
        'dark:bg-dark-mode-bg-1 bg-light-mode-bg-1 dark:border-dark-mode-border border-light-mode-border flex h-14 max-h-14 min-h-14 w-full items-center justify-between border-b px-3'
      }
    >
      <div className={'flex items-center gap-2'}>
        <div className={'bg-primary-500 rounded-lg p-1.5'}>
          <Heart className={'text-white h-5 w-5'} />
        </div>
        <span className={'font-bold text-primary-600 dark:text-primary-400 text-base'}>
          Adonis
        </span>
      </div>
      <CsParagraph
        className={
          'dark:bg-dark-mode-bg-2 bg-light-mode-bg-2 rounded-md px-2 py-1 font-mono text-xs'
        }
      >
        v{packageJson.version}
      </CsParagraph>
    </div>
  );
};

export default LogoComponent;
