import React from 'react';
import type { ImageFile, CompressedImage } from '../types';
import { formatSize } from '../utils/formatSize';
import { 
  FileBox, 
  Minimize2, 
  TrendingDown, 
  Save, 
  Maximize, 
  Image as ImageIcon 
} from 'lucide-react';

interface MetricsGridProps {
  original: ImageFile | null;
  compressed: CompressedImage | null;
}

export const MetricsGrid: React.FC<MetricsGridProps> = ({ original, compressed }) => {
  if (!original || !compressed) return null;

  const metrics = [
    {
      label: 'Original Size',
      value: formatSize(original.size),
      icon: <FileBox size={20} />,
      color: 'text-slate-600',
      bg: 'bg-slate-100'
    },
    {
      label: 'Compressed Size',
      value: formatSize(compressed.size),
      icon: <Minimize2 size={20} />,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      label: 'Space Saved',
      value: formatSize(compressed.spaceSaved),
      icon: <Save size={20} />,
      color: 'text-emerald-600',
      bg: 'bg-emerald-100'
    },
    {
      label: 'Reduction (%)',
      value: `${compressed.compressionRatio.toFixed(2)}%`,
      icon: <TrendingDown size={20} />,
      color: 'text-indigo-600',
      bg: 'bg-indigo-100'
    },
    {
      label: 'Resolution',
      value: `${original.width} x ${original.height}`,
      icon: <Maximize size={20} />,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    },
    {
      label: 'Format',
      value: original.format.split('/')[1].toUpperCase(),
      icon: <ImageIcon size={20} />,
      color: 'text-amber-600',
      bg: 'bg-amber-100'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
      {metrics.map((metric, idx) => (
        <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow duration-300">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${metric.bg} ${metric.color}`}>
            {metric.icon}
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">{metric.label}</p>
            <p className="text-lg font-bold text-slate-800">{metric.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
