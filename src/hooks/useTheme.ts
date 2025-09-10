import { useChatStore } from '@/store/chatStore';
import { useEffect } from 'react';

export const useTheme = () => {
  const { theme, toggleTheme } = useChatStore();

  useEffect(() => {
    // Apply theme to document
    const root = window.document.documentElement;
    
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return { theme, toggleTheme };
};