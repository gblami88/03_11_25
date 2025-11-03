import { CreditCard } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function PricingSection() {
  const { t } = useLanguage();
  return (
    <section className="py-12 md:py-16 bg-[#F5F1EC]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C2C2C] mb-4">
              GOOD TO KNOW BEFORE YOU BOOK
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-8">
              <div className="grid gap-4 text-[#2C2C2C]/80">
                <div className="flex items-start gap-3">
                  <span className="text-xl">📍</span>
                  <div>
                    <p className="font-semibold text-[#2C2C2C] mb-1">Location</p>
                    <p>Centro Comercial Saldanha, Av. Infante Dom Henrique 779, Loja 10 I, 2870-137 Montijo (behind Continente Modelo)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl">⏰</span>
                  <div>
                    <p className="font-semibold text-[#2C2C2C] mb-1">Appointments</p>
                    <p>Limited spots available each week to ensure every client gets the time and attention they deserve (book ahead to secure your preferred time)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CreditCard className="w-5 h-5 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#2C2C2C] mb-1">Payment</p>
                    <p>Cash or MBway only (ATM nearby)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl">💵</span>
                  <div>
                    <p className="font-semibold text-[#2C2C2C] mb-1">Pricing</p>
                    <p>Most styles €80–€150 depending on length, complexity, and materials used</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl">🗣️</span>
                  <div>
                    <p className="font-semibold text-[#2C2C2C] mb-1">Languages</p>
                    <p>We speak English and Portuguese</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
