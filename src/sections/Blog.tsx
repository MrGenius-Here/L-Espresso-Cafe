import React, { useState, useEffect } from 'react';
import { Calendar, User, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

export const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedArticles, setExpandedArticles] = useState<number[]>([]);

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

  const categories = ['All', 'Stories', 'Coffee Culture', 'Brewing'];

  const articles = [
    {
      id: 1,
      title: '🤎 L\'Espresso Loyal Stories Where Coffee Meets Family.',
      content: `At L'Espresso, we always believed coffee is more than a drink, it's an emotion, a bond, a comfort. Over the years, our café has quietly witnessed stories that go beyond cups and tables. Stories of belonging, of friendship, of finding a family where one least expects it.

Here are a few that will forever stay close to our hearts:

☕ The Father & Daughter Tradition:
Every week, a father brings his little daughter to L'Espresso. She always insists on sharing a croissant & cookies while he sips his americano. Last month, she told us, "When I grow up, I'll bring Papa here, and I'll pay." That's when we realized, we aren't just serving coffee, we're helping build memories that last a lifetime.

☕ The Gentleman Who Found a Home Again:
There is an old gentleman, somewhere between 75 and 80, who visits L'Espresso almost every other day. Life hasn't been kind to him, his family left him behind, and he often feels forgotten. But when he steps into L'Espresso, he smiles. He says, "Here, I don't feel abandoned. I feel alive again."
For us, he isn't just a customer. He is family. His quiet presence reminds us that sometimes, a cup of coffee is all it takes to make someone feel seen, loved, and cared for.

☕ The Reunion That Brought Back College Days:
A group of Symbiosis graduates once decided to meet after years apart. They chose L'Espresso as their reunion spot. As they laughed, cried, and relived their college days, one of them whispered, "It feels like we're back in class, just older, with better coffee."
Now, whenever they return from across India and even abroad, they gather here again. For them, L'Espresso isn't just a café, it's the time machine that brings them back to the best days of their lives.

☕ The Staff Who Couldn't Stay Away:
Our café has always been built on warmth, not just coffee. Even after moving on, some of our old staff members still return. Not for work, but to meet the customers they once served daily. They tell us, "It's not a workplace anymore, it's home."
And when old faces reunite with regulars over a shared laugh and a familiar order, we realize L'Espresso is not a café you leave behind. It's a bond you carry with you, no matter where life takes you.

At L'Espresso, every corner has a memory, every cup carries a story, and every customer becomes family. These are not just loyal stories, they are love stories.`,
      category: 'Stories',
      author: 'L\'Espresso Team',
      date: '3 days ago',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: '💕 5 Reasons Why Coffee Dates Beat Dinner Dates',
      content: `When it comes to spending time with someone special, most people think of a fancy dinner. But let's be honest — nothing beats the charm of a coffee date. Whether it's the first meeting, catching up after years, or just a quiet moment together, coffee creates magic that dinner can't.

Here's why coffee dates will always have the upper hand:

1. Coffee Dates Are Easy and Relaxed:
No fancy reservations. No heavy menus. Just a cozy corner, two steaming cups, and conversation flowing as naturally as the coffee. That's the beauty of a café date — it's casual yet meaningful.

2. They're About Connection, Not Formality:
Dinner often feels structured — three courses, multiple forks, and sometimes awkward silences. Coffee dates, on the other hand, strip all that away. At L'Espresso, we've seen people laugh, share secrets, and open up over a single cappuccino.

3. More Affordable, More Memorable:
Who says romance needs to be expensive? A coffee date doesn't empty your wallet but fills your heart. And with our specialty cappuccinos, cold brews, and cheesecakes, you'll still feel it's an experience worth remembering.

4. Time Bends Around Coffee:
Dinner has a beginning and an end. But coffee? You can sip slow, order another round, and stay for hours. We've seen first dates turn into five-hour conversations at L'Espresso, Lane no 12, Oppo of Konark Nagar, Vimannagar, Pune - 411014. That's the magic of coffee — it lets time pause.

5. The Perfect Ambience for Love:
Warm lighting, the aroma of fresh brews, soft background chatter — cafés naturally spark closeness. Unlike loud restaurants, coffee dates create a safe space where two people can really see and hear each other.

💌 So, the next time you want to plan a date, skip the candlelight dinner. Instead, say:
"Let's meet for coffee at L'Espresso."

Because love doesn't need a table full of plates. Sometimes, all it needs is a cup filled with warmth.`,
      category: 'Coffee Culture',
      author: 'L\'Espresso Team',
      date: '11 days ago',
      readTime: '4 min read'
    },
    {
      id: 3,
      title: '☕ What is Cold Brew? Science, Craft, and the L\'Espresso Difference',
      content: `Cold brew isn't just chilled coffee. It's a slow, precise brewing method that highlights patience, craft, and respect for coffee at its purest. At L'Espresso, our cold brew represents the pinnacle of this craft — combining world-class beans, pure water, and meticulous technique.

🌱 The Science of Cold Brew:
Cold brew is prepared by steeping freshly ground coffee in cold, filtered water for 14–18 hours. Unlike iced coffee, which is brewed hot and cooled, cold brew never touches heat. This makes it:

Smoother & Less Acidic → gentler on the stomach.

Naturally Sweet → sugars dissolve slowly, balancing bitterness.

Flavor-Intense → reveals chocolate, nutty, fruity, or floral notes depending on the bean.

Every element — from grind size to steeping time — affects the final taste. And at L'Espresso, precision is everything.

🌍 The Beans: Single Estate Specialty Coffees:
Not all coffee is equal. We brew only with specialty-grade, single estate beans — each scoring above 80 points on the SCA scale.

What makes this special?
Single Estate → Beans come from one farm, ensuring traceability and unique terroir-driven flavors.
Variety of Estates → We don't stick to just one. Customers can choose between different farms and profiles — whether they love chocolatey richness, fruity brightness, or nutty smoothness.
Customer Experience → This variety allows everyone to discover their kind of cold brew.

It's not just a drink — it's a tasting journey.

💧 The Water: A Hidden Hero
Coffee is 98% water. Which is why we use only high-quality mineral water for our cold brews. The right water chemistry ensures clarity of flavor, balance of sweetness and acidity, and a cleaner mouthfeel.
This step alone raises our cold brew above ordinary café standards.

⚖ Precision in Every Batch:
Grind Size → Coarse enough for clarity, fine enough for strength.
Ratio Control → Brewed strong to ensure perfect balance when served over ice.
Time & Temperature → Monitored throughout, to extract sweetness without bitterness.

It's not just brewing. It's coffee science.

🧊 Why Our Cold Brew is Different

At L'Espresso, every cold brew you sip reflects:

Farm-level dedication → beans from estates that care.

Water purity → mineral-rich clarity in every cup.

Customer choice → multiple estates, multiple experiences, one perfect cold brew.

Whether you enjoy it black for purity, or with milk for creaminess, every cold brew at L'Espresso is an invitation to taste coffee the way it was meant to be.`,
      category: 'Brewing',
      author: 'L\'Espresso Team',
      date: '1 day ago',
      readTime: '8 min read'
    }
  ];

  const filteredArticles = activeCategory === 'All' 
    ? articles
    : articles.filter(article => article.category === activeCategory);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Stories': 'bg-pink-500/20 text-pink-400 border-pink-400/30',
      'Coffee Culture': 'bg-purple-500/20 text-purple-400 border-purple-400/30',
      'Brewing': 'bg-blue-500/20 text-blue-400 border-blue-400/30'
    };
    return colors[category] || 'bg-gold/20 text-gold border-gold/30';
  };

  const toggleArticle = (articleId: number) => {
    setExpandedArticles(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    );
  };

  return (
    <section id="blog" className="py-20 bg-charcoal">
      <div className="max-w-container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-off-white mb-6">
            Coffee Stories
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-8"></div>
          <p className="text-xl text-warm-grey leading-relaxed max-w-3xl mx-auto">
            Dive deeper into the world of coffee with our stories, insights, and experiences from L'Espresso.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 fade-up" style={{ animationDelay: '0.2s' }}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-gold text-charcoal shadow-lg'
                  : 'bg-transparent text-warm-grey border border-warm-grey/30 hover:border-gold hover:text-gold'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Articles */}
        <div className="space-y-16">
          {filteredArticles.map((article, index) => (
            <article
              key={article.id}
              className="bg-rich-black rounded-lg p-8 border border-charcoal hover:border-gold hover:shadow-lg hover:shadow-gold/10 transition-all duration-300 fade-up"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-3 py-1 text-xs rounded-full border ${getCategoryColor(article.category)}`}>
                    {article.category}
                  </span>
                </div>
                
                <button
                  onClick={() => toggleArticle(article.id)}
                  className="w-full text-left group"
                >
                  <h3 className="text-3xl font-serif font-bold text-off-white mb-6 group-hover:text-gold transition-colors duration-200 flex items-center justify-between">
                    <span>{article.title}</span>
                    {expandedArticles.includes(article.id) ? (
                      <ChevronUp className="w-8 h-8 text-gold flex-shrink-0 ml-4" />
                    ) : (
                      <ChevronDown className="w-8 h-8 text-gold flex-shrink-0 ml-4" />
                    )}
                  </h3>
                </button>
                
                {expandedArticles.includes(article.id) && (
                  <div className="prose prose-lg max-w-none animate-fade-up">
                    <div className="text-warm-grey leading-relaxed whitespace-pre-line">
                      {article.content}
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between text-sm text-warm-grey pt-6 border-t border-warm-grey/20">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{article.date}</span>
                    </div>
                  </div>
                  <span className="text-gold">{article.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12 fade-up" style={{ animationDelay: '0.9s' }}>
          <button className="inline-flex items-center gap-3 px-8 py-4 border-2 border-gold text-gold font-semibold rounded hover:bg-gold hover:text-charcoal hover:-translate-y-1 transition-all duration-300">
            View All Stories
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};