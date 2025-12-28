import React from 'react';
import { LucideIcon } from 'lucide-react';

interface IconButtonProps {
  icon: LucideIcon;
  badge?: number | null;
  variant?: 'default' | 'gold' | 'outline' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  tooltip?: string;
}

const IconButton: React.FC<IconButtonProps> = ({
  icon: Icon,
  badge,
  variant = 'default',
  size = 'md',
  onClick,
  className = '',
  disabled = false,
  tooltip,
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  const variantClasses = {
    default: 'bg-white/5 hover:bg-white/10 text-blanc',
    gold: 'bg-gradient-to-br from-gold to-champagne text-noir hover:shadow-gold-glow',
    outline: 'border border-gold/30 text-gold hover:bg-gold/10 hover:border-gold/60',
    glass: 'glass-card text-blanc hover:bg-white/10 hover:border-white/20',
  };

  const baseClasses = `
    relative rounded-full flex items-center justify-center
    transition-all duration-300
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-105 active:scale-95'}
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${className}
  `;

  return (
    <div className="relative group">
      <button
        onClick={onClick}
        disabled={disabled}
        className={baseClasses}
        aria-label={tooltip}
      >
        <Icon size={iconSizes[size]} />
        
        {/* Effet de brillance au hover */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent 
                     opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-full 
                     group-hover:translate-x-full" />
        
        {/* Badge */}
        {badge !== null && badge !== undefined && badge > 0 && (
          <div className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full 
                        bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs 
                        font-bold flex items-center justify-center animate-pulse-gentle">
            {badge > 99 ? '99+' : badge}
          </div>
        )}
      </button>

      {/* Tooltip élégant */}
      {tooltip && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 
                      bg-black/90 backdrop-blur-sm text-white text-sm rounded-lg whitespace-nowrap
                      opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none
                      translate-y-2 group-hover:translate-y-0 z-50">
          {tooltip}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 
                        border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent 
                        border-t-black/90" />
        </div>
      )}
    </div>
  );
};

export default IconButton;