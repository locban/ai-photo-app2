
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-red-500"></div>
      <p className="mt-6 text-lg font-semibold text-gray-700 dark:text-gray-200">Generating your image...</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">This might take a moment.</p>
    </div>
  );
};
