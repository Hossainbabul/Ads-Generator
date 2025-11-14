
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="mb-6">
      <div className="flex items-center gap-4 mb-2">
        <div className="bg-indigo-500 p-2 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          AI Banner Ad Generator
        </h1>
      </div>
      <p className="text-gray-400">
        Instantly create a suite of professional banner ads for your product. Just provide a description and a URL to get started.
      </p>
    </header>
  );
};

export default Header;
