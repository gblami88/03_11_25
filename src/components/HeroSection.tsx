import { Star, Heart } from 'lucide-react';

export default function HeroSection() {
  const handleWhatsApp = () => {
    window.open('https://wa.me/351912345678', '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?w=1920&h=1080&fit=crop)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F1EC]/95 via-[#F5F1EC]/85 to-[#F5F1EC]/60"></div>
      </div>

      <div className="relative z-10 w-full flex justify-center items-center px-4 py-16 md:py-24">
        <div className="max-w-3xl">
          <div className="space-y-3 md:space-y-4 animate-fade-in text-center flex flex-col items-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#2C2C2C] leading-tight">
              Montijo's #1 Best-Kept Secret for Beautiful Braids Done Right the First Time
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-[#2C2C2C]/80 leading-relaxed">
              Show us your reference photo and get braids that look <span className="font-semibold">exactly like that</span>. No pulling on your hairline or "your hair won't work for that style" excuses.
            </p>

            <div className="flex flex-row gap-2 sm:gap-3 justify-center">
              <a
                href="#booking"
                className="bg-[#C89B8A] hover:bg-[#B8886F] text-white px-3 sm:px-6 py-2 sm:py-3 rounded-full font-bold text-xs sm:text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-xl text-center whitespace-nowrap"
              >
                Book Your Spot
              </a>
              <button
                onClick={handleWhatsApp}
                className="bg-[#25D366] hover:bg-[#20BA5A] text-white px-3 sm:px-6 py-2 sm:py-3 rounded-full font-bold text-xs sm:text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-xl whitespace-nowrap"
              >
                WhatsApp
              </button>
            </div>

            <div className="space-y-2 text-[#2C2C2C]/70 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-[#2C2C2C]">5.0 on Google</span>
                <span className="text-[#2C2C2C]">|</span>
                <span className="text-[#2C2C2C]">Serving Montijo, Alcochete, Moita, Barreiro & beyond</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-[#D4A59A] fill-[#D4A59A] flex-shrink-0" />
                <span>We braid hair for women, men, and kids.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
