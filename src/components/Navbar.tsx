import { useState, useEffect } from 'react';
import { Menu, X, Phone, Construction } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onScrollToSection, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Tentang Kami', id: 'about' },
    { name: 'Layanan', id: 'services' },
    { name: 'Proyek', id: 'portfolio' },
    { name: 'Kalkulator RAB', id: 'rab-calculator' },
    { name: 'Survey Proyek', id: 'survey-section' },
    { name: 'Kontak', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onScrollToSection(id);
  };

  return (
    <nav
      id="navbar-container"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            id="navbar-logo"
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleLinkClick('home')}
          >
            <div className={`p-2 rounded-lg transition-colors ${isScrolled ? 'bg-brand-green-500 text-white' : 'bg-white/15 text-white border border-white/20'}`}>
              <Construction className="w-6 h-6" />
            </div>
            <div>
              <span className={`font-extrabold text-lg tracking-wider block leading-none ${isScrolled ? 'text-brand-green-500' : 'text-white'}`}>
                PROJECT WIN
              </span>
              <span className={`text-xs font-medium tracking-widest block ${isScrolled ? 'text-slate-500' : 'text-slate-300'}`}>
                SOLUTION
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div id="desktop-nav-links" className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm font-semibold transition-colors duration-200 cursor-pointer relative py-1 ${
                  activeSection === link.id
                    ? isScrolled
                      ? 'text-brand-green-500'
                      : 'text-white font-bold'
                    : isScrolled
                    ? 'text-slate-600 hover:text-brand-green-500'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${isScrolled ? 'bg-brand-green-500' : 'bg-white'}`}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div id="desktop-cta" className="hidden lg:flex items-center gap-4">
            <button
              id="navbar-cta-btn"
              onClick={() => handleLinkClick('survey-section')}
              className={`flex items-center gap-2 font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-sm hover:shadow transition-all duration-300 cursor-pointer ${
                isScrolled
                  ? 'bg-brand-green-500 text-white hover:bg-brand-green-600'
                  : 'bg-white text-brand-green-600 hover:bg-brand-green-50'
              }`}
            >
              <Phone className="w-4 h-4" />
              Konsultasi Gratis
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg ${
                isScrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium text-sm transition-colors cursor-pointer block ${
                    activeSection === link.id
                      ? 'bg-brand-green-50 text-brand-green-600 font-bold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-brand-green-500'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-3 border-t border-slate-100">
                <button
                  id="mobile-navbar-cta-btn"
                  onClick={() => handleLinkClick('survey-section')}
                  className="w-full flex items-center justify-center gap-2 font-bold text-sm uppercase tracking-wider py-3 px-4 rounded-xl bg-brand-green-500 text-white hover:bg-brand-green-600 shadow-md cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  Konsultasi Gratis
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
