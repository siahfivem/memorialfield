import { useState } from 'react';
import { Ticket, Info, Car, ChevronRight } from 'lucide-react';
import { events } from './eventsData';

export default function PulseCalendar() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="events" className="relative py-24 lg:py-32 bg-background overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-border" />

      <div className="max-w-[1600px] mx-auto px-6 lg:px-10 mb-12">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-electric" />
              <span className="text-electric font-heading font-bold text-sm tracking-[0.3em] uppercase">memorial field Calendar

              </span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl text-foreground leading-none">
              UPCOMING
              <br />
              <span className="text-electric">EVENTS</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-base max-w-md leading-relaxed">
            From the FIFA World Cup 2026™ Final to the biggest names in music —
            your next unforgettable night starts here.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto hide-scrollbar">
        <div className="flex gap-6 px-6 lg:px-10 pb-8" style={{ width: 'max-content' }}>
          {events.map((event, i) =>
          <div
            key={event.id}
            onMouseEnter={() => setHovered(event.id)}
            onMouseLeave={() => setHovered(null)}
            className={`group relative flex-shrink-0 w-[340px] md:w-[380px] transition-all duration-500 ${
            hovered !== null && hovered !== event.id ? 'opacity-40 scale-[0.97]' : 'opacity-100'} ${
            hovered === event.id ? 'scale-[1.03]' : ''}`}>
            
              <div className="relative overflow-hidden angular-shear mb-4">
                <div className="aspect-[4/5] relative">
                  <img
                  src={event.image}
                  alt={event.artist}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute top-0 left-0 right-0 p-5 flex items-start justify-between">
                    <span className="px-3 py-1 bg-electric/90 text-background text-xs font-heading font-bold uppercase tracking-wider">
                      {event.category}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 p-5">
                    <div className="font-display text-7xl md:text-8xl text-foreground leading-none drop-shadow-2xl">
                      {event.day}
                    </div>
                    <div className="font-heading font-bold text-electric text-base tracking-[0.3em] uppercase mt-1">
                      {event.month} {event.year}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-heading font-bold text-xl md:text-2xl text-foreground mb-1 leading-tight">
                  {event.artist}
                </h3>
                {event.tagline &&
              <p className="text-muted-foreground text-sm mb-4">{event.tagline}</p>
              }
                <div className="flex flex-col gap-2">
                  <a
                  href={event.ticketsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-4 py-3 bg-electric text-background font-heading font-bold text-xs uppercase tracking-wider hover:bg-foreground transition-colors angular-shear">
                  
                    <span className="flex items-center gap-2">
                      <Ticket className="w-4 h-4" />
                      Buy Tickets
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                  <div className="flex gap-2">
                    <a
                    href="#events"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-border hover:border-electric text-foreground text-xs font-heading font-semibold uppercase tracking-wider transition-colors">
                    
                      <Info className="w-3.5 h-3.5" />
                      Info
                    </a>
                    {event.parkingUrl ?
                  <a
                    href={event.parkingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-border hover:border-electric text-foreground text-xs font-heading font-semibold uppercase tracking-wider transition-colors">
                    
                        <Car className="w-3.5 h-3.5" />
                        Parking
                      </a> :

                  <a
                    href="#suites"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-border hover:border-electric text-foreground text-xs font-heading font-semibold uppercase tracking-wider transition-colors">
                    
                        Suites
                      </a>
                  }
                  </div>
                </div>
              </div>

              <div className="absolute -top-1 -right-1 font-display text-6xl text-border/30 pointer-events-none">
                {String(i + 1).padStart(2, '0')}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-10 mt-8 flex items-center gap-3 text-muted-foreground">
        <ChevronRight className="w-5 h-5 text-electric animate-pulse" />
        <span className="text-xs font-heading uppercase tracking-[0.2em]">Scroll to explore all events</span>
      </div>
    </section>);

}