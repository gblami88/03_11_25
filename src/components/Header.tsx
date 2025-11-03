import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'pt' : 'en');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#F5F1EC] shadow-lg py-3' : 'bg-[#F5F1EC]/95 py-4'
        }`}
      >
        <div className="container mx-auto px-4 max-w-6xl flex items-center justify-between">
          <Link to="/" className="hover:opacity-80 transition-opacity">
            <span className="font-bold text-base sm:text-lg md:text-xl text-[#2C2C2C]">
              Missbala's Beauty Hair
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`font-semibold text-base md:text-lg transition-colors ${
                location.pathname === '/' ? 'text-[#C89B8A]' : 'text-[#2C2C2C] hover:text-[#C89B8A]'
              }`}
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/gallery"
              className={`font-semibold text-base md:text-lg transition-colors ${
                location.pathname === '/gallery' ? 'text-[#C89B8A]' : 'text-[#2C2C2C] hover:text-[#C89B8A]'
              }`}
            >
              {t('nav.gallery')}
            </Link>
            <button
              onClick={toggleLanguage}
              className="text-[#2C2C2C] hover:text-[#C89B8A] transition-colors font-bold text-sm md:text-base px-2 py-1 rounded"
              aria-label="Toggle language"
            >
              {language.toUpperCase()}
            </button>
          </nav>

          {/* Mobile Menu Button & Language Toggle */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="text-[#2C2C2C] hover:text-[#C89B8A] transition-colors font-bold text-sm px-2 py-1 rounded"
              aria-label="Toggle language"
            >
              {language.toUpperCase()}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#2C2C2C] hover:text-[#C89B8A] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-[#2C2C2C]/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
          <nav className="absolute top-16 right-0 left-0 bg-[#F5F1EC] shadow-xl py-6 px-4 space-y-4">
            <Link
              to="/"
              className={`block text-center py-3 px-4 rounded-lg font-semibold text-lg transition-colors ${
                location.pathname === '/'
                  ? 'bg-[#C89B8A] text-white'
                  : 'text-[#2C2C2C] hover:bg-[#E8C4B8]/30'
              }`}
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/gallery"
              className={`block text-center py-3 px-4 rounded-lg font-semibold text-lg transition-colors ${
                location.pathname === '/gallery'
                  ? 'bg-[#C89B8A] text-white'
                  : 'text-[#2C2C2C] hover:bg-[#E8C4B8]/30'
              }`}
            >
              {t('nav.gallery')}
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
