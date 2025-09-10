export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  metadata?: {
    model?: string;
    tokens?: number;
    processingTime?: number;
  };
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  theme: Theme;
}

export type Theme = 'light' | 'dark';

export interface AIServiceConfig {
  apiKey?: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export interface StreamResponse {
  content: string;
  done: boolean;
  metadata?: {
    tokens: number;
    model: string;
  };
}

// Error types for better error handling
export interface ChatError {
  code: string;
  message: string;
  timestamp: string;
}

export type ChatErrorCode = 
  | 'NETWORK_ERROR'
  | 'API_ERROR' 
  | 'VALIDATION_ERROR'
  | 'RATE_LIMIT_ERROR'
  | 'UNKNOWN_ERROR';