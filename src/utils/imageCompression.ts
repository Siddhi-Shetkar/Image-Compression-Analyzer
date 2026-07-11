export const compressImage = async (
  file: File,
  quality: number
): Promise<{ blob: Blob; width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to get canvas context'));
        return;
      }

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Determine output format based on input
      let mimeType = file.type;
      // If it's PNG, we might want to convert to WEBP or JPEG to actually compress using quality
      // But standard approach: use original MIME type.
      // Note: canvas.toBlob quality only works for image/jpeg and image/webp
      if (mimeType === 'image/png') {
        // PNG doesn't support lossy compression via canvas quality parameter.
        // We can either fallback to webp, or just use webp/jpeg as default for compression if desired.
        // To properly show compression, let's keep original format if possible, but for PNG it won't reduce size via quality.
        // We'll let it be for now, or convert to webp if we want real lossy slider. Let's convert PNG to WEBP for demonstration of compression,
        // or just accept JPEG/WEBP.
      }
      
      if (mimeType !== 'image/jpeg' && mimeType !== 'image/webp') {
        mimeType = 'image/jpeg'; // Fallback to jpeg to allow quality adjustments
      }

      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url);
          if (blob) {
            resolve({ blob, width: canvas.width, height: canvas.height });
          } else {
            reject(new Error('Compression failed'));
          }
        },
        mimeType,
        quality / 100
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };

    img.src = url;
  });
};
