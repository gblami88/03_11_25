import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-[#2C2C2C] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Contact Information */}
            <div>
              <h3 className="font-bold text-lg mb-4 text-[#E8C4B8]">{t('footer.contact')}</h3>
              <div className="space-y-3 text-sm">
                <a
                  href="tel:+351934279612"
                  className="flex items-start gap-2 hover:text-[#E8C4B8] transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>934 279 612</span>
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <div>
                    <p>Centro Commercial Saldanha</p>
                    <p>Av. Infante Dom Henrique 779 Lj 10 I</p>
                    <p>2870-137 Montijo</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div>
              <h3 className="font-bold text-lg mb-4 text-[#E8C4B8]">{t('footer.hours')}</h3>
              <div className="space-y-2 text-sm text-white/80">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span className="font-semibold">{t('footer.openingHours')}</span>
                </div>
                <p>{t('footer.monday')}: <span className="text-white">{t('footer.closed')}</span></p>
                <p>{t('footer.tueSat')}: <span className="text-white">9:00 AM - 8:00 PM</span></p>
                <p>{t('footer.sunday')}: <span className="text-white">9:00 AM - 6:00 PM</span></p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-4 text-[#E8C4B8]">{t('footer.quickLinks')}</h3>
              <div className="space-y-2 text-sm">
                <a href="/" className="block hover:text-[#E8C4B8] transition-colors">{t('nav.home')}</a>
                <a href="/gallery" className="block hover:text-[#E8C4B8] transition-colors">{t('nav.gallery')}</a>
                <a
                  href="https://www.fresha.com/pt/a/missbalas-beauty-hair-braids-salon-montijo-avenida-infante-d-henrique-a9i9x64x/all-offer?menu=true&pId=1194351"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-[#E8C4B8] transition-colors"
                >
                  {t('footer.bookOnline')}
                </a>
                <a href="/#booking" className="block hover:text-[#E8C4B8] transition-colors">Contact</a>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="font-bold text-lg mb-4 text-[#E8C4B8]">{t('footer.followUs')}</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/missbala_beauty_hair/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-[#E8C4B8] rounded-full flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-[#E8C4B8] rounded-full flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="mb-8">
            <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.483!2d-8.973611!3d38.705278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1943eb8e6fb1af%3A0x5e5e5e5e5e5e5e5e!2sCentro%20Commercial%20Saldanha%2C%20Av.%20Infante%20Dom%20Henrique%20779%2C%202870-137%20Montijo%2C%20Portugal!5e0!3m2!1sen!2spt!4v1234567890123!5m2!1sen!2spt"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Missbala's Beauty Hair Location"
              ></iframe>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-6 border-t border-white/20 text-center">
            <p className="text-sm text-white/60">&copy; 2025 Missbala's Beauty Hair. {t('footer.rights')}</p>
            <p className="mt-1 text-xs text-white/40">{t('footer.tagline')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
