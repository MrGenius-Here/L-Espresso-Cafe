import React, { useEffect } from 'react';
import { Coffee, Award, Clock, Users } from 'lucide-react';

export const Hero: React.FC = () => {
  useEffect(() => {
    // Intersection Observer for animations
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

  const highlights = [
    { icon: Coffee, title: 'Single-Origin Beans', desc: 'Ethically sourced from small farms' },
    { icon: Award, title: 'Cheesecakes & Croissants', desc: 'Baked fresh daily in-house' },
    { icon: Clock, title: 'Brewed to Precision', desc: 'Each cup is a work of art' },
    { icon: Users, title: 'Quiet Corners', desc: 'Perfect spaces for reflection' },
  ];

  return (
    <section id="home" className="relative">
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden grain-texture">
        {/* Background Image with Parallax */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/1233414/pexels-photo-1233414.jpeg?auto=compress&cs=tinysrgb&w=1200')",
            transform: 'scale(1.05) translateY(var(--parallax-offset, 0px))',
          }}
        >
          <div className="absolute inset-0 bg-charcoal/60"></div>
        </div>

        {/* Floating Gold Lines */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-10 w-32 h-0.5 bg-gold opacity-60 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-10 w-24 h-0.5 bg-gold opacity-40" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6 lg:px-8">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-off-white mb-6 animate-fade-up">
            Coffee, Curated.
          </h1>
          <p className="text-xl md:text-2xl text-warm-grey mb-12 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <span className="text-off-white font-medium drop-shadow-lg">Small-batch roasts, artisan bakes, and a space made for slow moments.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <a
              href="#menu"
              className="px-8 py-4 bg-gold text-charcoal font-semibold rounded hover:bg-gold/90 hover:shadow-lg hover:shadow-gold/20 hover:-translate-y-1 transition-all duration-300 scroll-smooth"
            >
              View Menu
            </a>
            <a
              href="#about"
              className="px-8 py-4 border-2 border-gold text-gold font-semibold rounded hover:bg-gold hover:text-charcoal hover:-translate-y-1 transition-all duration-300 scroll-smooth"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>

      {/* Highlights Strip */}
      <div className="py-20 bg-rich-black">
        <div className="max-w-container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="text-center space-y-4 fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto border-2 border-gold rounded-full flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif font-semibold text-off-white">
                  {item.title}
                </h3>
                <p className="text-warm-grey text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};