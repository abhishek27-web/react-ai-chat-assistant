import type { Message, Theme } from '@/types/chat';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface ChatStore {
  // State
  messages: Message[];
  isLoading: boolean;
  theme: Theme;
  
  // Actions
  addMessage: (message: Message) => void;
  updateMessage: (id: string, content: string) => void;
  deleteMessage: (id: string) => void;
  setLoading: (loading: boolean) => void;
  toggleTheme: () => void;
  clearMessages: () => void;
  
  // Selectors
  getMessageById: (id: string) => Message | undefined;
  getMessageCount: () => number;
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      // Initial State
      messages: [
        {
          id: '1',
          content: "Hello! I'm your AI assistant. How can I help you today?",
          sender: 'assistant',
          timestamp: new Date().toISOString(),
        },
      ],
      isLoading: false,
      theme: 'light',
      
      // Actions
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),
      
      updateMessage: (id, content) =>
        set((state) => ({
          messages: state.messages.map(msg =>
            msg.id === id ? { ...msg, content } : msg
          ),
        })),
      
      deleteMessage: (id) =>
        set((state) => ({
          messages: state.messages.filter(msg => msg.id !== id),
        })),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),
      
      clearMessages: () => 
        set({ 
          messages: [
            {
              id: Date.now().toString(),
              content: "Chat cleared! How can I help you today?",
              sender: 'assistant',
              timestamp: new Date().toISOString(),
            }
          ] 
        }),
      
      // Selectors
      getMessageById: (id) => {
        const state = get();
        return state.messages.find(msg => msg.id === id);
      },
      
      getMessageCount: () => {
        const state = get();
        return state.messages.length;
      },
    }),
    {
      name: 'ai-chat-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        messages: state.messages, 
        theme: state.theme 
      }),
      version: 1,
      migrate: (persistedState: any, version: number) => {
        // Handle migrations if needed in the future
        if (version === 0) {
          // Migration logic from version 0 to 1
          return {
            ...persistedState,
            theme: persistedState.theme || 'light',
          };
        }
        return persistedState as ChatStore;
      },
    }
  )
);

// Optional: Create selectors for complex state queries
export const useChatSelectors = () => {
  const store = useChatStore();
  
  return {
    userMessages: store.messages.filter(msg => msg.sender === 'user'),
    assistantMessages: store.messages.filter(msg => msg.sender === 'assistant'),
    lastMessage: store.messages[store.messages.length - 1],
    hasMessages: store.messages.length > 1, // > 1 because of welcome message
  };
};