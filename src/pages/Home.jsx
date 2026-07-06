import SpotlightCursor from '@/components/stadium/SpotlightCursor';
import VelocityLine from '@/components/stadium/VelocityLine';
import GhostNav from '@/components/stadium/GhostNav';
import HeroSlideshow from '@/components/stadium/HeroSlideshow';
import PulseCalendar from '@/components/stadium/PulseCalendar';
import HeadlinerClub from '@/components/stadium/HeadlinerClub';
import SponsorSlider from '@/components/stadium/SponsorSlider';
import GuestServices from '@/components/stadium/GuestServices';
import LivingFooter from '@/components/stadium/LivingFooter';

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
      <VelocityLine />
      <SpotlightCursor />
      <GhostNav />
      <HeroSlideshow />
      <PulseCalendar />
      <HeadlinerClub />
      <SponsorSlider />
      <GuestServices />
      <LivingFooter />
    </div>
  );
}