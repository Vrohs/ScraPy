import { useState, useEffect, useMemo } from 'react';

type Theme = 'default' | 'cyberpunk' | 'matrix' | 'ocean' | 'sunset';

export const useTheme = () => {
  const [currentTheme, setCurrentTheme] = useState<Theme>('default');

  const themes = useMemo<Record<Theme, string>>(() => ({
    default: 'Default Dark',
    cyberpunk: 'Cyberpunk',
    matrix: 'Matrix',
    ocean: 'Ocean',
    sunset: 'Sunset'
  }), []);

  useEffect(() => {
    const stored = localStorage.getItem('theme') as Theme;
    const theme = stored && themes[stored] ? stored : 'default';

    setCurrentTheme(theme);
    applyTheme(theme);
  }, [themes]);

  const applyTheme = (theme: Theme) => {
    document.documentElement.classList.remove('theme-default', 'theme-cyberpunk', 'theme-matrix', 'theme-ocean', 'theme-sunset');
    document.documentElement.classList.add(`theme-${theme}`);
    document.documentElement.classList.add('dark');
  };

  const changeTheme = (newTheme: Theme) => {
    setCurrentTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
  };

  const cycleTheme = () => {
    const themeKeys = Object.keys(themes) as Theme[];
    const currentIndex = themeKeys.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    const nextTheme = themeKeys[nextIndex];
    changeTheme(nextTheme);
  };

  return {
    currentTheme,
    themes,
    changeTheme,
    cycleTheme,
    isDark: true // Always dark
  };
};