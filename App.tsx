import React, { useState, useCallback } from 'react';
import type { ChatMessage } from './types';
import { runQuery } from './services/geminiService';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import UserInput from './components/UserInput';
import { EXAMPLE_QUESTIONS } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'model',
      text: "Hello! I'm Smart Q, an AI data analyst. I can answer questions about India's agricultural and climate data by sourcing live information from data.gov.in. What would you like to know?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSendMessage = useCallback(async (text: string) => {
    if (isLoading || !text.trim()) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await runQuery(text);
      const modelMessage: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: response.text,
        sources: response.sources,
      };
      setMessages(prev => [...prev, modelMessage]);
    } catch (e) {
      const err = e instanceof Error ? e.message : 'An unknown error occurred';
      setError(err);
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'model',
        text: `I'm sorry, but something went wrong. Please check the console for details. Error: ${err}`,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Header />
      <ChatInterface messages={messages} isLoading={isLoading} />
      <UserInput 
        onSend={handleSendMessage} 
        isLoading={isLoading} 
        exampleQuestions={EXAMPLE_QUESTIONS}
      />
       {error && <div className="p-2 text-center text-red-500 bg-red-100 dark:bg-red-900/50">{error}</div>}
    </div>
  );
};

export default App;