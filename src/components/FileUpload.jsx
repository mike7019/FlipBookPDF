import React, { useCallback } from 'react';
import { Upload, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

const FileUpload = ({ onFileSelect }) => {
    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            const file = files[0];
            if (file.type === 'application/pdf') {
                onFileSelect(file);
            } else {
                alert('Please upload a PDF file.');
            }
        }
    }, [onFileSelect]);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const handleFileInput = (e) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            onFileSelect(files[0]);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-beauty-cream p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-xl"
            >
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-serif text-beauty-dark mb-2">Beauty Book</h1>
                    <p className="text-gray-500">Transform your PDF into an elegant flipbook</p>
                </div>

                <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    className={clsx(
                        "border-2 border-dashed border-beauty-gold/50 rounded-xl p-12",
                        "bg-white/50 backdrop-blur-sm transition-all duration-300",
                        "hover:border-beauty-gold hover:bg-white/80 hover:shadow-lg",
                        "flex flex-col items-center justify-center cursor-pointer group"
                    )}
                >
                    <input
                        type="file"
                        accept=".pdf"
                        onChange={handleFileInput}
                        className="hidden"
                        id="file-upload"
                    />
                    <label htmlFor="file-upload" className="flex flex-col items-center cursor-pointer w-full h-full">
                        <div className="w-20 h-20 bg-beauty-cream rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <Upload className="w-10 h-10 text-beauty-gold" />
                        </div>
                        <h3 className="text-xl font-medium text-beauty-dark mb-2">Upload your PDF</h3>
                        <p className="text-gray-400 text-sm mb-6">Drag and drop or click to browse</p>

                        <div className="flex items-center gap-2 text-xs text-gray-400 bg-gray-50 px-4 py-2 rounded-full">
                            <FileText className="w-4 h-4" />
                            <span>Supports PDF files up to 50MB</span>
                        </div>
                    </label>
                </div>
            </motion.div>
        </div>
    );
};

export default FileUpload;
