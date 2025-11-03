import { useEffect } from 'react';
import Header from '../components/Header';
import WhatsAppButton from '../components/WhatsAppButton';
import HeroSection from '../components/HeroSection';
import RealTalkSection from '../components/RealTalkSection';
import StandOutSection from '../components/StandOutSection';
import TrendingStylesSection from '../components/TrendingStylesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import SalonVibeSection from '../components/SalonVibeSection';
import BookingCTASection from '../components/BookingCTASection';
import GuaranteeSection from '../components/GuaranteeSection';
import PricingSection from '../components/PricingSection';
import Footer from '../components/Footer';

export default function HomePage() {
  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    const elements = document.querySelectorAll('.animate-fade-in-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <WhatsAppButton />
      <HeroSection />
      <RealTalkSection />
      <StandOutSection />
      <TrendingStylesSection />
      <TestimonialsSection />
      <SalonVibeSection />
      <BookingCTASection />
      <GuaranteeSection />
      <PricingSection />
      <Footer />
    </div>
  );
}
