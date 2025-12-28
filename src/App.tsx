import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import LoadingSpinner from './components/LoadingSpinner';

// Lazy loading des pages avec preloading
const HomePage = lazy(() => import('./pages/HomePage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const CollectionsPage = lazy(() => import('./pages/CollectionsPage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Composant pour restaurer le scroll en haut à chaque changement de page
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return null;
};

// Composant d'erreur personnalisé
const ErrorFallback: React.FC<{ error: Error; resetErrorBoundary: () => void }> = ({ 
  error, 
  resetErrorBoundary 
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card p-8 max-w-2xl text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-rose-500/20 to-pink-500/20 
                      flex items-center justify-center animate-pulse-gentle">
          <span className="text-3xl">⚠️</span>
        </div>
        <h1 className="text-3xl font-display mb-4 text-rose-300">
          Oups ! Une erreur est survenue
        </h1>
        <p className="text-blanc/70 mb-6">
          Nous rencontrons une difficulté technique. Notre équipe a été notifiée.
        </p>
        <div className="bg-white/5 rounded-lg p-4 mb-6 text-left overflow-auto max-h-40">
          <code className="text-sm text-blanc/50 font-mono">
            {error.message || "Erreur inconnue"}
          </code>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={resetErrorBoundary}
            className="btn-gold"
          >
            Réessayer
          </button>
          <button
            onClick={() => window.location.href = '/'}
            className="btn-outline-gold"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    </div>
  );
};

// Composant de chargement avec design premium
const PageLoadingFallback: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <LoadingSpinner />
      <p className="mt-8 text-blanc/60 animate-pulse-gentle">
        Chargement de l'expérience premium...
      </p>
    </div>
  );
};

// Données du footer structurées
const footerData = {
  company: {
    name: "ÉLÉGANCE",
    description: "L'excellence dans chaque détail depuis 2010.",
    email: "contact@elegance.com",
    phone: "+33 1 23 45 67 89"
  },
  sections: [
    {
      title: "Boutique",
      links: [
        { name: "Nouveautés", path: "/collections" },
        { name: "Collections", path: "/collections" },
        { name: "Homme", path: "/homme" },
        { name: "Femme", path: "/femme" },
        { name: "Luxe", path: "/luxe" }
      ]
    },
    {
      title: "Services",
      links: [
        { name: "Livraison", path: "/services" },
        { name: "Retours", path: "/services" },
        { name: "Personnalisation", path: "/services" },
        { name: "Conseil d'experts", path: "/services" }
      ]
    },
    {
      title: "Société",
      links: [
        { name: "Notre histoire", path: "/about" },
        { name: "Artisanat", path: "/about" },
        { name: "Durabilité", path: "/about" },
        { name: "Carrières", path: "/about" }
      ]
    }
  ],
  legal: [
    { name: "Conditions générales", path: "/legal" },
    { name: "Politique de confidentialité", path: "/legal" },
    { name: "Cookies", path: "/legal" },
    { name: "Mentions légales", path: "/legal" }
  ]
};

// Simple ErrorBoundary personnalisé
class ErrorBoundary extends React.Component<
  { 
    children: React.ReactNode; 
    FallbackComponent: React.FC<{ error: Error; resetErrorBoundary: () => void }>;
    onReset?: () => void;
    onError?: (error: Error) => void;
  },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error) {
    if (this.props.onError) {
      this.props.onError(error);
    }
  }

  resetErrorBoundary = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError && this.state.error) {
      return (
        <this.props.FallbackComponent 
          error={this.state.error} 
          resetErrorBoundary={this.resetErrorBoundary} 
        />
      );
    }

    return this.props.children;
  }
}

