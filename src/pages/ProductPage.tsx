import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Star, 
  Truck, 
  Shield, 
  RefreshCw, 
  
  CreditCard,
  
  ChevronRight,
  Share2,
  Heart
} from 'lucide-react';
import ProductModal from '../components/ProductModal';
import AddToCartButton from '../components/AddToCartButton';
import IconButton from '../components/IconButton';
import { products } from '../data/products';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const product = products.find(p => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl font-display mb-4">Produit non trouvé</h2>
          <button 
            onClick={() => navigate('/')}
            className="btn-outline-gold"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="pt-24 pb-20">
      {/* Navigation */}
      <div className="container-luxe mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-blanc/60 hover:text-blanc transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Retour</span>
        </button>
      </div>

      <div className="container-luxe">
        {/* Produit principal */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Galerie d'images */}
          <div className="space-y-6">
            {/* Image principale */}
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-noir via-black to-gray-900">
              <div className="absolute inset-0 p-8 flex items-center justify-center">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className={`w-full h-full object-contain transition-transform duration-500 cursor-zoom-in ${
                    isZoomed ? 'scale-150' : 'scale-100'
                  }`}
                  onClick={() => setIsZoomed(!isZoomed)}
                />
              </div>

              {/* Badges */}
              <div className="absolute top-6 left-6 flex flex-col gap-3">
                {product.isNew && (
                  <span className="px-4 py-2 bg-emerald-500/20 backdrop-blur-sm text-emerald-300 
                                 rounded-full text-sm font-bold animate-pulse-gentle">
                    NOUVEAU
                  </span>
                )}
                {product.isExclusive && (
                  <span className="px-4 py-2 bg-gradient-to-r from-gold/20 to-champagne/20 backdrop-blur-sm 
                                 text-gold rounded-full text-sm font-bold">
                    EXCLUSIF
                  </span>
                )}
                {product.isLimited && (
                  <span className="px-4 py-2 bg-rose-500/20 backdrop-blur-sm text-rose-300 
                                 rounded-full text-sm font-bold">
                    ÉDITION LIMITÉE
                  </span>
                )}
              </div>

              {/* Contrôles image */}
              <div className="absolute top-6 right-6 flex items-center space-x-3">
                <IconButton
                  icon={Share2}
                  variant="glass"
                  onClick={() => navigator.share?.({ 
                    title: product.name, 
                    text: product.description,
                    url: window.location.href 
                  })}
                  tooltip="Partager"
                />
                <IconButton
                  icon={Heart}
                  variant={isLiked ? "gold" : "glass"}
                  onClick={() => setIsLiked(!isLiked)}
                  tooltip={isLiked ? "Retirer des favoris" : "Ajouter aux favoris"}
                />
              </div>

              {/* Indicateur zoom */}
              {isZoomed && (
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 px-4 py-2 
                              bg-black/60 backdrop-blur-sm rounded-full text-sm">
                  Cliquez pour réduire
                </div>
              )}
            </div>

            {/* Miniatures */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedImage(index);
                    setIsZoomed(false);
                  }}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    selectedImage === index 
                      ? 'border-gold scale-105' 
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Vue ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent 
                                transition-opacity duration-300 ${
                                  selectedImage === index ? 'opacity-100' : 'opacity-0'
                                }`} />
                </button>
              ))}
            </div>
          </div>

          {/* Informations produit */}
          <div className="space-y-8">
            {/* En-tête */}
            <div>
              <span className="text-champagne/70 text-sm font-medium uppercase tracking-wider">
                {product.category}
              </span>
              <h1 className="text-5xl font-display mt-2 mb-4 leading-tight">
                {product.name}
              </h1>
              
              {/* Note */}
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-blanc/20'}`}
                    />
                  ))}
                </div>
                <span className="text-blanc/60">
                  {product.rating}/5 • {product.reviewCount} avis d'experts
                </span>
              </div>
            </div>

            {/* Prix */}
            <div className="pb-8 border-b border-white/10">
              <div className="flex items-baseline space-x-6 mb-2">
                <span className="text-6xl font-bold text-gradient-gold">
                  {product.price.toLocaleString()}€
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-3xl text-blanc/40 line-through">
                      {product.originalPrice.toLocaleString()}€
                    </span>
                    <span className="px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 
                                   backdrop-blur-sm text-emerald-300 rounded-full text-lg font-bold">
                      -{discount}%
                    </span>
                  </>
                )}
              </div>
              <p className="text-blanc/60">Inclus : TVA • Certification • Livraison assurée</p>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Description</h3>
              <p className="text-blanc/80 leading-relaxed text-lg font-accent">
                {product.description}
              </p>
            </div>

            {/* Sélecteurs */}
            <div className="space-y-8">
              {/* Couleurs */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Couleur Exclusive</h4>
                <div className="flex flex-wrap gap-4">
                  {product.colors.map((color, index) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(index)}
                      className={`flex flex-col items-center space-y-3 p-4 rounded-2xl transition-all duration-300 ${
                        selectedColor === index
                          ? 'bg-gradient-to-br from-gold/20 to-champagne/20 border-2 border-gold'
                          : 'bg-white/5 border border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <div 
                        className="w-16 h-16 rounded-full border-4 border-white/30 shadow-lg"
                        style={{ backgroundColor: color.value }}
                      />
                      <span className={selectedColor === index ? 'text-gold font-bold' : 'text-blanc'}>
                        {color.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tailles */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Dimensions</h4>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size, index) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(index)}
                      className={`px-8 py-4 rounded-xl transition-all duration-300 ${
                        selectedSize === index
                          ? 'bg-gradient-to-r from-gold to-champagne text-noir font-bold text-lg'
                          : 'bg-white/5 border border-white/10 hover:bg-white/10 text-lg'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantité */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Quantité</h4>
                <div className="flex items-center space-x-8">
                  <div className="flex items-center bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-6 py-4 text-2xl hover:bg-white/10 transition-colors"
                    >
                      -
                    </button>
                    <span className="px-8 py-4 text-2xl font-bold min-w-[100px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-6 py-4 text-2xl hover:bg-white/10 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <div className={`text-lg ${product.stock > 5 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {product.stock > 10 
                      ? '✓ Disponible immédiatement' 
                      : product.stock > 0
                        ? `⚠️ Seulement ${product.stock} pièces restantes`
                        : '✗ Épuisé'
                    }
                  </div>
                </div>
              </div>
            </div>

            {/* Boutons d'action */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-6">
                <AddToCartButton
                  productId={product.id}
                  disabled={product.stock === 0}
                  onAddToCart={() => {
                    console.log('Added:', {
                      product: product.name,
                      color: product.colors[selectedColor].name,
                      size: product.sizes[selectedSize],
                      quantity,
                    });
                  }}
                />
                <button 
                  className="btn-outline-gold flex-1 py-4 text-lg"
                  onClick={() => setIsModalOpen(true)}
                >
                  Voir en détail
                </button>
              </div>

              {/* Garanties premium */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/10">
                <div className="flex items-center space-x-3 text-blanc/80">
                  <Truck className="w-6 h-6 text-gold" />
                  <div>
                    <div className="font-semibold">Livraison 24h</div>
                    <div className="text-sm text-blanc/60">Gratuite & assurée</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-blanc/80">
                  <Shield className="w-6 h-6 text-gold" />
                  <div>
                    <div className="font-semibold">Garantie 3 ans</div>
                    <div className="text-sm text-blanc/60">Extension possible</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-blanc/80">
                  <RefreshCw className="w-6 h-6 text-gold" />
                  <div>
                    <div className="font-semibold">Retour 30 jours</div>
                    <div className="text-sm text-blanc/60">Satisfait ou remboursé</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-blanc/80">
                  <CreditCard className="w-6 h-6 text-gold" />
                  <div>
                    <div className="font-semibold">Paiement sécurisé</div>
                    <div className="text-sm text-blanc/60">3x sans frais</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Spécifications détaillées */}
        <div className="glass-card p-8 mb-12">
          <h2 className="text-3xl font-display mb-8">Caractéristiques Techniques</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="space-y-2">
                <div className="text-blanc/60 text-sm uppercase tracking-wider">{key}</div>
                <div className="text-xl font-semibold">{value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Avis clients */}
        <div className="glass-card p-8 mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-display">Avis d'Experts</h2>
            <button className="flex items-center space-x-2 text-gold hover:text-champagne transition-colors">
              <span>Voir tous les avis</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((review) => (
              <div key={review} className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-gold to-champagne" />
                  <div>
                    <div className="font-semibold">Alexandre Martin</div>
                    <div className="text-sm text-blanc/60">Collectionneur d'art</div>
                  </div>
                </div>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-blanc/80 italic">
                  "Une pièce exceptionnelle qui dépasse toutes les attentes. La qualité est absolument parfaite."
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Produits similaires */}
        <div>
          <h2 className="text-3xl font-display mb-8">Vous pourriez aussi aimer</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products
              .filter(p => p.id !== product.id && p.category === product.category)
              .slice(0, 4)
              .map((related) => (
                <div 
                  key={related.id}
                  className="glass-card-hover p-6 rounded-2xl cursor-pointer hover-lift"
                  onClick={() => navigate(`/product/${related.id}`)}
                >
                  <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-noir via-black to-gray-900">
                    <img
                      src={related.images[0]}
                      alt={related.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 line-clamp-1">{related.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-gold">
                        {related.price.toLocaleString()}€
                      </span>
                      <ChevronRight className="w-5 h-5 text-blanc/40" />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={product}
      />
    </div>
  );
};

export default ProductPage;