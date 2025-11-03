import { Heart, Users, Baby } from 'lucide-react';

export default function ForEveryoneSection() {
  return (
    <section className="py-10 bg-gradient-to-br from-[#F5F1EC] to-[#E8C4B8]">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 text-center animate-fade-in-scroll">
            <div className="flex justify-center gap-4 mb-6">
              <div className="w-12 h-12 bg-[#D4A59A] rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div className="w-12 h-12 bg-[#C89B8A] rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="w-12 h-12 bg-[#D4A59A] rounded-full flex items-center justify-center">
                <Baby className="w-6 h-6 text-white" />
              </div>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-[#2C2C2C] mb-4">
              For Everyone
            </h3>

            <p className="text-lg md:text-xl text-[#2C2C2C]/80 leading-relaxed">
              We braid hair for <span className="font-semibold text-[#C89B8A]">women</span>, <span className="font-semibold text-[#C89B8A]">men</span>, and <span className="font-semibold text-[#C89B8A]">kids</span>.
              Everyone deserves beautiful braids done with care and expertise.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
