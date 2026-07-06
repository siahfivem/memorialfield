import { useState } from 'react';
import { Car, ShieldCheck, Armchair, Package, Accessibility, ChevronDown, MapPin } from 'lucide-react';
import { IMG } from './eventsData';

const STEPS = [
{
  icon: Car,
  title: 'Arrival & Parking',
  desc: 'Arrive early. MetLife Stadium offers extensive on-site parking with color-coded lots. Pre-purchase parking online to guarantee your spot and skip the lines. Lots open 4 hours before kick-off for NFL games and 2 hours prior for concerts.',
  detail: 'Use the ParkWhiz link on each event to pre-purchase. ADA-accessible parking is available in all lots — display your placard.'
},
{
  icon: ShieldCheck,
  title: 'Security & Entry',
  desc: 'All guests pass through metal detectors at every gate. The NFL Clear Bag Policy is in effect: only clear bags (12"x6"x12") or small clutches (4.5"x6.5") are permitted. Gates open 2 hours before events.',
  detail: 'Speed lines are available for guests without bags. Avoid bringing prohibited items to expedite your entry.'
},
{
  icon: Armchair,
  title: 'Finding Your Seat',
  desc: 'Sections are numbered sequentially around the bowl. Use wayfinding screens at each gate for turn-by-turn directions to your section, row, and seat. Guest services representatives are stationed throughout.',
  detail: 'Club and suite ticket holders have dedicated entrances and elevators. Ask any guest services representative for assistance.'
},
{
  icon: Package,
  title: 'Bag Policy & Prohibited Items',
  desc: 'The Clear Bag Policy is strictly enforced. Only NFL-approved clear tote bags, 1-gallon clear freezer bags, or small clutches. No outside food, beverages, weapons, or noisemakers are permitted.',
  detail: 'Full prohibited items list is available in the A-Z Guide. Bag check is not available — plan accordingly.'
},
{
  icon: Accessibility,
  title: 'Accessibility Services',
  desc: 'MetLife Stadium is fully ADA-compliant with accessible seating, elevators, restrooms, and parking throughout. ASL interpreters, assistive listening devices, and sensory-friendly kits are available on request.',
  detail: 'Contact Guest Services at any gate for accessibility assistance or to request accommodations in advance.'
}];

export default function GuestServices() {
  const [open, setOpen] = useState(0);

  return (
    <section id="visit" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src={IMG.tunnel} alt="" className="w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="relative max-w-[1600px] mx-auto px-6 lg:px-10">
        <div className="mb-16 max-w-2xl">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-12 bg-electric" />
            <span className="text-electric font-heading font-bold text-sm tracking-[0.3em] uppercase">
              Logistics Engine
            </span>
          </div>
          <h2 className="font-display text-5xl md:text-7xl text-foreground leading-none">
            PLAN YOUR
            <br />
            <span className="text-electric">VISIT</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
            Everything you need for a seamless game-day or concert experience —
            from arrival to your seat.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-12">
          <div className="space-y-2">
            {STEPS.map((step, i) =>
            <div
              key={step.title}
              className={`border transition-all duration-300 ${
              open === i ? 'border-electric/50 bg-secondary/30' : 'border-border'}`
              }>
              
                <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center gap-3 p-4 md:gap-5 md:p-6 text-left">
                
                  <span className="font-display text-2xl md:text-3xl text-border/50 w-8 md:w-10 text-center flex-shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-border text-electric flex-shrink-0">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <span className="flex-1 font-heading font-bold text-base md:text-lg text-foreground uppercase tracking-wide">
                    {step.title}
                  </span>
                  <ChevronDown
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                  open === i ? 'rotate-180 text-electric' : ''}`
                  } />
                
                </button>
                {open === i &&
              <div className="px-4 pb-4 pl-4 md:px-6 md:pb-6 md:pl-[104px]">
                    <p className="text-muted-foreground leading-relaxed mb-3">{step.desc}</p>
                    <div className="flex items-start gap-2 text-sm text-electric/80">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <p>{step.detail}</p>
                    </div>
                  </div>
              }
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-24 h-fit">
            <div className="border border-border p-8 bg-secondary/20">
              <h3 className="font-heading font-bold text-foreground text-lg uppercase tracking-wider mb-6">Memorial Field

              </h3>
              <div className="space-y-5">
                <div>
                  <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Address</div>
                  <div className="text-foreground text-sm leading-relaxed">1 MetLife Stadium Dr<br />East Rutherford, NJ 07073</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Capacity</div>
                  <div className="text-foreground text-sm">82,500 guests</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Box Office</div>
                  <div className="text-foreground text-sm leading-relaxed">Open Mon–Fri, 9AM–5PM<br />(201) 559-1515</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Transit</div>
                  <div className="text-foreground text-sm leading-relaxed">NJ Transit Meadowlands Rail<br />from Secaucus Junction</div>
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="text-electric font-heading font-bold text-xs uppercase tracking-[0.2em] mb-1">Community Walk &amp; Jog</div>
                  <div className="text-muted-foreground text-xs uppercase tracking-wider mb-2">Spring Schedule — March 16th – June 14th, 2026</div>
                  <div className="text-foreground text-sm leading-relaxed space-y-1">
                    <div className="font-heading font-semibold text-xs uppercase tracking-wider text-foreground">Monday – Sunday</div>
                    <div className="flex justify-between"><span>Morning Walks</span><span className="text-muted-foreground">6:00 AM – 10:00 AM</span></div>
                    <div className="flex justify-between"><span>Evening Walks</span><span className="text-muted-foreground">5:00 PM – 8:00 PM</span></div>
                  </div>
                  <p className="text-muted-foreground text-xs italic mt-2">*Hours May Vary Based on the Weather, Special Event, or Without Warning</p>
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="text-electric font-heading font-bold text-xs uppercase tracking-[0.2em] mb-2">Office Hours of Operation</div>
                  <div className="text-foreground text-sm leading-relaxed space-y-1">
                    <div className="flex justify-between"><span>Monday – Friday</span><span className="text-muted-foreground">9:00 AM – 4:30 PM</span></div>
                    <div className="flex justify-between"><span>Saturday &amp; Sunday</span><span className="text-muted-foreground">Closed</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}