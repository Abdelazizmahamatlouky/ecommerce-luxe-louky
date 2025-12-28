// components/Navigation.tsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Search, Heart, Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Nouveautés', path: '/collections' },
    { name: 'Collections', path: '/collections' },
    { name: 'Homme', path: '/homme' },
    { name: 'Femme', path: '/femme' },
    { name: 'Luxe', path: '/luxe' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path || 
           (path === '/collections' && location.pathname.includes('collections')) ||
           (path === '/homme' && location.pathname === '/homme') ||
           (path === '/femme' && location.pathname === '/femme') ||
           (path === '/luxe' && location.pathname === '/luxe');
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-black/80 backdrop-blur-lg py-3' : 'bg-transparent py-6'
      }`}>
        <div className="container-luxe">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gold to-champagne animate-gold-glow group-hover:scale-110 transition-transform duration-300" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gold via-champagne to-gold bg-clip-text text-transparent">
                ÉLÉGANCE
              </h1>
            </Link>

            {/* Liens desktop */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="relative group"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className={`transition-all duration-300 ${
                    isActive(link.path) ? 'text-gold' : 'text-blanc/70 hover:text-blanc'
                  }`}>
                    {link.name}
                  </span>
                  <div className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-gold to-champagne transition-all duration-300 ${
                    isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </Link>
              ))}
            </div>

            {/* Icônes */}
            <div className="flex items-center space-x-4">
              <button 
                className="p-2 hover:bg-white/10 rounded-full transition-colors group"
                aria-label="Rechercher"
              >
                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
              
              <Link 
                to="/favorites" 
                className="p-2 hover:bg-white/10 rounded-full transition-colors relative group"
                aria-label="Favoris"
              >
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-noir text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Link>
              
              <Link 
                to="/cart" 
                className="p-2 hover:bg-white/10 rounded-full transition-colors relative group"
                aria-label="Panier"
              >
                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-noir text-xs rounded-full flex items-center justify-center">
                  2
                </span>
              </Link>
              
              <Link 
                to="/profile" 
                className="p-2 hover:bg-white/10 rounded-full transition-colors group"
                aria-label="Profil"
              >
                <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
              
              <button 
                className="lg:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Barre de progression */}
        <div className="h-0.5 bg-gradient-to-r from-gold via-champagne to-gold opacity-20" />
      </nav>

      {/* Menu mobile */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 pt-20 lg:hidden">
          <div className="glass-card mx-4 p-6 space-y-4 animate-fade-in-up">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block w-full text-left p-3 rounded-lg transition-all duration-300 ${
                  isActive(link.path) 
                    ? 'bg-gradient-to-r from-gold/20 to-champagne/20 text-gold' 
                    : 'hover:bg-white/10 text-blanc'
                }`}
              >
                <span className={`font-medium ${isActive(link.path) ? 'text-gold' : 'text-blanc'}`}>
                  {link.name}
                </span>
                {isActive(link.path) && (
                  <div className="w-1.5 h-1.5 bg-gold rounded-full inline-block ml-2" />
                )}
              </Link>
            ))}
            
            {/* Séparateur */}
            <div className="h-px bg-white/10 my-2" />
            
            {/* Liens secondaires mobile */}
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/services"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-center"
              >
                <span className="text-sm text-blanc/70">Services</span>
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-center"
              >
                <span className="text-sm text-blanc/70">À propos</span>
              </Link>
            </div>
          </div>
          
          {/* Overlay pour fermer le menu */}
          <div 
            className="absolute inset-0 -z-10 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
        </div>
      )}
    </>
  );
};

export default Navigation;