
import { MessageCircle } from 'lucide-react';
import { Button } from './ui/button';

export const WhatsAppButton = () => {
    const phoneNumber = '+919850821737'; // 9850821737
    const message = encodeURIComponent('Hello, I would like to inquire about your embroidery collection.');

    const handleWhatsAppClick = () => {
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <Button
                onClick={handleWhatsAppClick}
                className="rounded-full w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center p-0"
                aria-label="Contact on WhatsApp"
            >
                <MessageCircle className="h-8 w-8 fill-current" />
            </Button>
        </div>
    );
};
