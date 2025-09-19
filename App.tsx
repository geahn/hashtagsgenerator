import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { HashtagInputForm } from './components/HashtagInputForm';
import { HashtagOutput } from './components/HashtagOutput';
import { generateHashtags } from './services/geminiService';
import { OutputMode } from './types';
import { N8nIntegration } from './components/N8nIntegration';

const App: React.FC = () => {
  const [text, setText] = useState<string>('');
  const [count, setCount] = useState<number>(10);
  const [outputMode, setOutputMode] = useState<OutputMode>(OutputMode.ARRAY);
  
  const [hashtags, setHashtags] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!text.trim()) {
      setError('Please enter some text to generate hashtags.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setHashtags(null);

    try {
      const result = await generateHashtags({ text, count });
      setHashtags(result.hashtags);
    } catch (err) {
      console.error(err);
      setError('Failed to generate hashtags. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [text, count]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-slate-800 font-sans">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />
        <main className="mt-8 bg-gray-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl border border-gray-700">
          <HashtagInputForm
            text={text}
            setText={setText}
            count={count}
            setCount={setCount}
            outputMode={outputMode}
            setOutputMode={setOutputMode}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
          <div className="mt-8 border-t border-gray-700 pt-6">
            <HashtagOutput
              hashtags={hashtags}
              isLoading={isLoading}
              error={error}
              outputMode={outputMode}
            />
          </div>
          <div className="mt-8 border-t border-gray-700 pt-6">
            <N8nIntegration
              text={text}
              count={count}
              outputMode={outputMode}
            />
          </div>
        </main>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;