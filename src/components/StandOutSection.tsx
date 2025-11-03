import { Image, Shield, Sparkles, DollarSign } from 'lucide-react';

export default function StandOutSection() {
  const features = [
    {
      icon: Image,
      title: 'Show us a picture. We recreate it.',
      description: 'No "that won\'t work for your hair type" excuses. If we genuinely can\'t do it, we\'ll tell you upfront, not after an hour in the chair.'
    },
    {
      icon: Shield,
      title: 'Gentle, trained braiders.',
      description: 'Your braids should last weeks without your head pounding for days. We braid firm enough to last, gentle enough for comfort.'
    },
    {
      icon: DollarSign,
      title: 'The price we quote is what you pay.',
      description: 'No hidden fees or "your hair needed this extra treatment" surprises at checkout. We discuss everything upfront.'
    },
    {
      icon: Sparkles,
      title: 'Quality extensions and products.',
      description: 'Your braids stay fresh for weeks, not days, because we don\'t cut corners on materials. You\'ll feel the difference.'
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-[#F5F1EC] to-[#E8C4B8]">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2C2C2C] text-center mb-8 animate-fade-in-scroll">
            HERE'S WHERE WE STAND OUT
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 animate-fade-in-scroll hover:-translate-y-1"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-[#C89B8A] rounded-full mb-3">
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-bold text-base text-[#2C2C2C] mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-[#2C2C2C]/80 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
