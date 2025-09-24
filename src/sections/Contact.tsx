import React, { useEffect } from 'react';
import { Phone, Mail, Clock, MapPin, Instagram, Facebook } from 'lucide-react';

export const Contact: React.FC = () => {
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

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Location',
      details: ['Lane no 12, Oppo of Konark Nagar', 'Vimannagar', 'Pune - 411014'],
      action: 'Get Directions',
      href: 'https://maps.app.goo.gl/tt1zsGtmvCWGdr4YA?g_st=awb'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 73785 06600'],
      action: 'Call Us',
      href: 'tel:+917378506600'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['lespressoindia@gmail.com'],
      action: 'Send Email',
      href: 'mailto:lespressoindia@gmail.com'
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['10 AM - 11:30 PM', 'Everyday'],
      action: null
    }
  ];

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/lespresso.in?utm_source=qr&igsh=MWtraGRzb3UzbWhjaA==', label: 'Instagram' },
    { icon: Facebook, href: 'https://share.google/bRBqJqPnm9TSZzSwN', label: 'Facebook' },
    { icon: MapPin, href: 'https://maps.app.goo.gl/tt1zsGtmvCWGdr4YA?g_st=awb', label: 'Google Maps' }
  ];

  return (
    <section id="contact" className="py-20 bg-rich-black">
      <div className="max-w-container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-off-white mb-6">
            Get in Touch
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-8"></div>
          <p className="text-xl text-warm-grey leading-relaxed max-w-3xl mx-auto">
            We'd love to hear from you. Stop by for a chat, give us a call, or send us a message.
          </p>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactInfo.map((item, index) => (
            <div
              key={item.title}
              className="text-center space-y-4 fade-up"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="w-16 h-16 mx-auto border-2 border-gold rounded-full flex items-center justify-center">
                <item.icon className="w-8 h-8 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-off-white">
                {item.title}
              </h3>
              <div className="space-y-1">
                {item.details.map((detail, idx) => (
                  <p key={idx} className="text-warm-grey text-sm">
                    {detail}
                  </p>
                ))}
              </div>
              {item.action && item.href && (
                <a
                  href={item.href}
                  className="inline-block text-gold hover:text-gold/80 transition-colors duration-200 text-sm font-medium"
                >
                  {item.action}
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="text-center fade-up" style={{ animationDelay: '0.6s' }}>
          <h3 className="text-2xl font-serif font-semibold text-off-white mb-6">Follow Our Journey</h3>
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gold/30 rounded-full hover:bg-gold hover:text-charcoal hover:border-gold transition-all duration-200 group"
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};