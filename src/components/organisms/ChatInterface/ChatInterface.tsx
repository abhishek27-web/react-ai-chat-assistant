import React from 'react';
import { ChatHistory } from '@/components/organisms/ChatHistory/ChatHistory';
import { ChatInput } from '@/components/molecules/ChatInput/ChatInput';
import { useChat } from '@/hooks/useChat';

export const ChatInterface: React.FC = () => {
  const { messages, isLoading, streamingMessage, sendMessage } = useChat();

  return (
    <div className="flex h-full flex-col">
      <ChatHistory
        messages={messages}
        isLoading={isLoading}
        streamingMessage={streamingMessage}
      />
      
      <div className="border-t border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
        <div className="mx-auto max-w-4xl">
          <ChatInput
            onSendMessage={sendMessage}
            isLoading={isLoading}
            placeholder="Ask me anything..."
          />
        </div>
      </div>
    </div>
  );
};