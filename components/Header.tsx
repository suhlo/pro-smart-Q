import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="flex-shrink-0 bg-white dark:bg-gray-800/50 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 p-4 shadow-sm">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-xl sm:text-2xl font-bold text-primary-600 dark:text-primary-400">
          Project Smart Q
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
          Intelligent Q&A on India's Agri-Climate Data
        </p>
      </div>
    </header>
  );
};

export default Header;