import React from 'react';
import { DesignCard, DesignCardData } from './DesignCard';
import { ArrowRight } from 'lucide-react';

// Sample data - in production, this would come from an API
const featuredDesigns: DesignCardData[] = [
    {
        id: 'EMB-12345',
        title: 'Exquisite Saree Border Design',
        thumbnail: '/ai_designs/saree_border.png',
        isFree: true,
        stitchCount: 45230,
        colorCount: 8,
        machine: 'Tajima | Barudan',
        rating: 4.8,
        downloads: '2.3k',
        formats: ['.DST', '.PES', '.JEF', '.EXP'],
    },
    {
        id: 'EMB-12346',
        title: 'Premium Neckline Embroidery',
        thumbnail: '/ai_designs/neck_design.png',
        isFree: false,
        price: 24.99,
        stitchCount: 38150,
        colorCount: 6,
        machine: 'Brother | Janome',
        rating: 4.9,
        downloads: '1.8k',
        formats: ['.DST', '.PES', '.JEF'],
    },
    {
        id: 'EMB-12347',
        title: 'Artistic Floral Patch Work',
        thumbnail: '/ai_designs/floral_patch.png',
        isFree: true,
        stitchCount: 28420,
        colorCount: 4,
        machine: 'Tajima | Brother',
        rating: 4.7,
        downloads: '3.1k',
        formats: ['.DST', '.PES', '.EXP'],
    },
    {
        id: 'EMB-12348',
        title: 'Royal Blouse Back Design',
        thumbnail: '/ai_designs/blouse.png',
        isFree: false,
        price: 19.99,
        stitchCount: 52100,
        colorCount: 3,
        machine: 'Barudan | Tajima',
        rating: 4.9,
        downloads: '1.5k',
        formats: ['.DST', '.PES', '.JEF', '.EXP'],
    },
    {
        id: 'EMB-12349',
        title: 'Salwar Suit Top & Dupatta',
        thumbnail: '/ai_designs/top_dupatta.png',
        isFree: true,
        stitchCount: 31840,
        colorCount: 7,
        machine: 'Brother | Janome',
        rating: 4.8,
        downloads: '2.7k',
        formats: ['.DST', '.PES', '.JEF'],
    },
    {
        id: 'EMB-12350',
        title: 'Bridal Lehenga Choli Pattern',
        thumbnail: '/ai_designs/lehenga.png',
        isFree: false,
        price: 34.99,
        stitchCount: 62350,
        colorCount: 12,
        machine: 'Tajima | Barudan',
        rating: 5.0,
        downloads: '892',
        formats: ['.DST', '.PES', '.JEF', '.EXP'],
    },
    {
        id: 'EMB-12351',
        title: 'Corporate Logo Embroidery',
        thumbnail: '/ai_designs/logo.png',
        isFree: true,
        stitchCount: 19280,
        colorCount: 2,
        machine: 'Brother | Janome',
        rating: 4.6,
        downloads: '4.2k',
        formats: ['.DST', '.PES'],
    },
    {
        id: 'EMB-12352',
        title: 'Ornate Center Panel Design',
        thumbnail: '/ai_designs/center_panel.png',
        isFree: false,
        price: 27.99,
        stitchCount: 48720,
        colorCount: 9,
        machine: 'Tajima | Brother',
        rating: 4.9,
        downloads: '1.2k',
        formats: ['.DST', '.PES', '.JEF', '.EXP'],
    },
    {
        id: 'EMB-12353',
        title: 'Elegant Kurti Top Design',
        thumbnail: '/ai_designs/dress_top.png',
        isFree: true,
        stitchCount: 35610,
        colorCount: 5,
        machine: 'Barudan | Tajima',
        rating: 4.7,
        downloads: '2.9k',
        formats: ['.DST', '.PES', '.JEF'],
    },
];

export const FeaturedShowcase = () => {
    return (
        <section id="featured" className="py-24 bg-gradient-to-b from-transparent to-romantic-cream/30">
            <div className="container mx-auto px-8">
                {/* Section Header */}
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="font-playfair text-5xl lg:text-6xl text-romantic-burgundy mb-4">
                            Most Popular Designs
                        </h2>
                        <p className="font-inter text-lg text-romantic-burgundy/70 max-w-2xl">
                            Discover our community's favorite patterns, handpicked for quality and versatility
                        </p>
                    </div>

                    <a
                        href="#all-designs"
                        className="hidden lg:flex items-center gap-2 font-inter text-sm font-semibold text-romantic-secondary hover:text-romantic-burgundy hover:gap-4 transition-all group"
                    >
                        VIEW ALL
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                {/* Design Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredDesigns.map((design) => (
                        <DesignCard key={design.id} design={design} />
                    ))}
                </div>

                {/* Mobile View All */}
                <div className="mt-12 lg:hidden text-center">
                    <a
                        href="#all-designs"
                        className="inline-flex items-center gap-2 font-inter text-sm font-semibold text-romantic-secondary hover:text-romantic-burgundy hover:gap-4 transition-all group"
                    >
                        VIEW ALL DESIGNS
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                {/* Stats Bar */}
                <div className="mt-20 pt-12 border-t border-romantic-burgundy/10">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="font-playfair text-4xl font-semibold text-romantic-burgundy mb-2">
                                5,234
                            </div>
                            <div className="font-inter text-sm text-romantic-burgundy/60 uppercase tracking-wider">
                                Total Designs
                            </div>
                        </div>
                        <div>
                            <div className="font-playfair text-4xl font-semibold text-romantic-burgundy mb-2">
                                50K+
                            </div>
                            <div className="font-inter text-sm text-romantic-burgundy/60 uppercase tracking-wider">
                                Happy Users
                            </div>
                        </div>
                        <div>
                            <div className="font-playfair text-4xl font-semibold text-romantic-burgundy mb-2">
                                4.9★
                            </div>
                            <div className="font-inter text-sm text-romantic-burgundy/60 uppercase tracking-wider">
                                Average Rating
                            </div>
                        </div>
                        <div>
                            <div className="font-playfair text-4xl font-semibold text-romantic-burgundy mb-2">
                                24/7
                            </div>
                            <div className="font-inter text-sm text-romantic-burgundy/60 uppercase tracking-wider">
                                Support Available
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
