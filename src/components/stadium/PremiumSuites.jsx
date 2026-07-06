import { useState } from 'react';
import { Wine, Wifi, Tv, UtensilsCrossed, Sofa, ArrowUpRight } from 'lucide-react';
import { IMG } from './eventsData';

const SECTIONS = [
  { id: 'coaches', name: 'Coaches Club', price: 'From $15,000', pov: 'Field-level luxury with direct field access and all-inclusive gourmet dining at the finest level.' },
  { id: 'mezzanine', name: 'Mezzanine Suites', price: 'From $8,500', pov: 'Elevated sightlines with climate-controlled comfort, premium catering, and dedicated service staff.' },
  { id: 'lower', name: 'Lower Level VIP', price: 'From $5,200', pov: 'Close to the action with padded seating, exclusive lounge access, and premium beverage options.' },
  { id: 'upper', name: 'Upper Bowl Premium', price: 'From $2,800', pov: 'Panoramic views of the entire stadium with VIP amenities, express entry, and lounge access.' },
];

const AMENITIES = [
  { icon: Sofa, title: 'Premium Seating', desc: 'Plush leather interiors with climate control and unobstructed sightlines.' },
  { icon: UtensilsCrossed, title: 'Gourmet Catering', desc: 'Chef-prepared menus with full bar service and dedicated attendants.' },
  { icon: Tv, title: 'Private Screens', desc: 'Multiple HD displays with exclusive camera angles and instant replays.' },
  { icon: Wifi, title: 'Dedicated WiFi', desc: 'High-speed private network for seamless connectivity throughout your suite.' },
  { icon: Wine, title: 'VIP Entry', desc: 'Private entrance, dedicated elevators, and exclusive parking with valet service.' },
];

export default function PremiumSuites() {
  const [selected, setSelected] = useState(SECTIONS[0]);

  return (
    <section id="suites" className="relative py-24 lg:py-32 bg-background">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-10">
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-12 bg-electric" />
            <span className="text-electric font-heading font-bold text-sm tracking-[0.3em] uppercase">
              Seat to Soul
            </span>
          </div>
          <h2 className="font-display text-5xl md:text-7xl text-foreground leading-none">
            PREMIUM
            <br />
            <span className="text-electric">SUITES</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-24">
            <div className="relative overflow-hidden angular-shear">
              <img src={IMG.suite} alt="Premium suite interior" className="w-full aspect-[4/3] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <span className="font-display text-4xl text-foreground">{selected.name}</span>
                <p className="text-electric font-heading text-sm tracking-wider mt-1">{selected.price}</p>
              </div>
            </div>
            <p className="mt-4 text-muted-foreground text-sm leading-relaxed">{selected.pov}</p>
          </div>

          <div>
            <div className="mb-10">
              <h3 className="font-heading font-bold text-lg text-foreground mb-4 uppercase tracking-wider">
                Select Your Section
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {SECTIONS.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setSelected(section)}
                    className={`p-4 border text-left transition-all angular-shear ${
                      selected.id === section.id
                        ? 'border-electric bg-electric/10'
                        : 'border-border hover:border-muted-foreground'
                    }`}
                  >
                    <div className="font-heading font-semibold text-sm text-foreground uppercase tracking-wider">
                      {section.name}
                    </div>
                    <div className="text-electric text-xs mt-1">{section.price}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-5 uppercase tracking-wider">
                Suite Amenities
              </h3>
              {AMENITIES.map((amenity, i) => (
                <div key={amenity.title} className="flex items-start gap-4 py-4 border-b border-border group">
                  <div className="w-10 h-10 flex items-center justify-center border border-border group-hover:border-electric text-electric transition-colors flex-shrink-0">
                    <amenity.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-heading font-semibold text-foreground">{amenity.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{amenity.desc}</p>
                  </div>
                  <span className="font-display text-2xl text-border/40">{String(i + 1).padStart(2, '0')}</span>
                </div>
              ))}
            </div>

            <a
              href="#events"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-electric text-background font-heading font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform angular-shear"
            >
              Reserve a Suite
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}