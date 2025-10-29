import React from 'react';
import type { ChatMessage } from '../types';
import SourceCitation from './SourceCitation';

interface MessageProps {
  message: ChatMessage;
}

// Simple markdown-like formatter
const formatText = (text: string) => {
  return text.split('\n').map((line, index) => {
    if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
      return <li key={index} className="ml-5 list-disc">{line.substring(line.indexOf(' ') + 1)}</li>;
    }
    if(line.trim().match(/^###\s/)) {
        return <h3 key={index} className="text-lg font-semibold mt-4 mb-2">{line.replace(/^###\s/, '')}</h3>
    }
    if(line.trim().match(/^##\s/)) {
        return <h2 key={index} className="text-xl font-bold mt-4 mb-2">{line.replace(/^##\s/, '')}</h2>
    }
     if(line.trim().match(/^#\s/)) {
        return <h1 key={index} className="text-2xl font-bold mt-4 mb-2">{line.replace(/^#\s/, '')}</h1>
    }
    if (line.trim() === '') {
      return <div key={index} className="h-4"></div>; // Represent a blank line with some space
    }
    return <p key={index}>{line}</p>;
  });
};


const Message: React.FC<MessageProps> = ({ message }) => {
  const isModel = message.role === 'model';

  return (
    <div className={`flex ${isModel ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex items-start gap-3 max-w-2xl ${isModel ? '' : 'flex-row-reverse'}`}>
        {isModel && (
          <div className="w-10 h-10 rounded-full bg-primary-500 flex-shrink-0 flex items-center justify-center text-white font-bold text-lg">
            Q
          </div>
        )}
        <div className={`p-4 rounded-xl prose prose-sm dark:prose-invert max-w-none ${isModel ? 'bg-white dark:bg-gray-800 rounded-bl-none' : 'bg-primary-500 text-white rounded-br-none'}`}>
          <div className="whitespace-pre-wrap">{formatText(message.text)}</div>
          {message.sources && message.sources.length > 0 && (
            <div className="mt-4 border-t border-gray-200 dark:border-gray-600 pt-3">
              <h4 className="font-semibold text-xs text-gray-500 dark:text-gray-400 mb-2">SOURCES</h4>
              <div className="flex flex-wrap gap-2">
                {message.sources.map((source, index) => (
                  <SourceCitation key={index} source={source} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;