
import React from 'react';
import { AspectRatio } from '../types';
import AspectRatioSelector from './AspectRatioSelector';

interface AdGeneratorFormProps {
  description: string;
  setDescription: (value: string) => void;
  url: string;
  setUrl: (value: string) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (value: AspectRatio) => void;
  isLoading: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

const AdGeneratorForm: React.FC<AdGeneratorFormProps> = ({
  description,
  setDescription,
  url,
  setUrl,
  aspectRatio,
  setAspectRatio,
  isLoading,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-300">
          Product Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          className="mt-1 block w-full bg-gray-800 border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white placeholder-gray-500"
          placeholder="e.g., An ergonomic office chair with lumbar support, made from sustainable materials."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>
      <div>
        <label htmlFor="url" className="block text-sm font-medium text-gray-300">
          Product URL
        </label>
        <input
          type="url"
          id="url"
          name="url"
          className="mt-1 block w-full bg-gray-800 border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white placeholder-gray-500"
          placeholder="https://example.com/product"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>
      
      <AspectRatioSelector
        selectedAspectRatio={aspectRatio}
        setSelectedAspectRatio={setAspectRatio}
        disabled={isLoading}
      />
      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 disabled:bg-indigo-500/50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating Ads...
          </>
        ) : 'Generate Ads'}
      </button>
    </form>
  );
};

export default AdGeneratorForm;
