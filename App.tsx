import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { PromptSelector } from './components/PromptSelector';
import { ResultDisplay } from './components/ResultDisplay';
import { Loader } from './components/Loader';
import { generateImage } from './services/geminiService';
import { PROMPTS } from './constants';
import type { PromptOption } from './types';

const Header: React.FC = () => (
  <header className="py-6 text-center">
    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white">
      Airasia <span className="text-red-600">Creator</span>
    </h1>
    <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
      Upload your photo, pick a scene, and let AI do the magic!
    </p>
  </header>
);

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [selectedPrompt, setSelectedPrompt] = useState<PromptOption | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File, previewUrl: string) => {
    setUploadedImage(file);
    setUploadedImagePreview(previewUrl);
    // Reset subsequent steps if a new image is uploaded
    setGeneratedImage(null);
    setError(null);
  };

  const handlePromptSelect = (prompt: PromptOption) => {
    setSelectedPrompt(prompt);
  };

  const handleGenerate = useCallback(async () => {
    if (!uploadedImage || !selectedPrompt) {
      setError("Please upload an image and select a prompt.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateImage(uploadedImage, selectedPrompt.instruction);
      setGeneratedImage(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred during image generation.");
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, selectedPrompt]);

  const handleReset = () => {
    setUploadedImage(null);
    setUploadedImagePreview(null);
    setSelectedPrompt(null);
    setGeneratedImage(null);
    setIsLoading(false);
    setError(null);
  };

  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }
    if (generatedImage) {
      return <ResultDisplay imageUrl={generatedImage} onReset={handleReset} />;
    }
    return (
      <div className="space-y-8 md:space-y-12">
        <ImageUploader onImageUpload={handleImageUpload} imagePreviewUrl={uploadedImagePreview} />
        {uploadedImagePreview && (
          <PromptSelector
            prompts={PROMPTS}
            selectedPrompt={selectedPrompt}
            onSelectPrompt={handlePromptSelect}
          />
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {renderContent()}

        {!generatedImage && !isLoading && (
          <div className="mt-8 text-center">
            <button
              onClick={handleGenerate}
              disabled={!uploadedImage || !selectedPrompt || isLoading}
              className="w-full md:w-auto bg-red-600 text-white font-bold py-3 px-10 rounded-full text-lg shadow-lg hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300 dark:focus:ring-red-800 transition-all duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none"
            >
              {isLoading ? 'Generating...' : '✨ Generate Image'}
            </button>
          </div>
        )}
      </main>
      <footer className="text-center py-4 text-sm text-gray-500 dark:text-gray-400">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;