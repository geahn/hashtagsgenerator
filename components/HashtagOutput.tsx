
import React, { useState, useEffect } from 'react';
import { OutputMode } from '../types';
import { Spinner } from './Spinner';
import { ClipboardIcon } from './icons/ClipboardIcon';

interface HashtagOutputProps {
  hashtags: string[] | null;
  isLoading: boolean;
  error: string | null;
  outputMode: OutputMode;
}

export const HashtagOutput: React.FC<HashtagOutputProps> = ({ hashtags, isLoading, error, outputMode }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const handleCopy = () => {
    if (!hashtags) return;
    const textToCopy = outputMode === OutputMode.SINGLE ? hashtags.join(' ') : hashtags.join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-48 text-gray-400">
          <Spinner />
          <p className="mt-2 text-lg">AI is thinking...</p>
          <p className="text-sm text-gray-500">Generating strategic hashtags for you.</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center h-48 bg-red-900/20 border border-red-500/30 rounded-lg p-4 text-red-300">
          <p>{error}</p>
        </div>
      );
    }
    
    if (!hashtags) {
        return (
            <div className="flex items-center justify-center h-48 bg-gray-900/30 border border-gray-700 rounded-lg">
                <p className="text-gray-500">Your generated hashtags will appear here.</p>
            </div>
        );
    }

    return (
        <div className="relative animate-fade-in">
            <button
                onClick={handleCopy}
                className="absolute top-3 right-3 p-2 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors"
                title="Copy to clipboard"
            >
                <ClipboardIcon copied={copied} />
            </button>
            {outputMode === OutputMode.ARRAY ? (
                <div className="flex flex-wrap gap-2 p-4 bg-gray-900/50 rounded-lg">
                {hashtags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-900/50 text-blue-300 rounded-full text-sm font-medium border border-blue-800">
                    {tag}
                    </span>
                ))}
                </div>
            ) : (
                <div className="p-4 bg-gray-900/50 rounded-lg">
                    <p className="text-blue-300 font-mono break-words">{hashtags.join(' ')}</p>
                </div>
            )}
        </div>
    );
  };

  return (
    <div>
        <h2 className="text-xl font-semibold mb-4 text-gray-200">Generated Hashtags</h2>
        {renderContent()}
    </div>
  );
};
