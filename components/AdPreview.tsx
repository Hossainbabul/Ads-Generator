
import React from 'react';
import { BANNER_SIZES } from '../constants';
import LoadingSpinner from './LoadingSpinner';

interface AdPreviewProps {
  isLoading: boolean;
  imageUrl: string | null;
  error: string | null;
}

const AdPreview: React.FC<AdPreviewProps> = ({ isLoading, imageUrl, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-8 bg-red-900/20 border border-red-500/30 rounded-lg">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-xl font-semibold text-white">An Error Occurred</h3>
          <p className="text-red-300 mt-1 max-w-md">{error}</p>
        </div>
      );
    }
    
    if (imageUrl) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BANNER_SIZES.map((size) => (
            <div key={size.label} className="bg-gray-800/50 p-4 rounded-lg flex flex-col items-center gap-3 border border-gray-700">
              <div 
                className="bg-gray-700 rounded-md overflow-hidden shadow-lg" 
                style={{ width: size.width, height: size.height, maxWidth: '100%' }}
              >
                <img
                  src={imageUrl}
                  alt={`Ad preview for ${size.label}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-white">{size.label}</p>
                <p className="text-xs text-gray-400">{`${size.width} x ${size.height}`}</p>
              </div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-800/50 border border-dashed border-gray-600 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
        <h3 className="text-xl font-semibold text-white">Your Ads Will Appear Here</h3>
        <p className="text-gray-400 mt-1">Fill out the form to generate your ad creatives.</p>
      </div>
    );
  };
  
  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-xl min-h-[400px] flex items-center justify-center">
        {renderContent()}
    </div>
  );
};

export default AdPreview;
