import React, { useState } from 'react';
import { Download, Star, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export interface DesignCardData {
    id: string;
    title: string;
    thumbnail: string;
    isFree: boolean;
    price?: number;
    stitchCount: number;
    colorCount: number;
    machine: string;
    rating: number;
    downloads: string;
    formats: string[];
}

interface DesignCardProps {
    design: DesignCardData;
}

export const DesignCard: React.FC<DesignCardProps> = ({ design }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'complete'>('idle');

    const handleDownload = async (e: React.MouseEvent) => {
        e.preventDefault();

        if (!design.isFree) {
            alert(`Redirecting to payment gateway for ${design.title} - $${design.price}`);
            return;
        }

        setDownloadState('downloading');

        // Simulate download
        setTimeout(() => {
            setDownloadState('complete');
            setTimeout(() => setDownloadState('idle'), 2000);
        }, 1500);
    };

    return (
        <div
            className="group relative bg-white rounded-xl overflow-hidden border border-gray-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(0,0,0,0.15)] hover:border-[#FF3366]/30"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Container */}
            <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                <img
                    src={design.thumbnail}
                    alt={design.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                        // Fallback gradient
                        e.currentTarget.parentElement!.style.background =
                            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                        e.currentTarget.style.display = 'none';
                    }}
                />

                {/* Badge */}
                <div className="absolute top-4 left-4">
                    {!design.isFree && (
                        <Badge
                            className="bg-[#F59E0B] hover:bg-[#F59E0B] text-white font-inter text-xs tracking-wider uppercase px-3 py-1"
                        >
                            Premium
                        </Badge>
                    )}
                </div>

                {/* Download Button - Slides up on hover */}
                <div
                    className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 transition-all duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                        }`}
                >
                    <Button
                        onClick={handleDownload}
                        disabled={downloadState === 'downloading'}
                        className={`w-full font-inter text-sm uppercase tracking-wider font-semibold transition-all duration-300 ${design.isFree
                            ? 'bg-white text-[#0D0D0D] hover:bg-[#FF3366] hover:text-white'
                            : 'bg-[#F59E0B] text-white hover:bg-[#D97706]'
                            }`}
                    >
                        {downloadState === 'idle' && (
                            <>
                                {design.isFree ? (
                                    <>
                                        <Download className="w-4 h-4 mr-2" />
                                        Download
                                    </>
                                ) : (
                                    <>
                                        <Star className="w-4 h-4 mr-2 fill-current" />
                                        Buy Now
                                    </>
                                )}
                            </>
                        )}
                        {downloadState === 'downloading' && 'Downloading...'}
                        {downloadState === 'complete' && (
                            <>
                                <Check className="w-4 h-4 mr-2" />
                                Complete
                            </>
                        )}
                    </Button>
                </div>
            </div>

            <div className="p-6">
                {/* Title */}
                <h3 className="font-inter text-lg font-semibold text-[#0D0D0D] mb-3 line-clamp-2 group-hover:text-[#FF3366] transition-colors">
                    {design.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`w-4 h-4 ${i < Math.floor(design.rating)
                                    ? 'fill-[#F59E0B] text-[#F59E0B]'
                                    : 'text-gray-300'
                                    }`}
                            />
                        ))}
                    </div>
                    <span className="font-inter text-sm font-semibold text-[#0D0D0D]">
                        {design.rating.toFixed(1)}
                    </span>
                    <span className="font-inter text-xs text-[#666666]">
                        ({design.downloads} downloads)
                    </span>
                </div>
            </div>

            {/* Glow effect on hover */}
            <div
                className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                style={{
                    boxShadow: 'inset 0 0 40px rgba(255, 51, 102, 0.1)',
                }}
            />
        </div>
    );
};
