import { useEffect, useState } from 'react';
import { Menu, X, Ticket } from 'lucide-react';

const NAV_LINKS = [
{ label: 'Upcoming Events', href: '#events' },
{ label: 'Ticket Info', href: '#events' },
{ label: 'Giants Tickets', href: '#events' },
{ label: 'Jets Tickets', href: '#events' },
{ label: 'Seating Charts', href: '#suites' },
{ label: 'Private Suites', href: '#suites' },
{ label: 'FIFA World Cup 2026™', href: '#events' },
{ label: 'Plan Your Visit', href: '#visit' }];

export default function GhostNav() {
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (e.clientY < 90) setVisible(true);
    };
    const handleScroll = () => {
      setVisible(window.scrollY > 120);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const showNav = visible || mobileOpen;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      showNav ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`
      }>
      
      <div className="backdrop-blur-xl bg-background/80 border-b border-border/50">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-9 h-9 border-2 border-electric flex items-center justify-center angular-shear-tl">
              <span className="font-display text-electric text-base leading-none">M</span>
            </div>
            <span className="font-heading font-bold text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase text-foreground">Memorial Field

            </span>
          </a>

          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) =>
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium tracking-wider uppercase text-muted-foreground hover:text-electric transition-colors duration-300">
              
                {link.label}
              </a>
            )}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#events"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-electric text-background font-heading font-bold text-xs uppercase tracking-wider hover:bg-foreground transition-colors duration-300 angular-shear">
              
              <Ticket className="w-4 h-4" />
              Buy Tickets
            </a>
            <button
              className="lg:hidden text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu">
              
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen &&
      <div className="lg:hidden backdrop-blur-xl bg-background/95 border-b border-border">
          <div className="px-6 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) =>
          <a
            key={link.label}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="text-sm font-medium tracking-wider uppercase text-foreground hover:text-electric transition-colors">
            
                {link.label}
              </a>
          )}
            <a
            href="#events"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-electric text-background font-heading font-bold text-xs uppercase tracking-wider">
            
              <Ticket className="w-4 h-4" />
              Buy Tickets
            </a>
          </div>
        </div>
      }
    </nav>);

}