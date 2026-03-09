import { Toaster } from 'react-hot-toast';
import { useAppSelector } from '@/hooks/redux-hook.ts';

const CsToast = () => {
  const darkMode = useAppSelector((state) => state.darkMode.value);

  return (
    <Toaster
      gutter={8}
      position={'top-right'}
      reverseOrder={false}
      toastOptions={{
        duration: 5000,
        removeDelay: 100,
        style: {
          background: darkMode === 'dark' ? '#333333' : '#FFFFFF',
          color: darkMode === 'dark' ? '#FFFFFF' : '#000000',
          fontSize: '14px',
        },
      }}
    />
  );
};

export default CsToast;
