import React, { useState, useEffect } from 'react';
import { X, ZoomIn, RotateCw, Heart, Share2, Truck, Shield, RefreshCw } from 'lucide-react';
import AddToCartButton from './AddToCartButton';
import IconButton from './IconButton';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: number;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    images: string[];
    category: string;
    features: string[];
    colors: Array<{ name: string; value: string; image: string }>;
    sizes: string[];
    stock: number;
  };
}

const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onClose, product }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isRotated, setIsRotated] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Ajout des animations CSS inline
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes rotate-y-180 {
        from { transform: rotateY(0); }
        to { transform: rotateY(180deg); }
      }
      
      .rotate-y-180 {
        animation: rotate-y-180 1s ease-in-out;
        transform-style: preserve-3d;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  if (!isOpen) return null;

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    console.log('Added to cart:', {
      productId: product.id,
      color: product.colors[selectedColor].name,
      size: product.sizes[selectedSize],
      quantity,
    });
    // Ici vous intégreriez votre logique de panier
  };

  return (
    <>
      {/* Overlay avec flou et animation */}
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4" 
        onClick={onClose}
      >
        <div 
          className="absolute inset-0 bg-black/80 backdrop-blur-xl transition-opacity duration-500"
          style={{ animation: isOpen ? 'fade-in-up 0.3s ease-out' : '' }}
        />

        {/* Modal principal - empêche la propagation du clic */}
        <div 
          className="relative w-full max-w-6xl max-h-[90vh] overflow-hidden rounded-3xl"
          onClick={(e) => e.stopPropagation()}
          style={{ 
            animation: isOpen ? 'fade-in-up 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.1s both' : '',
          }}
        >
          <div className="glass-card-intense overflow-hidden">
            {/* Bouton fermer élégant */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full 
                       bg-black/50 backdrop-blur-md flex items-center justify-center
                       hover:bg-black/70 hover:scale-110 transition-all duration-300
                       border border-white/20 hover:border-white/40 group"
              aria-label="Fermer la fenêtre"
            >
              <X className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* Contenu modal */}
            <div className="grid lg:grid-cols-2">
              {/* Colonne image - Immersive */}
              <div className="relative min-h-[500px] lg:min-h-[600px] bg-gradient-to-br from-noir via-black to-gray-900">
                {/* Image principale */}
                <div className="absolute inset-0 p-8 flex items-center justify-center">
                  <div className={`relative w-full h-full max-w-2xl transition-all duration-700 ${isRotated ? 'rotate-y-180' : ''}`}>
                    <img
                      src={product.images[selectedImage]}
                      alt={product.name}
                      className={`w-full h-full object-contain transition-transform duration-500 ${
                        isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                      }`}
                      onClick={() => setIsZoomed(!isZoomed)}
                    />
                    
                    {/* Badge exclusif */}
                    <div className="absolute top-4 left-4 px-4 py-2 rounded-full 
                                  bg-gradient-to-r from-gold/90 to-champagne/90 backdrop-blur-sm
                                  text-noir font-bold text-sm animate-pulse-gentle">
                      EXCLUSIF
                    </div>
                  </div>
                </div>

                {/* Contrôles d'image */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
                  <IconButton
                    icon={ZoomIn}
                    onClick={() => setIsZoomed(!isZoomed)}
                    variant="glass"
                    tooltip={isZoomed ? "Réduire" : "Zoom"}
                    size="md"
                  />
                  <IconButton
                    icon={RotateCw}
                    onClick={() => setIsRotated(!isRotated)}
                    variant="glass"
                    tooltip="Voir en 3D"
                    size="md"
                  />
                  <IconButton
                    icon={Heart}
                    onClick={() => setIsLiked(!isLiked)}
                    variant={isLiked ? "gold" : "glass"}
                    tooltip={isLiked ? "Retirer des favoris" : "Ajouter aux favoris"}
                    size="md"
                  />
                  <IconButton
                    icon={Share2}
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: product.name,
                          text: product.description,
                          url: window.location.href,
                        });
                      } else {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Lien copié dans le presse-papier !');
                      }
                    }}
                    variant="glass"
                    tooltip="Partager"
                    size="md"
                  />
                </div>

                {/* Miniatures */}
                <div className="absolute left-8 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                        selectedImage === index 
                          ? 'border-gold scale-110' 
                          : 'border-white/10 hover:border-white/30'
                      }`}
                      aria-label={`Voir l'image ${index + 1} de ${product.name}`}
                    >
                      <img
                        src={img}
                        alt={`Vue ${index + 1} de ${product.name}`}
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

              {/* Colonne informations */}
              <div className="p-8 lg:p-12 flex flex-col">
                {/* En-tête */}
                <div className="mb-6">
                  <span className="text-champagne/70 text-sm font-medium uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h2 className="text-4xl font-display mt-2 mb-4">{product.name}</h2>
                  
                  {/* Note d'excellence */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-5 h-5 fill-current text-gold">
                          ★
                        </div>
                      ))}
                    </div>
                    <span className="text-blanc/60 text-sm">(128 avis d'experts)</span>
                  </div>
                </div>

                {/* Prix */}
                <div className="mb-8">
                  <div className="flex items-baseline space-x-4">
                    <span className="text-5xl font-bold text-gradient-gold">
                      {product.price.toLocaleString()}€
                    </span>
                    {product.originalPrice && (
                      <>
                        <span className="text-2xl text-blanc/40 line-through">
                          {product.originalPrice.toLocaleString()}€
                        </span>
                        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-sm font-bold">
                          -{discount}%
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-blanc/60 mt-2">TVA incluse • Édition limitée</p>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <p className="text-blanc/80 leading-relaxed font-accent italic">
                    {product.description}
                  </p>
                </div>

                {/* Sélecteurs */}
                <div className="space-y-8 mb-8">
                  {/* Couleurs */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Couleur Exclusive</h4>
                    <div className="flex flex-wrap gap-3">
                      {product.colors.map((color, index) => (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(index)}
                          className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                            selectedColor === index
                              ? 'bg-gradient-to-r from-gold/20 to-champagne/20 border-2 border-gold'
                              : 'bg-white/5 border border-white/10 hover:bg-white/10'
                          }`}
                          aria-label={`Sélectionner la couleur ${color.name}`}
                        >
                          <div 
                            className="w-8 h-8 rounded-full border-2 border-white/30"
                            style={{ backgroundColor: color.value }}
                            aria-hidden="true"
                          />
                          <span className={selectedColor === index ? 'text-gold font-medium' : 'text-blanc'}>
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
                          className={`px-6 py-3 rounded-xl transition-all duration-300 ${
                            selectedSize === index
                              ? 'bg-gradient-to-r from-gold to-champagne text-noir font-bold'
                              : 'bg-white/5 border border-white/10 hover:bg-white/10'
                          }`}
                          aria-label={`Sélectionner la taille ${size}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantité */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Quantité</h4>
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center bg-white/5 rounded-xl border border-white/10">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="px-4 py-3 text-xl hover:bg-white/10 rounded-l-xl transition-colors"
                          aria-label="Diminuer la quantité"
                          disabled={quantity <= 1}
                        >
                          -
                        </button>
                        <span 
                          className="px-6 py-3 text-xl font-bold min-w-[80px] text-center"
                          aria-live="polite"
                          aria-label={`Quantité : ${quantity}`}
                        >
                          {quantity}
                        </span>
                        <button
                          onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                          className="px-4 py-3 text-xl hover:bg-white/10 rounded-r-xl transition-colors"
                          aria-label="Augmenter la quantité"
                          disabled={quantity >= product.stock}
                        >
                          +
                        </button>
                      </div>
                      <div className="text-sm text-blanc/60">
                        {product.stock > 10 
                          ? 'En stock' 
                          : `Seulement ${product.stock} restant${product.stock > 1 ? 's' : ''}`
                        }
                      </div>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold mb-4">Caractéristiques Exceptionnelles</h4>
                  <ul className="space-y-3">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-blanc/80">
                        <div className="w-2 h-2 bg-gold rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Boutons d'action */}
                <div className="mt-auto space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <AddToCartButton
                      productId={product.id}
                      onAddToCart={handleAddToCart}
                      disabled={product.stock === 0}
                    />
                    <button 
                      className="btn-outline-gold flex-1 py-4"
                      onClick={() => {
                        // Logique d'achat immédiat
                        console.log('Achat immédiat:', {
                          productId: product.id,
                          color: product.colors[selectedColor].name,
                          size: product.sizes[selectedSize],
                          quantity,
                        });
                      }}
                    >
                      Acheter maintenant
                    </button>
                  </div>

                  {/* Garanties */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                    <div className="flex items-center space-x-3 text-sm">
                      <Truck className="w-5 h-5 text-gold" />
                      <span>Livraison 24h</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <Shield className="w-5 h-5 text-gold" />
                      <span>Garantie 3 ans</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <RefreshCw className="w-5 h-5 text-gold" />
                      <span>Retour gratuit</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductModal;