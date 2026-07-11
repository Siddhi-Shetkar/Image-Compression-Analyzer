import React from 'react';
import type { ImageFile, CompressedImage } from '../types';
import { formatSize } from '../utils/formatSize';

interface ImageComparisonProps {
  original: ImageFile | null;
  compressed: CompressedImage | null;
  isCompressing: boolean;
}

export const ImageComparison: React.FC<ImageComparisonProps> = ({ original, compressed, isCompressing }) => {
  if (!original) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
      {/* Original Image */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex flex-col">
        <div className="flex justify-between items-center mb-3 px-2">
          <h3 className="font-semibold text-slate-700">Original Image</h3>
          <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full font-medium">
            {formatSize(original.size)}
          </span>
        </div>
        <div className="flex-1 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center relative min-h-[300px]">
          <img
            src={original.previewUrl}
            alt="Original"
            className="max-w-full max-h-[500px] object-contain"
          />
        </div>
      </div>

      {/* Compressed Image */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex flex-col relative">
        <div className="flex justify-between items-center mb-3 px-2">
          <h3 className="font-semibold text-blue-700">Compressed Image</h3>
          <span className="text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full font-medium">
            {compressed ? formatSize(compressed.size) : '...'}
          </span>
        </div>
        <div className="flex-1 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center relative min-h-[300px]">
          {isCompressing && (
            <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-10">
              <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-200 border-t-blue-600"></div>
            </div>
          )}
          {compressed && (
            <img
              src={compressed.previewUrl}
              alt="Compressed"
              className={`max-w-full max-h-[500px] object-contain transition-opacity duration-300 ${isCompressing ? 'opacity-50' : 'opacity-100'}`}
            />
          )}
        </div>
      </div>
    </div>
  );
};
