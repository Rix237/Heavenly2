import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

interface CarouselItem {
  id: number;
  image: string;
}

interface CarouselProps {
  items: CarouselItem[];
  title: string;
  subtitle: string;
  priority?: boolean;
}

const CAROUSEL_1_ITEMS: CarouselItem[] = [
  { id: 1, image: 'https://ik.imagekit.io/t0vanxkvk/ETA/IMG-20260723-WA0247.jpg?updatedAt=1788351107585' },
  { id: 2, image: 'https://ik.imagekit.io/t0vanxkvk/ETA/IMG-20260723-WA0252.jpg?updatedAt=1788351104122' },
  { id: 3, image: 'https://ik.imagekit.io/t0vanxkvk/ETA/photo_2026-09-02_14-10-19.jpg?updatedAt=1788351106958' },
  { id: 4, image: 'https://ik.imagekit.io/t0vanxkvk/ETA/photo_2026-09-02_15-40-15.jpg' },
  { id: 5, image: 'https://ik.imagekit.io/t0vanxkvk/ETA/photo_2026-09-02_14-10-14.jpg?updatedAt=1788351106931' },
  { id: 6, image: 'https://ik.imagekit.io/t0vanxkvk/ETA/IMG-20260723-WA0242.jpg?updatedAt=1788351107604' },
];

const CAROUSEL_2_ITEMS: CarouselItem[] = [
  { id: 21, image: 'https://ik.imagekit.io/t0vanxkvk/Chefferie/photo_2026-09-02_14-00-16.jpg?updatedAt=1788350791813' },
  { id: 22, image: 'https://ik.imagekit.io/t0vanxkvk/Chefferie/IMG-20260824-WA0048.jpg?updatedAt=1788350796634' },
  { id: 23, image: 'https://ik.imagekit.io/t0vanxkvk/Chefferie/photo_2026-09-02_14-00-22.jpg?updatedAt=1788350797169' },
  { id: 24, image: 'https://ik.imagekit.io/t0vanxkvk/Chefferie/IMG-20260824-WA0022.jpg?updatedAt=1788350800071' },
  { id: 25, image: 'https://ik.imagekit.io/t0vanxkvk/Chefferie/IMG-20260824-WA0064.jpg?updatedAt=1788350800183' },
  { id: 26, image: 'https://ik.imagekit.io/t0vanxkvk/Chefferie/IMG-20260824-WA0095.jpg?updatedAt=1788350800995' },
];

const CAROUSEL_SCHOOLS_ITEMS: CarouselItem[] = [
  { id: 41, image: 'https://ik.imagekit.io/t0vanxkvk/Schools/photo_2026-09-02_16-29-02.jpg?updatedAt=1788359402076' },
  { id: 42, image: 'https://ik.imagekit.io/t0vanxkvk/Schools/IMG-20260824-WA0030.jpg?updatedAt=1788359402802' },
  { id: 43, image: 'https://ik.imagekit.io/t0vanxkvk/Schools/photo_2026-09-02_16-28-41.jpg?updatedAt=1788359402912' },
  { id: 44, image: 'https://ik.imagekit.io/t0vanxkvk/Schools/photo_2026-09-02_16-29-06.jpg?updatedAt=1788359403174' },
  { id: 45, image: 'https://ik.imagekit.io/t0vanxkvk/Schools/IMG-20260824-WA0053.jpg?updatedAt=1788359403326' },
  { id: 46, image: 'https://ik.imagekit.io/t0vanxkvk/Schools/photo_2026-09-02_16-28-57.jpg?updatedAt=1788359403186' },
  { id: 47, image: 'https://ik.imagekit.io/t0vanxkvk/Schools/photo_2026-09-02_16-28-51.jpg?updatedAt=1788359403483' },
  { id: 48, image: 'https://ik.imagekit.io/t0vanxkvk/Schools/IMG-20260811-WA0042.jpg?updatedAt=1788359403415' },
];

