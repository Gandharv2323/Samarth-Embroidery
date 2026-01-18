import React, { useState } from 'react';
import { Instagram, Smartphone, MapPin, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { saveToDatabase } from '@/utils/database';
import { AdminDashboard } from '@/components/landing/AdminDashboard';

export const PremiumFooter = () => {
    const [email, setEmail] = useState('');


    const handleNewsletterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        saveToDatabase('newsletter', { email });
        alert('Thank you for subscribing! (Saved to simulated database)');
        setEmail('');
    };

    const quickLinks = [
        { label: 'Browse Designs', href: '#category-filter' },
        { label: 'Custom Orders', href: '#bespoke-services' },
        { label: 'Contact Us', href: '#contact' },
    ];

    const services = [
        'Blouse Embroidery',
        'Saree Embroidery',
        'Dress & Fabric Embroidery',
        'Logo Embroidery',
        'Custom Design Work'
    ];

    const socialLinks = [
        { icon: Instagram, href: 'https://www.instagram.com/samarth_embroidery/?utm_source=qr#', label: 'Instagram' },
    ];

    return (
        <footer id="contact" className="bg-romantic-darkGreen text-romantic-cream border-t border-romantic-cream/10">

            {/* Main Footer Content */}
            <div className="container mx-auto px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <a
                            href="#"
                            className="font-inter text-lg tracking-[0.15em] font-semibold uppercase mb-6 inline-block text-romantic-cream"
                        >
                            SAMARTH EMBROIDERY
                        </a>

                        <div className="font-inter text-sm text-romantic-cream/70 leading-relaxed mb-6 space-y-2">
                            <p>We provide all types of embroidery designs.</p>
                            <p>
                                <strong>Location:</strong><br />
                                Velu, Khed Shivapur, Pune
                            </p>
                            <p>
                                <strong>Contact:</strong><br />
                                7272905785 / 830600983
                            </p>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-4 mb-8">
                            {socialLinks.map((social, index) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={index}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 bg-white/10 hover:bg-romantic-secondary rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                                        aria-label={social.label}
                                    >
                                        <Icon className="w-5 h-5 text-romantic-cream" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-inter text-sm font-semibold uppercase tracking-wider mb-6 text-romantic-orange">
                            Our Services
                        </h3>
                        <ul className="space-y-3">
                            {services.map((service, index) => (
                                <li key={index} className="font-inter text-sm text-romantic-cream/70">
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-inter text-sm font-semibold uppercase tracking-wider mb-6 text-romantic-orange">
                            Quick Links
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="font-inter text-sm text-romantic-cream/70 hover:text-romantic-cream transition-colors inline-block relative group"
                                    >
                                        {link.label}
                                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-romantic-secondary transition-all duration-300 group-hover:w-full" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter / Interactive */}
                    <div>
                        <h3 className="font-inter text-sm font-semibold uppercase tracking-wider mb-6 text-romantic-orange">
                            Stay Updated
                        </h3>
                        <p className="font-inter text-sm text-romantic-cream/70 mb-4">
                            Get the latest design updates.
                        </p>
                        <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3">
                            <Input
                                type="email"
                                placeholder="Your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="bg-white/10 border-white/20 text-romantic-cream placeholder:text-romantic-cream/50 focus:border-romantic-secondary"
                            />
                            <Button
                                type="submit"
                                className="bg-romantic-secondary hover:bg-romantic-orange text-white hover:text-romantic-slate font-inter text-sm uppercase tracking-wider"
                            >
                                Subscribe
                            </Button>
                        </form>
                    </div>

                </div>
            </div>

            {/* Footer Bottom */}
            <div className="border-t border-romantic-cream/10 bg-romantic-slate">
                <div className="container mx-auto px-8 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        {/* Copyright */}
                        <p className="font-inter text-sm text-romantic-cream/60 text-center md:text-left">
                            © 2026 Samarth Embroidery. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};
