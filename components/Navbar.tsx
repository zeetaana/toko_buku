import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang', href: '#about' },
  { label: 'Artikel', href: '#articles' },
  { label: 'Visi', href: '#vision' },
  { label: 'Koleksi', href: '#collection' },
  { label: 'Keunggulan', href: '#advantages' },
  { label: 'Testimoni', href: '#testimonials' },
  { label: 'Kontak', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'bg-secondary-50/90 backdrop-blur-md shadow-sm border-b border-stone-200' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="bg-primary-900 p-2 rounded-lg text-white">
              <BookOpen size={24} strokeWidth={2.5} />
            </div>
            <span className={`font-bold text-xl tracking-tight ${scrolled || isOpen ? 'text-primary-900' : 'text-primary-900 lg:text-white'}`}>
              Pustaka Prima
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-6 items-center">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary-800 ${
                  scrolled ? 'text-stone-600' : 'text-stone-200 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a href="#collection" className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-transform hover:scale-105 ${
                scrolled ? 'bg-primary-900 text-white hover:bg-primary-800' : 'bg-white text-primary-900 hover:bg-stone-100'
            }`}>
              Belanja
            </a>
          </div>

          {/* Mobile Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${
                 scrolled || isOpen ? 'text-primary-900' : 'text-white'
              }`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-20 left-0 w-full bg-secondary-50 border-b border-stone-200 shadow-xl transition-all duration-300 ease-in-out origin-top ${
          isOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-lg text-base font-medium text-stone-600 hover:text-primary-900 hover:bg-stone-100 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 px-4">
             <a href="#collection" onClick={() => setIsOpen(false)} className="w-full block text-center bg-primary-900 text-white px-4 py-3 rounded-xl font-semibold hover:bg-primary-800 transition-all">
               Belanja Sekarang
             </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;