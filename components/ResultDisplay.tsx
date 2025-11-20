
import React from 'react';

interface ResultDisplayProps {
  imageUrl: string;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageUrl, onReset }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'ai-generated-image.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
    
  return (
    <div className="w-full p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 text-center animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Your Image is Ready!</h2>
      <div className="max-w-full mx-auto my-6">
        <img src={imageUrl} alt="Generated result" className="rounded-lg shadow-xl max-w-full h-auto max-h-[60vh] object-contain mx-auto" />
      </div>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6">
        <button
          onClick={handleDownload}
          className="w-full sm:w-auto bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-md hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 dark:focus:ring-green-800 transition-all"
        >
          Download Image
        </button>
        <button
          onClick={onReset}
          className="w-full sm:w-auto bg-gray-600 text-white font-bold py-3 px-8 rounded-full shadow-md hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-800 transition-all"
        >
          Create Another
        </button>
      </div>
    </div>
  );
};
