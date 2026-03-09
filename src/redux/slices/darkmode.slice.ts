import type { RootState } from '@/redux/store.ts';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { defaultMode } from '@/configs/color-style.ts';

type DarkModeType = {
  value: string;
};

const initialState: DarkModeType = {
  value: localStorage.getItem('theme') || defaultMode,
};

export const darkModeSlice = createSlice({
  name: 'darkMode',
  initialState,
  reducers: {
    change: (state, action: PayloadAction<string>) => {
      state.value = action.payload;
    },
  },
});

export const { change } = darkModeSlice.actions;

export const selectDarkMode = (state: RootState) => state.darkMode.value;

export default darkModeSlice.reducer;
