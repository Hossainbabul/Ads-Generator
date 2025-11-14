
import React from 'react';
import { AspectRatio } from '../types';
import { SUPPORTED_ASPECT_RATIOS } from '../constants';

interface AspectRatioSelectorProps {
  selectedAspectRatio: AspectRatio;
  setSelectedAspectRatio: (ratio: AspectRatio) => void;
  disabled: boolean;
}

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ selectedAspectRatio, setSelectedAspectRatio, disabled }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        Image Aspect Ratio
      </label>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
        {SUPPORTED_ASPECT_RATIOS.map(({ label, value }) => (
          <div key={value}>
            <input
              type="radio"
              id={value}
              name="aspect-ratio"
              value={value}
              checked={selectedAspectRatio === value}
              onChange={() => setSelectedAspectRatio(value)}
              className="sr-only"
              disabled={disabled}
            />
            <label
              htmlFor={value}
              className={`flex flex-col items-center justify-center p-2 border-2 rounded-lg cursor-pointer transition-colors duration-200
                ${selectedAspectRatio === value ? 'border-indigo-500 bg-indigo-900/50' : 'border-gray-600 bg-gray-700 hover:bg-gray-600'}
                ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}
            >
              <span className="text-sm font-semibold text-white">{label.split(' ')[0]}</span>
              <span className="text-xs text-gray-400">{label.split(' ')[1]}</span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AspectRatioSelector;
