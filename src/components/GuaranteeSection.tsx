import { Shield } from 'lucide-react';

export default function GuaranteeSection() {
  return (
    <section className="py-10 bg-gradient-to-br from-[#C89B8A] to-[#B8886F]">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-4 animate-fade-in-scroll">
          <div className="flex justify-center">
            <Shield className="w-12 h-12 text-white" />
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-white">
            OUR PROMISE
          </h2>

          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border-2 border-white/20">
            <p className="text-lg md:text-xl text-white leading-relaxed font-medium">
              If we don't deliver <span className="font-bold">EXACTLY</span> what we agreed on in your consultation, we'll fix it, for <span className="font-bold">FREE.</span> No questions asked.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
