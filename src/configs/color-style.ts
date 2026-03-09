import { createTheme } from '@mantine/core';

const theme = createTheme({
  defaultRadius: 'md',
  cursorType: 'pointer',
  autoContrast: false,
  colors: {
    'main-color': [
      '#f0fdf8',  // 0
      '#ecfdf5',  // 1
      '#d1fae5',  // 2
      '#a7f3d0',  // 3
      '#6ee7b7',  // 4
      '#10b981',  // 5 – primary: emerald-500
      '#059669',  // 6
      '#047857',  // 7
      '#065f46',  // 8
      '#064e3b',  // 9
    ],
  },
  primaryColor: 'main-color',
  primaryShade: 5,
});

const defaultMode = 'light';

export { theme, defaultMode };
