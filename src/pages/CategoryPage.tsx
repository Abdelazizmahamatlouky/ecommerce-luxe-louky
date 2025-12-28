import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Filter, Star,  Grid, List, 
  ChevronDown, Sparkles,  Shield, Gem,  
  Heart, Eye, ShoppingBag,  Award
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { featuredProducts } from '../data/products';

const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [sortOpen, setSortOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('Tous');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categoryData = {
    homme: {
      title: 'Collection Homme',
      description: 'Élégance masculine intemporelle pour l\'homme moderne',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&auto=format&fit=crop',
      heroImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&auto=format&fit=crop',
      color: 'from-blue-900/40 via-sky-900/30 to-cyan-900/20',
      accentColor: 'from-blue-500 to-cyan-500',
      stats: {
        products: 156,
        artisans: 8,
        satisfaction: 98.7,
        years: 12
      }
    },
    femme: {
      title: 'Collection Femme',
      description: 'Féminité raffinée et sophistication absolue',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&auto=format&fit=crop',
      heroImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&auto=format&fit=crop',
      color: 'from-rose-900/40 via-pink-900/30 to-fuchsia-900/20',
      accentColor: 'from-rose-500 to-pink-500',
      stats: {
        products: 189,
        artisans: 12,
        satisfaction: 99.2,
        years: 15
      }
    },
    luxe: {
      title: 'Collection Luxe',
      description: 'L\'ultime expression du raffinement et de l\'exclusivité',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1920&auto=format&fit=crop',
      heroImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1920&auto=format&fit=crop',
      color: 'from-amber-900/40 via-yellow-900/30 to-gold/20',
      accentColor: 'from-gold to-champagne',
      stats: {
        products: 87,
        artisans: 6,
        satisfaction: 99.8,
        years: 25
      }
    }
  };

  const currentCategory = categoryData[category as keyof typeof categoryData] || categoryData.luxe;

  // Fix pour les produits - ajout de l'image manquante
  const categoryProducts = featuredProducts.map(product => ({
    ...product,
    image: product.images?.[0] || 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49'
  }));

  const filters = ['Tous', 'Nouveautés', 'Best-sellers', 'Exclusif', 'En promotion', 'Édition limitée'];
  const sortOptions = [
    { label: 'Pertinence', value: 'relevance' },
    { label: 'Prix croissant', value: 'price-asc' },
    { label: 'Prix décroissant', value: 'price-desc' },
    { label: 'Nouveautés', value: 'newest' },
    { label: 'Plus populaires', value: 'popular' }
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Hero Section - Ultra Sublime */}
      <div className={`relative min-h-[80vh] overflow-hidden bg-gradient-to-br ${currentCategory.color}`}>
        {/* Background Parallax */}
        <div className="absolute inset-0">
          <img
            src={currentCategory.heroImage}
            alt={currentCategory.title}
            className="w-full h-full object-cover opacity-20 scale-110"
            style={{ filter: 'brightness(0.3)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        </div>

        {/* Particules animées */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-[2px] h-[2px] bg-gradient-to-r from-gold to-champagne rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                opacity: 0.3 + Math.random() * 0.7
              }}
            />
          ))}
        </div>

        {/* Contenu Hero */}
        <div className="container-luxe relative h-full flex flex-col justify-center">
          <div className="max-w-4xl">
            {/* Navigation */}
            <div className="flex items-center justify-between mb-12">
              <button
                onClick={() => navigate(-1)}
                className="group flex items-center space-x-3 px-6 py-3 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 hover:border-gold transition-all duration-300"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="text-blanc/80 group-hover:text-gold">Retour</span>
              </button>
              
              <div className="flex items-center space-x-3">
                <Sparkles className="w-6 h-6 text-gold animate-pulse" />
                <span className="text-sm text-gold font-medium">COLLECTION EXCLUSIVE</span>
              </div>
            </div>

            {/* Titre principal */}
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-px bg-gradient-to-r from-gold to-transparent" />
                <span className="text-gold font-accent italic tracking-widest">COLLECTION PRESTIGE</span>
                <div className="w-16 h-px bg-gradient-to-l from-gold to-transparent" />
              </div>
              
              <h1 className="text-6xl md:text-8xl font-display mb-6 leading-[0.9]">
                <span className="block text-blanc opacity-90">{currentCategory.title.split(' ')[0]}</span>
                <span className={`bg-gradient-to-r ${currentCategory.accentColor} bg-clip-text text-transparent`}>
                  {currentCategory.title.split(' ').slice(1).join(' ')}
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-2xl md:text-3xl text-blanc/80 font-accent italic mb-12 max-w-3xl leading-relaxed">
              {currentCategory.description}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {Object.entries(currentCategory.stats).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gold mb-2">
                    {typeof value === 'number' && value % 1 !== 0 ? value.toFixed(1) : value}
                    {key === 'satisfaction' && '%'}
                  </div>
                  <div className="text-sm text-blanc/60 uppercase tracking-wider">
                    {key === 'products' && 'Pièces uniques'}
                    {key === 'artisans' && 'Artisans experts'}
                    {key === 'satisfaction' && 'Satisfaction'}
                    {key === 'years' && 'Ans d\'excellence'}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4">
              <button className="btn-gold group">
                <span className="flex items-center">
                  Explorer la collection
                  <ArrowLeft className="ml-3 w-5 h-5 rotate-180 group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
              <button className="px-8 py-4 rounded-full border-2 border-white/20 hover:border-gold text-blanc hover:text-gold transition-all duration-300 group">
                <span className="flex items-center">
                  <Eye className="mr-3 w-5 h-5" />
                  Visite virtuelle
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center space-y-4">
            <span className="text-sm text-blanc/60 animate-pulse">Découvrir</span>
            <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gradient-to-b from-gold to-champagne rounded-full mt-2 animate-bounce" />
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="container-luxe mt-20">
        {/* Barre de contrôle */}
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
                      onClick={() => setSelectedFilter(filter)}
                      className={`px-5 py-2.5 rounded-full transition-all duration-300 ${
                        selectedFilter === filter
                          ? 'bg-gradient-to-r from-gold to-champagne text-noir font-bold'
                          : 'bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Tags populaires */}
              <div className="flex items-center space-x-4 mt-4">
                <span className="text-blanc/60 text-sm">Populaire :</span>
                {['Montres', 'Bijoux', 'Sacs', 'Accessoires'].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-sm hover:bg-white/10 cursor-pointer transition-colors">
                    {tag}
                  </span>
                ))}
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
              <div className="relative">
                <button
                  onClick={() => setSortOpen(!sortOpen)}
                  className="flex items-center space-x-3 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <span className="text-blanc/80">Trier par</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {sortOpen && (
                  <div className="absolute top-full right-0 mt-2 w-64 glass-card-intense p-4 space-y-2 z-50 animate-fade-in-up">
                    {sortOptions.map((option) => (
                      <button
                        key={option.value}
                        className="w-full text-left px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Grille de produits */}
        <div className={`mb-16 ${viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8' : 'space-y-6'}`}>
          {categoryProducts.map((product) => (
            viewMode === 'grid' ? (
              <div key={product.id} className="animate-fade-in-up">
                <ProductCard product={product} />
              </div>
            ) : (
              <div key={product.id} className="glass-card-intense p-6 flex items-center space-x-6 group hover-lift">
                <div className="relative w-48 h-48 rounded-2xl overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-display mb-2">{product.name}</h3>
                      <p className="text-blanc/60">{product.category}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gold mb-2">{product.price}€</div>
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 fill-gold text-gold" />
                        <span className="text-sm text-blanc/60">4.9/5</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-blanc/80 mb-6 line-clamp-2">
                    {product.description || 'Description exclusive disponible'}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10">
                        <Heart className="w-5 h-5" />
                      </button>
                      <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10">
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>
                    <button className="px-6 py-3 rounded-full bg-gradient-to-r from-gold to-champagne text-noir font-semibold hover:scale-105 transition-transform">
                      <ShoppingBag className="w-5 h-5 inline mr-2" />
                      Ajouter
                    </button>
                  </div>
                </div>
              </div>
            )
          ))}
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-20">
          <div className="text-blanc/60">
            Affichage de 1 à {Math.min(12, categoryProducts.length)} sur {categoryProducts.length} produits
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center">
              ←
            </button>
            
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                className={`w-10 h-10 rounded-lg transition-all ${
                  num === 1
                    ? 'bg-gradient-to-r from-gold to-champagne text-noir font-bold'
                    : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                {num}
              </button>
            ))}
            
            <span className="px-2">...</span>
            
            <button className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10">
              12
            </button>
            
            <button className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center">
              →
            </button>
          </div>
        </div>

        {/* Features premium */}
        <div className="glass-card-intense p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-gold to-champagne flex items-center justify-center">
                <Award className="w-10 h-10 text-noir" />
              </div>
              <h4 className="text-xl font-semibold mb-4">Certification d'Excellence</h4>
              <p className="text-blanc/70">
                Chaque pièce est certifiée par notre comité d'experts en artisanat de luxe.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Shield className="w-10 h-10 text-noir" />
              </div>
              <h4 className="text-xl font-semibold mb-4">Garantie Internationale</h4>
              <p className="text-blanc/70">
                Garantie mondiale de 5 ans avec service d'entretien premium inclus.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Gem className="w-10 h-10 text-noir" />
              </div>
              <h4 className="text-xl font-semibold mb-4">Matériaux Exceptionnels</h4>
              <p className="text-blanc/70">
                Sélection rigoureuse de matériaux rares et certifiés d'origine éthique.
              </p>
            </div>
          </div>
        </div>

        {/* Bannière CTA */}
        <div className="relative rounded-3xl overflow-hidden mb-20">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
          <img
            src="https://images.unsplash.com/photo-1605100940451-5c4c0a6b6c5b?w=1920&auto=format&fit=crop"
            alt="Artisanat"
            className="w-full h-96 object-cover"
          />
          
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="container-luxe">
              <div className="max-w-2xl">
                <h3 className="text-4xl font-display mb-6">
                  Une pièce sur mesure ?
                </h3>
                <p className="text-xl text-blanc/80 mb-8">
                  Rencontrez nos artisans pour créer la pièce unique qui correspond à vos aspirations.
                </p>
                <button className="btn-gold group">
                  <span className="flex items-center">
                    Prendre rendez-vous
                    <ArrowLeft className="ml-3 w-5 h-5 rotate-180 group-hover:translate-x-2 transition-transform" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="text-center glass-card-intense p-12">
          <Sparkles className="w-12 h-12 text-gold mx-auto mb-6 animate-pulse" />
          
          <h3 className="text-3xl font-display mb-6">
            Accédez aux <span className="text-gradient-gold">Nouveautés Exclusives</span>
          </h3>
          
          <p className="text-blanc/70 text-lg mb-10 max-w-2xl mx-auto">
            Soyez le premier à découvrir nos dernières créations et bénéficiez d'invitations 
            privilégiées à nos événements privés.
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
  );
};

export default CategoryPage;