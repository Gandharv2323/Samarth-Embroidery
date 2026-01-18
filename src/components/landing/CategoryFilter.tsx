import React, { useState, useEffect } from 'react';
import { DesignCard, DesignCardData } from './DesignCard';
import api from '@/services/api';

type FilterCategory = 'All' | 'Saree' | 'Dress' | 'Neck' | 'Patches' | 'Premium';

const filterButtons: { label: FilterCategory }[] = [
    { label: 'All' },
    { label: 'Saree' },
    { label: 'Dress' },
    { label: 'Neck' },
    { label: 'Patches' },
    { label: 'Premium' },
];

export const CategoryFilter = () => {
    const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
    const [designs, setDesigns] = useState<DesignCardData[]>([]);
    const [loading, setLoading] = useState(true);
    const [visibleCount, setVisibleCount] = useState(6);

    // Fetch Designs from API
    useEffect(() => {
        const fetchDesigns = async () => {
            try {
                const response = await api.get('/designs');
                const backendDesigns = response.data.map((d: any) => ({
                    id: d.id,
                    title: d.title,
                    thumbnail: d.thumbnail ? `http://localhost:5000${d.thumbnail}` : '/placeholder.png', // Fallback
                    isFree: d.price === 0,
                    price: d.price,
                    // Mock/Default values for visual flair (since not in DB spec)
                    stitchCount: Math.floor(Math.random() * 50000) + 10000,
                    colorCount: Math.floor(Math.random() * 12) + 1,
                    machine: 'Tajima | Barudan',
                    rating: 5.0,
                    downloads: '100+',
                    formats: ['.DST', '.PES', '.JEF'],
                    category: d.category
                }));
                setDesigns(backendDesigns);
            } catch (error) {
                console.error('Failed to fetch designs', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDesigns();
    }, []);

    // Handle hash navigation
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.replace('#', '');
            if (!hash) return;

            if (hash.toLowerCase() === 'collection') {
                setActiveFilter('All');
                const element = document.getElementById('category-filter');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
                return;
            }

            const category = filterButtons.find(
                btn => btn.label.toLowerCase() === hash.toLowerCase()
            );

            if (category) {
                setActiveFilter(category.label);
                const element = document.getElementById('category-filter');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }
        };

        handleHashChange();
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const filteredDesigns = designs.filter((design: any) => {
        if (activeFilter === 'All') return true;
        if (activeFilter === 'Premium') return !design.isFree;
        return design.category === activeFilter || design.title.toLowerCase().includes(activeFilter.toLowerCase());
    });

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 6);
    };

    const visibleDesigns = filteredDesigns.slice(0, visibleCount);
    const hasMore = visibleCount < filteredDesigns.length;

    return (
        <section id="category-filter" className="py-24 bg-romantic-cream">
            <div className="container mx-auto px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="font-playfair text-5xl lg:text-6xl text-romantic-burgundy mb-4">
                        Best Selling Designs
                    </h2>
                    <p className="font-inter text-lg text-romantic-burgundy/70 max-w-2xl mx-auto">
                        Filter by category to find the perfect design for your project
                    </p>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
                    {filterButtons.map((filter) => (
                        <button
                            key={filter.label}
                            onClick={() => {
                                setActiveFilter(filter.label);
                                setVisibleCount(6);
                            }}
                            className={`
                                font-inter text-sm font-semibold uppercase tracking-wider px-8 py-3 rounded-full border transition-all duration-300
                                ${activeFilter === filter.label
                                    ? 'bg-romantic-burgundy border-romantic-burgundy text-romantic-light shadow-lg shadow-romantic-burgundy/20'
                                    : 'bg-transparent border-romantic-burgundy/30 text-romantic-burgundy hover:border-romantic-secondary hover:text-romantic-secondary'
                                }
                            `}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Filtered Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {loading ? (
                        <div className="col-span-full text-center py-20 text-romantic-burgundy">Loading designs...</div>
                    ) : visibleDesigns.length > 0 ? (
                        visibleDesigns.map((design) => (
                            <DesignCard key={design.id} design={design} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20">
                            <div className="font-inter text-lg text-romantic-burgundy/60">
                                No designs found. Check back later!
                            </div>
                        </div>
                    )}
                </div>

                {/* View More Button */}
                {hasMore && (
                    <div className="text-center mt-16">
                        <button
                            onClick={handleLoadMore}
                            className="font-inter text-sm font-semibold uppercase tracking-wider px-12 py-4 rounded-full border border-romantic-burgundy text-romantic-burgundy hover:bg-romantic-burgundy hover:text-romantic-light transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-romantic-burgundy/20"
                        >
                            Load More Designs
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};
