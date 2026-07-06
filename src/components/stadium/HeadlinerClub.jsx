import { useState } from 'react';
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { IMG } from './eventsData';

export default function HeadlinerClub() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src={IMG.architecture} alt="" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="h-px w-12 bg-electric" />
          <span className="text-electric font-heading font-bold text-sm tracking-[0.3em] uppercase">
            Headliner Club
          </span>
          <span className="h-px w-12 bg-electric" />
        </div>
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground leading-[0.9] mb-6">
          JOIN THE
          <br />
          <span className="text-electric">INNER CIRCLE</span>
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">Stay up-to-date on all things Memorial Field — from event announcements to ticket presale offers and exclusive experiences.

        </p>

        {submitted ?
        <div className="inline-flex items-center gap-3 px-8 py-5 border border-electric/50 bg-electric/5 text-foreground">
            <CheckCircle2 className="w-6 h-6 text-electric" />
            <span className="font-heading font-semibold text-lg">Welcome to the Headliner Club!</span>
          </div> :

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full pl-12 pr-4 py-4 bg-secondary/50 border border-border focus:border-electric text-foreground placeholder:text-muted-foreground outline-none transition-colors" />
            
            </div>
            <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-electric text-background font-heading font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform angular-shear">
            
              Sign Up
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        }
      </div>
    </section>);

}