import React from 'react';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Caption } from '@/components/atoms/Typography/Typography';
import type { Message } from '@/types/chat';

interface MessageBubbleProps {
  message: Message;
  isStreaming?: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  isStreaming = false,
}) => {
  const isUser = message.sender === 'user';
  const timestamp = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      className={cn(
        'flex w-full gap-3 p-4',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {!isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
          <Icon name="bot" size="sm" />
        </div>
      )}
      
      <div
        className={cn(
          'max-w-[80%] space-y-2',
          isUser ? 'items-end' : 'items-start'
        )}
      >
        <div
          className={cn(
            'rounded-lg px-4 py-2 text-sm',
            isUser
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100',
            isStreaming && 'animate-pulse'
          )}
        >
          <p className="whitespace-pre-wrap break-words">
            {message.content}
            {isStreaming && (
              <span className="ml-1 inline-block h-3 w-3 animate-pulse rounded-full bg-current opacity-50" />
            )}
          </p>
        </div>
        
        <Caption className={cn('px-1', isUser ? 'text-right' : 'text-left')}>
          {timestamp}
        </Caption>
      </div>

      {isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-600 text-white">
          <Icon name="user" size="sm" />
        </div>
      )}
    </div>
  );
};