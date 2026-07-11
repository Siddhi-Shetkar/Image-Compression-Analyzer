import React, { useCallback } from 'react';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';

interface UploadAreaProps {
  onUpload: (file: File) => void;
}

export const UploadArea: React.FC<UploadAreaProps> = ({ onUpload }) => {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        onUpload(file);
      } else {
        alert('Please upload a valid image file (JPG, PNG, WEBP).');
      }
    },
    [onUpload]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onUpload(file);
      }
    },
    [onUpload]
  );

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="w-full max-w-3xl mx-auto border-2 border-dashed border-slate-300 hover:border-blue-500 bg-white hover:bg-blue-50 transition-colors duration-200 rounded-3xl p-10 flex flex-col items-center justify-center text-center cursor-pointer relative group overflow-hidden shadow-sm"
    >
      <div className="absolute inset-0 bg-linear-to-br from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
          <UploadCloud size={40} />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Drag & Drop your image here</h3>
        <p className="text-slate-500 mb-8 max-w-sm">
          Supports JPG, JPEG, PNG, and WebP formats. We recommend high-resolution images for the best comparison.
        </p>
        
        <label className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200 cursor-pointer shadow-md hover:shadow-lg flex items-center gap-2">
          <ImageIcon size={20} />
          Browse Files
          <input
            type="file"
            className="hidden"
            accept="image/jpeg, image/png, image/webp"
            onChange={handleChange}
          />
        </label>
      </div>
    </div>
  );
};
