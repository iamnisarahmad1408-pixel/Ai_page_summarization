
import React, { useState, useCallback } from 'react';
import { summarizeText } from './services/geminiService';
import Spinner from './components/Spinner';
import { SparklesIcon } from './components/Icons';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [summary, setSummary] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleSummarize = useCallback(async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to summarize.');
      return;
    }
    setIsLoading(true);
    setError('');
    setSummary('');

    const result = await summarizeText(inputText);
    
    if (result.toLowerCase().startsWith('an error occurred') || result.toLowerCase().startsWith('could not')) {
        setError(result);
        setSummary('');
    } else {
        setSummary(result);
        setError('');
    }

    setIsLoading(false);
  }, [inputText]);

  return (
    <div className="w-[400px] h-[550px] bg-slate-800 text-slate-100 p-4 flex flex-col font-sans antialiased overflow-hidden rounded-lg shadow-2xl border border-slate-700">
      <header className="flex items-center justify-center pb-4 border-b border-slate-700 flex-shrink-0">
        <SparklesIcon className="w-6 h-6 text-indigo-400 mr-2" />
        <h1 className="text-xl font-bold text-slate-50">AI Page Summarizer</h1>
      </header>

      <main className="flex-grow flex flex-col py-4 overflow-hidden">
        <div className="flex-shrink-0 mb-4">
          <label htmlFor="text-input" className="block text-sm font-medium text-slate-400 mb-2">
            Paste text to summarize
          </label>
          <textarea
            id="text-input"
            rows={8}
            className="w-full bg-slate-900 border border-slate-700 rounded-md p-2 text-sm text-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out resize-none placeholder:text-slate-500"
            placeholder="Paste your article, notes, or any text here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isLoading}
          />
        </div>
        
        <div className="flex-grow bg-slate-900/50 border border-slate-700 rounded-md p-3 text-sm flex flex-col overflow-hidden">
          <h2 className="text-sm font-medium text-slate-400 mb-2 flex-shrink-0">Summary</h2>
          <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <Spinner />
              </div>
            ) : error ? (
              <div className="text-red-400 p-2 bg-red-900/20 rounded-md">{error}</div>
            ) : summary ? (
              <p className="whitespace-pre-wrap text-slate-300 leading-relaxed">{summary}</p>
            ) : (
              <div className="text-slate-500 flex items-center justify-center h-full text-center px-4">
                Your summary will appear here.
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="pt-4 border-t border-slate-700 flex-shrink-0">
        <button
          onClick={handleSummarize}
          disabled={isLoading || !inputText}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-2.5 px-4 rounded-md flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500"
        >
          {isLoading ? 'Summarizing...' : 'Summarize Text'}
        </button>
      </footer>
       <style>{`
        .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background-color: #4A5568;
            border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background-color: #718096;
        }
      `}</style>
    </div>
  );
};

export default App;
