import React, { useEffect } from 'react';
import { ExternalLink } from 'lucide-react';

export const Menu: React.FC = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-up');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const featuredItems = [
    {
      id: 1,
      name: 'High Caffeine Espresso',
      description: 'A high-quality blend of Arabica and Robusta, brewed into bold, intense, and full-bodied shots — crafted for strong coffee lovers.',
      image: '/assets/espresso.jpg'
    },
    {
      id: 2,
      name: 'Artisanal Cold Brew',
      description: 'Smooth, refreshing, and slow-brewed to perfection with single origin speciality Grade coffee.',
      image: '/assets/cold-brew.jpg'
    },
    {
      id: 3,
      name: 'In-house Cheesecake & Croissant',
      description: 'Freshly baked indulgences — rich, creamy cheesecake and buttery croissants, perfect to pair with your coffee.',
      image: '/assets/cheesecake.jpg'
    },
    {
      id: 4,
      name: 'Specialty Grade Coffee (Multiple Estates)',
      description: 'Exclusively 100% Arabica beans, carefully sourced from premium estates, offering unique flavour\'s for true coffee enthusiasts.',
      image: '/assets/specialty-coffee.jpg'
    },
  ];

  return (
    <section id="menu" className="py-20 bg-rich-black">
      <div className="max-w-container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-off-white mb-6">
            Menu Highlights
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-8"></div>
          <p className="text-xl text-warm-grey leading-relaxed max-w-3xl mx-auto">
            Our carefully curated selection of signature drinks and artisan treats, crafted with intention and served with care.
          </p>
        </div>

        {/* Featured Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {featuredItems.map((item, index) => (
            <div
              key={item.id}
              className="group bg-charcoal rounded-lg overflow-hidden border border-charcoal hover:border-gold hover:shadow-lg hover:shadow-gold/10 transition-all duration-300 hover:scale-[1.02] fade-up"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-serif font-semibold text-off-white group-hover:text-gold transition-colors duration-200">
                  {item.name}
                </h3>
                <p className="text-warm-grey text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Full Menu CTA */}
        <div className="text-center fade-up" style={{ animationDelay: '0.6s' }}>
          <div className="space-y-6">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-charcoal font-semibold rounded hover:bg-gold/90 hover:shadow-lg hover:shadow-gold/20 hover:-translate-y-1 transition-all duration-300"
            >
              View Full Menu
              <ExternalLink size={18} />
            </a>
            <p className="text-warm-grey text-sm">
              Seasonal items change often. Please ask your barista about today's special offerings.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};