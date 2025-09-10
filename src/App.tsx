import { ChatPage } from '@/components/pages/ChatPage/ChatPage';
import { useChatStore } from '@/store/chatStore';
import '@/styles/global.css';
import { useEffect } from 'react';

function App() {
  const { theme } = useChatStore();

  useEffect(() => {
    // Apply theme to document
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <ChatPage />
    </div>
  );
}

export default App;