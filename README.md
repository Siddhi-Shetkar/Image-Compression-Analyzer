# 🖼️ Image Compression Analyzer

A modern web application that allows users to upload images, compare different compression levels, and analyze compression statistics in real time. The application provides a side-by-side comparison of the original and compressed images, displays useful compression metrics, and enables downloading the optimized image.

## 🚀 Features

* Upload images using drag-and-drop or file browser
* Supports JPG, JPEG, PNG, and WebP formats
* Adjust compression quality with a real-time slider
* Preset compression levels (Low, Medium, High, Maximum)
* Side-by-side comparison of original and compressed images
* Live compression preview
* Displays detailed image statistics:

  * Original File Size
  * Compressed File Size
  * Compression Ratio
  * Space Saved
  * Image Dimensions
  * File Format
  * Estimated Quality Loss
  * Percentage Reduction
* Download compressed images
* Reset functionality
* Responsive design for desktop and mobile
* Dark mode support
* Client-side image processing (no server upload required)

---

## 🛠️ Tech Stack

* React
* Vite
* TypeScript
* Tailwind CSS
* HTML5 Canvas API
* React Hooks
* Lucide React

---

## 📂 Project Structure

```text
src/
│── components/
│   ├── Header
│   ├── UploadArea
│   ├── CompressionSlider
│   ├── ImageComparison
│   ├── MetricsCard
│   ├── DownloadButton
│   └── Footer
│
│── hooks/
│
│── utils/
│   ├── imageCompression.ts
│   └── imageMetrics.ts
│
│── types/
│
├── App.tsx
└── main.tsx
```

## 📊 Compression Metrics

The application calculates and displays:

* Original File Size
* Compressed File Size
* Compression Ratio
* Space Saved
* Image Width
* Image Height
* Image Format
* Estimated Quality Loss
* Percentage Reduction
