import { SegmentedControl, useMantineColorScheme } from '@mantine/core';
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hook.ts';
import { change } from '@/redux/slices/darkmode.slice.ts';

const ChangeTheme = () => {
  const darkMode = useAppSelector((state) => state.darkMode.value);
  const dispatch = useAppDispatch();
  const { setColorScheme } = useMantineColorScheme();
  const [theme, setTheme] = useState(darkMode);

  useEffect(() => {
    if (theme === 'dark') {
      localStorage.setItem('theme', 'dark');
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
      dispatch(change(theme));
    } else if (theme === 'light') {
      localStorage.setItem('theme', 'light');
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      dispatch(change(theme));
    }
  }, [theme, dispatch]);

  useEffect(() => {
    if (darkMode === 'light') {
      setColorScheme(darkMode);
    } else if (darkMode === 'dark') {
      setColorScheme(darkMode);
    } else {
      setColorScheme('light');
    }
  }, [darkMode, setColorScheme]);

  return (
    <SegmentedControl
      className={'dark:border-dark-mode-border border-light-mode-border border'}
      data={[
        {
          label: (
            <div className={'flex items-center justify-center'}>
              <Sun size={16} />
            </div>
          ),
          value: 'light',
        },
        {
          label: (
            <div className={'flex items-center justify-center'}>
              <Moon size={16} />
            </div>
          ),
          value: 'dark',
        },
      ]}
      radius={'xl'}
      size={'xs'}
      value={theme}
      onChange={setTheme}
    />
  );
};

export default ChangeTheme;
