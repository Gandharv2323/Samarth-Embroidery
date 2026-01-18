
import { X } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'framer-motion';

interface GalleryModalProps {
    isOpen: boolean;
    onClose: () => void;
    category: string;
}

// Map categories to images (using the ones we have generated/moved)
const categoryImages: Record<string, string[]> = {
    'Shirts': ['/embroidery_shirt_minimal.png'],
    'Sarees': ['/embroidery_saree_royal.png'],
    'Dresses': ['/embroidery_dress_pastel.png'],
    'Jackets': ['/embroidery_jacket_floral.png'],
    'T-Shirts': ['/embroidery_tshirt_minimal.png'],
    'Pants': ['/embroidery_pants_palazzo.png'],
    'Custom Orders': ['/embroidery_lehenga_detail.png', '/embroidery_saree_royal.png'], // Reuse for custom example
    // Fallbacks or generic
    'default': ['/embroidery_saree_royal.png']
};

export const GalleryModal = ({ isOpen, onClose, category }: GalleryModalProps) => {
    if (!isOpen) return null;

    const images = categoryImages[category] || categoryImages['default'];

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="relative w-full max-w-4xl bg-background rounded-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="p-4 border-b flex justify-between items-center bg-card">
                        <h3 className="text-2xl font-playfair font-bold">{category} Gallery</h3>
                        <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-muted">
                            <X className="h-6 w-6" />
                        </Button>
                    </div>

                    {/* Content */}
                    <div className="p-6 overflow-y-auto bg-muted/10 flex-1">
                        {images.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {images.map((img, idx) => (
                                    <div key={idx} className="group relative aspect-square overflow-hidden rounded-lg shadow-md">
                                        <img
                                            src={img}
                                            alt={`${category} ${idx + 1}`}
                                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                            <span className="text-white font-medium">Design {idx + 1}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 text-muted-foreground">
                                <p>No images currently available for this category.</p>
                            </div>
                        )}
                        <div className="mt-8 text-center">
                            <p className="text-sm text-muted-foreground mb-4">Want something similar?</p>
                            <Button
                                onClick={() => window.open(`https://wa.me/919850821737?text=Hi,%20I'm%20interested%20in%20your%20${category}%20designs.`, '_blank')}
                                className="btn-gold"
                            >
                                Inquire on WhatsApp
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};
