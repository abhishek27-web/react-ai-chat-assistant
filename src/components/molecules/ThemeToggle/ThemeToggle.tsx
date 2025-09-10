import React from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { Icon } from '@/components/atoms/Icon/Icon';
import { useChatStore } from '@/store/chatStore';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useChatStore();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      className="rounded-full p-2"
    >
      <Icon name={theme === 'light' ? 'moon' : 'sun'} size="md" />
    </Button>
  );
};