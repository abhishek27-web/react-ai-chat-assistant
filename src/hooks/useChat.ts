import { AIService } from '@/services/aiService';
import { useChatStore } from '@/store/chatStore';
import type { Message } from '@/types/chat';
import { useCallback, useState } from 'react';

export const useChat = () => {
  const { messages, isLoading, addMessage, setLoading } = useChatStore();
  const [streamingMessage, setStreamingMessage] = useState('');

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      sender: 'user',
      timestamp: new Date().toISOString(),
    };
    
    addMessage(userMessage);
    setLoading(true);
    setStreamingMessage('');

    try {
      const aiService = AIService.getInstance();
      let fullResponse = '';
      
      // Simulate streaming
      for await (const chunk of aiService.streamResponse(content)) {
        fullResponse = chunk;
        setStreamingMessage(chunk);
        // Small delay to show streaming effect
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      
      // Add final AI message
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: fullResponse,
        sender: 'assistant',
        timestamp: new Date().toISOString(),
      };
      
      addMessage(aiMessage);
      setStreamingMessage('');
    } catch (error) {
      console.error('Failed to send message:', error);
      // Add error message
      addMessage({
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error while processing your message. Please try again.',
        sender: 'assistant',
        timestamp: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  }, [addMessage, setLoading, isLoading]);

  return {
    messages,
    isLoading,
    streamingMessage,
    sendMessage,
  };
};