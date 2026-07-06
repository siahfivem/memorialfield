import { useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const SPONSORS = [
  { name: 'Nike', tag: 'Official Performance Partner' },
  { name: 'Coca-Cola', tag: 'Official Beverage Partner' },
  { name: 'Verizon', tag: 'Official 5G Partner' },
  { name: 'Anheuser-Busch', tag: 'Official Beer Sponsor' },
  { name: 'Toyota', tag: 'Official Automotive Partner' },
  { name: 'Pepsi', tag: 'Official Refreshment Partner' },
  { name: 'Ticketmaster', tag: 'Official Ticketing Partner' },
  { name: 'Delta', tag: 'Official Airline Partner' },
  { name: 'Ford', tag: 'Official Truck Partner' },
  { name: 'Mastercard', tag: 'Official Payment Partner' },
];

export default function SponsorSlider() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="relative py-20 lg:py-24 bg-background border-y border-border/50 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-10 mb-10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-electric" />
            <span className="text-electric font-heading font-bold text-sm tracking-[0.3em] uppercase">
              Partners at Memorial Field
            </span>
          </div>
          <button
            onClick={() => setPaused(!paused)}
            className="w-10 h-10 flex items-center justify-center border border-border hover:border-electric text-muted-foreground hover:text-electric transition-colors"
            aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
          >
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="absolute inset-y-0 left-0 w-16 md:w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div
          className={`flex items-center gap-4 md:gap-6 sponsor-track ${paused ? 'sponsor-track-paused' : ''}`}
        >
          {[...SPONSORS, ...SPONSORS].map((sponsor, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[160px] md:w-[200px] h-[110px] md:h-[120px] border border-border hover:border-electric/50 bg-secondary/30 flex flex-col items-center justify-center text-center px-4 transition-colors group"
            >
              <span className="font-display text-xl md:text-2xl text-foreground group-hover:text-electric transition-colors leading-tight">
                {sponsor.name}
              </span>
              <span className="text-muted-foreground text-[10px] uppercase tracking-wider mt-2 leading-tight">
                {sponsor.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}