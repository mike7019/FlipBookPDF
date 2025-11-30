import React from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { motion } from 'framer-motion';

const Controls = ({ onNext, onPrev, onZoomIn, onZoomOut, currentPage, totalPages }) => {
    return (
        <>
            {/* Side Navigation Buttons */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onPrev}
                className="fixed left-4 top-1/2 -translate-y-1/2 z-50 p-4 bg-white/80 backdrop-blur-md rounded-full shadow-lg text-beauty-dark hover:text-beauty-gold transition-colors border border-gray-100 hidden md:flex"
                aria-label="Previous Page"
            >
                <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onNext}
                className="fixed right-4 top-1/2 -translate-y-1/2 z-50 p-4 bg-white/80 backdrop-blur-md rounded-full shadow-lg text-beauty-dark hover:text-beauty-gold transition-colors border border-gray-100 hidden md:flex"
                aria-label="Next Page"
            >
                <ChevronRight className="w-6 h-6" />
            </motion.button>

            {/* Bottom Control Bar */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
                <div className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-full shadow-xl border border-gray-100 flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <button onClick={onPrev} className="p-2 hover:bg-gray-100 rounded-full md:hidden">
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <span className="font-medium text-sm min-w-[80px] text-center">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button onClick={onNext} className="p-2 hover:bg-gray-100 rounded-full md:hidden">
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="w-px h-6 bg-gray-200 hidden md:block"></div>

                    <div className="hidden md:flex items-center gap-2">
                        <button onClick={onZoomOut} className="p-2 hover:bg-gray-100 rounded-full text-gray-600 hover:text-beauty-dark">
                            <ZoomOut className="w-5 h-5" />
                        </button>
                        <button onClick={onZoomIn} className="p-2 hover:bg-gray-100 rounded-full text-gray-600 hover:text-beauty-dark">
                            <ZoomIn className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Controls;
