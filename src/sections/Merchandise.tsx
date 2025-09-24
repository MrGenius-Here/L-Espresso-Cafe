import React, { useEffect } from 'react';
import { ShoppingBag, Heart } from 'lucide-react';

export const Merchandise: React.FC = () => {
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

  const merchItems = [
    {
      id: 1,
      name: 'Signature Coffee Tumbler',
      description: 'Premium merchandise crafted with the same attention to detail as our coffee.',
      image: '/assets/merch-tumbler.jpg'
    },
    {
      id: 2,
      name: 'Lifestyle Essentials',
      description: 'Bring the L\' Espresso experience home with our curated lifestyle products.',
      image: '/assets/merch-lifestyle.jpg'
    },
    {
      id: 3,
      name: 'Premium Cappuccino Cup',
      description: 'Exclusive L\' Espresso branded items that reflect our commitment to quality and style.',
      image: '/assets/merch-cup.jpg'
    }
  ];

  return (
    <section id="merchandise" className="py-20 bg-charcoal">
      <div className="max-w-container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-off-white mb-6">
            Our Merchandise
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-8"></div>
          <p className="text-xl text-warm-grey leading-relaxed max-w-3xl mx-auto">
            Extend the L'Espresso philosophy beyond our café with our carefully curated collection of lifestyle essentials and coffee accessories.
          </p>
        </div>

        {/* Merchandise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {merchItems.map((item, index) => (
            <div
              key={item.id}
              className="group bg-rich-black rounded-lg overflow-hidden border border-charcoal hover:border-gold hover:shadow-lg hover:shadow-gold/10 transition-all duration-300 hover:scale-[1.02] fade-up"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-serif font-semibold text-off-white group-hover:text-gold transition-colors duration-200">
                  {item.name}
                </h3>
                <p className="text-warm-grey leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Coming Soon Notice */}
        <div className="text-center fade-up" style={{ animationDelay: '0.4s' }}>
          <div className="bg-rich-black rounded-lg p-8 border border-gold/30 max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Heart className="w-8 h-8 text-gold mr-3" />
              <ShoppingBag className="w-8 h-8 text-gold" />
            </div>
            <h3 className="text-2xl font-serif font-semibold text-off-white mb-4">
              More Coming Soon
            </h3>
            <p className="text-warm-grey leading-relaxed">
              We're constantly expanding our merchandise collection. Stay tuned for more unique items that bring the L'Espresso experience to your everyday life.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};