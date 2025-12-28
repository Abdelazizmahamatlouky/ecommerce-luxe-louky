// pages/CartPage.tsx
import React, { useState } from 'react';
import { Trash2, Plus, Minus, ArrowRight, Shield, Truck, RefreshCw } from 'lucide-react';

const CartPage: React.FC = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Montre Signature Or",
      price: 2499,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&auto=format&fit=crop",
      color: "Or",
      size: "Standard",
    },
    {
      id: 2,
      name: "Sac Cuir Première",
      price: 3299,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&auto=format&fit=crop",
      color: "Noir",
      size: "Medium",
    },
  ]);

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 5000 ? 0 : 99;
  const total = subtotal + shipping;

  return (
    <div className="pt-24 pb-20">
      <div className="container-luxe">
        <div className="max-w-6xl mx-auto">
          {/* Header avec progression */}
          <div className="mb-12">
            <h1 className="text-4xl font-display mb-8">Votre Panier d'Exception</h1>
            
            <div className="relative">
              <div className="flex justify-between mb-2">
                {['Panier', 'Livraison', 'Paiement', 'Confirmation'].map((step, index) => (
                  <div key={step} className="text-center">
                    <div className={`w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center
                                  ${index === 0 
                                    ? 'bg-gradient-to-r from-gold to-champagne text-noir' 
                                    : 'bg-white/10 text-blanc/50'
                                  }`}>
                      {index + 1}
                    </div>
                    <span className={`text-sm ${index === 0 ? 'text-gold' : 'text-blanc/50'}`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Barre de progression */}
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-gold to-champagne animate-liquid-fill" 
                     style={{ width: '25%' }} />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Articles du panier */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item, index) => (
                <div 
                  key={item.id}
                  className="glass-card p-6 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col sm:flex-row gap-6">
                    {/* Image */}
                    <div className="relative w-full sm:w-32 h-32 rounded-xl overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>

                    {/* Détails */}
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                          <div className="flex items-center gap-4 text-sm text-blanc/60 mb-4">
                            <span>Couleur: {item.color}</span>
                            <span>Taille: {item.size}</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Contrôle quantité */}
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center bg-white/5 rounded-lg">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-2 hover:bg-white/10 rounded-l-lg transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-4 py-2 min-w-[60px] text-center">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-2 hover:bg-white/10 rounded-r-lg transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Prix */}
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gold">
                            ${(item.price * item.quantity).toLocaleString()}
                          </div>
                          <div className="text-sm text-blanc/50">
                            ${item.price.toLocaleString()} par unité
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Résumé de commande */}
            <div className="lg:col-span-1">
              <div className="glass-card p-6 sticky top-24">
                <h2 className="text-2xl font-semibold mb-6">Résumé</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between">
                    <span className="text-blanc/60">Sous-total</span>
                    <span className="text-xl font-semibold">${subtotal.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-blanc/60">Livraison</span>
                    <div>
                      {shipping === 0 ? (
                        <span className="text-emerald-400">Gratuite</span>
                      ) : (
                        <span>${shipping}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-white/10">
                    <div className="flex justify-between">
                      <span className="text-lg">Total</span>
                      <span className="text-3xl font-bold text-gold">
                        ${total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Avantages */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center text-sm text-blanc/60">
                    <Shield className="w-4 h-4 mr-2" />
                    Garantie satisfaction 30 jours
                  </div>
                  <div className="flex items-center text-sm text-blanc/60">
                    <Truck className="w-4 h-4 mr-2" />
                    Livraison express 24h
                  </div>
                  <div className="flex items-center text-sm text-blanc/60">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Retours gratuits
                  </div>
                </div>

                <button className="btn-gold w-full group">
                  Procéder au paiement
                  <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-center text-sm text-blanc/50 mt-4">
                  Paiement 100% sécurisé · Cryptage SSL
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;