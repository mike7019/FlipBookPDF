import React, { useState, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import Flipbook from './components/Flipbook';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

import { Toaster } from 'sonner';

function App() {
  const [pdfFile, setPdfFile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check localStorage on mount
    const savedPdf = localStorage.getItem('flipbook_pdf');
    if (savedPdf) {
      setPdfFile(savedPdf);
    }
    setIsLoading(false);
  }, []);

  const handleFileSelect = (file) => {
    // Convert to Base64
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64String = reader.result;
      try {
        localStorage.setItem('flipbook_pdf', base64String);
        setPdfFile(base64String);
      } catch (e) {
        alert("Warning: This PDF is too large to save to your browser's storage. It will work for now, but won't be saved if you refresh.");
        setPdfFile(base64String); // Still set it in state
      }
    };
    reader.onerror = (error) => {
      console.error('Error: ', error);
      alert("Failed to read file");
    };
  };

  const handleReset = () => {
    localStorage.removeItem('flipbook_pdf');
    setPdfFile(null);
  };

  if (isLoading) {
    return <div className="min-h-screen bg-beauty-cream flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-beauty-gold"></div>
    </div>;
  }

  return (
    <div className="min-h-screen bg-beauty-cream font-sans text-beauty-dark selection:bg-beauty-gold/30">
      <Toaster position="top-center" richColors />
      {!pdfFile ? (
        <FileUpload onFileSelect={handleFileSelect} />
      ) : (
        <Flipbook file={pdfFile} onReset={handleReset} />
      )}
    </div>
  );
}

export default App;
