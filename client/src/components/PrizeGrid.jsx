import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Gem, Coffee, ChefHat, Wind, Home, Tv } from 'lucide-react';
import { motion } from 'framer-motion';

const prizes = [
  {
    id: 1,
    categoryKey: "grand_prix",
    title: "Iphone 17 Pro Max",
    icon: <Gem className="w-6 h-6" />,
    image: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-17-pro-17-pro-max-hero.png"
  },
  {
    id: 2,
    categoryKey: "tv",
    title: "Crystal UHD Serie 7",
    icon: <Tv className="w-10 h-10" />,
    image: "https://images.samsung.com/is/image/samsung/p6pim/n_africa/ua50du7000uxmv/gallery/n-africa-crystal-uhd-du7000-501216-ua50du7000uxmv-541613501?$Q90_1248_936_F_PNG$"
  },
  {
    id: 3,
    categoryKey: "kitchen",
    title: "Refrigerators",
    icon: <Home className="w-6 h-6" />,
    image: "https://images.samsung.com/is/image/samsung/p6pim/n_africa/rt30a3100sa-ma/gallery/n-africa-top-mount-freezer-twin-cooling-461802-rt30a3100sa-ma-536814109?$Q90_1248_936_F_PNG$"
  },
  {
    id: 4,
    categoryKey: "home",
    title: "Lavante-séchante",
    icon: <Wind className="w-6 h-6" />,
    image: "https://images.samsung.com/is/image/samsung/p6pim/n_africa/wd21t6300gv-mf/gallery/n-africa-wd6000t-wd22t6500gvco-wd21t6300gv-mf-550322691?$Q90_1248_936_F_PNG$"
  },
  {
    id: 5,
    categoryKey: "home",
    title: "Climatiseur",
    icon: <Home className="w-6 h-6" />,
    image: "https://images.samsung.com/is/image/samsung/p6pim/n_africa/ar50f24c1rhnrc/gallery/n-africa-ar9500tar50f12c1uhnsa-543344-ar50f24c1rhnrc-546884186?$Q90_1248_936_F_PNG$"
  }
];

const categories = ["all", "grand_prix", "tv", "kitchen", "home"];

const PrizeGrid = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("all");
  const MotionDiv = motion.div;

  const normalizedActiveCategory = String(activeCategory || '').toLowerCase();
  const filteredPrizes = normalizedActiveCategory === "all"
    ? prizes
    : prizes.filter(p => String(p.categoryKey || '').toLowerCase() === normalizedActiveCategory);

  const listVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.09
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
  };

  return (
    <section id="prizes" className="relative py-24 bg-[#070A1A] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.14),_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(236,72,153,0.12),_transparent_55%)]" />

      <div className="container mx-auto px-6">
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              <span className="text-zinc-100">{t('prizes.title_start')}</span>{' '}
              <span className="bg-gradient-to-r from-orange-200 via-pink-200 to-violet-200 bg-clip-text text-transparent">
                {t('prizes.title_highlight')}
              </span>
            </h2>
            <p className="text-zinc-200/70 font-light max-w-sm">
              {t('prizes.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(String(cat || '').toLowerCase())}
                className={`min-h-11 rounded-2xl px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 border ${
                  normalizedActiveCategory === String(cat || '').toLowerCase()
                    ? "bg-white/15 text-white border-white/20 backdrop-blur-md shadow-lg shadow-pink-500/10" 
                    : "bg-white/5 text-zinc-200/70 border-white/10 backdrop-blur-md hover:bg-white/10"
                }`}
              >
                {t(`prizes.categories.${String(cat || '').toLowerCase()}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <MotionDiv className="relative z-10" variants={listVariants} initial="hidden" animate="show">
        <div
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-6 sm:px-[10vw] no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style dangerouslySetInnerHTML={{ __html: '.no-scrollbar::-webkit-scrollbar { display: none; }' }} />

          {filteredPrizes.map((prize) => (
            <MotionDiv
              key={prize.id}
              variants={cardVariants}
              whileHover={{ scale: 1.03, rotate: 0.6 }}
              whileTap={{ scale: 0.99 }}
              className="group flex-shrink-0 w-[82vw] sm:w-[70vw] md:w-[420px] snap-center"
            >
              <div className="h-[460px] sm:h-[500px] md:h-[520px]">
                <div className="h-full flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-xl shadow-black/40 hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300">
                  <div className="relative aspect-[4/3] bg-black/20 flex items-center justify-center">
                    <img
                      src={prize.image}
                      alt={prize.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain object-center p-5 grayscale-[20%] opacity-95 group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>

                  <div className="flex flex-col flex-1 p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <span className="rounded-full border border-white/15 bg-white/10 backdrop-blur-md px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-100">
                        {t(`prizes.categories.${String(prize.categoryKey || '').toLowerCase()}`)}
                      </span>
                      <div className="text-white/90">{prize.icon}</div>
                    </div>

                    <div className="mt-auto space-y-4">
                      <h3 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-zinc-50">
                        {prize.title}
                      </h3>
                      <div className="h-1 w-24 rounded-full bg-gradient-to-r from-orange-400 via-pink-500 to-violet-500 opacity-80" />
                    </div>
                  </div>
                </div>
              </div>
            </MotionDiv>
          ))}

          <div className="flex-shrink-0 w-8 sm:w-[10vw]" />
        </div>

        <div className="mt-6 flex md:hidden items-center justify-center gap-3 px-6 text-zinc-200/70">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
            {t('prizes.swipe_hint', 'Faites glisser')}
          </span>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-8 rounded-full bg-gradient-to-r from-orange-400 via-pink-500 to-violet-500" />
            <div className="h-1.5 w-2 rounded-full bg-white/10" />
            <div className="h-1.5 w-2 rounded-full bg-white/10" />
          </div>
        </div>
      </MotionDiv>
    </section>
  );
};

export default PrizeGrid;
