import { MessageCircle } from 'lucide-react';

export default function BookingCTASection() {

  const handleWhatsApp = () => {
    window.open('https://wa.me/351912345678', '_blank');
  };

  return (
    <section id="booking" className="py-12 md:py-16 bg-[#FAF7F3]">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center space-y-4 animate-fade-in-scroll">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2C2C2C]">
            LET'S GET YOU BOOKED
          </h2>

          <p className="text-lg text-[#2C2C2C]/80 leading-relaxed">
            Hit the button below or send your reference photo on WhatsApp. We'll discuss style, timing, and give you an exact quote.
          </p>

          <div className="flex flex-row gap-2 justify-center">
            <a
              href="https://www.fresha.com/pt/a/missbalas-beauty-hair-braids-salon-montijo-avenida-infante-d-henrique-a9i9x64x/all-offer?menu=true&pId=1194351"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C89B8A] hover:bg-[#B8886F] text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl whitespace-nowrap"
            >
              Book Your Spot
            </a>
            <button
              onClick={handleWhatsApp}
              className="flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20BA5A] text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </button>
          </div>

          <div className="text-[#2C2C2C]/70 text-sm md:text-base space-y-2">
            <p>We accept Cash and MBway (ATM nearby)</p>
            <p>Walk-ins welcome based on availability, but booking ahead guarantees your spot.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
