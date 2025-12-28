// components/ResponsiveLayout.tsx
import React from 'react';

const ResponsiveLayout: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      {/* Mobile */}
      <div className="md:hidden space-y-4">
        <div className="glass-card p-4">
          <h2 className="text-xl font-semibold mb-4">Collection Mobile</h2>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="aspect-square bg-white/5 rounded-lg" />
            ))}
          </div>
        </div>
      </div>

      {/* Tablet */}
      <div className="hidden md:block lg:hidden">
        <div className="glass-card p-6">
          <h2 className="text-2xl font-semibold mb-6">Collection Tablet</h2>
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="aspect-square bg-white/5 rounded-xl" />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden lg:block">
        <div className="grid grid-cols-4 gap-8">
          <div className="col-span-3">
            <div className="glass-card p-8">
              <h2 className="text-3xl font-display mb-8">Collection Desktop</h2>
              <div className="grid grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div key={item} className="aspect-square bg-white/5 rounded-2xl" />
                ))}
              </div>
            </div>
          </div>
          <div className="col-span-1">
            <div className="glass-card p-6 sticky top-24">
              <h3 className="text-lg font-semibold mb-4">Filtres</h3>
              {/* Filtres ici */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponsiveLayout;