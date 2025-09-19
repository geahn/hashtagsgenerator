import React from 'react';
import { OutputMode } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';
import { Spinner } from './Spinner';

interface HashtagInputFormProps {
  text: string;
  setText: (text: string) => void;
  count: number;
  setCount: (count: number) => void;
  outputMode: OutputMode;
  setOutputMode: (mode: OutputMode) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const HashtagInputForm: React.FC<HashtagInputFormProps> = ({
  text,
  setText,
  count,
  setCount,
  outputMode,
  setOutputMode,
  onSubmit,
  isLoading,
}) => {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      <div>
        <label htmlFor="text-input" className="block text-sm font-medium text-gray-300 mb-2">
          Your Text Content
        </label>
        <textarea
          id="text-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your post caption, product description, or article here..."
          rows={8}
          className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 placeholder-gray-500"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <label htmlFor="hashtag-count" className="block text-sm font-medium text-gray-300 mb-2">
            Number of Hashtags: <span className="font-bold text-blue-400">{count}</span>
          </label>
          <input
            id="hashtag-count"
            type="range"
            min="1"
            max="30"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Output Mode
          </label>
          <div className="flex space-x-4">
            {/* FIX: The original code incorrectly used Object.values() and cast it to enum keys. */}
            {/* This has been corrected to iterate over Object.values() directly, which is simpler and resolves the TypeScript error. */}
            {Object.values(OutputMode).map((mode) => (
              <label key={mode} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="outputMode"
                  value={mode}
                  checked={outputMode === mode}
                  onChange={() => setOutputMode(mode)}
                  className="form-radio h-4 w-4 text-blue-600 bg-gray-700 border-gray-600 focus:ring-blue-500"
                />
                <span className="text-gray-300 capitalize">{mode}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 shadow-lg"
        >
          {isLoading ? (
            <>
              <Spinner />
              Generating...
            </>
          ) : (
            <>
              <SparklesIcon />
              Generate Hashtags
            </>
          )}
        </button>
      </div>
    </form>
  );
};
