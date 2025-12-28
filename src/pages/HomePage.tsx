// pages/HomePage.tsx
import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { 
  ArrowRight, 
  Sparkles, 
  Award, 
  Shield, 
  Clock, 
  Users, 
  Gem, 
  Eye,
  Hand,
  Feather,
  Target,
  CheckCircle,
  Heart,
  Star,
  MapPin,
  Phone,
  Mail,
  Crown,
  Trophy,
  Zap,
  Globe
} from 'lucide-react';

const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.observe-me');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const featuredProducts = [
    {
      id: 1,
      name: "Montre Signature Or 24K",
      price: 2499,
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&auto=format&fit=crop",
      category: "Montres",
      isNew: true,
      description: "Mouvement suisse, cadran émaillé, boîtier or 24 carats",
      rating: 4.9
    },
    {
      id: 2,
      name: "Sac Cuir Première",
      price: 3299,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop",
      category: "Sacs",
      isExclusive: true,
      description: "Cuir crocodile, finition main, pièce unique",
      rating: 4.8
    },
    {
      id: 3,
      name: "Bracelet Diamant Éternité",
      price: 1899,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop",
      category: "Bijoux",
      isBestSeller: true,
      description: "Diamants ronds brillants, platine 950",
      rating: 5.0
    },
    {
      id: 4,
      name: "Parfum Noble Heritage",
      price: 899,
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&auto=format&fit=crop",
      category: "Parfums",
      isLimited: true,
      description: "Fragrance exclusive, flacon cristal Baccarat",
      rating: 4.7
    },
  ];

  const artisans = [
    {
      id: 1,
      name: "Jean-Luc Moreau",
      title: "Maître Horloger",
      experience: "35 ans",
      specialty: "Mouvements complexes",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&auto=format&fit=crop",
      quote: "Chaque seconde doit être une œuvre d'art."
    },
    {
      id: 2,
      name: "Sophie Laurent",
      title: "Artisane Joaillière",
      experience: "28 ans",
      specialty: "Sertissage invisible",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&auto=format&fit=crop",
      quote: "La lumière doit danser entre les diamants."
    },
    {
      id: 3,
      name: "Pierre Dubois",
      title: "Maître Maroquinier",
      experience: "42 ans",
      specialty: "Cuirs exotiques",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&auto=format&fit=crop",
      quote: "Le cuir a une âme, il faut la révéler."
    }
  ];

  const artisanProcess = [
    {
      step: 1,
      title: "Conception",
      description: "Esquisses détaillées et design sur mesure",
      icon: Feather,
      duration: "2-4 semaines",
      color: "from-blue-500/20 to-cyan-500/20",
      gradient: "bg-gradient-to-br from-blue-500/20 to-cyan-500/20"
    },
    {
      step: 2,
      title: "Sélection des Matériaux",
      description: "Matériaux rares et certifiés d'origine",
      icon: Gem,
      duration: "1-2 semaines",
      color: "from-emerald-500/20 to-teal-500/20",
      gradient: "bg-gradient-to-br from-emerald-500/20 to-teal-500/20"
    },
    {
      step: 3,
      title: "Fabrication Artisanale",
      description: "Travail manuel avec outils traditionnels",
      icon: Hand,
      duration: "4-12 semaines",
      color: "from-amber-500/20 to-orange-500/20",
      gradient: "bg-gradient-to-br from-amber-500/20 to-orange-500/20"
    },
    {
      step: 4,
      title: "Contrôle Qualité",
      description: "Inspection sous loupe binoculaire",
      icon: Target,
      duration: "1 semaine",
      color: "from-rose-500/20 to-pink-500/20",
      gradient: "bg-gradient-to-br from-rose-500/20 to-pink-500/20"
    }
  ];

  const achievements = [
    { icon: Trophy, value: "12", label: "Prix internationaux", color: "text-yellow-400" },
    { icon: Users, value: "5K+", label: "Clients satisfaits", color: "text-emerald-400" },
    { icon: Zap, value: "98%", label: "Taux de satisfaction", color: "text-blue-400" },
    { icon: Globe, value: "42", label: "Pays desservis", color: "text-purple-400" }
  ];

  return (
    <div className="pt-20 overflow-hidden">
      {/* Badge développeur personnel */}
      <div className="fixed top-24 right-4 z-50 animate-fade-in-right">
        <div className="glass-card-intense p-4 rounded-2xl shadow-2xl border border-gold/30 backdrop-blur-lg">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gold to-champagne animate-pulse-gentle" />
              <Crown className="absolute -top-1 -right-1 w-4 h-4 text-gold fill-current" />
            </div>
            <div>
              <div className="font-bold text-sm bg-gradient-to-r from-gold to-champagne bg-clip-text text-transparent">
                Abdelaziz Mahamat Louky
              </div>
              <div className="text-xs text-blanc/60">Développeur Frontend</div>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-white/10 text-xs space-y-1">
            <div className="flex items-center space-x-2">
              <Phone className="w-3 h-3 text-gold" />
              <span className="text-blanc/70">+237 694 666 740</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-3 h-3 text-gold" />
              <span className="text-blanc/70">Yaoundé, Cameroun</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section - Sublimée */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Background animé premium */}
        <div className="absolute inset-0 bg-gradient-to-br from-noir via-black to-gray-900" />
        
        {/* Effets de particules dorées */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 bg-gradient-to-r from-gold to-champagne rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                opacity: 0.3 + Math.random() * 0.7,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>

        {/* Orbes lumineux animés */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-gold/40 via-champagne/30 to-gold/20 rounded-full mix-blend-overlay filter blur-3xl animate-float-gentle" />
          <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gradient-to-l from-champagne/40 via-gold/30 to-champagne/20 rounded-full mix-blend-overlay filter blur-3xl animate-float-gentle" style={{animationDelay: '2s'}} />
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-br from-gold/30 to-champagne/20 rounded-full mix-blend-overlay filter blur-3xl animate-float-gentle" style={{animationDelay: '4s'}} />
        </div>

        {/* Contenu principal avec effets premium */}
        <div className="container-luxe relative z-10">
          <div className="max-w-5xl mx-auto text-center observe-me">
            {/* Badge collection exclusive */}
            <div className="inline-flex items-center space-x-3 px-6 py-3 rounded-full bg-gradient-to-r from-gold/10 to-champagne/5 backdrop-blur-lg border border-gold/30 mb-8 group hover:from-gold/20 hover:to-champagne/10 hover:scale-105 transition-all duration-500 shadow-2xl shadow-gold/10">
              <div className="relative">
                <Sparkles className="w-5 h-5 text-gold animate-pulse" />
                <div className="absolute -inset-1 bg-gold/20 rounded-full blur-sm" />
              </div>
              <span className="text-sm font-semibold bg-gradient-to-r from-gold via-champagne to-gold bg-clip-text text-transparent">
                Collection Exclusive 2024 • Édition Limitée Numérotée
              </span>
              <div className="w-2 h-2 bg-gold rounded-full animate-ping" />
            </div>
            
            {/* Titre principal avec effets */}
            <div className="relative mb-12">
              <h1 className="text-7xl md:text-9xl font-display mb-4 leading-[0.8]">
                <span className="text-gradient-gold block mb-4 relative">
                  L'Élégance
                  <div className="absolute -inset-4 bg-gradient-to-r from-gold/10 via-transparent to-champagne/10 blur-3xl rounded-full" />
                </span>
                <span className="text-blanc block text-6xl md:text-8xl opacity-95 tracking-tight">
                  Réinventée
                </span>
              </h1>
              
              {/* Effet de ligne décorative */}
              <div className="absolute -bottom-4 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <div className="absolute -bottom-6 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-champagne/50 via-gold/30 to-champagne/50 blur-sm" />
            </div>
            
            {/* Sous-titre avec citation */}
            <div className="relative mb-16 max-w-3xl mx-auto">
              <div className="relative">
                <p className="text-2xl md:text-3xl text-blanc/90 font-accent italic leading-relaxed mb-6">
                  "Découvrez des pièces uniques, sculptées par le temps et la passion, 
                  où chaque détail raconte une histoire d'excellence."
                </p>
                
                {/* Signature artisanale */}
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold/50" />
                  <span className="text-gold text-sm font-medium">— Abdelaziz Mahamat Louky</span>
                  <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold/50" />
                </div>
              </div>
            </div>
            
            {/* Boutons d'action premium */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                onClick={() => navigate('/collections')}
                className="btn-gold group relative overflow-hidden shadow-2xl shadow-gold/20 hover:shadow-gold/40 transition-all duration-500"
              >
                <span className="relative z-10 flex items-center text-lg">
                  Explorer la Collection
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <div className="absolute -inset-1 bg-gradient-to-r from-gold/20 via-champagne/10 to-gold/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
              
              <button 
                onClick={() => navigate('/profile')}
                className="group relative px-10 py-5 rounded-full border-2 border-gold/40 text-gold font-semibold hover:text-champagne hover:border-gold/60 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
              >
                <span className="relative z-10 flex items-center">
                  <Heart className="mr-3 w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span className="text-lg">Découvrir l'Artisanat</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/10 to-gold/0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -inset-1 border border-gold/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
            </div>

            {/* Statistiques rapides */}
            <div className="flex flex-wrap justify-center gap-8 mt-16">
              {achievements.map((item, index) => (
                <div key={index} className="text-center group">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                    <div className="text-3xl font-bold text-blanc group-hover:text-gold transition-colors">
                      {item.value}
                    </div>
                  </div>
                  <div className="text-sm text-blanc/60">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Indicateur de scroll élégant */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="relative">
            <div className="w-10 h-16 border-2 border-gold/30 rounded-full flex justify-center backdrop-blur-sm">
              <div className="w-2 h-6 bg-gradient-to-b from-gold via-champagne to-gold rounded-full mt-4 animate-pulse" />
            </div>
            <div className="absolute -inset-6 border border-gold/10 rounded-full animate-ping" />
            <div className="absolute -inset-8 border border-gold/5 rounded-full animate-ping" style={{animationDelay: '1s'}} />
          </div>
        </div>
      </section>

      {/* Section Valeurs Premium - Enhanced */}
      <section className="py-32 bg-gradient-to-b from-transparent via-black/30 to-black/50">
        <div className="container-luxe">
          <div className="text-center mb-20 observe-me">
            <div className="inline-flex items-center space-x-3 mb-6">
              <div className="w-2 h-10 bg-gradient-to-b from-gold to-champagne rounded-full" />
              <h2 className="text-5xl md:text-6xl font-display">
                L'Excellence <span className="text-gradient-gold">Inégalée</span>
              </h2>
              <div className="w-2 h-10 bg-gradient-to-b from-champagne to-gold rounded-full" />
            </div>
            <p className="text-blanc/70 max-w-2xl mx-auto text-xl">
              Notre quête de perfection se manifeste dans chaque création, 
              définissant de nouveaux standards dans l'univers du luxe.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { 
                icon: Award, 
                title: "Qualité Exceptionnelle", 
                desc: "Chaque pièce est certifiée par nos experts avec une garantie à vie et un suivi d'authenticité",
                gradient: "from-gold/20 to-champagne/20",
                stats: "Certifiée 24K"
              },
              { 
                icon: Shield, 
                title: "Authenticité Garantie", 
                desc: "Système de traçabilité blockchain et certificats d'authenticité holographiques uniques",
                gradient: "from-blue-500/20 to-cyan-500/20",
                stats: "100% Vérifiée"
              },
              { 
                icon: Sparkles, 
                title: "Édition Limitée", 
                desc: "Produits exclusifs numérotés à la main et signés personnellement par l'artisan créateur",
                gradient: "from-purple-500/20 to-pink-500/20",
                stats: "Pièce Unique"
              },
            ].map((item, index) => (
              <div 
                key={index}
                className="glass-card-intense p-10 text-center observe-me hover-lift group relative overflow-hidden border border-white/10 hover:border-gold/30 transition-all duration-700"
              >
                {/* Fond animé gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                
                {/* Effet de brillance */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                
                {/* Icône animée */}
                <div className="relative z-10">
                  <div className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-gold to-champagne flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl shadow-gold/20">
                    <item.icon className="w-12 h-12 text-noir" />
                  </div>
                  
                  {/* Badge statistique */}
                  <div className="absolute top-6 right-6">
                    <div className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-xs font-bold text-gold">
                      {item.stats}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-display mb-4 group-hover:text-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="text-blanc/70 leading-relaxed text-lg">
                    {item.desc}
                  </p>
                  
                  {/* Ligne décorative */}
                  <div className="w-16 h-0.5 bg-gradient-to-r from-gold/50 to-champagne/50 mx-auto mt-6 rounded-full group-hover:w-24 transition-all duration-500" />
                </div>

                {/* Effet de bordure animée */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gold/20 transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Exclusive - Galerie Ultra Premium */}
      <section className="py-32 relative">
        {/* Fond décoratif */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30" />
        
        <div className="container-luxe relative z-10">
          <div className="text-center mb-20 observe-me">
            <div className="flex items-center justify-center space-x-6 mb-10">
              <div className="w-20 h-px bg-gradient-to-r from-transparent to-gold/50" />
              <div className="relative">
                <span className="text-gold font-accent italic text-2xl tracking-widest">CRÉATIONS SIGNATURES</span>
                <div className="absolute -bottom-2 left-1/4 right-1/4 h-px bg-gradient-to-r from-gold to-transparent" />
              </div>
              <div className="w-20 h-px bg-gradient-to-l from-transparent to-gold/50" />
            </div>
            
            <h2 className="text-6xl md:text-7xl font-display mb-8">
              <span className="text-blanc">Collection</span>{' '}
              <span className="text-gradient-gold relative">
                Exclusive
                <div className="absolute -inset-4 bg-gradient-to-r from-gold/10 via-transparent to-champagne/10 blur-3xl rounded-full" />
              </span>
            </h2>
            
            <p className="text-blanc/60 text-xl max-w-3xl mx-auto leading-relaxed">
              Des pièces rares qui transcendent le temps, créées pour les connaisseurs 
              exigeants en quête d'authenticité et de perfection.
            </p>
          </div>

          {/* Grille de produits avec effets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-20">
            {featuredProducts.map((product, index) => (
              <div 
                key={product.id}
                className="observe-me relative group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Effet de halo */}
                <div className="absolute -inset-4 bg-gradient-to-br from-gold/5 via-transparent to-champagne/5 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700" />
                
                <div className="relative">
                  <ProductCard product={product} />
                  
                  {/* Overlay info premium au hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl overflow-hidden">
                    <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-full group-hover:translate-y-0 transition-transform duration-700">
                      <div className="glass-card-intense p-6 backdrop-blur-lg border border-white/10">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-blanc/20'}`}
                              />
                            ))}
                            <span className="text-sm text-blanc/60 ml-2">{product.rating}/5</span>
                          </div>
                          <CheckCircle className="w-5 h-5 text-emerald-400" />
                        </div>
                        
                        <p className="text-sm text-blanc/80 mb-4 leading-relaxed">{product.description}</p>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                          <div className="flex items-center space-x-3">
                            <Clock className="w-4 h-4 text-gold" />
                            <span className="text-xs text-blanc/60">Livraison express 24h</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                            <span className="text-xs text-emerald-400">En stock</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bouton voir plus élégant */}
          <div className="text-center">
            <button 
              onClick={() => navigate('/collections')}
              className="group inline-flex items-center space-x-4 px-10 py-5 rounded-full border-2 border-white/20 hover:border-gold text-blanc hover:text-gold transition-all duration-500 hover:scale-105 backdrop-blur-sm"
            >
              <span className="text-lg font-semibold">Découvrir toute la collection</span>
              <div className="relative">
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                <div className="absolute -inset-2 bg-gradient-to-r from-gold/0 to-gold/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Section Artisanat d'Exception - Ultra Premium */}
      <section className="py-32 bg-gradient-to-b from-black/60 via-noir to-black/80 relative overflow-hidden">
        {/* Effets de fond */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-champagne/20 to-transparent" />
        </div>
        
        <div className="container-luxe relative z-10">
          <div className="text-center mb-24 observe-me">
            <div className="inline-flex items-center justify-center space-x-4 mb-10">
              <Hand className="w-10 h-10 text-gold animate-pulse-gentle" />
              <h2 className="text-6xl md:text-7xl font-display">
                L'<span className="text-gradient-gold">Art</span> du{' '}
                <span className="relative">
                  Savoir-Faire
                  <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-gold via-champagne to-gold" />
                </span>
              </h2>
              <Hand className="w-10 h-10 text-champagne animate-pulse-gentle" style={{animationDelay: '0.5s'}} />
            </div>
            
            <p className="text-blanc/70 text-2xl font-accent italic max-w-4xl mx-auto leading-relaxed">
              "Derrière chaque pièce Élégance se cache un artisan dévoué, 
              dont les mains expertes et le cœur passionné transforment 
              la matière en légende intemporelle."
              <span className="block text-gold text-lg mt-4">— Abdelaziz Mahamat Louky</span>
            </p>
          </div>

          {/* Processus Artisanal - Timeline Premium */}
          <div className="mb-32">
            <h3 className="text-4xl font-display text-center mb-16 text-gold relative">
              <span className="relative z-10">Le Processus d'Excellence</span>
              <div className="absolute -bottom-4 left-1/3 right-1/3 h-1 bg-gradient-to-r from-gold/50 to-champagne/50 blur-sm" />
            </h3>
            
            <div className="relative">
              {/* Ligne de timeline */}
              <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-gold/20 via-champagne/20 to-gold/20 transform -translate-y-1/2" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                {artisanProcess.map((step) => (
                  <div 
                    key={step.step}
                    className="relative group observe-me"
                  >
                    {/* Point de timeline */}
                    <div className="hidden lg:block absolute top-1/2 -right-5 w-10 h-10 rounded-full bg-gradient-to-br from-gold to-champagne flex items-center justify-center text-noir font-bold text-lg z-20 transform -translate-y-1/2">
                      {step.step}
                    </div>
                    
                    {/* Carte d'étape premium */}
                    <div className={`glass-card-intense p-10 h-full relative overflow-hidden ${step.gradient} border border-white/10 hover:border-gold/30 transition-all duration-700`}>
                      {/* Numéro flottant */}
                      <div className="absolute -top-5 -left-5 w-16 h-16 rounded-2xl bg-gradient-to-br from-gold to-champagne flex items-center justify-center text-noir font-bold text-2xl z-10 shadow-2xl shadow-gold/30">
                        {step.step}
                      </div>
                      
                      <div className="relative z-10">
                        {/* Icône animée */}
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 mx-auto">
                          <step.icon className="w-10 h-10 text-gold" />
                        </div>
                        
                        <h4 className="text-2xl font-display mb-4 text-center group-hover:text-gold transition-colors duration-300">
                          {step.title}
                        </h4>
                        
                        <p className="text-blanc/80 text-center mb-6 leading-relaxed">
                          {step.description}
                        </p>
                        
                        {/* Timeline info */}
                        <div className="flex items-center justify-between pt-6 border-t border-white/10">
                          <span className="text-sm text-gold flex items-center justify-center w-full">
                            <Clock className="w-4 h-4 mr-2" />
                            {step.duration}
                          </span>
                        </div>
                      </div>
                      
                      {/* Effet de brillance */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Artisans Maîtres - Galerie Premium */}
          <div>
            <h3 className="text-4xl font-display text-center mb-16 relative">
              <span className="relative z-10">
                Nos <span className="text-gradient-gold">Artisans d'Exception</span>
              </span>
              <div className="absolute -bottom-4 left-1/4 right-1/4 h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {artisans.map((artisan) => (
                <div 
                  key={artisan.id}
                  className="group relative observe-me"
                >
                  {/* Effet de halo */}
                  <div className="absolute -inset-4 bg-gradient-to-br from-gold/10 via-transparent to-champagne/10 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700" />
                  
                  <div className="glass-card-intense overflow-hidden h-full relative border border-white/10 hover:border-gold/30 transition-all duration-500">
                    {/* Photo artisan avec effet */}
                    <div className="relative h-80 overflow-hidden">
                      <img 
                        src={artisan.image}
                        alt={artisan.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                      
                      {/* Badge expérience animé */}
                      <div className="absolute top-6 right-6 px-5 py-2 rounded-full bg-gradient-to-r from-gold/90 to-champagne/90 backdrop-blur-sm shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <span className="text-noir font-bold text-sm">{artisan.experience}</span>
                      </div>
                    </div>
                    
                    {/* Informations artisan */}
                    <div className="p-10">
                      <div className="mb-6">
                        <h4 className="text-2xl font-display mb-2 group-hover:text-gold transition-colors">
                          {artisan.name}
                        </h4>
                        <div className="text-gold font-medium text-lg">{artisan.title}</div>
                      </div>
                      
                      <div className="mb-8">
                        <div className="flex items-center space-x-3 mb-4">
                          <Gem className="w-5 h-5 text-gold" />
                          <span className="text-blanc/90 font-medium">Spécialité : {artisan.specialty}</span>
                        </div>
                        
                        {/* Citation avec design */}
                        <div className="relative">
                          <div className="absolute -left-3 top-0 text-3xl text-gold/30">"</div>
                          <div className="text-blanc/70 italic text-lg leading-relaxed pl-6">
                            {artisan.quote}
                          </div>
                          <div className="absolute -right-3 bottom-0 text-3xl text-gold/30">"</div>
                        </div>
                      </div>
                      
                      {/* Stats artisan premium */}
                      <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gold mb-1">150+</div>
                          <div className="text-xs text-blanc/60 uppercase tracking-wider">Créations</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gold mb-1">98%</div>
                          <div className="text-xs text-blanc/60 uppercase tracking-wider">Satisfaction</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gold mb-1">25</div>
                          <div className="text-xs text-blanc/60 uppercase tracking-wider">Prix</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Signature animée */}
                    <div className="absolute bottom-6 right-6 opacity-30 group-hover:opacity-70 transition-opacity duration-500">
                      <div className="font-accent text-gold text-xl italic transform rotate-6">
                        Signé
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bannière Éditoriale - Ultra Premium */}
      <section className="py-32 relative overflow-hidden">
        {/* Effets de fond */}
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-black/30 to-champagne/5" />
        
        <div className="container-luxe relative z-10">
          <div className="relative glass-card-intense overflow-hidden group border border-white/10 hover:border-gold/30 transition-all duration-700">
            {/* Effets de lumière */}
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-gold/20 to-champagne/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-champagne/20 to-gold/10 rounded-full blur-3xl" />
            
            <div className="grid lg:grid-cols-2 relative z-10">
              {/* Contenu textuel premium */}
              <div className="p-16 lg:p-20 flex flex-col justify-center">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-12 h-0.5 bg-gradient-to-r from-gold to-champagne" />
                  <span className="text-gold font-accent italic text-xl tracking-[0.3em]">
                    L'ART DU DÉTAIL
                  </span>
                  <div className="w-12 h-0.5 bg-gradient-to-l from-champagne to-gold" />
                </div>
                
                <h3 className="text-5xl md:text-6xl font-display mb-10 leading-tight">
                  Chaque Pièce,
                  <span className="text-gradient-gold block mt-2">
                    Une Histoire Unique
                  </span>
                </h3>
                
                <div className="space-y-8 mb-12">
                  <p className="text-blanc/90 text-xl leading-relaxed">
                    Nos artisans consacrent des centaines d'heures à créer des œuvres 
                    qui transcendent le temps. De la sélection des matériaux à la 
                    finition ultime, chaque étape est exécutée avec une précision absolue, 
                    transformant la matière en héritage précieux.
                  </p>
                  
                  {/* Stats inline */}
                  <div className="flex flex-wrap gap-8">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-champagne flex items-center justify-center">
                        <Users className="w-6 h-6 text-noir" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gold">12</div>
                        <div className="text-sm text-blanc/70">Artisans experts</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <Clock className="w-6 h-6 text-noir" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gold">80h+</div>
                        <div className="text-sm text-blanc/70">Travail minimum</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-noir" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gold">1832</div>
                        <div className="text-sm text-blanc/70">Depuis</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Boutons d'action */}
                <div className="flex flex-col sm:flex-row gap-6">
                  <button className="btn-gold group text-lg px-10 py-5">
                    <span className="flex items-center">
                      Découvrir notre Savoir-Faire
                      <ArrowRight className="ml-4 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </span>
                  </button>
                  
                  <button className="px-10 py-5 rounded-full border-2 border-white/20 hover:border-gold text-blanc hover:text-gold transition-all duration-300 flex items-center justify-center space-x-3 text-lg group">
                    <Eye className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    <span>Visite Virtuelle de l'Atelier</span>
                  </button>
                </div>
              </div>
              
              {/* Image artisanale premium */}
              <div className="relative min-h-[600px] lg:min-h-auto overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/30 via-champagne/20 to-transparent" />
                
                {/* Image principale */}
                <img 
                  src="https://images.unsplash.com/photo-1605100940451-5c4c0a6b6c5b?w=1200&auto=format&fit=crop"
                  alt="Artisanat d'exception"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                />
                
                {/* Overlay d'informations premium */}
                <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-black via-black/90 to-transparent">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gold mb-2 uppercase tracking-widest">Atelier Principal</div>
                      <div className="text-2xl font-display flex items-center">
                        <MapPin className="w-5 h-5 mr-2 text-champagne" />
                        Paris, Rue de la Paix
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-5xl font-bold text-gold font-display">1832</div>
                      <div className="text-sm text-blanc/60">Année de fondation</div>
                    </div>
                  </div>
                </div>
                
                {/* Badge vintage premium */}
                <div className="absolute top-10 right-10 w-32 h-32 rounded-full border-4 border-gold/30 flex items-center justify-center rotate-12 group-hover:rotate-0 transition-all duration-700">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gold">★</div>
                    <div className="text-xs text-gold mt-2 tracking-widest">Depuis 5 générations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Contact & Newsletter - Personalisée */}
      <section className="py-32 bg-gradient-to-b from-black to-noir">
        <div className="container-luxe">
          <div className="max-w-6xl mx-auto glass-card-intense p-16 text-center relative overflow-hidden border border-white/10">
            {/* Effets décoratifs */}
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-gradient-to-br from-gold/10 to-champagne/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-gradient-to-tr from-champagne/10 to-gold/5 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              {/* Badge personnel */}
              <div className="inline-flex items-center space-x-3 px-6 py-3 rounded-full bg-gradient-to-r from-gold/10 to-champagne/5 backdrop-blur-sm border border-gold/30 mb-10">
                <Sparkles className="w-5 h-5 text-gold" />
                <span className="text-sm font-medium bg-gradient-to-r from-gold to-champagne bg-clip-text text-transparent">
                  Conçu avec passion par Abdelaziz Mahamat Louky
                </span>
              </div>
              
              <Sparkles className="w-16 h-16 text-gold mx-auto mb-8 animate-pulse" />
              
              <h3 className="text-5xl font-display mb-10">
                Accédez aux <span className="text-gradient-gold">Collections Privées</span>
              </h3>
              
              <p className="text-blanc/70 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                Inscrivez-vous pour recevoir en avant-première nos nouvelles créations, 
                invitations aux événements exclusifs et contenus sur l'artisanat de luxe.
              </p>
              
              {/* Formulaire premium */}
              <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto mb-12">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="flex-1 px-8 py-5 bg-white/5 border border-white/10 rounded-full 
                           text-blanc placeholder:text-blanc/40 focus:outline-none 
                           focus:border-gold transition-colors backdrop-blur-sm text-lg"
                />
                <button className="btn-gold px-10 py-5 text-lg whitespace-nowrap">
                  S'inscrire
                </button>
              </div>
              
              {/* Informations de contact personnelles */}
              <div className="border-t border-white/10 pt-12">
                <h4 className="text-lg font-semibold text-gold mb-8">
                  Pour toute collaboration ou opportunité professionnelle
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                  <a 
                    href="tel:+237694666740"
                    className="flex flex-col items-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-champagne flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Phone className="w-8 h-8 text-noir" />
                    </div>
                    <div className="text-lg font-semibold mb-2">+237 694 666 740</div>
                    <div className="text-sm text-blanc/60">Disponible 7j/7</div>
                  </a>
                  
                  <a 
                    href="mailto:contact@elegance.com"
                    className="flex flex-col items-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Mail className="w-8 h-8 text-noir" />
                    </div>
                    <div className="text-lg font-semibold mb-2">contact@elegance.com</div>
                    <div className="text-sm text-blanc/60">Réponse sous 24h</div>
                  </a>
                  
                  <div className="flex flex-col items-center p-6 rounded-2xl bg-white/5">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-4">
                      <MapPin className="w-8 h-8 text-noir" />
                    </div>
                    <div className="text-lg font-semibold mb-2">Yaoundé, Cameroun</div>
                    <div className="text-sm text-blanc/60">Disponible en remote</div>
                  </div>
                </div>
                
                <p className="text-sm text-blanc/40 mt-12 pt-8 border-t border-white/10">
                  En vous inscrivant, vous acceptez nos conditions d'utilisation et politique de confidentialité.
                  <br />
                  <span className="text-gold">© 2024 Élégance - Tous droits réservés. Développé avec passion par Abdelaziz Mahamat Louky</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;