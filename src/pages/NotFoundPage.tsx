import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Search, ArrowLeft } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="text-center max-w-2xl">
        {/* Animation 404 */}
        <div className="relative mb-12">
          <div className="text-9xl font-display font-bold bg-gradient-to-r from-gold via-champagne to-gold 
                        bg-clip-text text-transparent animate-pulse-gentle">
            404
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-champagne/10 to-gold/10 
                        blur-3xl rounded-full" />
        </div>

        <h1 className="text-4xl font-display mb-6">
          Page introuvable
        </h1>
        
        <p className="text-xl text-blanc/70 mb-10 max-w-lg mx-auto">
          La page que vous recherchez semble avoir été déplacée ou n'existe plus. 
          Découvrez nos collections exclusives à la place.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={() => navigate('/')}
            className="btn-gold flex items-center justify-center space-x-3"
          >
            <Home className="w-5 h-5" />
            <span>Retour à l'accueil</span>
          </button>
          
          <button
            onClick={() => navigate(-1)}
            className="btn-outline-gold flex items-center justify-center space-x-3"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Page précédente</span>
          </button>
        </div>

        {/* Suggestions */}
        <div className="glass-card p-8 text-left">
          <div className="flex items-center space-x-3 mb-6">
            <Search className="w-6 h-6 text-gold" />
            <h3 className="text-xl font-semibold">Essayez plutôt :</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Collections phares', path: '/collections' },
              { label: 'Montres de luxe', path: '/collections/montres' },
              { label: 'Bijoux exclusifs', path: '/collections/bijoux' },
              { label: 'Sacs signature', path: '/collections/sacs' }
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className="p-4 text-left rounded-lg bg-white/5 hover:bg-white/10 
                         transition-all duration-300 hover:translate-x-2"
              >
                <div className="font-medium mb-1">{item.label}</div>
                <div className="text-sm text-blanc/60">Découvrir →</div>
              </button>
            ))}
          </div>
        </div>

        {/* Contact assistance */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-blanc/60 mb-4">
            Vous ne trouvez pas ce que vous cherchez ?
          </p>
          <a 
            href="mailto:assistance@elegance.com"
            className="inline-flex items-center space-x-2 text-gold hover:text-champagne transition-colors"
          >
            <span>Contacter notre assistance</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;