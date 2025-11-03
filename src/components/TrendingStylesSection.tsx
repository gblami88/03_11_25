import { MessageCircle } from 'lucide-react';

export default function TrendingStylesSection() {
  const styles = [
    {
      name: 'Knotless Braids',
      description: 'Lightweight, natural-looking, minimal tension on your scalp.'
    },
    {
      name: 'Box Braids',
      description: 'The classic protective style. Durable, versatile, and works for all hair lengths.'
    },
    {
      name: 'Cornrows',
      description: 'Low-maintenance and sleek. We can do simple straight-backs or intricate patterns.'
    },
    {
      name: 'Dreadlocs',
      description: 'Bold, timeless, deeply personal. We respect the culture and craft behind every loc.'
    }
  ];

  const handleWhatsApp = () => {
    window.open('https://wa.me/351912345678', '_blank');
  };

  return (
    <section id="gallery" className="py-12 md:py-16 bg-[#FAF7F3]">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 animate-fade-in-scroll">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C2C2C] mb-3">
              STYLES WE DO
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {styles.map((style, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 animate-fade-in-scroll hover:-translate-y-1 p-6"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-48 bg-gradient-to-br from-[#E8C4B8] to-[#D4A59A] rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-white/30 text-sm font-medium">Image Placeholder</span>
                </div>
                <h3 className="font-bold text-xl text-[#2C2C2C] mb-2">{style.name}</h3>
                <p className="text-[#2C2C2C]/80 text-sm leading-relaxed">{style.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 max-w-2xl mx-auto animate-fade-in-scroll text-center">
            <h3 className="text-xl md:text-2xl font-bold text-[#2C2C2C] mb-2">
              Not sure what hairstyle you want?
            </h3>
            <p className="text-[#2C2C2C]/80 mb-4 text-base md:text-lg">
              We'll help you find the perfect style during your consultation.
            </p>
            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
