import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-muted to-background border-t border-border">
      <div className="container-elegant section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <h3 className="text-2xl font-playfair font-bold text-gradient">
                Samarth Embroidery
              </h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Crafting beauty through threads since 2010. Each piece tells a story of traditional craftsmanship and contemporary elegance.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm" className="hover-lift">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="hover-lift">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="hover-lift">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-playfair font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-muted-foreground hover:text-primary transition-colors">Home</a></li>
              <li><a href="#products" className="text-muted-foreground hover:text-primary transition-colors">All Products</a></li>
              <li><a href="#categories" className="text-muted-foreground hover:text-primary transition-colors">Categories</a></li>
              <li><a href="#custom" className="text-muted-foreground hover:text-primary transition-colors">Custom Orders</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="font-playfair font-semibold text-lg">Shop Categories</h4>
            <ul className="space-y-2">
              <li><a href="#sarees" className="text-muted-foreground hover:text-primary transition-colors">Embroidered Sarees</a></li>
              <li><a href="#shirts" className="text-muted-foreground hover:text-primary transition-colors">Designer Shirts</a></li>
              <li><a href="#dresses" className="text-muted-foreground hover:text-primary transition-colors">Elegant Dresses</a></li>
              <li><a href="#jackets" className="text-muted-foreground hover:text-primary transition-colors">Premium Jackets</a></li>
              <li><a href="#t-shirts" className="text-muted-foreground hover:text-primary transition-colors">Casual T-Shirts</a></li>
              <li><a href="#pants" className="text-muted-foreground hover:text-primary transition-colors">Palazzo Pants</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-playfair font-semibold text-lg">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">123 Craft Street, Artisan District, Mumbai 400001</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">7272905785 / 830600983</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">hello@samarthembroidery.com</span>
              </div>
            </div>
            <div className="pt-4">
              <h5 className="font-medium mb-2">Customer Support</h5>
              <p className="text-sm text-muted-foreground">
                Mon - Sat: 10:00 AM - 7:00 PM<br />
                Sunday: 11:00 AM - 5:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
            <p className="text-muted-foreground text-sm">
              © 2024 Samarth Embroidery. All rights reserved.
            </p>
            <div className="flex space-x-4 text-sm">
              <a href="#privacy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#terms" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
              <a href="#returns" className="text-muted-foreground hover:text-primary transition-colors">Returns & Exchanges</a>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            <span>for artisan craftsmanship</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;