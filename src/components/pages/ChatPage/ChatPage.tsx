import React from 'react';
import { Header } from '@/components/organisms/Header/Header';
import { ChatInterface } from '@/components/organisms/ChatInterface/ChatInterface';
import { ErrorBoundary } from '@/components/ErrorBoundary';

export const ChatPage: React.FC = () => {
  return (
    <ErrorBoundary>
      <div className="flex h-screen flex-col">
        <Header />
        <main className="flex-1 overflow-hidden">
          <ChatInterface />
        </main>
      </div>
    </ErrorBoundary>
  );
};