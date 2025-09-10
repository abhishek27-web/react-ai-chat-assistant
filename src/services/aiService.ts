import { AI_RESPONSES } from '@/utils/constants';

/**
 * AI Service for handling chat completions
 * Provides mock responses for development and real API calls to OpenAI
 */
export class AIService {
  private static instance: AIService;
  private apiKey: string;

  private constructor() {
    this.apiKey = import.meta.env.VITE_API_KEY;
  }

  static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  /**
   * Call OpenAI Chat Completion API
   * @param userMessage - The user's input message
   * @returns Promise<string> - The AI response text
   */
  private async callOpenAIAPI(userMessage: string): Promise<string> {
    if (!this.apiKey) {
      throw new Error('API key missing. Set VITE_API_KEY in your environment variables.');
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4', // or 'gpt-3.5-turbo'
        messages: [
          { role: 'user', content: userMessage }
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message ?? 'OpenAI API error');
    }

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content ?? '';
    return result;
  }

  /**
   * Generate a response to user message
   * Calls real OpenAI API if available; falls back to mock responses on error
   * @param userMessage - The user's input message
   * @returns Promise<string> - The AI response
   */
  async generateResponse(userMessage: string): Promise<string> {
    try {
      return await this.callOpenAIAPI(userMessage);
    } catch (error) {
      console.error('OpenAI API call failed, using fallback mock response:', error);
      // Fallback to mock responses based on your existing logic
      const lowerMessage = userMessage.toLowerCase();

      if (lowerMessage.includes('react')) {
        return "React is a fantastic JavaScript library! It uses a component-based architecture that makes building UIs more manageable. Key concepts include:\n\n• **Components**: Reusable pieces of UI\n• **Props**: Data passed to components\n• **State**: Component's internal data\n• **Hooks**: Functions to use React features\n\nWould you like me to explain any specific React concept in detail?";
      }

      if (lowerMessage.includes('typescript')) {
        return "TypeScript is excellent! It adds static typing to JavaScript, which helps:\n\n• **Catch errors early** during development\n• **Better IDE support** with autocomplete and refactoring\n• **Improved code documentation** through types\n• **Enhanced team collaboration** with clear interfaces\n\nIt's especially powerful in larger applications. Are you working on a TypeScript project?";
      }

      if (lowerMessage.includes('tailwind')) {
        return "TailwindCSS is a utility-first CSS framework that's great for rapid UI development! Benefits include:\n\n• **Utility classes** for quick styling\n• **Consistent design system** out of the box\n• **Small bundle size** with purging\n• **Responsive design** utilities\n• **Dark mode** support\n\nIt pairs perfectly with React components. Need help with specific Tailwind patterns?";
      }

      if (lowerMessage.includes('javascript') || lowerMessage.includes('js')) {
        return "JavaScript is the language of the web! Modern JS includes many powerful features:\n\n• **ES6+ syntax** (arrow functions, destructuring, modules)\n• **Async/await** for handling promises\n• **Array methods** like map, filter, reduce\n• **Template literals** for string interpolation\n\nWhat JavaScript topic would you like to explore?";
      }

      if (lowerMessage.includes('help') || lowerMessage.includes('?')) {
        return "I'm here to help! I can assist with:\n\n• **Web Development** (React, TypeScript, JavaScript)\n• **Programming Concepts** and best practices\n• **Code Reviews** and debugging\n• **Project Architecture** and planning\n• **General Questions** about software development\n\nWhat specific topic would you like to discuss?";
      }

      const randomResponse = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
      return `${randomResponse}\n\nYou mentioned: "${userMessage}"\n\nI'd be happy to elaborate on this topic or help you with any related questions you might have!`;
    }
  }

  /**
   * Simulate streaming response (generator function)
   * Yields partial responses as they're "generated"
   * @param userMessage - The user's input message
   */
  async *streamResponse(userMessage: string): AsyncGenerator<string, void, unknown> {
    // Try real API streaming here if supported (omitted for now)
    try {
      // If real streaming API available, implement here

      // For now, fallback to generate full response then yield progressively
      const fullResponse = await this.generateResponse(userMessage);
      const words = fullResponse.split(' ');

      let currentText = '';

      for (let i = 0; i < words.length; i++) {
        currentText += (i > 0 ? ' ' : '') + words[i];
        yield currentText;

        // Variable delay to simulate realistic typing
        const delay = words[i].length > 8 ? 150 : 50 + Math.random() * 100;
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    } catch (error) {
      console.error('Streaming response failed:', error);
      // Yield fallback message immediately if streaming fails
      yield 'Sorry, I am unable to stream the response at this time.';
    }
  }

  /**
   * Validate message before processing
   * @param message - Message to validate
   * @returns boolean - Whether message is valid
   */
  validateMessage(message: string): boolean {
    return message.trim().length > 0 && message.trim().length <= 1000;
  }
}