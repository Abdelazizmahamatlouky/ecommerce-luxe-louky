import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Filter, Grid, List, Sparkles, ChevronRight, Gem, 
  Watch,  Diamond, Crown, Star, Users, Clock,
  ArrowRight,  Award, Shield
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { featuredProducts, newArrivals, luxuryProducts } from '../data/products';

const CollectionsPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Fix pour les produits - ajout de l'image manquante
  const enhancedProducts = {
    // Ligne 18-20 - Corriger les références à 'image'
    featured: featuredProducts.map(p => ({ ...p, image: p.images?.[0] || 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49' })),
    new: newArrivals.map(p => ({ ...p, image: p.images?.[0] || 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49' })),
    luxury: luxuryProducts.map(p => ({ ...p, image: p.images?.[0] || 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49' }))
    };

  const collections = [
    { 
      id: 1, 
      name: 'Haute Joaillerie', 
      count: 24, 
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop',
      icon: Diamond,
      color: 'from-purple-900/40 via-violet-900/30 to-fuchsia-900/20',
      description: 'Bijoux exceptionnels sertis de pierres précieuses'
    },
    { 
      id: 2, 
      name: 'Horlogerie d\'Exception', 
      count: 18, 
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&auto=format&fit=crop',
      icon: Watch,
      color: 'from-amber-900/40 via-yellow-900/30 to-gold/20',
      description: 'Montres mécaniques de précision'
    },
    { 
      id: 3, 
      name: 'Maroquinerie Luxe', 
      count: 32, 
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop',
      
      color: 'from-brown-900/40 via-amber-900/30 to-yellow-900/20',
      description: 'Sacs et accessoires en cuirs rares'
    },
    { 
      id: 4, 
      name: 'Accessoires Signature', 
      count: 45, 
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&auto=format&fit=crop',
      icon: Gem,
      color: 'from-blue-900/40 via-sky-900/30 to-cyan-900/20',
      description: 'Pièces d\'exception pour le quotidien'
    },
    { 
      id: 5, 
      name: 'Prêt-à-Porter', 
      count: 67, 
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop',
      icon: Crown,
      color: 'from-rose-900/40 via-pink-900/30 to-fuchsia-900/20',
      description: 'Vêtements sur mesure et exclusifs'
    },
    { 
      id: 6, 
      name: 'Édition Limitée', 
      count: 12, 
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&auto=format&fit=crop',
      icon: Star,
      color: 'from-gold/40 via-champagne/30 to-amber-900/20',
      description: 'Pièces uniques numérotées et signées'
    },
  ];

  const categories = [
    { name: 'Toutes', count: 198, icon: Sparkles },
    { name: 'Bijoux', count: 56, icon: Diamond },
    { name: 'Montres', count: 34, icon: Watch },
    { name: 'Sacs', count: 42},
    { name: 'Accessoires', count: 45, icon: Gem },
    { name: 'Parfums', count: 21, icon: Crown },
  ];

  const filters = ['Nouveautés', 'Best-sellers', 'Exclusif', 'En promotion', 'Édition limitée'];

  return (
    <div className="pt-24 pb-20">
      {/* Hero Section - Ultra Luxueuse */}
      <div className="relative min-h-[70vh] overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
        {/* Background animé */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-champagne/5 to-gold/5" />
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-gold/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-champagne/10 to-transparent rounded-full blur-3xl" />
        </div>

        {/* Contenu Hero */}
        <div className="container-luxe relative h-full flex flex-col justify-center">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge prestige */}
            <div className="inline-flex items-center space-x-3 px-8 py-4 rounded-full bg-gradient-to-r from-gold/10 to-champagne/5 backdrop-blur-sm border border-gold/30 mb-12 group hover:from-gold/20 hover:to-champagne/10 transition-all duration-500">
              <Sparkles className="w-6 h-6 text-gold animate-pulse" />
              <span className="text-lg font-medium bg-gradient-to-r from-gold to-champagne bg-clip-text text-transparent">
                COLLECTIONS PRESTIGE • ÉDITIONS 2024
              </span>
            </div>
            
            {/* Titre principal */}
            <h1 className="text-6xl md:text-8xl font-display mb-8 leading-[0.9]">
              <span className="text-blanc block mb-4">Nos Univers</span>
              <span className="text-gradient-gold block">d'Exception</span>
            </h1>
            
            {/* Description */}
            <div className="relative inline-block mb-12">
              <p className="text-2xl md:text-3xl text-blanc/80 font-accent italic max-w-3xl mx-auto leading-relaxed">
                Découvrez des mondes où chaque détail est une œuvre d'art, 
                chaque pièce une histoire à raconter.
              </p>
              <div className="absolute -bottom-2 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">198</div>
                <div className="text-sm text-blanc/60 uppercase tracking-wider">Pièces uniques</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">26</div>
                <div className="text-sm text-blanc/60 uppercase tracking-wider">Artisans experts</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">1832</div>
                <div className="text-sm text-blanc/60 uppercase tracking-wider">Années d'histoire</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">98.7%</div>
                <div className="text-sm text-blanc/60 uppercase tracking-wider">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2 animate-bounce">
            <span className="text-sm text-blanc/60">Explorer</span>
            <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center">
              <div className="w-1.5 h-4 bg-gradient-to-b from-gold to-champagne rounded-full mt-2" />
            </div>
          </div>
        </div>
      </div>

      <div className="container-luxe mt-20">
        {/* Catégories */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-display">Catégories d'Excellence</h2>
            <button className="flex items-center space-x-2 text-gold hover:text-champagne transition-colors">
              <span>Tout voir</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`group p-6 rounded-2xl transition-all duration-500 ${
                  selectedCategory === category.name
                    ? 'bg-gradient-to-br from-gold/20 to-champagne/20 border-2 border-gold'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-gold/10 to-champagne/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {category.icon && React.createElement(category.icon, {
                    className: `w-6 h-6 ${selectedCategory === category.name ? 'text-gold' : 'text-blanc/60'}`
                    })}
                  </div>
                  <div className={`font-semibold mb-1 ${
                    selectedCategory === category.name ? 'text-gold' : 'text-blanc'
                  }`}>
                    {category.name}
                  </div>
                  <div className="text-sm text-blanc/60">{category.count} pièces</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Collections Premium */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-0.5 bg-gold" />
                <span className="text-gold font-accent italic tracking-widest">COLLECTIONS SIGNATURE</span>
              </div>
              <h2 className="text-4xl font-display">Univers Exclusifs</h2>
            </div>
            <button className="btn-outline-gold">
              Découvrir toutes les collections
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection) => (
              <div
                key={collection.id}
                className="group relative overflow-hidden rounded-3xl hover-lift"
                onClick={() => navigate(`/collections/${collection.id}`)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${collection.color} opacity-50`} />
                
                <div className="relative h-96 overflow-hidden rounded-3xl">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                  
                  {/* Contenu overlay */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center space-x-2 mb-4">
                        <div className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center">
                          {collection.icon && React.createElement(collection.icon, {
                        className: "w-4 h-4 text-gold"
                        })}
                        </div>
                        <span className="text-sm font-medium text-gold">COLLECTION</span>
                      </div>
                      
                      <h3 className="text-3xl font-display mb-3">{collection.name}</h3>
                      <p className="text-blanc/80 mb-6">{collection.description}</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-gold mb-1">{collection.count}</div>
                        <div className="text-sm text-blanc/60">pièces uniques</div>
                      </div>
                      <div className="px-4 py-2 rounded-full bg-gradient-to-r from-gold to-champagne text-noir font-semibold group-hover:scale-105 transition-transform">
                        Découvrir →
                      </div>
                    </div>
                  </div>
                  
                  {/* Badge exclusive */}
                  <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-black/50 backdrop-blur-sm border border-gold/30">
                    <span className="text-sm text-gold font-medium">EXCLUSIF</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filtres et tri */}
        <div className="glass-card-intense p-8 mb-12">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            {/* Filtres */}
            <div className="flex-1">
              <div className="flex items-center space-x-6 mb-4">
                <div className="flex items-center space-x-3">
                  <Filter className="w-6 h-6 text-gold" />
                  <span className="text-lg font-semibold">Filtrer par :</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {filters.map((filter) => (
                    <button
                      key={filter}
                      className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Tri et vue */}
            <div className="flex items-center space-x-6">
              {/* Boutons vue */}
              <div className="flex items-center space-x-2 bg-white/5 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-gold text-noir' : 'hover:bg-white/10'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 rounded-lg transition-all ${viewMode === 'list' ? 'bg-gold text-noir' : 'hover:bg-white/10'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              {/* Sélecteur de tri */}
              <select className="bg-white/5 border border-white/10 rounded-xl px-6 py-3 focus:outline-none focus:border-gold transition-colors">
                <option>Trier par pertinence</option>
                <option>Prix croissant</option>
                <option>Prix décroissant</option>
                <option>Nouveautés</option>
                <option>Plus populaires</option>
              </select>
            </div>
          </div>
        </div>

        {/* Nouveautés */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Sparkles className="w-6 h-6 text-gold animate-pulse" />
                <span className="text-gold font-accent italic tracking-widest">NOUVEAUTÉS EXCLUSIVES</span>
              </div>
              <h2 className="text-4xl font-display">Découvertes Récentes</h2>
            </div>
            <button className="btn-outline-gold group">
              <span className="flex items-center">
                Voir toutes les nouveautés
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {enhancedProducts.new.slice(0, 4).map((product) => (
              <div key={product.id} className="animate-fade-in-up">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* Best-sellers */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Star className="w-6 h-6 text-gold fill-gold" />
                <span className="text-gold font-accent italic tracking-widest">BEST-SELLERS</span>
              </div>
              <h2 className="text-4xl font-display">Les Plus Appréciés</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {enhancedProducts.featured.slice(0, 4).map((product) => (
              <div key={product.id} className="animate-fade-in-up">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* Édition limitée */}
        <div className="mb-20">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1920&auto=format&fit=crop"
              alt="Édition limitée"
              className="w-full h-96 object-cover"
            />
            
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="container-luxe">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center space-x-3 mb-6">
                    <Crown className="w-8 h-8 text-gold" />
                    <span className="text-gold font-accent italic tracking-widest">ÉDITION LIMITÉE</span>
                  </div>
                  
                  <h3 className="text-4xl font-display mb-6">
                    Pièces Uniques &amp; Numérotées
                  </h3>
                  
                  <p className="text-xl text-blanc/80 mb-8">
                    Découvrez nos créations les plus exclusives, produites en série 
                    limitée et signées par nos maîtres artisans.
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <button className="btn-gold group">
                      <span className="flex items-center">
                        Explorer l'édition limitée
                        <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                      </span>
                    </button>
                    
                    <button className="px-8 py-4 rounded-full border-2 border-white/20 hover:border-gold text-blanc hover:text-gold transition-all duration-300">
                      <span className="flex items-center">
                        <Users className="mr-3 w-5 h-5" />
                        Liste d'attente
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pourquoi nous choisir */}
        <div className="glass-card-intense p-12 mb-20">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-display mb-6">
              L'Excellence <span className="text-gradient-gold">Élégance</span>
            </h3>
            <p className="text-blanc/70 text-lg max-w-3xl mx-auto">
              Ce qui fait de nous la référence incontournable dans le monde du luxe.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-gold to-champagne flex items-center justify-center">
                <Award className="w-12 h-12 text-noir" />
              </div>
              <h4 className="text-2xl font-display mb-4">Savoir-Faire Ancestral</h4>
              <p className="text-blanc/70">
                Techniques artisanales transmises depuis 5 générations, 
                perfectionnées au fil des décennies.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Shield className="w-12 h-12 text-noir" />
              </div>
              <h4 className="text-2xl font-display mb-4">Garantie à Vie</h4>
              <p className="text-blanc/70">
                Chaque pièce est accompagnée d'une garantie internationale 
                et d'un service d'entretien exclusif.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Clock className="w-12 h-12 text-noir" />
              </div>
              <h4 className="text-2xl font-display mb-4">Service Personnalisé</h4>
              <p className="text-blanc/70">
                Un conseiller dédié vous accompagne dans chaque étape, 
                de la sélection à l'entretien de votre pièce.
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="text-center relative overflow-hidden rounded-3xl p-12 bg-gradient-to-br from-gold/5 via-champagne/5 to-gold/5">
          {/* Effets décoratifs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-gold/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-champagne/10 to-transparent rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <Sparkles className="w-12 h-12 text-gold mx-auto mb-6 animate-pulse" />
            
            <h3 className="text-4xl font-display mb-6">
              Accédez aux <span className="text-gradient-gold">Collections Privées</span>
            </h3>
            
            <p className="text-blanc/70 text-lg mb-10 max-w-2xl mx-auto">
              Inscrivez-vous pour recevoir en avant-première nos nouvelles créations 
              et invitations aux événements exclusifs réservés à notre cercle privé.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-full 
                         text-blanc placeholder:text-blanc/40 focus:outline-none 
                         focus:border-gold transition-colors backdrop-blur-sm"
              />
              <button className="btn-gold px-8 py-4 whitespace-nowrap">
                S'inscrire
              </button>
            </div>
            
            <p className="text-sm text-blanc/40 mt-6">
              En vous inscrivant, vous acceptez nos conditions et politique de confidentialité.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionsPage;