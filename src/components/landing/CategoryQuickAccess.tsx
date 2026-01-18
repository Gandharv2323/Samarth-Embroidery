import React from 'react';
import { Palette, Shirt, Frame, Layers, Sparkles, Scissors } from 'lucide-react';

const categories = [
    {
        icon: Frame,
        name: 'Saree Borders',
        count: '1,245',
        href: '#Saree',
        color: 'from-romantic-primary/10 to-romantic-secondary/20',
    },
    {
        icon: Shirt,
        name: 'Dress Patches',
        count: '892',
        href: '#Dress',
        color: 'from-romantic-secondary/10 to-romantic-light/30',
    },
    {
        icon: Palette,
        name: 'Neck Designs',
        count: '1,567',
        href: '#Neck',
        color: 'from-romantic-orange/20 to-romantic-secondary/20',
    },
    {
        icon: Layers,
        name: 'Lehenga Borders',
        count: '734',
        href: '#Saree',
        color: 'from-romantic-green/20 to-romantic-slate/20',
    },
    {
        icon: Sparkles,
        name: 'Sleeve Patterns',
        count: '623',
        href: '#All',
        color: 'from-romantic-orange/20 to-romantic-light/30',
    },
    {
        icon: Scissors,
        name: 'Custom Orders',
        count: 'Get personalized',
        href: '#bespoke-services',
        color: 'from-romantic-secondary/20 to-romantic-primary/20',
    },
];

export const CategoryQuickAccess = () => {
    return (
        <section id="categories" className="py-24 relative bg-romantic-cream/50">
            <div className="container mx-auto px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="font-playfair text-5xl lg:text-6xl text-romantic-burgundy mb-4">
                        Browse by Category
                    </h2>
                    <p className="font-inter text-lg text-romantic-burgundy/70 max-w-2xl mx-auto">
                        Discover our curated collections of professional embroidery designs
                    </p>
                </div>

                {/* Category Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                    {categories.map((category, index) => {
                        const Icon = category.icon;
                        return (
                            <a
                                key={index}
                                href={category.href}
                                className="group relative bg-white/40 backdrop-blur-sm border border-romantic-burgundy/10 rounded-xl p-8 hover:border-romantic-secondary transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-romantic-burgundy/5"
                            >
                                {/* Gradient Background on Hover */}
                                <div
                                    className={`absolute inset-0 rounded-xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                                />

                                {/* Content */}
                                <div className="relative z-10 text-center">
                                    <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-white/50 rounded-full group-hover:bg-white/80 transition-colors shadow-sm">
                                        <Icon className="w-8 h-8 text-romantic-burgundy group-hover:text-romantic-secondary transition-colors" />
                                    </div>

                                    <h3 className="font-inter text-base font-semibold text-romantic-burgundy mb-2 group-hover:text-romantic-secondary transition-colors">
                                        {category.name}
                                    </h3>

                                    <p className="font-inter text-sm text-romantic-burgundy/60 group-hover:text-romantic-burgundy transition-colors">
                                        {category.count} {category.count.includes('personalized') ? '' : 'designs'}
                                    </p>
                                </div>

                                {/* Hover Arrow */}
                                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <svg
                                        className="w-5 h-5 text-romantic-secondary"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                                        />
                                    </svg>
                                </div>
                            </a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
