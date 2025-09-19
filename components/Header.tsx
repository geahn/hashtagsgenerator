
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-600 text-transparent bg-clip-text">
        Hashtags Generator AI
      </h1>
      <p className="mt-3 text-lg text-gray-400 max-w-2xl mx-auto">
        Generate intelligent, SEO-optimized hashtags for your social media content in seconds.
      </p>
    </header>
  );
};
