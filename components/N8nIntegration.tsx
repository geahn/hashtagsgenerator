import React, { useState, useMemo, useEffect } from 'react';
import { OutputMode } from '../types';
import { ClipboardIcon } from './icons/ClipboardIcon';

interface N8nIntegrationProps {
  text: string;
  count: number;
  outputMode: OutputMode;
}

export const N8nIntegration: React.FC<N8nIntegrationProps> = ({ text, count, outputMode }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const curlCommand = useMemo(() => {
    const defaultText = "Your text content goes here...";
    const requestBody = {
      text: text.trim() || defaultText,
      count: count,
      outputMode: outputMode,
    };
    
    const prettyJsonBody = JSON.stringify(requestBody, null, 2);

    // Este comando é estruturado para facilitar a leitura no shell.
    // O corpo JSON está entre aspas simples para lidar com caracteres especiais no texto.
    return `curl -X POST https://YOUR_API_URL/generate \\
  -H "Content-Type: application/json" \\
  -d '${prettyJsonBody}'`;
  }, [text, count, outputMode]);

  const handleCopy = () => {
    // Remove as quebras de linha com barra invertida para criar um comando de linha única para a área de transferência.
    const commandForClipboard = curlCommand.replace(/ \\\n/g, ' ');
    navigator.clipboard.writeText(commandForClipboard);
    setCopied(true);
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-xl font-semibold mb-4 text-gray-200">n8n Integration cURL</h2>
      <p className="text-sm text-gray-400 mb-4">
        Use this cURL command to integrate the hashtag generation into your n8n workflows or other services.
      </p>
      <div className="relative bg-gray-900/50 rounded-lg p-4 border border-gray-700 font-mono text-sm">
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 p-2 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors z-10"
          aria-label="Copy cURL command"
          title="Copy cURL command"
        >
          <ClipboardIcon copied={copied} />
        </button>
        <pre className="text-gray-300 overflow-x-auto">
          <code>
            {curlCommand}
          </code>
        </pre>
      </div>
       <p className="mt-2 text-xs text-gray-500">
          Note: Remember to replace <code>https://YOUR_API_URL/generate</code> with your actual API endpoint URL.
       </p>
    </div>
  );
};