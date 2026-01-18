import React, { useState, useEffect } from 'react';
import { Search, Menu, X, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LoginModal } from '@/components/landing/LoginModal';
import { downloadDatabase } from '@/utils/database';

export const PremiumHeader = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [loginOpen, setLoginOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // Simple hash-based search simulation or redirect
        window.location.hash = `#${searchQuery}`;
        setSearchOpen(false);
    };

    // Secret Admin Shortcut: Ctrl + Shift + D to download users
    useEffect(() => {
        const handleKeys = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'D') {
                downloadDatabase('users');
                downloadDatabase('newsletter');
            }
        };
        window.addEventListener('keydown', handleKeys);
        return () => window.removeEventListener('keydown', handleKeys);
    }, []);

    const navLinks = [
        { label: 'COLLECTION', href: '#collection' },
        { label: 'PREMIUM', href: '#premium' },
        { label: 'CATEGORIES', href: '#categories' },
        { label: 'CONTACT', href: '#contact' },
    ];

    return (
        <>
            <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />

            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? 'bg-romantic-cream/80 backdrop-blur-md shadow-sm shadow-romantic-burgundy/5 border-b border-romantic-burgundy/5'
                    : 'bg-transparent'
                    }`}
            >
                <div className="container mx-auto px-8 py-6">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <a
                            href="#"
                            className="relative z-50 flex items-center gap-2 group"
                        >
                            {/* Replaced text with Logo option - Fallback to Stylized Text if no image */}
                            <div className="flex flex-col">
                                <span className={`font-playfair text-xl font-bold tracking-wider ${isScrolled ? 'text-romantic-burgundy' : 'text-romantic-burgundy'}`}>
                                    SAMARTH
                                </span>
                                <span className={`font-inter text-[0.6rem] tracking-[0.3em] uppercase ${isScrolled ? 'text-romantic-secondary' : 'text-romantic-secondary'}`}>
                                    Embroidery
                                </span>
                            </div>
                        </a>

                        {/* Search Overlay */}
                        {searchOpen && (
                            <div className="absolute top-full left-0 right-0 bg-white shadow-lg p-4 animate-in slide-in-from-top duration-200 border-t border-gray-100">
                                <form onSubmit={handleSearch} className="container mx-auto flex gap-2">
                                    <input
                                        autoFocus
                                        type="text"
                                        placeholder="Search designs (e.g., Saree, Neck, Dress)..."
                                        className="flex-1 p-2 bg-gray-50 rounded-md border border-gray-200 focus:outline-none focus:border-romantic-burgundy"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    <Button type="submit" size="sm" className="bg-romantic-burgundy text-white">
                                        Search
                                    </Button>
                                    <Button type="button" variant="ghost" size="sm" onClick={() => setSearchOpen(false)}>
                                        <X className="w-4 h-4" />
                                    </Button>
                                </form>
                            </div>
                        )}

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center space-x-10">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className={`font-inter text-xs tracking-[0.15em] font-medium uppercase transition-colors relative group ${isScrolled ? 'text-romantic-burgundy hover:text-romantic-secondary' : 'text-romantic-burgundy hover:text-romantic-secondary'
                                        }`}
                                >
                                    {link.label}
                                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-romantic-secondary transition-all duration-300 group-hover:w-full" />
                                </a>
                            ))}
                        </nav>

                        {/* Right Actions */}
                        <div className="hidden lg:flex items-center space-x-6">
                            <button
                                onClick={() => setSearchOpen(!searchOpen)}
                                className={`transition-colors ${isScrolled ? 'text-romantic-burgundy hover:text-romantic-secondary' : 'text-romantic-burgundy hover:text-romantic-secondary'}`}
                                aria-label="Search"
                            >
                                <Search className="w-5 h-5" />
                            </button>

                            <button
                                onClick={() => setLoginOpen(true)}
                                className={`transition-colors ${isScrolled ? 'text-romantic-burgundy hover:text-romantic-secondary' : 'text-romantic-burgundy hover:text-romantic-secondary'}`}
                                aria-label="Account"
                            >
                                <User className="w-5 h-5" />
                            </button>

                            <Button
                                onClick={() => setLoginOpen(true)}
                                variant="outline"
                                className="bg-romantic-burgundy text-white hover:bg-romantic-secondary border-none font-inter text-xs tracking-[0.1em] uppercase font-semibold px-6 py-2 h-auto shadow-md"
                            >
                                LOGIN
                            </Button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden text-romantic-burgundy"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden mt-6 pb-6 border-t border-romantic-burgundy/10 pt-6 space-y-4 animate-in slide-in-from-top bg-romantic-cream/95 backdrop-blur-xl rounded-b-2xl p-4 shadow-xl">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="block font-inter text-sm tracking-[0.15em] font-medium text-romantic-burgundy hover:text-romantic-secondary uppercase transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}

                            <div className="pt-4 space-y-3">
                                <Button
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        setLoginOpen(true);
                                    }}
                                    className="w-full bg-romantic-burgundy text-white hover:bg-romantic-secondary font-inter text-xs tracking-[0.1em] uppercase font-semibold border-none"
                                >
                                    LOGIN
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </header>
        </>
    );
};
