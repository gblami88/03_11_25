import Header from '../components/Header';
import WhatsAppButton from '../components/WhatsAppButton';
import Footer from '../components/Footer';
import { useLanguage } from '../contexts/LanguageContext';

export default function GalleryPage() {
  const { t } = useLanguage();

  const images = [
    {
      alt: 'Beautiful knotless braids',
      category: 'Knotless Braids'
    },
    {
      alt: 'Stunning box braids hairstyle',
      category: 'Box Braids'
    },
    {
      alt: 'Elegant cornrows design',
      category: 'Cornrows'
    },
    {
      alt: 'Professional braiding session',
      category: 'Box Braids'
    },
    {
      alt: 'Beautiful long braids',
      category: 'Knotless Braids'
    },
    {
      alt: 'Stylish protective braids',
      category: 'Box Braids'
    },
    {
      alt: 'Natural braided hairstyle',
      category: 'Cornrows'
    },
    {
      alt: 'Creative braid patterns',
      category: 'Cornrows'
    },
    {
      alt: 'Beautiful braiding work',
      category: 'Knotless Braids'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F1EC]">
      <Header />
      <WhatsAppButton />

      <section className="pt-32 pb-20 bg-gradient-to-br from-[#F5F1EC] via-[#FAF7F3] to-[#E8C4B8]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
              {t('gallery.title')}
            </h1>
            <p className="text-base md:text-lg text-[#2C2C2C]/80 max-w-3xl mx-auto leading-relaxed">
              {t('gallery.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[3/4] overflow-hidden bg-gradient-to-br from-[#E8C4B8] to-[#D4A59A] flex items-center justify-center">
                  <span className="text-white/30 text-xs font-medium">Image Placeholder</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-[#2C2C2C]/70 to-transparent">
                  <p className="text-white font-semibold text-xs sm:text-sm">{image.category}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-12 text-center">
            <p className="text-base text-[#2C2C2C]/80 mb-4">
              {t('gallery.sharePhoto')}
            </p>
            <div className="flex flex-row gap-2 justify-center">
              <button
                onClick={() => window.open('https://wa.me/351934279612', '_blank')}
                className="bg-[#25D366] hover:bg-[#20BA5A] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl whitespace-nowrap"
              >
                {t('common.whatsapp')}
              </button>
              <a
                href="https://www.fresha.com/pt/a/missbalas-beauty-hair-braids-salon-montijo-avenida-infante-d-henrique-a9i9x64x/all-offer?menu=true&pId=1194351"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#C89B8A] hover:bg-[#B8886F] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl whitespace-nowrap"
              >
                {t('common.bookSpot')}
              </a>
            </div>
          </div>
        </div>
      </section>


      <Footer />
    </div>
  );
}
