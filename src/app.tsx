import { Fragment, useEffect } from 'react';
import { useAppSelector } from '@/hooks/redux-hook.ts';
import CsToast from '@/components/toast/cs-toast.tsx';

const App = () => {
  const darkMode = useAppSelector((state) => state.darkMode.value);

  useEffect(() => {
    if (darkMode === 'dark') {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  return (
    <Fragment>
      <CsToast />
    </Fragment>
  );
};

export default App;
