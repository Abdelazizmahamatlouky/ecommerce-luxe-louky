import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import LoadingSpinner from './components/LoadingSpinner'
import './styles/typography.css'
import './index.css'

// Composant de fallback pour les erreurs
const ErrorFallback = ({ error, resetErrorBoundary }: { error: Error, resetErrorBoundary: () => void }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center p-8">
      <div className="glass-card p-8 max-w-2xl text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-rose-500/20 to-pink-500/20 flex items-center justify-center">
          <span className="text-3xl">⚠️</span>
        </div>
        <h1 className="text-3xl font-display mb-4 text-rose-300">
          Une erreur est survenue
        </h1>
        <p className="text-blanc/70 mb-6">
          Nous rencontrons des difficultés techniques. Notre équipe a été notifiée.
        </p>
        <div className="bg-white/5 rounded-lg p-4 mb-6 text-left">
          <code className="text-sm text-blanc/50">
            {error.message}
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
  )
}

// Composant de chargement initial
const LoadingScreen = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex flex-col items-center justify-center p-8">
      <LoadingSpinner />
      <div className="mt-12 text-center space-y-4">
        <div className="text-4xl font-display bg-gradient-to-r from-gold via-champagne to-gold bg-clip-text text-transparent">
          ÉLÉGANCE
        </div>
        <p className="text-blanc/60 max-w-md">
          Chargement de l'expérience shopping ultime...
        </p>
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mt-6">
          <div className="h-full bg-gradient-to-r from-gold to-champagne animate-liquid-fill" />
        </div>
      </div>
    </div>
  )
}

// Simple Error Boundary custom
class SimpleErrorBoundary extends React.Component<
  { 
    children: React.ReactNode;
    fallback: React.ReactNode;
    onReset?: () => void;
  }, 
  { hasError: boolean; error: Error | null }
> {
  constructor(props: any) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Application error:', error, errorInfo)
  }

  resetError = () => {
    this.setState({ hasError: false, error: null })
    this.props.onReset?.()
  }

  render() {
    if (this.state.hasError && this.state.error) {
      if (React.isValidElement(this.props.fallback)) {
        return React.cloneElement(this.props.fallback as React.ReactElement, {
          error: this.state.error,
          resetErrorBoundary: this.resetError
        })
      }
      return this.props.fallback
    }

    return this.props.children
  }
}

// Point d'entrée de l'application
const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error("Élément racine 'root' introuvable")
}

const root = ReactDOM.createRoot(rootElement)

// Fonction de rendu principale
const renderApp = () => {
  const AppWrapper = (
    <React.StrictMode>
      <SimpleErrorBoundary 
        fallback={<ErrorFallback error={new Error("Erreur inconnue")} resetErrorBoundary={() => window.location.reload()} />}
        onReset={() => window.location.reload()}
      >
        <React.Suspense fallback={<LoadingScreen />}>
          <App />
        </React.Suspense>
      </SimpleErrorBoundary>
    </React.StrictMode>
  )

  root.render(AppWrapper)
  
  // Déclencher l'événement quand l'app est chargée
  setTimeout(() => {
    window.dispatchEvent(new Event('app-loaded'))
    window.__ELEGANCE_APP_LOADED__ = true
  }, 100)
}

// Déclaration globale
declare global {
  interface Window {
    __ELEGANCE_APP_LOADED__: boolean
  }
}

// Initialisation
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderApp)
} else {
  renderApp()
}

