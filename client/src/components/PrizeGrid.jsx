import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Gem, Coffee, ChefHat, Wind, Home } from 'lucide-react';

const prizes = [
  {
    id: 1,
    categoryKey: "grand_prix",
    title: "Collection Signature",
    icon: <Gem className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    categoryKey: "kitchen",
    title: "Machine Expresso Pro",
    icon: <Coffee className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1510972527921-ce0420f910e7?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    categoryKey: "kitchen",
    title: "Robot Pâtissier Elite",
    icon: <ChefHat className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 4,
    categoryKey: "home",
    title: "Purificateur d'Air Pure",
    icon: <Wind className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 5,
    categoryKey: "home",
    title: "Aspirateur Robot IQ",
    icon: <Home className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1518133835878-5a93cc3f89e5?auto=format&fit=crop&q=80&w=400"
  }
];

const categories = ["all", "grand_prix", "kitchen", "home"];

const PrizeGrid = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredPrizes = activeCategory === "all" 
    ? prizes 
    : prizes.filter(p => p.categoryKey === activeCategory);

  return (
    <section id="prizes" className="py-32 bg-black text-white overflow-hidden border-y border-zinc-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase">
              {t('prizes.title_start')} <span className="text-zinc-500">{t('prizes.title_highlight')}</span>
            </h2>
            <p className="text-zinc-500 font-light max-w-sm">
              {t('prizes.subtitle')}
            </p>
          </div>

          {/* Minimalist Tab Switcher */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-11 px-5 py-3 border text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                  activeCategory === cat 
                    ? "bg-white text-black border-white" 
                    : "bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-500"
                }`}
              >
                {t(`prizes.categories.${cat}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Swipeable Carousel */}
      <div className="relative group">
        <div 
          className="flex overflow-x-auto snap-x snap-mandatory gap-0 px-[10vw] no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style dangerouslySetInnerHTML={{ __html: `
            .no-scrollbar::-webkit-scrollbar { display: none; }
          `}} />

          {filteredPrizes.map((prize) => (
            <div 
              key={prize.id} 
              className="flex-shrink-0 w-[85vw] md:w-[450px] snap-center border-r border-zinc-900 group/item first:border-l"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-950">
                <img 
                  src={prize.image} 
                  alt={prize.title} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale opacity-40 group-hover/item:grayscale-0 group-hover/item:opacity-100 group-hover/item:scale-105 transition-all duration-700"
                />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 p-12 flex flex-col justify-between z-10">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500 bg-black/40 backdrop-blur-sm px-3 py-1">
                      {t(`prizes.categories.${prize.categoryKey}`)}
                    </span>
                    <div className="text-white opacity-0 group-hover/item:opacity-100 transition-opacity">
                      {prize.icon}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight uppercase leading-tight">
                      {prize.title}
                    </h3>
                    <div className="w-8 h-[2px] bg-white transform origin-left scale-x-0 group-hover/item:scale-x-100 transition-transform duration-500"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="flex-shrink-0 w-[10vw]"></div>
        </div>

        <div className="mt-6 flex md:hidden items-center justify-center gap-3 px-6 text-zinc-400">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
            {t('prizes.swipe_hint', 'Faites glisser')}
          </span>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-6 bg-amber-300/60"></div>
            <div className="h-1.5 w-2 bg-zinc-700"></div>
            <div className="h-1.5 w-2 bg-zinc-700"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrizeGrid;
