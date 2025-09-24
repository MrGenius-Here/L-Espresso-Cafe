import React, { useState } from 'react';
import { Instagram, Facebook, MapPin, Coffee } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  const footerLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'Our Story' },
    { href: '#menu', label: 'Menu' },
    { href: '#blog', label: 'Blog' },
    { href: '#contact', label: 'Get in Touch' },
  ];

  return (
    <footer className="bg-rich-black border-t border-gold/20 mt-20">
      <div className="max-w-container mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Brand */}
          <div className="space-y-4">
            <a href="#home" className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-200 scroll-smooth">
              <img 
                src="/assets/logo.png" 
                alt="L' Espresso Logo" 
                className="h-10 w-10 object-contain"
              />
              <span className="text-2xl font-serif font-bold text-gold">L' Espresso</span>
            </a>
            <p className="text-warm-grey text-sm leading-relaxed">
              Small-batch roasts, artisan bakes, and a space made for slow moments.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/lespresso.in?utm_source=qr&igsh=MWtraGRzb3UzbWhjaA=="
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-gold/30 rounded-full hover:bg-gold hover:text-charcoal transition-all duration-200"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://share.google/bRBqJqPnm9TSZzSwN"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-gold/30 rounded-full hover:bg-gold hover:text-charcoal transition-all duration-200"
                aria-label="Follow us on Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://maps.app.goo.gl/tt1zsGtmvCWGdr4YA?g_st=awb"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-gold/30 rounded-full hover:bg-gold hover:text-charcoal transition-all duration-200"
                aria-label="Find us on Google Maps"
              >
                <MapPin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-serif font-semibold text-gold">Quick Links</h3>
            <nav className="space-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-warm-grey hover:text-gold transition-colors duration-200 scroll-smooth"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-lg font-serif font-semibold text-gold">Visit Us</h3>
            <div className="space-y-2 text-warm-grey text-sm">
              <p>Lane no 12, Oppo of Konark Nagar</p>
              <p>Vimannagar</p>
              <p>Pune - 411014</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gold/20 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <p className="text-warm-grey text-sm">
            © {new Date().getFullYear()} L' Espresso
          </p>
          <p className="text-warm-grey text-sm font-serif italic">
            Crafted with patience.
          </p>
        </div>
      </div>
    </footer>
  );
};