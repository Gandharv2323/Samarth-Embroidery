import React from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const HeroSection = () => {
    return (
        <section className="relative min-h-screen bg-romantic-cream flex items-center overflow-hidden">
            {/* Holographic/Glass Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-romantic-light via-romantic-orange to-romantic-secondary opacity-20 blur-[100px] rounded-full mix-blend-overlay" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-romantic-primary via-romantic-light to-transparent opacity-10 blur-[80px] rounded-full" />
                {/* Noise Texture for Y2K feel */}
                <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            </div>

            <div className="container mx-auto px-8 py-24 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 items-center">

                    {/* Left Side - Hero Image (Editorial Style) - Spans 5 cols */}
                    <div className="lg:col-span-5 relative order-2 lg:order-1">
                        <div className="relative aspect-[3/4] mx-auto lg:mx-0">
                            {/* Glassmorphism Frame */}
                            <div className="absolute inset-0 border border-romantic-burgundy/20 rounded-t-[10rem] rounded-b-2xl bg-white/10 backdrop-blur-sm z-0 pointer-events-none transform translate-x-4 translate-y-4" />

                            {/* Main Image */}
                            <div className="relative z-10 w-full h-full rounded-t-[10rem] rounded-b-2xl overflow-hidden shadow-2xl shadow-romantic-burgundy/10">
                                <img
                                    src="/hero-romantic.png"
                                    alt="Y2K Aesthetic Fashion Embroidery"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                                />
                                {/* Glossy Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-50 pointer-events-none" />
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -top-12 -left-12 opacity-50">
                                <Sparkles className="w-16 h-16 text-romantic-orange animate-pulse" />
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Content - Spans 7 cols */}
                    <div className="lg:col-span-7 text-center lg:text-left space-y-8 order-1 lg:order-2 lg:pl-12">
                        {/* Eyebrow Text */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-romantic-burgundy/30 bg-white/20 backdrop-blur-md">
                            <span className="w-2 h-2 rounded-full bg-romantic-burgundy animate-pulse" />
                            <span className="font-inter text-xs tracking-[0.2em] font-medium text-romantic-burgundy uppercase">
                                New Collection 2026
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="font-playfair text-6xl lg:text-8xl font-normal text-romantic-burgundy leading-[0.95] tracking-tight">
                            Samarth <br />
                            <span className="italic font-light text-romantic-secondary">Embroidery</span>
                        </h1>

                        {/* Subheading */}
                        <p className="font-inter text-lg text-romantic-burgundy/80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                            We provide all types of embroidery designs including Blouse, Saree, Dress & Fabric Embroidery, Logo Embroidery, and Custom Design Work.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start pt-4">
                            <a href="#featured">
                                <Button
                                    size="lg"
                                    className="bg-romantic-burgundy text-romantic-light hover:bg-romantic-secondary hover:text-white font-inter text-sm tracking-[0.15em] uppercase px-10 py-7 rounded-full shadow-lg shadow-romantic-burgundy/20 hover:shadow-romantic-secondary/30 transition-all duration-300"
                                >
                                    Explore Collection
                                </Button>
                            </a>
                            <a href="#categories" className="group flex items-center gap-2 text-romantic-burgundy font-medium tracking-wide hover:text-romantic-secondary transition-colors cursor-pointer">
                                <span className="border-b border-romantic-burgundy/50 group-hover:border-romantic-secondary pb-0.5">View Lookbook</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
