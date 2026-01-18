import { useState } from 'react';
import { ChevronRight, Sparkles, Award, Palette, Feather, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ProductCard from './ProductCard';
import { useProducts } from '@/hooks/useProducts';
import { useWishlist } from '@/hooks/useWishlist';
import { categories } from '@/data/products';
import heroImage from '@/assets/hero-embroidery.jpg';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { MagneticButton } from '@/components/ui/MagneticButton';

import { GalleryModal } from '@/components/GalleryModal';

const HomePage = () => {
  const { products, loading } = useProducts();
  const { wishlist, toggleWishlist } = useWishlist();
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');

  const featuredProducts = products.filter(p => p.featured);
  const bestSellers = products.filter(p => p.best_seller);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Curating collection...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent"></div>
        </div>

        <div className="relative z-10 container-elegant text-center lg:text-left">
          <div className="max-w-2xl mx-auto lg:mx-0">
            <ScrollReveal direction="down" delay={0.2}>
              <Badge className="mb-6 bg-gold/20 text-gold-dark border-gold/30 tracking-widest uppercase text-xs">
                ✨ Bespoke Indian Craftsmanship
              </Badge>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <h1 className="text-5xl lg:text-7xl font-playfair font-bold mb-6 leading-tight">
                <span className="text-gradient">Samarth</span>
                <br />
                <span className="text-foreground">Embroidery</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.6}>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed font-light">
                We provide all types of embroidery designs. Experience the art of perfection.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.8} direction="up">
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <MagneticButton
                  className="btn-hero text-lg px-8 py-4"
                  onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Gallery
                  <ChevronRight className="ml-2 h-5 w-5" />
                </MagneticButton>
                <MagneticButton
                  variant="outline"
                  className="btn-outline-elegant text-lg px-8 py-4"
                  onClick={() => window.open('https://wa.me/919850821737?text=Hello,%20I%20would%20like%20to%20inquire%20about%20your%20services.', '_blank')}
                >
                  Contact
                  <Sparkles className="ml-2 h-5 w-5" />
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-elegant">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-playfair font-bold mb-4 text-foreground">
              Our Services
            </h2>
            <p className="text-muted-foreground">Expert craftsmanship in every detail</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <ScrollReveal delay={0.1} className="w-full">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center mx-auto hover-lift transition-all">
                  <Award className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-playfair font-semibold text-lg">Blouse Embroidery</h3>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="w-full">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary-light rounded-2xl flex items-center justify-center mx-auto hover-lift transition-all">
                  <Palette className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h3 className="font-playfair font-semibold text-lg">Saree Embroidery</h3>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3} className="w-full">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent-light rounded-2xl flex items-center justify-center mx-auto hover-lift transition-all">
                  <Feather className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="font-playfair font-semibold text-lg">Dress & Fabric</h3>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4} className="w-full">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-gold to-gold-light rounded-2xl flex items-center justify-center mx-auto hover-lift transition-all">
                  <Star className="h-8 w-8 text-foreground" />
                </div>
                <h3 className="font-playfair font-semibold text-lg">Logo Embroidery</h3>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.5} className="w-full">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto hover-lift transition-all">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-playfair font-semibold text-lg">Custom Design</h3>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section id="products" className="section-padding">
        <div className="container-elegant">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 tracking-wider">
              Curated Masterpieces
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold mb-6 text-foreground">
              Heritage Collection
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-light">
              Explore our selected works of art, featuring intricate detailing and timeless traditional motifs reimagined for the contemporary era.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 0.1}>
                <ProductCard
                  product={product}
                  onToggleWishlist={toggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Categories / Collections */}
      <section id="categories" className="section-padding bg-gradient-to-br from-muted/50 to-background">
        <div className="container-elegant">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold mb-6 text-foreground">
              Explore Collections
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
              Browse our diverse portfolio by category.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
            {categories.map((category, index) => (
              <ScrollReveal key={category.id} delay={index * 0.05}>
                <div
                  className="card-elegant p-6 text-center hover-lift cursor-pointer group h-full flex flex-col items-center justify-center border-none bg-background/50"
                  onClick={() => {
                    setSelectedCategory(category.name);
                    setIsGalleryOpen(true);
                  }}
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-500 ease-out grayscale group-hover:grayscale-0">
                    {category.icon}
                  </div>
                  <h3 className="font-playfair font-semibold mb-2">{category.name}</h3>
                  <p className="text-xs text-muted-foreground tracking-widest uppercase">View Gallery</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <GalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        category={selectedCategory}
      />

      {/* Signature Collection (was Best Sellers) */}
      <section className="section-padding">
        <div className="container-elegant">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gold/20 text-gold-dark border-gold/30 tracking-wider">
              Signature Collection
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold mb-6 text-foreground">
              Artist's Favorites
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {bestSellers.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 0.1}>
                <ProductCard
                  product={product}
                  onToggleWishlist={toggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / Updates - Rebranded */}
      <section className="section-padding bg-gradient-to-r from-card to-background border-t border-border">
        <div className="container-elegant text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-playfair font-bold mb-6 text-foreground">
              Studio Updates
            </h2>
            <p className="text-xl mb-8 text-muted-foreground font-light">
              Join our mailing list to receive updates on new art pieces and exhibit announcements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 rounded-lg bg-background border border-input focus:ring-1 focus:ring-primary focus:outline-none"
              />
              <Button className="btn-gold px-8 py-3">
                Join List
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;