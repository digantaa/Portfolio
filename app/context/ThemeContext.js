'use client';

import { createContext, useContext } from 'react';

// The site is light only. The old components still read isDark, so this stays until they are replaced.
const ThemeContext = createContext({ isDark: false });

export const useTheme = () => useContext(ThemeContext);
