import { useEffect, useState } from 'react';
import { Cloud, Train, Sun, Moon, Phone, MapPin, ChevronRight, Wind } from 'lucide-react';

const WEATHER_CODES = {
  0: 'Clear', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
  45: 'Foggy', 48: 'Rime Fog', 51: 'Light Drizzle', 53: 'Drizzle',
  55: 'Heavy Drizzle', 61: 'Light Rain', 63: 'Rain', 65: 'Heavy Rain',
  71: 'Light Snow', 73: 'Snow', 75: 'Heavy Snow', 80: 'Rain Showers',
  81: 'Rain Showers', 82: 'Violent Showers', 95: 'Thunderstorm',
  96: 'Thunderstorm', 99: 'Severe Storm'
};

const FOOTER_LINKS = [
{
  title: 'Events',
  links: ['Upcoming Events', 'Buy Tickets', 'Seating Charts', 'Private Suites', 'FIFA World Cup 2026™']
},
{
  title: 'Stadium',
  links: ['Plan Your Visit', 'A-Z Guide', 'Accessibility', 'Dining Options', 'Contact Us']
},
{
  title: 'Connect',
  links: ['Headliner Club', 'Careers', 'Privacy Policy', 'Terms of Use', 'Accessibility']
}];

export default function LivingFooter() {
  const [weather, setWeather] = useState(null);
  const [dayMode, setDayMode] = useState(false);

  useEffect(() => {
    const fetchWeather = () => {
      fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=40.9121&longitude=-73.8371&current=temperature_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit'
      ).
      then((r) => r.json()).
      then((data) => setWeather(data?.current)).
      catch(() => {});
    };
    fetchWeather();
    const interval = setInterval(fetchWeather, 300000);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    const next = !dayMode;
    setDayMode(next);
    document.documentElement.classList.toggle('day-mode', next);
  };

  return (
    <footer className="relative border-t border-border bg-background">
      {/* Venue Status Hub */}
      <div className="border-b border-border">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-10 py-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-electric"></span>
            </span>
            <span className="text-electric font-heading font-bold text-xs tracking-[0.3em] uppercase">
              Live Venue Status
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="flex items-center gap-4">
              <Cloud className="w-8 h-8 text-electric flex-shrink-0" />
              <div>
                <div className="text-muted-foreground text-xs uppercase tracking-wider">Weather</div>
                <div className="font-heading font-bold text-foreground text-lg">
                  {weather ? `${Math.round(weather.temperature_2m)}°F` : '—'}
                </div>
                <div className="text-muted-foreground text-xs">
                  {weather ? WEATHER_CODES[weather.weather_code] || 'Clear' : 'Loading…'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Wind className="w-8 h-8 text-electric flex-shrink-0" />
              <div>
                <div className="text-muted-foreground text-xs uppercase tracking-wider">Wind</div>
                <div className="font-heading font-bold text-foreground text-lg">
                  {weather ? `${Math.round(weather.wind_speed_10m)} mph` : '—'}
                </div>
                <div className="text-muted-foreground text-xs">At venue</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Train className="w-8 h-8 text-electric flex-shrink-0" />
              <div>
                <div className="text-muted-foreground text-xs uppercase tracking-wider">Transit</div>
                <div className="font-heading font-bold text-foreground text-lg">NJ Transit</div>
                <div className="text-muted-foreground text-xs">Meadowlands Rail</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="w-12 h-12 flex items-center justify-center border border-border hover:border-electric text-electric transition-colors flex-shrink-0"
                aria-label="Toggle day/night theme">
                
                {dayMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
              </button>
              <div>
                <div className="text-muted-foreground text-xs uppercase tracking-wider">Lights</div>
                <div className="font-heading font-bold text-foreground text-lg">
                  {dayMode ? 'On' : 'Off'}
                </div>
                <div className="text-muted-foreground text-xs">{dayMode ? 'Day Mode' : 'Night Mode'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer content */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border-2 border-electric flex items-center justify-center angular-shear-tl">
                <span className="font-display text-electric text-lg leading-none">M</span>
              </div>
              <span className="font-heading font-bold text-sm tracking-[0.2em] uppercase text-foreground">Memorial Field

              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              The premier sports and entertainment venue in the New York metropolitan area.
              Home of the New York Giants and New York Jets.
            </p>
            <div className="flex items-start gap-2 text-muted-foreground text-sm">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>431 Garden Ave, Mt Vernon, NY 10553</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-sm mt-2">
              <Phone className="w-4 h-4 flex-shrink-0" />
              <span>(914) 665-2425</span>
            </div>
          </div>

          {FOOTER_LINKS.map((col) =>
          <div key={col.title}>
              <h4 className="font-heading font-bold text-foreground text-sm uppercase tracking-wider mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((item) =>
              <li key={item}>
                    <a
                  href="#events"
                  className="text-muted-foreground hover:text-electric text-sm transition-colors flex items-center gap-2 group">
                  
                      <ChevronRight className="w-3 h-3 text-electric opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item}
                    </a>
                  </li>
              )}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">© 2026 Memorial Field. All rights reserved.</p>
          <p className="text-muted-foreground text-xs tracking-wider uppercase">Made by josiah humphreys</p>
        </div>
      </div>
    </footer>);

}