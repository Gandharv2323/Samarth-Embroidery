import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const PromotionalBanner = () => {
    const benefits = [
        'Unlimited daily downloads',
        'Early access to new collections',
        'Premium-only designs (500+ exclusive)',
        'Priority digitizing service',
        'Commercial license included',
    ];

    return (
        <section className="py-24 bg-gradient-to-br from-[#FF3366] via-[#FF5580] to-[#D4AF37] relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-8 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Icon */}
                    <div className="inline-flex items-center justify-center mb-6">
                        <div className="relative">
                            <Sparkles className="w-16 h-16 text-white" />
                            <div className="absolute inset-0 animate-ping opacity-75">
                                <Sparkles className="w-16 h-16 text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Heading */}
                    <h2 className="font-playfair text-5xl lg:text-6xl text-white mb-6">
                        Unlock Premium Access
                    </h2>

                    {/* Subheading */}
                    <p className="font-inter text-xl text-white/90 mb-12 max-w-2xl mx-auto">
                        Get unlimited downloads, exclusive designs, and priority support
                    </p>

                    {/* Benefits Grid */}
                    <div className="grid sm:grid-cols-2 gap-6 mb-12 max-w-3xl mx-auto">
                        {benefits.map((benefit, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3 text-left bg-white/10 backdrop-blur-sm rounded-xl p-6"
                            >
                                <div className="flex-shrink-0 w-6 h-6 bg-white rounded-full flex items-center justify-center mt-0.5">
                                    <Check className="w-4 h-4 text-[#FF3366]" />
                                </div>
                                <span className="font-inter text-base text-white font-medium">
                                    {benefit}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button
                            size="lg"
                            className="bg-white text-[#FF3366] hover:bg-gray-100 font-inter text-sm tracking-[0.1em] uppercase font-semibold px-12 py-6 h-auto shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Start 14-Day Free Trial
                        </Button>

                        <Button
                            size="lg"
                            variant="outline"
                            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#FF3366] font-inter text-sm tracking-[0.1em] uppercase font-semibold px-12 py-6 h-auto transition-all duration-300"
                        >
                            View Plans
                        </Button>
                    </div>

                    {/* Fine Print */}
                    <p className="font-inter text-sm text-white/70 mt-8">
                        No credit card required • Cancel anytime • 30-day money-back guarantee
                    </p>
                </div>
            </div>
        </section>
    );
};
