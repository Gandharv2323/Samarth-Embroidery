import React, { useState } from 'react';
import { Search, PenTool, Palette, CheckCircle, Package, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LoginModal } from '@/components/landing/LoginModal';

export const BespokeServices = () => {
    const [loginOpen, setLoginOpen] = useState(false);

    const processSteps = [
        {
            icon: Search,
            title: 'DISCOVER',
            description: 'We understand your vision, goals, and creative direction through references and inspiration.',
        },
        {
            icon: PenTool,
            title: 'DEFINE',
            description: 'We establish the visual language, color palette, and structural approach.',
        },
        {
            icon: Palette,
            title: 'DESIGN',
            description: 'We craft refined visuals using modern tools and thoughtful aesthetics.',
        },
        {
            icon: CheckCircle,
            title: 'REFINE',
            description: 'We polish details, adjust elements, and ensure quality consistency.',
        },
        {
            icon: Package,
            title: 'DELIVER',
            description: 'You receive final, ready-to-use assets built for real-world use.',
        },
    ];

    return (
        <section id="bespoke-services" className="py-24 bg-romantic-slate relative overflow-hidden text-romantic-cream">
            <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
            </div>

            <div className="container mx-auto px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left Side - Content */}
                    <div className="sticky top-24">
                        <div className="inline-block px-4 py-1 rounded-full border border-romantic-orange/30 bg-romantic-orange/10 mb-6">
                            <span className="font-inter text-xs font-semibold tracking-[0.2em] text-romantic-orange uppercase">
                                Bespoke Creative Services
                            </span>
                        </div>

                        <h2 className="font-playfair text-4xl lg:text-5xl leading-tight mb-6">
                            Designed with intention. <br />
                            <span className="text-romantic-secondary italic">Crafted with precision.</span>
                        </h2>

                        <p className="font-inter text-lg text-romantic-cream/70 mb-8 leading-relaxed max-w-lg">
                            Every project we take on is treated as a unique creative story.
                            From concept to final delivery, we focus on quality, emotion, and detail —
                            ensuring results that feel premium, timeless, and on-brand.
                        </p>

                        {/* Metrics Grid */}
                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 mb-8 border border-white/10">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                                <div>
                                    <div className="font-inter text-xs text-romantic-cream/50 uppercase tracking-wider mb-2">
                                        Starting At
                                    </div>
                                    <div className="font-playfair text-3xl font-semibold text-romantic-orange">
                                        ₹499
                                    </div>
                                </div>
                                <div>
                                    <div className="font-inter text-xs text-romantic-cream/50 uppercase tracking-wider mb-2">
                                        Delivery Time
                                    </div>
                                    <div className="font-playfair text-3xl font-semibold text-white">
                                        48–72h
                                    </div>
                                </div>
                                <div>
                                    <div className="font-inter text-xs text-romantic-cream/50 uppercase tracking-wider mb-2">
                                        Compatibility
                                    </div>
                                    <div className="font-playfair text-xl font-medium text-white leading-tight mt-1">
                                        All Formats
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="flex flex-col gap-4">
                            <Button
                                size="lg"
                                onClick={() => setLoginOpen(true)}
                                className="bg-romantic-secondary text-white hover:bg-romantic-orange hover:text-romantic-slate font-inter text-sm tracking-[0.1em] uppercase font-semibold px-10 py-7 rounded-full shadow-xl hover:shadow-[0_0_30px_rgba(234,240,106,0.3)] transition-all duration-300 w-full sm:w-auto"
                            >
                                Start Your Project
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>

                            <p className="font-inter text-xs text-romantic-cream/40 flex items-center gap-2">
                                <CheckCircle className="w-3 h-3 text-romantic-orange" />
                                No commitment • Transparent pricing • Dedicated support
                            </p>
                        </div>
                    </div>

                    {/* Right Side - Process Steps */}
                    <div className="space-y-4 pt-4">
                        <h3 className="font-playfair text-2xl text-white mb-6 pl-2">Our Process</h3>

                        {processSteps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <div
                                    key={index}
                                    className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-romantic-orange/30 transition-all duration-300 hover:-translate-x-[-10px]"
                                >
                                    <div className="flex items-start gap-5">
                                        <div className="flex-shrink-0 w-12 h-12 bg-romantic-burgundy/50 rounded-full flex items-center justify-center border border-white/5 group-hover:border-romantic-orange/50 transition-colors">
                                            <Icon className="w-5 h-5 text-romantic-cream group-hover:text-romantic-orange transition-colors" />
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-1">
                                                <h4 className="font-inter text-sm font-bold text-romantic-orange uppercase tracking-wider">
                                                    {step.title}
                                                </h4>
                                            </div>
                                            <p className="font-inter text-sm text-romantic-cream/70 leading-relaxed group-hover:text-romantic-cream transition-colors">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Connector Line (except for last item) */}
                                    {index !== processSteps.length - 1 && (
                                        <div className="absolute left-[2.9rem] top-[4.5rem] bottom-[-1.5rem] w-[1px] bg-white/10 group-hover:bg-romantic-orange/20 transition-colors" />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
