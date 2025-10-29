import React, { useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import Message from './Message';
import Loader from './Loader';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isLoading }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-6">
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-center space-x-3 bg-white dark:bg-gray-800 p-3 rounded-xl rounded-bl-none max-w-2xl">
              <div className="w-10 h-10 rounded-full bg-primary-500 flex-shrink-0 flex items-center justify-center text-white font-bold text-lg">
                Q
              </div>
              <Loader />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatInterface;