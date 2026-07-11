export interface ImageFile {
  file: File;
  previewUrl: string;
  size: number;
  width: number;
  height: number;
  format: string;
}

export interface CompressedImage extends ImageFile {
  compressionRatio: number;
  spaceSaved: number;
  quality: number;
}
