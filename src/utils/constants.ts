export const STORAGE_KEYS = {
  CHAT_HISTORY: 'ai-chat-history',
  THEME: 'ai-chat-theme',
  USER_PREFERENCES: 'ai-chat-preferences',
} as const;

export const AI_RESPONSES = [
  "That's a great question! Let me help you with that.",
  "I'd be happy to explain that concept. Here's what you need to know:",
  "Interesting! Let me break this down for you step by step.",
  "That's a common challenge. Here's how you can approach it:",
  "Great point! Here's my take on that topic.",
  "I understand what you're asking. Let me provide some clarity:",
  "That's an excellent observation! Here's my perspective:",
  "Good question! This is actually quite important to understand:",
];

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com',
  TIMEOUT: 10000,
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000,
} as const;

export const UI_CONFIG = {
  MAX_MESSAGE_LENGTH: 1000,
  TYPING_DELAY: 50,
  RESPONSE_DELAY: 1500,
  ANIMATION_DURATION: 300,
  SCROLL_BEHAVIOR: 'smooth' as ScrollBehavior,
} as const;

export const THEME_CONFIG = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Unable to connect. Please check your internet connection.',
  API_ERROR: 'Service temporarily unavailable. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  RATE_LIMIT_ERROR: 'Too many requests. Please wait a moment before trying again.',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.',
} as const;

// Keyboard shortcuts
export const SHORTCUTS = {
  SEND_MESSAGE: 'Enter',
  NEW_LINE: 'Shift+Enter',
  CLEAR_CHAT: 'Ctrl+K',
  TOGGLE_THEME: 'Ctrl+Shift+T',
} as const;