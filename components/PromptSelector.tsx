import React from 'react';
import type { PromptOption } from '../types';

interface PromptSelectorProps {
  prompts: PromptOption[];
  selectedPrompt: PromptOption | null;
  onSelectPrompt: (prompt: PromptOption) => void;
}

export const PromptSelector: React.FC<PromptSelectorProps> = ({ prompts, selectedPrompt, onSelectPrompt }) => {
  return (
    <div className="w-full p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-6 text-center">Step 2: Choose Your Scene</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {prompts.map((prompt) => (
          <div
            key={prompt.id}
            onClick={() => onSelectPrompt(prompt)}
            className={`p-6 border-2 rounded-lg cursor-pointer transition-all duration-200 flex flex-col text-center h-full ${
              selectedPrompt?.id === prompt.id
                ? 'border-red-500 bg-red-50 dark:bg-gray-700 ring-2 ring-red-500'
                : 'border-gray-200 dark:border-gray-600 hover:border-red-400 dark:hover:border-red-400 hover:shadow-lg'
            }`}
          >
            <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-12 h-12 bg-red-100 dark:bg-gray-600 rounded-full mb-4">
                    <span className="text-2xl font-bold text-red-600 dark:text-red-400">{prompt.id}</span>
                </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">{prompt.instruction}</p>
          </div>
        ))}
      </div>
    </div>
  );
};