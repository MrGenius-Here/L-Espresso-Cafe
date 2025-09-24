import React, { useEffect } from 'react';
import { Coffee, Heart, Users } from 'lucide-react';

export const About: React.FC = () => {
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

  const founders = [
    {
      name: 'Mr. Akash Pawar',
      role: 'Co- Founder, MBA & LLB.',
      image: '/assets/akash-pawar.jpg'
    },
    {
      name: 'Mr. Sarvodnya Ghule',
      role: 'Co-Founder, Microbiologist & MBA.',
      image: '/assets/partner.png'
    }
  ];

  const values = [
    {
      icon: Coffee,
      title: 'Sourcing',
      description: 'Direct relationships with farmers who share our commitment to quality and sustainability. Every bean has a story, and we honor that journey from farm to cup.'
    },
    {
      icon: Heart,
      title: 'Craft',
      description: 'Obsessive attention to every variable – water temperature, grind size, extraction time. We treat each brew as an opportunity to create something exceptional.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'More than a café, we\'re a gathering place for curious minds and warm conversations. We believe the best ideas emerge over perfectly crafted coffee.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-charcoal">
      <div className="max-w-container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20 fade-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-off-white mb-6">
            Our Story
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-8"></div>
          <p className="text-xl text-warm-grey leading-relaxed max-w-3xl mx-auto">
            What began as a shared dream between two coffee obsessives has grown into a space where craft meets community, and every cup carries intention.
          </p>
        </div>

        {/* Brand Narrative */}
        {/* Main Content - Text Left, Founders Right */}
        <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-16 items-start mb-20">
          {/* Left Side - Brand Story */}
          <div className="space-y-8 fade-up" style={{ animationDelay: '0.2s' }}>
            <div>
              <h3 className="text-3xl font-serif font-bold text-off-white mb-6">
                The L' Espresso Way
              </h3>
              <div className="w-16 h-0.5 bg-gold mb-8"></div>
            </div>
            
            <p className="text-2xl font-serif text-off-white leading-relaxed">
              L'Espresso began with a simple promise:<br />
              To serve coffee worth talking about.
            </p>
            
            <p className="text-lg text-warm-grey leading-relaxed">
              In our early days, we focused solely on coffee—brewing each cup with precision, passion, and respect for Italian coffee standards.
            </p>
            
            <p className="text-lg text-warm-grey leading-relaxed">
              The response was extraordinary. Our guests returned day after day, forming a loyal community deeply connected with the brand. This love inspired us to expand our craft. From coffee, we moved into in-house cheesecakes and croissants, pairing our brews with indulgent creations made with the same dedication to quality.
            </p>
            
            <p className="text-lg text-warm-grey leading-relaxed">
              Today, L'Espresso has grown beyond the café. We now offer specialty-grade coffee beans, along with signature Arabica and Robusta blends designed for those who seek strength, flavour, and authenticity in every cup. To bring the experience home, we also craft coffee cups and lifestyle essentials, extending the L'Espresso philosophy beyond our space.
            </p>
            
            {/* Pull Quote */}
            <div className="border-l-4 border-gold pl-8 py-6 my-8">
              <blockquote className="text-xl font-serif text-gold italic leading-relaxed">
                "Through it all, our values remain unchanged—sustainability, creativity, and community are at the heart of everything we do. Because for us, coffee is not a product. It is a ritual, a culture, and above all, a connection."
              </blockquote>
            </div>
          </div>

          {/* Right Side - Founders Images */}
          <div className="space-y-12 fade-up" style={{ animationDelay: '0.4s' }}>
            {founders.map((founder, index) => (
              <div
                key={founder.name}
                className="group fade-up"
                style={{ animationDelay: `${0.5 + index * 0.2}s` }}
              >
                <div className="text-center">
                  <div className="bg-rich-black rounded-lg overflow-hidden border border-charcoal hover:border-gold hover:shadow-lg hover:shadow-gold/10 transition-all duration-300 hover:scale-[1.02] mb-6 aspect-[1/1.5] w-48 mx-auto">
                      <img
                        src={founder.image}
                        alt={founder.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>
                  <h4 className="text-2xl font-serif font-semibold text-off-white group-hover:text-gold transition-colors duration-200 mb-2">
                    {founder.name}
                  </h4>
                  <p className="text-gold font-medium">
                    {founder.role}
                  </p>
                </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="fade-up" style={{ animationDelay: '0.6s' }}>
          <div className="text-center mb-16">
            <h3 className="text-3xl font-serif font-bold text-off-white mb-4">
              Our Values
            </h3>
            <div className="w-16 h-0.5 bg-gold mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="text-center space-y-6 fade-up"
                style={{ animationDelay: `${0.7 + index * 0.15}s` }}
              >
                <div className="w-20 h-20 mx-auto border-2 border-gold rounded-full flex items-center justify-center">
                  <value.icon className="w-10 h-10 text-gold" strokeWidth={1.5} />
                </div>
                <h4 className="text-2xl font-serif font-semibold text-off-white mb-4">
                  {value.title}
                </h4>
                <p className="text-warm-grey leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
