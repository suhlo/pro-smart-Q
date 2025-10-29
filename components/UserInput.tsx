
import React, { useState, useRef, useEffect } from 'react';

interface UserInputProps {
  onSend: (text: string) => void;
  isLoading: boolean;
  exampleQuestions: string[];
}

const UserInput: React.FC<UserInputProps> = ({ onSend, isLoading, exampleQuestions }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [text]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  const handleExampleClick = (question: string) => {
    setText(question);
    textareaRef.current?.focus();
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  return (
    <div className="flex-shrink-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-t border-gray-200 dark:border-gray-700 pt-4 pb-2 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap justify-center gap-2 mb-3">
          {exampleQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleExampleClick(q)}
              disabled={isLoading}
              className="px-3 py-1.5 text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
            >
              {q.split(' ').slice(0, 5).join(' ')}...
            </button>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="flex items-end gap-2 p-2 bg-gray-200/50 dark:bg-gray-900/50 rounded-xl">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question..."
            className="flex-grow bg-transparent focus:outline-none resize-none max-h-40 p-2"
            rows={1}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !text.trim()}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-500 text-white hover:bg-primary-600 disabled:bg-gray-400 dark:disabled:bg-gray-600 transition-colors flex-shrink-0"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserInput;