const CAROUSEL_3_ITEMS: CarouselItem[] = [
  { id: 31, image: 'https://ik.imagekit.io/t0vanxkvk/Server/photo_2026-09-02_16-54-06.jpg?updatedAt=1788360864735' },
  { id: 32, image: 'https://ik.imagekit.io/t0vanxkvk/Server/gui-datacenter-summary.png?updatedAt=1788360055422' },
  { id: 33, image: 'https://ik.imagekit.io/t0vanxkvk/Server/photo_2026-09-02_16-40-27.jpg?updatedAt=1788360055893' },
  { id: 34, image: 'https://ik.imagekit.io/t0vanxkvk/Server/photo_2026-09-02_16-40-07.jpg?updatedAt=1788360056291' },
  { id: 35, image: 'https://ik.imagekit.io/t0vanxkvk/Server/photo_2026-09-02_16-40-18.jpg?updatedAt=1788360056538' },
  { id: 36, image: 'https://ik.imagekit.io/t0vanxkvk/Server/IMG-20260824-WA0043.jpg?updatedAt=1788360056799' },
];

const CAROUSEL_4_ITEMS: CarouselItem[] = [
  { id: 11, image: 'https://ik.imagekit.io/t0vanxkvk/Network/images.jpg?updatedAt=1788351453512' },
  { id: 12, image: 'https://ik.imagekit.io/t0vanxkvk/Network/photo_2026-09-02_14-16-11.jpg?updatedAt=1788351456862' },
  { id: 13, image: 'https://ik.imagekit.io/t0vanxkvk/Network/photo_2026-09-02_14-15-52.jpg?updatedAt=1788351457247' },
  { id: 14, image: 'https://ik.imagekit.io/t0vanxkvk/Network/photo_2026-09-02_14-15-47.jpg?updatedAt=1788351457834' },
  { id: 15, image: 'https://ik.imagekit.io/t0vanxkvk/Network/photo_2026-09-02_14-15-57.jpg?updatedAt=1788351458286' },
  { id: 16, image: 'https://ik.imagekit.io/t0vanxkvk/Network/photo_2026-09-02_14-16-07.jpg?updatedAt=1788351459900' },
];

const getOffset = (index: number, activeIndex: number, total: number) => {
  let diff = index - activeIndex;
  if (diff > 2) diff -= total;
  if (diff < -3) diff += total;
  return diff;
};