const App: React.FC = () => {
  // Préchargement au démarrage de l'app
  useEffect(() => {
    // Préchargement des pages principales
    const preloadPages = async () => {
      const pages = [
        import('./pages/HomePage'),
        import('./pages/ProductPage'), 
        import('./pages/CartPage'),
        import('./pages/ProfilePage'),
        import('./pages/CollectionsPage'),
        import('./pages/CategoryPage')
      ];
      
      // On ne fait que lancer les imports, pas besoin d'attendre
      pages.forEach(importFn => {
        importFn.catch(() => {
          // Ignorer silencieusement les erreurs de préchargement
        });
      });
    };
    
    preloadPages();
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <ErrorBoundary
        FallbackComponent={ErrorFallback}
        onReset={() => window.location.reload()}
        onError={(error: Error) => {
          // Log l'erreur
          console.error('Application error:', error);
        }}
      >
        <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-blanc">
          <Navigation />
          
          <main className="min-h-[calc(100vh-200px)]">
            <Suspense fallback={<PageLoadingFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                
                {/* Nouvelles routes ajoutées */}
                <Route path="/collections" element={<CollectionsPage />} />
                <Route path="/homme" element={<CategoryPage />} />
                <Route path="/femme" element={<CategoryPage />} />
                <Route path="/luxe" element={<CategoryPage />} />
                
                {/* Routes supplémentaires pour les liens du footer */}
                <Route path="/services" element={<CollectionsPage />} />
                <Route path="/about" element={<CollectionsPage />} />
                <Route path="/legal" element={<CollectionsPage />} />
                
                {/* Route 404 - Doit être la dernière */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          
          {/* Footer */}
          <footer className="border-t border-white/10 bg-gradient-to-t from-black to-transparent">
            <div className="container-luxe py-16">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                {/* Logo et description */}
                <div className="lg:col-span-2">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-gold to-champagne 
                                  animate-gold-glow flex items-center justify-center">
                      <span className="text-noir font-bold text-lg">E</span>
                    </div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-gold via-champagne to-gold 
                                 bg-clip-text text-transparent">
                      ÉLÉGANCE
                    </h2>
                  </div>
                  <p className="text-blanc/70 mb-6 max-w-md">
                    Créateur de pièces d'exception depuis 2010. Chaque création est le fruit 
                    d'un savoir-faire ancestral et d'une passion pour l'excellence.
                  </p>
                  <div className="space-y-2">
                    <a 
                      href={`mailto:${footerData.company.email}`}
                      className="flex items-center space-x-3 text-blanc/60 hover:text-gold transition-colors"
                    >
                      <span className="w-6 text-center">✉️</span>
                      <span>{footerData.company.email}</span>
                    </a>
                    <a 
                      href={`tel:${footerData.company.phone.replace(/\s/g, '')}`}
                      className="flex items-center space-x-3 text-blanc/60 hover:text-gold transition-colors"
                    >
                      <span className="w-6 text-center">📞</span>
                      <span>{footerData.company.phone}</span>
                    </a>
                  </div>
                </div>

                {/* Liens de navigation */}
                {footerData.sections.map((section) => (
                  <div key={section.title}>
                    <h3 className="text-lg font-semibold mb-6 text-gold">
                      {section.title}
                    </h3>
                    <ul className="space-y-3">
                      {section.links.map((link) => (
                        <li key={link.name}>
                          <a 
                            href={link.path}
                            className="text-blanc/60 hover:text-gold transition-colors duration-300 
                                     hover:pl-2 block"
                          >
                            {link.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Newsletter */}
              <div className="mt-16 pt-8 border-t border-white/10">
                <div className="max-w-md">
                  <h4 className="text-lg font-semibold mb-4">
                    Recevez nos exclusivités
                  </h4>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      placeholder="Votre adresse email"
                      className="flex-1 px-6 py-3 bg-white/5 border border-white/10 rounded-full 
                               text-blanc placeholder:text-blanc/40 focus:outline-none 
                               focus:border-gold transition-colors"
                    />
                    <button className="btn-gold whitespace-nowrap">
                      S'inscrire
                    </button>
                  </div>
                  <p className="text-sm text-blanc/40 mt-3">
                    En vous inscrivant, vous acceptez de recevoir nos communications.
                  </p>
                </div>
              </div>

              {/* Legal et copyright */}
              <div className="mt-12 pt-8 border-t border-white/10">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="text-blanc/40 text-sm">
                    <p>&copy; {new Date().getFullYear()} Élégance. Tous droits réservés.</p>
                    <p className="mt-2">SIRET: 123 456 789 00012 • TVA: FR12 345678901</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-6">
                    {footerData.legal.map((item) => (
                      <a
                        key={item.name}
                        href={item.path}
                        className="text-sm text-blanc/40 hover:text-gold transition-colors"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className="text-blanc/40 text-sm">Sécurisé par :</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center">
                        <span className="text-xs">🔒</span>
                      </div>
                      <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center">
                        <span className="text-xs">💳</span>
                      </div>
                      <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center">
                        <span className="text-xs">SSL</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </footer>

          {/* Bouton retour en haut */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-gold to-champagne 
                     text-noir flex items-center justify-center shadow-lg hover:scale-110 
                     transition-transform duration-300 z-40 opacity-0 hover:opacity-100 transition-opacity"
            aria-label="Retour en haut"
          >
            ↑
          </button>
        </div>
      </ErrorBoundary>
    </Router>
  );
};

export default App;