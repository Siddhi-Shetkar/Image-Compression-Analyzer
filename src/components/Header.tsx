import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="mb-10 text-center space-y-4">
      <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-2xl mb-2 text-blue-600">
        <ImageIcon size={32} />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
        Image Compression <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">Analyzer</span>
      </h1>
      <p className="text-lg text-slate-500 max-w-2xl mx-auto">
        Upload your image, adjust the quality, and see the savings instantly. All processing happens locally in your browser.
      </p>
    </header>
  );
};
