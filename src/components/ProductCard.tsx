// components/ProductCard.tsx
import React, { useState } from 'react';
import { Heart, Eye, Star } from 'lucide-react';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
    isNew?: boolean;
    isExclusive?: boolean;
    isBestSeller?: boolean;
    isLimited?: boolean;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Effet holographique */}
      <div className={`absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-champagne/5 
                     rounded-2xl transition-opacity duration-700 ${
                       isHovered ? 'opacity-100' : 'opacity-0'
                     }`} />
      
      {/* Conteneur principal */}
      <div className="relative bg-gradient-to-b from-white/5 to-transparent 
                     border border-white/10 rounded-2xl overflow-hidden
                     transition-all duration-500 group-hover:border-gold/30
                     group-hover:shadow-[0_20px_60px_rgba(212,175,55,0.15)]">
        
        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 
                           rounded-full text-xs font-medium backdrop-blur-sm">
              Nouveau
            </span>
          )}
          {product.isExclusive && (
            <span className="px-3 py-1 bg-gold/20 text-gold rounded-full 
                           text-xs font-medium backdrop-blur-sm">
              Exclusif
            </span>
          )}
          {product.isLimited && (
            <span className="px-3 py-1 bg-rose-500/20 text-rose-300 
                           rounded-full text-xs font-medium backdrop-blur-sm">
              Édition Limitée
            </span>
          )}
        </div>

        {/* Bouton favori */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full 
                     flex items-center justify-center transition-all duration-500
                     ${isLiked 
                       ? 'bg-rose-500/20 text-rose-300' 
                       : 'bg-white/10 backdrop-blur-sm text-blanc/60 hover:text-rose-300'
                     }`}
        >
          <Heart className={`w-5 h-5 transition-all ${isLiked ? 'fill-current' : ''}`} />
        </button>

        {/* Image avec effet miroir */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          />
          
          {/* Overlay d'information */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent 
                         to-transparent transition-opacity duration-500 ${
                           isHovered ? 'opacity-100' : 'opacity-0'
                         }`}>
            <div className="absolute bottom-6 left-6 right-6">
              <button className="w-full py-3 bg-white/90 backdrop-blur-sm 
                               text-noir font-semibold rounded-lg
                               transform translate-y-4 opacity-0 group-hover:translate-y-0 
                               group-hover:opacity-100 transition-all duration-500
                               hover:bg-white">
                Voir les détails
              </button>
            </div>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-champagne/70 font-medium">
              {product.category}
            </span>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current text-gold/60" />
              ))}
            </div>
          </div>
          
          <h3 className="text-lg font-semibold mb-2 line-clamp-1">
            {product.name}
          </h3>
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-gold">
                ${product.price.toLocaleString()}
              </span>
              <span className="text-sm text-blanc/50 line-through ml-2">
                ${(product.price * 1.2).toLocaleString()}
              </span>
            </div>
            <button className="w-10 h-10 rounded-full bg-gold/10 text-gold 
                             flex items-center justify-center
                             opacity-0 group-hover:opacity-100 transition-opacity duration-300
                             hover:bg-gold/20">
              <Eye className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;