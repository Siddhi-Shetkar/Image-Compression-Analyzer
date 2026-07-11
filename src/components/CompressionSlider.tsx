import React from 'react';

interface CompressionSliderProps {
  quality: number;
  setQuality: (val: number) => void;
}

export const CompressionSlider: React.FC<CompressionSliderProps> = ({ quality, setQuality }) => {
  const presets = [
    { label: 'Low', value: 25 },
    { label: 'Medium', value: 50 },
    { label: 'High', value: 75 },
    { label: 'Max', value: 100 },
  ];

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 max-w-3xl mx-auto mb-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-slate-800">Compression Quality</h3>
        <span className="bg-blue-100 text-blue-700 font-bold px-4 py-1 rounded-full text-sm">
          {quality}%
        </span>
      </div>

      <input
        type="range"
        min="1"
        max="100"
        value={quality}
        onChange={(e) => setQuality(Number(e.target.value))}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 mb-6"
      />

      <div className="flex flex-wrap gap-3 justify-center">
        {presets.map((preset) => (
          <button
            key={preset.label}
            onClick={() => setQuality(preset.value)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              quality === preset.value
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {preset.label} ({preset.value}%)
          </button>
        ))}
      </div>
    </div>
  );
};
