import React, { useState, useRef, useCallback, useEffect } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { Document, Page, pdfjs } from 'react-pdf';
import Controls from './Controls';
import ServiceCart from './ServiceCart';
import ClientModal from './ClientModal';
import ShareButton from './ShareButton';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import emailjs from '@emailjs/browser';

// Configure PDF worker
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();

const PageCover = React.forwardRef((props, ref) => {
    return (
        <div ref={ref} data-density="hard" className="bg-white shadow-lg overflow-hidden">
            <div className="h-full w-full relative">
                {props.children}
            </div>
        </div>
    );
});

const PageContent = React.forwardRef((props, ref) => {
    return (
        <div ref={ref} className="bg-white shadow-md overflow-hidden">
            <div className="h-full w-full relative">
                {props.children}
            </div>
        </div>
    );
});

const Flipbook = ({ file, onReset }) => {
    const [numPages, setNumPages] = useState(null);
    const [currentPage, setCurrentPage] = useState(0);
    const book = useRef();
    const [dimensions, setDimensions] = useState({ width: 400, height: 600 });
    const [scale, setScale] = useState(1);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    // E-commerce State
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSending, setIsSending] = useState(false);

    const onDocumentLoadSuccess = ({ numPages }) => {
        setNumPages(numPages);
    };

    const handleNext = () => {
        book.current.pageFlip().flipNext();
    };

    const handlePrev = () => {
        book.current.pageFlip().flipPrev();
    };

    const onPage = (e) => {
        setCurrentPage(e.data);
    };

    // Adjust dimensions based on screen size
    useEffect(() => {
        const updateDimensions = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
            const width = mobile ? window.innerWidth - 20 : 450;
            const height = width * 1.414; // A4 aspect ratio
            setDimensions({ width, height });
        };

        updateDimensions();
        window.addEventListener('resize', updateDimensions);
        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    // Handle Link Clicks (New Tab & Product Add)
    useEffect(() => {
        const handleLinkClick = (e) => {
            const target = e.target.closest('a');
            if (!target) return;

            const href = target.getAttribute('href');
            if (!href) return;

            // Check for product:// scheme
            if (href.startsWith('product://')) {
                e.preventDefault();
                try {
                    // Parse URL parameters manually since URL() might fail with custom schemes
                    const queryString = href.split('?')[1];
                    const params = new URLSearchParams(queryString);
                    const name = params.get('name');
                    const price = params.get('price');

                    if (name) {
                        const newItem = {
                            id: Date.now(),
                            name: decodeURIComponent(name),
                            price: price ? parseFloat(price) : 0
                        };
                        setCartItems(prev => [...prev, newItem]);
                        setIsCartOpen(true); // Open cart to show feedback
                        toast.success(`Added "${newItem.name}" to cart!`);
                    }
                } catch (err) {
                    console.error("Failed to parse product link", err);
                    toast.error("Invalid product link");
                }
            }
            // Force other links to new tab
            else if (target.target !== '_blank') {
                target.target = '_blank';
                target.rel = 'noopener noreferrer';
            }
        };

        // Attach event listener to the document to catch bubbling events from PDF layer
        document.addEventListener('click', handleLinkClick);

        return () => {
            document.removeEventListener('click', handleLinkClick);
        };
    }, []);

    const handleAddItem = (item) => {
        setCartItems([...cartItems, item]);
    };

    const handleRemoveItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleFinalSend = async (clientData) => {
        setIsSending(true);

        // 1. Scrape PDF Form Data
        const inputs = document.querySelectorAll('.react-pdf__Page__annotations input, .react-pdf__Page__annotations textarea, .react-pdf__Page__annotations select');
        let pdfFormData = "";
        inputs.forEach(input => {
            if ((input.name || input.id) && input.value) {
                pdfFormData += `- ${input.name || input.id}: ${input.value}\n`;
            }
        });

        // 2. Format Cart Items
        let cartText = "";
        let total = 0;
        cartItems.forEach(item => {
            cartText += `- ${item.name} ($${item.price || 0})\n`;
            total += parseFloat(item.price || 0);
        });

        // 3. Prepare EmailJS Params
        const templateParams = {
            to_name: "Flipbook Owner", // You can customize this
            from_name: clientData.name,
            from_email: clientData.email,
            phone: clientData.phone,
            notes: clientData.notes,
            cart_items: cartText || "No services selected.",
            total_estimate: total.toFixed(2),
            pdf_form_data: pdfFormData || "No PDF fields filled."
        };

        try {
            // REPLACE THESE WITH YOUR ACTUAL KEYS
            const SERVICE_ID = 'YOUR_SERVICE_ID';
            const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
            const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

            if (SERVICE_ID === 'YOUR_SERVICE_ID') {
                // Simulation Mode if keys are missing
                await new Promise(resolve => setTimeout(resolve, 1500));
                console.log("Simulated Email Send:", templateParams);
                toast.success("Order sent successfully! (Simulation Mode)");
            } else {
                await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
                toast.success("Order sent successfully!");
            }

            setIsModalOpen(false);
            setCartItems([]); // Clear cart
        } catch (error) {
            console.error('FAILED...', error);
            toast.error("Failed to send order. Please try again.");
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="h-screen w-full bg-beauty-cream flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none opacity-5">
                <div className="absolute top-0 left-0 w-64 h-64 bg-beauty-gold rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-beauty-rose rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
            </div>

            {/* Components */}
            <ServiceCart
                items={cartItems}
                onAddItem={handleAddItem}
                onRemoveItem={handleRemoveItem}
                isOpen={isCartOpen}
                setIsOpen={setIsCartOpen}
            />

            <ShareButton />

            <ClientModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleFinalSend}
                cartItems={cartItems}
                isSending={isSending}
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="z-10 relative flex flex-col items-center"
            >
                <Document
                    file={file}
                    onLoadSuccess={onDocumentLoadSuccess}
                    loading={
                        <div className="flex items-center justify-center h-[600px] w-[900px]">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-beauty-gold"></div>
                        </div>
                    }
                    className="flex justify-center"
                >
                    <HTMLFlipBook
                        width={dimensions.width}
                        height={dimensions.height}
                        size="fixed"
                        minWidth={300}
                        maxWidth={1000}
                        minHeight={400}
                        maxHeight={1533}
                        maxShadowOpacity={0.5}
                        showCover={true}
                        mobileScrollSupport={true}
                        onFlip={onPage}
                        ref={book}
                        className="shadow-2xl"
                        usePortrait={isMobile}
                        startPage={0}
                        drawShadow={true}
                        flippingTime={1000}
                        useMouseEvents={true}
                        clickEventForward={true}
                    >
                        {Array.from(new Array(numPages), (el, index) => {
                            const PageComponent = index === 0 || index === numPages - 1 ? PageCover : PageContent;
                            return (
                                <PageComponent key={`page_${index + 1}`}>
                                    <div className="relative w-full h-full">
                                        <Page
                                            pageNumber={index + 1}
                                            width={dimensions.width}
                                            renderTextLayer={false}
                                            renderAnnotationLayer={true}
                                            className="pointer-events-auto"
                                        />
                                    </div>
                                </PageComponent>
                            );
                        })}
                    </HTMLFlipBook>
                </Document>

                {/* Send Form Button */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleOpenModal}
                    className="mt-8 px-8 py-3 bg-beauty-gold text-white rounded-full shadow-lg font-medium flex items-center gap-2 hover:bg-yellow-600 transition-colors z-50"
                >
                    <span>Complete Order</span>
                </motion.button>
            </motion.div>

            <Controls
                onNext={handleNext}
                onPrev={handlePrev}
                onZoomIn={() => setScale(s => Math.min(s + 0.2, 2))}
                onZoomOut={() => setScale(s => Math.max(s - 0.2, 0.5))}
                currentPage={currentPage + 1}
                totalPages={numPages || 0}
            />

            <button
                onClick={onReset}
                className="fixed top-4 right-4 z-50 px-4 py-2 bg-white/80 backdrop-blur text-sm font-medium text-gray-600 rounded-full hover:bg-white hover:text-beauty-dark transition-colors"
            >
                Upload New File
            </button>
        </div>
    );
};

export default Flipbook;