function CoverflowCarousel({ items, title, subtitle, priority = false }: CarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(0);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
        setIsPaused(true);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % items.length);
        setIsPaused(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [items.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    
    if (diff > 50) {
       setActiveIndex((prev) => (prev + 1) % items.length);
    } else if (diff < -50) {
       setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
    }
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
    setIsPaused(true);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
    setIsPaused(true);
  };

  return (
    <div 
      className="relative w-full h-[55vh] min-h-[380px] md:h-[70vh] md:min-h-[500px] flex items-center justify-center overflow-hidden bg-transparent select-none mb-4 md:mb-10"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/20 via-transparent to-dark-bg/40 pointer-events-none" />

      {/* 3D Carousel Track */}
      <div 
        className="relative z-10 w-full max-w-[280px] sm:max-w-[340px] md:max-w-[420px] lg:max-w-[500px] aspect-[3/4] mx-auto perspective-[1200px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {items.map((item, i) => {
          const offset = getOffset(i, activeIndex, items.length);
          const isActive = offset === 0;

          // Compute transform styles
          let x = "0%";
          let rotateY = 0;
          let scale = 1;
          let z = 100;
          let opacity = 1;
          let zIndex = 50;

          if (offset === 1) {
            x = "75%"; scale = 0.82; rotateY = -15; z = 0; opacity = 0.9; zIndex = 40;
          } else if (offset === -1) {
            x = "-75%"; scale = 0.82; rotateY = 15; z = 0; opacity = 0.9; zIndex = 40;
          } else if (offset === 2) {
            x = "135%"; scale = 0.65; rotateY = -25; z = -100; opacity = 0.75; zIndex = 30;
          } else if (offset === -2) {
            x = "-135%"; scale = 0.65; rotateY = 25; z = -100; opacity = 0.75; zIndex = 30;
          } else if (Math.abs(offset) >= 3) {
            x = offset > 0 ? "200%" : "-200%"; scale = 0.5; rotateY = offset > 0 ? -30 : 30; z = -200; opacity = 0; zIndex = 20;
          }

          return (
            <motion.div
              key={item.id}
              className={`absolute top-0 left-0 w-full h-full rounded-2xl overflow-hidden cursor-pointer bg-dark-panel shadow-[0_20px_50px_rgba(0,0,0,0.5)] ${isActive ? 'ring-1 ring-white/20' : ''}`}
              initial={false}
              animate={{ x, rotateY, scale, z, opacity, zIndex }}
              transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
              onClick={() => {
                if (!isActive) {
                  setActiveIndex(i);
                  setIsPaused(true);
                }
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Image */}
              <div className="absolute inset-0 w-full h-full bg-black">
                  <motion.img 
                    src={item.image} 
                    alt=""
                    loading="eager"
                    fetchPriority={priority ? "high" : "low"}
                    className="w-full h-full object-cover transition-transform duration-1000"
                    animate={{ scale: isActive ? 1.05 : 1 }}
                  />
                  {/* Subtle darkening for non-active cards */}
                  <motion.div 
                    className="absolute inset-0 bg-black"
                    animate={{ opacity: isActive ? 0.1 : 0.4 }}
                    transition={{ duration: 0.8 }}
                  />
              </div>
              
              {/* Overlay Text */}
              <motion.div 
                className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none"
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                transition={{ duration: 0.6, delay: isActive ? 0.2 : 0 }}
              >
                <h2 
                  className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-[#fff] uppercase tracking-wider mb-4 leading-snug" 
                  style={{ textShadow: "0 10px 30px rgba(0,0,0,0.8)" }}
                >
                  {title}
                </h2>
                <div className="w-12 h-1 bg-electric-cyan mb-4 rounded-full shadow-[0_0_10px_rgba(0,210,255,0.6)]" />
                <p 
                  className="text-sm md:text-base text-gray-200 font-medium" 
                  style={{ textShadow: "0 4px 15px rgba(0,0,0,0.8)" }}
                >
                  {subtitle}
                </p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Arrows */}
      <div className="absolute z-30 flex justify-between w-full max-w-7xl px-4 md:px-8 lg:px-12 top-1/2 -translate-y-1/2 pointer-events-none">
        <button 
          className="pointer-events-auto w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-[#fff] hover:bg-white/10 hover:scale-110 transition-all border border-white/10 shadow-lg"
          onClick={(e) => { e.stopPropagation(); handlePrev(); }}
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>
        <button 
          className="pointer-events-auto w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-[#fff] hover:bg-white/10 hover:scale-110 transition-all border border-white/10 shadow-lg"
          onClick={(e) => { e.stopPropagation(); handleNext(); }}
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      </div>
    </div>
  );
}

export default function CarouselSection() {
  const { t } = useTranslation();

  return (
    <section id="realisations" className="pt-10 md:pt-20 pb-10">
      {/* Global Section Title */}
      <div className="text-center mb-6 md:mb-16 relative z-20">
         <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white uppercase tracking-wider mb-4 leading-tight">
           {t('carousel.section_title')}
         </h2>
         <div className="w-24 h-1 bg-electric-cyan mx-auto rounded-full shadow-[0_0_10px_rgba(0,210,255,0.6)]" />
      </div>

      {/* First Carousel */}
      <CoverflowCarousel 
        items={CAROUSEL_1_ITEMS} 
        title={t('carousel.agri.title')} 
        subtitle={t('carousel.agri.subtitle')} 
        priority={true}
      />

      {/* Second Carousel */}
      <CoverflowCarousel 
        items={CAROUSEL_2_ITEMS} 
        title={t('carousel.palace.title')} 
        subtitle={t('carousel.palace.subtitle')} 
      />

      {/* Third Carousel (Schools) */}
      <CoverflowCarousel 
        items={CAROUSEL_SCHOOLS_ITEMS} 
        title={t('carousel.schools.title')} 
        subtitle={t('carousel.schools.subtitle')} 
      />

      {/* Fourth Carousel */}
      <CoverflowCarousel 
        items={CAROUSEL_3_ITEMS} 
        title={t('carousel.servers.title')} 
        subtitle={t('carousel.servers.subtitle')} 
      />

      {/* Fourth Carousel */}
      <CoverflowCarousel 
        items={CAROUSEL_4_ITEMS} 
        title={t('carousel.internet.title')} 
        subtitle={t('carousel.internet.subtitle')} 
      />

      <div className="text-center mt-20 mb-8 relative z-20">
         <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white uppercase tracking-wider">
           {t('carousel.more_text_1')} <span className="bg-gradient-to-r from-electric-blue to-electric-cyan text-transparent bg-clip-text">{t('carousel.more_text_highlight')}</span> {t('carousel.more_text_2')}
         </h3>
      </div>
    </section>
  );
}
