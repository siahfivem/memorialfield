import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Ticket, Info, Car } from 'lucide-react';
import { featuredEvents } from './eventsData';

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback((dir) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + featuredEvents.length) % featuredEvents.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => go(1), 6500);
    return () => clearInterval(timer);
  }, [go, index]);

  const event = featuredEvents[index];

  return (
    <section id="top" className="relative h-screen min-h-[640px] w-full overflow-hidden bg-background">
      <AnimatePresence custom={direction} mode="popLayout">
        <motion.div
          key={event.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img src={event.image} alt={event.artist} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Depth-parallax background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.h2
            key={event.id}
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 0.05, y: 0 }}
            exit={{ opacity: 0, y: -80 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[20vw] leading-none text-foreground whitespace-nowrap select-none"
          >
            {event.artist}
          </motion.h2>
        </AnimatePresence>
      </div>

      {/* Content overlay */}
      <div className="relative h-full max-w-[1600px] mx-auto px-6 lg:px-10 flex flex-col justify-end pb-24 lg:pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 md:gap-4 mb-4 flex-wrap">
              <span className="text-electric font-heading font-bold text-sm tracking-[0.3em] uppercase">
                {event.category}
              </span>
              <span className="h-px w-12 bg-electric/50" />
              <span className="text-muted-foreground text-sm tracking-wider">{event.date}</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-foreground leading-[0.85] mb-3 text-glow">
              {event.artist}
            </h1>
            {event.tagline && (
              <p className="font-heading text-lg md:text-2xl text-muted-foreground mb-8 tracking-wide">
                {event.tagline}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={event.ticketsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-electric text-background font-heading font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform angular-shear"
              >
                <Ticket className="w-4 h-4" />
                Buy Tickets
              </a>
              <a
                href="#events"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-border hover:border-electric text-foreground font-heading font-semibold text-sm uppercase tracking-wider transition-colors angular-shear"
              >
                <Info className="w-4 h-4" />
                More Info
              </a>
              {event.parkingUrl && (
                <a
                  href={event.parkingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-border hover:border-electric text-foreground font-heading font-semibold text-sm uppercase tracking-wider transition-colors angular-shear"
                >
                  <Car className="w-4 h-4" />
                  Buy Parking
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Nav arrows */}
      <button
        onClick={() => go(-1)}
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center border border-border/50 hover:border-electric hover:text-electric text-muted-foreground transition-colors backdrop-blur-sm"
        aria-label="Previous event"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center border border-border/50 hover:border-electric hover:text-electric text-muted-foreground transition-colors backdrop-blur-sm"
        aria-label="Next event"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-6 right-4 lg:right-10 z-10 flex items-center gap-2">
        {featuredEvents.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            className={`h-1 transition-all duration-500 ${
              i === index ? 'w-12 bg-electric' : 'w-6 bg-border hover:bg-muted-foreground'
            }`}
            aria-label={`Go to event ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}