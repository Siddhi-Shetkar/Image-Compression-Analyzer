import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { UploadArea } from './components/UploadArea';
import { CompressionSlider } from './components/CompressionSlider';
import { ImageComparison } from './components/ImageComparison';
import { MetricsGrid } from './components/MetricsGrid';
import type { ImageFile, CompressedImage } from './types';
import { compressImage } from './utils/imageCompression';
import { Download, RefreshCw, CheckCircle } from 'lucide-react';

function App() {
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [compressedImage, setCompressedImage] = useState<CompressedImage | null>(null);
  const [quality, setQuality] = useState(75);
  const [isCompressing, setIsCompressing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleUpload = (file: File) => {
    const previewUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setOriginalImage({
        file,
        previewUrl,
        size: file.size,
        width: img.width,
        height: img.height,
        format: file.type,
      });
    };
    img.src = previewUrl;
  };

  const processImage = useCallback(async () => {
    if (!originalImage) return;

    setIsCompressing(true);
    try {
      const { blob, width, height } = await compressImage(originalImage.file, quality);
      const previewUrl = URL.createObjectURL(blob);
      
      const spaceSaved = originalImage.size - blob.size;
      const compressionRatio = (spaceSaved / originalImage.size) * 100;

      // Revoke previous compressed URL to prevent memory leaks
      if (compressedImage?.previewUrl) {
        URL.revokeObjectURL(compressedImage.previewUrl);
      }

      setCompressedImage({
        file: new File([blob], originalImage.file.name, { type: blob.type }),
        previewUrl,
        size: blob.size,
        width,
        height,
        format: blob.type,
        compressionRatio: compressionRatio > 0 ? compressionRatio : 0,
        spaceSaved: spaceSaved > 0 ? spaceSaved : 0,
        quality
      });
    } catch (error) {
      console.error('Failed to compress image:', error);
      alert('Failed to compress image. The image might be corrupted or too large.');
    } finally {
      setIsCompressing(false);
    }
  }, [originalImage, quality]);

  // Debounce the compression when quality changes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (originalImage) {
        processImage();
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [quality, originalImage, processImage]);

  const handleReset = () => {
    if (originalImage?.previewUrl) URL.revokeObjectURL(originalImage.previewUrl);
    if (compressedImage?.previewUrl) URL.revokeObjectURL(compressedImage.previewUrl);
    
    setOriginalImage(null);
    setCompressedImage(null);
    setQuality(75);
    setShowSuccess(false);
  };

  const handleDownload = () => {
    if (!compressedImage || !originalImage) return;
    
    const originalName = originalImage.file.name;
    const extension = originalName.substring(originalName.lastIndexOf('.')) || '.jpg';
    const baseName = originalName.substring(0, originalName.lastIndexOf('.')) || originalName;
    
    // Create new filename
    const newFileName = `${baseName}_compressed_q${quality}${extension}`;
    
    const a = document.createElement('a');
    a.href = compressedImage.previewUrl;
    a.download = newFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Show success toast
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        <Header />

        {!originalImage ? (
          <UploadArea onUpload={handleUpload} />
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <CompressionSlider quality={quality} setQuality={setQuality} />
            
            <ImageComparison 
              original={originalImage} 
              compressed={compressedImage} 
              isCompressing={isCompressing} 
            />
            
            <MetricsGrid 
              original={originalImage} 
              compressed={compressedImage} 
            />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 mb-8">
              <button
                onClick={handleDownload}
                disabled={!compressedImage || isCompressing}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-lg transform hover:-translate-y-1 active:translate-y-0"
              >
                <Download size={24} />
                Download Compressed Image
              </button>
              
              <button
                onClick={handleReset}
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-200 rounded-full font-bold shadow-sm transition-colors duration-200 flex items-center justify-center gap-2 text-lg"
              >
                <RefreshCw size={24} />
                Reset
              </button>
            </div>
            
            {showSuccess && (
              <div className="fixed bottom-6 right-6 bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 zoom-in-95">
                <CheckCircle size={24} />
                <div>
                  <h4 className="font-bold text-emerald-50">Success!</h4>
                  <p className="text-emerald-100 text-sm">Image downloaded successfully.</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
