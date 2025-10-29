
import React from 'react';
import type { Source } from '../types';

interface SourceCitationProps {
  source: Source;
}

const SourceCitation: React.FC<SourceCitationProps> = ({ source }) => {
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${new URL(source.uri).hostname}&sz=32`;

  return (
    <a
      href={source.uri}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 max-w-xs bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 p-2 rounded-lg text-xs text-gray-700 dark:text-gray-300 transition-colors"
    >
      <img src={faviconUrl} alt="favicon" className="w-4 h-4 rounded-sm flex-shrink-0" />
      <span className="truncate" title={source.title}>{source.title || new URL(source.uri).hostname}</span>
       <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 text-gray-400"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
    </a>
  );
};

export default SourceCitation;
