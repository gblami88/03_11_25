import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'pt';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translations object - will be populated with Portuguese translations later
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    'nav.home': 'Home',
    'nav.gallery': 'Gallery',

    // Hero Section
    'hero.title': "Montijo's #1 Best-Kept Secret for Beautiful Braids Done Right the First Time",
    'hero.subtitle': "Show us your reference photo and get braids that look exactly like that. No pulling on your hairline or \"your hair won't work for that style\" excuses.",
    'hero.bookSpot': 'Book Your Spot',
    'hero.whatsapp': 'WhatsApp',
    'hero.serving': 'Serving Montijo, Alcochete, Moita, Barreiro, and surrounding areas',
    'hero.onGoogle': 'on Google',
    'hero.forEveryone': 'For Everyone',
    'hero.forEveryoneText': 'We braid hair for women, men, and kids.',
    'hero.seeWork': 'See Our Work →',

    // Gallery
    'gallery.title': 'Our Work',
    'gallery.subtitle': "Take a look at some of the beautiful styles we've created for our clients. See something you love? Send us the photo and we'll make it happen for you.",
    'gallery.sharePhoto': 'Share your reference photo',

    // Footer
    'footer.contact': 'Contact Us',
    'footer.hours': 'Working Hours',
    'footer.openingHours': 'Opening Hours:',
    'footer.monday': 'Monday',
    'footer.closed': 'Closed',
    'footer.tueSat': 'Tuesday-Saturday',
    'footer.sunday': 'Sunday',
    'footer.quickLinks': 'Quick Links',
    'footer.bookOnline': 'Book Online',
    'footer.followUs': 'Follow Us',
    'footer.rights': 'All rights reserved.',
    'footer.tagline': 'Beautiful braids, done right, every time.',

    // Pricing Section
    'pricing.title': 'Ready to Experience the Difference?',
    'pricing.subtitle': 'Book ahead to guarantee your spot. Walk-ins welcome based on availability.',
    'pricing.mostStyles': 'Most styles:',
    'pricing.range': '€80–€150',
    'pricing.depending': 'depending on length, complexity and material used',
    'pricing.payment': 'Cash or MBway only (ATM nearby)',

    // Booking Section
    'booking.title': 'Want to Book? Easy.',
    'booking.subtitle': "Hit the button below or send us your reference photo on WhatsApp. We'll discuss your style, show you options, and give you a quote.",

    // Common
    'common.bookSpot': 'Book Your Spot',
    'common.whatsapp': 'WhatsApp',
  },
  pt: {
    // Header
    'nav.home': 'Início',
    'nav.gallery': 'Galeria',

    // Hero Section (Placeholder - will be updated with provided translations)
    'hero.title': "O Segredo Mais Bem Guardado de Montijo para Tranças Lindas Feitas Corretamente na Primeira Vez",
    'hero.subtitle': "Mostre-nos sua foto de referência e obtenha tranças que ficam exatamente assim. Sem puxar a linha do cabelo ou desculpas de \"seu cabelo não funciona para esse estilo\".",
    'hero.bookSpot': 'Reserve Seu Lugar',
    'hero.whatsapp': 'WhatsApp',
    'hero.serving': 'Servindo Montijo, Alcochete, Moita, Barreiro e arredores',
    'hero.onGoogle': 'no Google',
    'hero.forEveryone': 'Para Todos',
    'hero.forEveryoneText': 'Fazemos tranças para mulheres, homens e crianças.',
    'hero.seeWork': 'Veja Nosso Trabalho →',

    // Gallery
    'gallery.title': 'Nosso Trabalho',
    'gallery.subtitle': 'Dê uma olhada em alguns dos belos estilos que criamos para nossos clientes. Viu algo que você ama? Envie-nos a foto e faremos acontecer para você.',
    'gallery.sharePhoto': 'Compartilhe sua foto de referência',

    // Footer
    'footer.contact': 'Contate-Nos',
    'footer.hours': 'Horário de Funcionamento',
    'footer.openingHours': 'Horário de Abertura:',
    'footer.monday': 'Segunda-feira',
    'footer.closed': 'Fechado',
    'footer.tueSat': 'Terça-Sábado',
    'footer.sunday': 'Domingo',
    'footer.quickLinks': 'Links Rápidos',
    'footer.bookOnline': 'Reservar Online',
    'footer.followUs': 'Siga-Nos',
    'footer.rights': 'Todos os direitos reservados.',
    'footer.tagline': 'Tranças lindas, feitas direito, sempre.',

    // Pricing Section
    'pricing.title': 'Pronto para Experimentar a Diferença?',
    'pricing.subtitle': 'Reserve com antecedência para garantir seu lugar. Walk-ins são bem-vindos com base na disponibilidade.',
    'pricing.mostStyles': 'A maioria dos estilos:',
    'pricing.range': '€80–€150',
    'pricing.depending': 'dependendo do comprimento e complexidade',
    'pricing.payment': 'Apenas dinheiro ou MBway (ATM próximo)',

    // Booking Section
    'booking.title': 'Quer Reservar? Fácil.',
    'booking.subtitle': 'Clique no botão abaixo ou envie-nos sua foto de referência no WhatsApp. Discutiremos seu estilo, mostraremos opções e daremos um orçamento.',

    // Common
    'common.bookSpot': 'Reserve Seu Lugar',
    'common.whatsapp': 'WhatsApp',
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
