import { LucideIcon } from 'lucide-react';

interface ComingSoonComponentProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const ComingSoonComponent = (props: ComingSoonComponentProps) => {
  return (
    <div className={'flex flex-col items-center justify-center min-h-[60vh] gap-6 p-8'}>
      <div className={'bg-primary-100 dark:bg-primary-1200 rounded-full p-6'}>
        <props.icon className={'text-primary-500 h-12 w-12'} />
      </div>
      <div className={'text-center max-w-sm'}>
        <h2 className={'text-xl font-bold text-gray-800 dark:text-gray-100 mb-2'}>
          {props.title}
        </h2>
        <p className={'text-sm text-gray-500 dark:text-gray-400'}>{props.description}</p>
      </div>
      <div className={'flex items-center gap-2 bg-primary-50 dark:bg-primary-1300 rounded-full px-4 py-2'}>
        <span className={'h-2 w-2 bg-primary-500 rounded-full animate-pulse'} />
        <p className={'text-xs text-primary-600 dark:text-primary-400 font-medium'}>
          Đang phát triển — Sắp ra mắt!
        </p>
      </div>
    </div>
  );
};

export default ComingSoonComponent;
