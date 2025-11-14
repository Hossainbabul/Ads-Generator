
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import AdGeneratorForm from './components/AdGeneratorForm';
import AdPreview from './components/AdPreview';
import { generateBannerImage } from './services/geminiService';
import { AspectRatio } from './types';
import { SUPPORTED_ASPECT_RATIOS } from './constants';

const App: React.FC = () => {
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(SUPPORTED_ASPECT_RATIOS[0].value);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !url) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const imageUrl = await generateBannerImage(description, url, aspectRatio);
      setGeneratedImageUrl(imageUrl);
    } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError('An unexpected error occurred.');
        }
    } finally {
      setIsLoading(false);
    }
  }, [description, url, aspectRatio]);

  return (
    <main className="min-h-screen bg-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1">
            <div className="sticky top-8 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-2xl">
              <Header />
              <AdGeneratorForm
                description={description}
                setDescription={setDescription}
                url={url}
                setUrl={setUrl}
                aspectRatio={aspectRatio}
                setAspectRatio={setAspectRatio}
                isLoading={isLoading}
                onSubmit={handleGenerate}
              />
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <AdPreview
              isLoading={isLoading}
              imageUrl={generatedImageUrl}
              error={error}
            />
          </div>
          
        </div>
      </div>
    </main>
  );
};

export default App;
