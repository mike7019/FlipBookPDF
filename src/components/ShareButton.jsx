import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ShareButton = () => {
    const [copied, setCopied] = useState(false);

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <div className="fixed top-4 right-40 z-50">
            <button
                onClick={handleShare}
                className="px-4 py-2 bg-white/80 backdrop-blur text-sm font-medium text-gray-600 rounded-full hover:bg-white hover:text-beauty-dark transition-colors flex items-center gap-2 shadow-sm border border-gray-100"
            >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Share2 className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Share'}</span>
            </button>
        </div>
    );
};

export default ShareButton;
