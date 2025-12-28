import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="relative">
        {/* Spinner externe */}
        <div className="w-32 h-32 border-4 border-white/10 rounded-full animate-spin">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-gradient-to-r from-gold to-champagne rounded-full animate-pulse" />
          </div>
        </div>
        
        {/* Spinner interne */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-20 h-20 border-2 border-gold/30 rounded-full animate-spin [animation-duration:3s]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-6 h-6 bg-champagne rounded-full animate-pulse [animation-delay:1s]" />
            </div>
          </div>
        </div>
        
        {/* Logo au centre */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="text-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-gold via-champagne to-gold bg-clip-text text-transparent mb-2">
              ÉLÉGANCE
            </div>
            <div className="text-sm text-blanc/60 animate-pulse">
              Chargement de l'excellence...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;