import React from 'react';
import { Upload, Search, Zap, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const DigitizingServiceCTA = () => {
    const processSteps = [
        {
            icon: Upload,
            title: 'Upload Your Artwork',
            description: 'Share your image or sketch securely',
        },
        {
            icon: Search,
            title: 'Expert Review',
            description: 'Our digitizers analyze and quote',
        },
        {
            icon: Zap,
            title: 'Precision Digitizing',
            description: 'Hand-coded with 20+ years experience',
        },
        {
            icon: CheckCircle,
            title: 'Quality Assurance',
            description: 'Test-stitched and verified',
        },
        {
            icon: Clock,
            title: 'Fast Delivery',
            description: 'Receive files within 24-48 hours',
        },
    ];

    return (
        <section id="digitizing-service" className="py-24 bg-romantic-slate relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
            </div>

            <div className="container mx-auto px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Side - Content */}
                    <div>
                        <h2 className="font-playfair text-5xl lg:text-6xl text-romantic-cream mb-6">
                            Custom Digitizing Service
                        </h2>

                        <p className="font-inter text-xl text-romantic-cream/80 mb-8 leading-relaxed">
                            Can't find what you need? Our expert team converts your artwork into
                            embroidery-ready files with precision and care.
                        </p>

                        {/* Pricing Info */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8 border border-white/10">
                            <div className="grid sm:grid-cols-3 gap-6">
                                <div>
                                    <div className="font-inter text-sm text-romantic-cream/70 uppercase tracking-wider mb-2">
                                        Starting At
                                    </div>
                                    <div className="font-playfair text-3xl font-semibold text-romantic-orange">
                                        $15
                                    </div>
                                </div>
                                <div>
                                    <div className="font-inter text-sm text-romantic-cream/70 uppercase tracking-wider mb-2">
                                        Turnaround
                                    </div>
                                    <div className="font-playfair text-3xl font-semibold text-romantic-cream">
                                        24-48h
                                    </div>
                                </div>
                                <div>
                                    <div className="font-inter text-sm text-romantic-cream/70 uppercase tracking-wider mb-2">
                                        Formats
                                    </div>
                                    <div className="font-playfair text-3xl font-semibold text-romantic-cream">
                                        All
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CTA */}
                        <a
                            href="https://wa.me/919850821737?text=Hi, I would like to request a free quote for custom digitizing."
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button
                                size="lg"
                                className="bg-romantic-secondary text-white hover:bg-romantic-orange hover:text-romantic-slate font-inter text-sm tracking-[0.1em] uppercase font-semibold px-12 py-6 h-auto shadow-xl hover:shadow-[0_0_40px_rgba(234,240,106,0.4)] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto"
                            >
                                Request Free Quote
                            </Button>
                        </a>

                        <p className="font-inter text-sm text-romantic-cream/60 mt-4">
                            No obligation • Free detailed quote • 100% satisfaction guarantee
                        </p>
                    </div>

                    {/* Right Side - Process Steps */}
                    <div className="space-y-6">
                        {processSteps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-romantic-orange/30 transition-all duration-300 group"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 bg-romantic-secondary rounded-lg flex items-center justify-center group-hover:bg-romantic-orange transition-colors">
                                            <Icon className="w-6 h-6 text-white group-hover:text-romantic-slate" />
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="font-inter text-xs text-romantic-orange font-semibold uppercase tracking-wider">
                                                    Step {index + 1}
                                                </span>
                                            </div>

                                            <h3 className="font-inter text-lg font-semibold text-romantic-cream mb-1">
                                                {step.title}
                                            </h3>

                                            <p className="font-inter text-sm text-romantic-cream/70">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
