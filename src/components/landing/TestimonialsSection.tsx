import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
    {
        quote:
            "The quality of designs on EmbFree is unmatched. I've downloaded over 200 patterns and every single one stitches perfectly. The free daily download got me hooked!",
        author: 'Sarah Mitchell',
        role: 'Boutique Owner',
        rating: 5,
        image: '/testimonials/sarah.jpg',
    },
    {
        quote:
            'Premium membership pays for itself. The exclusive collections and unlimited downloads have transformed my embroidery business. Highly recommend!',
        author: 'Rajesh Kumar',
        role: 'Embroidery Studio',
        rating: 5,
        image: '/testimonials/rajesh.jpg',
    },
    {
        quote:
            'Their custom digitizing service is phenomenal. Turned my logo into a perfect embroidery file in 24 hours. Professional quality at fair pricing.',
        author: 'Emily Chen',
        role: 'Fashion Designer',
        rating: 5,
        image: '/testimonials/emily.jpg',
    },
];

export const TestimonialsSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [autoplay, setAutoplay] = useState(true);

    useEffect(() => {
        if (!autoplay) return;

        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [autoplay]);

    const goToNext = () => {
        setAutoplay(false);
        setActiveIndex((current) => (current + 1) % testimonials.length);
    };

    const goToPrevious = () => {
        setAutoplay(false);
        setActiveIndex(
            (current) => (current - 1 + testimonials.length) % testimonials.length
        );
    };

    const activeTestimonial = testimonials[activeIndex];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="font-playfair text-5xl lg:text-6xl text-[#0D0D0D] mb-4">
                        Customer Reviews
                    </h2>
                    <p className="font-inter text-lg text-[#666666] max-w-2xl mx-auto">
                        See what our community of creators has to say
                    </p>
                </div>

                {/* Carousel */}
                <div className="max-w-4xl mx-auto">
                    <div className="relative bg-[#F5F5F5] rounded-2xl p-12 lg:p-16">
                        {/* Quote Icon */}
                        <div className="absolute top-8 left-8 text-[#FF3366]/20">
                            <svg
                                className="w-16 h-16"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                            </svg>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 text-center">
                            {/* Quote */}
                            <blockquote className="font-inter text-xl lg:text-2xl text-[#0D0D0D] leading-relaxed mb-8">
                                "{activeTestimonial.quote}"
                            </blockquote>

                            {/* Rating */}
                            <div className="flex items-center justify-center gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className="w-6 h-6 fill-[#F59E0B] text-[#F59E0B]"
                                    />
                                ))}
                            </div>

                            {/* Author */}
                            <div className="space-y-2">
                                <div className="font-inter text-lg font-semibold text-[#0D0D0D]">
                                    {activeTestimonial.author}
                                </div>
                                <div className="font-inter text-sm text-[#666666]">
                                    {activeTestimonial.role}
                                </div>
                            </div>
                        </div>

                        {/* Navigation Arrows */}
                        <button
                            onClick={goToPrevious}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center text-[#0D0D0D] hover:text-[#FF3366] transition-all duration-300 hover:scale-110"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        <button
                            onClick={goToNext}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center text-[#0D0D0D] hover:text-[#FF3366] transition-all duration-300 hover:scale-110"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Dots Navigation */}
                    <div className="flex items-center justify-center gap-3 mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setAutoplay(false);
                                    setActiveIndex(index);
                                }}
                                className={`transition-all duration-300 rounded-full ${index === activeIndex
                                    ? 'w-8 h-3 bg-[#FF3366]'
                                    : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
                                    }`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Trust Indicators */}
                <div className="mt-20 pt-12 border-t border-gray-200">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="font-playfair text-4xl font-semibold text-[#0D0D0D] mb-2">
                                10K+
                            </div>
                            <div className="font-inter text-sm text-[#666666] uppercase tracking-wider">
                                5-Star Reviews
                            </div>
                        </div>
                        <div>
                            <div className="font-playfair text-4xl font-semibold text-[#0D0D0D] mb-2">
                                99%
                            </div>
                            <div className="font-inter text-sm text-[#666666] uppercase tracking-wider">
                                Satisfaction Rate
                            </div>
                        </div>
                        <div>
                            <div className="font-playfair text-4xl font-semibold text-[#0D0D0D] mb-2">
                                24/7
                            </div>
                            <div className="font-inter text-sm text-[#666666] uppercase tracking-wider">
                                Customer Support
                            </div>
                        </div>
                        <div>
                            <div className="font-playfair text-4xl font-semibold text-[#0D0D0D] mb-2">
                                100%
                            </div>
                            <div className="font-inter text-sm text-[#666666] uppercase tracking-wider">
                                Money-Back Guarantee
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
