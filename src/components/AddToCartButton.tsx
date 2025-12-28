import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Check } from 'lucide-react';

interface AddToCartButtonProps {
  productId: number;
  onAddToCart?: () => void;
  disabled?: boolean;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  
  onAddToCart,
  disabled = false,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleClick = async () => {
    if (disabled || isAdding || isAdded) return;

    setIsAdding(true);
    
    // Simulation d'une requête API
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setIsAdding(false);
    setIsAdded(true);
    onAddToCart?.();

    // Réinitialiser après 2 secondes
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={disabled || isAdding}
      className="relative px-10 py-4 rounded-full overflow-hidden group min-w-[200px]"
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      animate={{
        backgroundColor: isAdded 
          ? 'rgba(34, 197, 94, 0.9)' 
          : disabled 
            ? 'rgba(107, 114, 128, 0.5)'
            : 'rgba(212, 175, 55, 0.9)',
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Fond gradient animé */}
      {!disabled && !isAdded && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-gold via-champagne to-gold"
          animate={{
            background: [
              'linear-gradient(90deg, #D4AF37, #F7E7CE, #D4AF37)',
              'linear-gradient(90deg, #F7E7CE, #D4AF37, #F7E7CE)',
              'linear-gradient(90deg, #D4AF37, #F7E7CE, #D4AF37)',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      )}

      {/* Effet brillant */}
      {!disabled && !isAdded && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent 
                     -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      )}

      {/* Contenu */}
      <div className="relative z-10 flex items-center justify-center space-x-3">
        {isAdding ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span className="font-semibold text-lg">Ajout...</span>
          </>
        ) : isAdded ? (
          <>
            <Check className="w-6 h-6" />
            <span className="font-semibold text-lg">Ajouté !</span>
          </>
        ) : (
          <>
            <ShoppingBag className="w-5 h-5" />
            <span className="font-semibold text-lg">
              {disabled ? 'Indisponible' : 'Ajouter au Panier'}
            </span>
          </>
        )}
      </div>

      {/* Animation de confirmation */}
      {isAdded && (
        <motion.div
          className="absolute inset-0 bg-emerald-500 rounded-full"
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.6 }}
        />
      )}

      {/* Effet de pulse */}
      {!disabled && !isAdded && (
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-gold"
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(212, 175, 55, 0.7)',
              '0 0 0 10px rgba(212, 175, 55, 0)',
              '0 0 0 20px rgba(212, 175, 55, 0)',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        />
      )}
    </motion.button>
  );
};

export default AddToCartButton;