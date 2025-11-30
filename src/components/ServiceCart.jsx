import React, { useState } from 'react';
import { ShoppingBag, Plus, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ServiceCart = ({ items, onAddItem, onRemoveItem, isOpen, setIsOpen }) => {
    const [newItem, setNewItem] = useState({ name: '', price: '' });

    const handleAdd = (e) => {
        e.preventDefault();
        if (newItem.name) {
            onAddItem({ ...newItem, id: Date.now() });
            setNewItem({ name: '', price: '' });
        }
    };

    const total = items.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);

    return (
        <>
            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed top-4 left-4 z-50 p-3 bg-white/90 backdrop-blur shadow-lg rounded-full text-beauty-dark hover:text-beauty-gold transition-colors flex items-center gap-2"
            >
                <ShoppingBag className="w-5 h-5" />
                <span className="font-medium hidden md:inline">Services ({items.length})</span>
                {items.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-beauty-rose text-white text-xs flex items-center justify-center rounded-full">
                        {items.length}
                    </span>
                )}
            </button>

            {/* Sidebar */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            className="fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-[70] flex flex-col"
                        >
                            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-beauty-cream">
                                <h2 className="text-xl font-serif text-beauty-dark">Your Selection</h2>
                                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {/* Add New Item Form */}
                                <form onSubmit={handleAdd} className="space-y-3 bg-gray-50 p-4 rounded-xl">
                                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Add Service</h3>
                                    <input
                                        type="text"
                                        placeholder="Service Name (e.g. Bridal Makeup)"
                                        value={newItem.name}
                                        onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                                        className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-beauty-gold text-sm"
                                    />
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            placeholder="Price ($)"
                                            value={newItem.price}
                                            onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                                            className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-beauty-gold text-sm"
                                        />
                                        <button
                                            type="submit"
                                            disabled={!newItem.name}
                                            className="bg-beauty-dark text-white p-2 rounded-lg hover:bg-black disabled:opacity-50"
                                        >
                                            <Plus className="w-5 h-5" />
                                        </button>
                                    </div>
                                </form>

                                {/* Items List */}
                                <div className="space-y-3">
                                    {items.length === 0 ? (
                                        <p className="text-center text-gray-400 text-sm py-8">No services selected yet.</p>
                                    ) : (
                                        items.map((item) => (
                                            <motion.div
                                                key={item.id}
                                                layout
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg shadow-sm"
                                            >
                                                <div>
                                                    <p className="font-medium text-beauty-dark">{item.name}</p>
                                                    {item.price && <p className="text-sm text-beauty-gold">${item.price}</p>}
                                                </div>
                                                <button
                                                    onClick={() => onRemoveItem(item.id)}
                                                    className="text-gray-400 hover:text-red-500 transition-colors p-2"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </motion.div>
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* Footer Total */}
                            <div className="p-6 border-t border-gray-100 bg-beauty-cream">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-gray-600">Total Estimate</span>
                                    <span className="text-2xl font-serif text-beauty-dark">${total.toFixed(2)}</span>
                                </div>
                                <p className="text-xs text-gray-400 text-center">
                                    Final price may vary based on consultation.
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default ServiceCart;
