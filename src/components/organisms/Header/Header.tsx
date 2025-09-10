import React from 'react';
import { Heading } from '@/components/atoms/Typography/Typography';
import { ThemeToggle } from '@/components/molecules/ThemeToggle/ThemeToggle';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Button } from '@/components/atoms/Button/Button';
import { useChatStore } from '@/store/chatStore';

export const Header: React.FC = () => {
  const { clearMessages, messages } = useChatStore();

  const handleClearChat = () => {
    if (window.confirm('Are you sure you want to clear all messages?')) {
      clearMessages();
    }
  };

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-900/80">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
            <Icon name="bot" size="sm" />
          </div>
          <Heading level={3} className="text-lg">
            AI Chat Assistant
          </Heading>
        </div>

        <div className="flex items-center gap-2">
          {messages.length > 1 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearChat}
              className="text-red-600 hover:text-red-700 dark:text-red-400"
            >
              Clear Chat
            </Button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};