import React from 'react';
import * as Icons from 'lucide-react';
import { CATEGORIES } from '../data';

interface FacilitiesProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

export const Facilities: React.FC<FacilitiesProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div id="facilities-facilities" className="glass-card rounded-2xl p-5 mb-6 relative overflow-hidden">
      {/* Decorative left accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-sea-blue to-transparent" />

      <div className="mb-4">
        <span className="text-[11px] font-display font-bold tracking-[0.15em] text-gray-400 block mb-1">
          TESİSLER & OLANAKLAR
        </span>
        <h3 className="font-display font-semibold text-sm text-gray-300">
          Kategori Seçerek Filtreleyin
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          
          // Dynamically fetch the matching icon from Lucide-react
          let IconComponent = Icons.Sparkles;
          if (cat.icon === 'Utensils') IconComponent = Icons.Utensils;
          else if (cat.icon === 'Bike') IconComponent = Icons.Bike;
          else if (cat.icon === 'Dribbble') IconComponent = Icons.Dumbbell;
          else if (cat.icon === 'Music') IconComponent = Icons.Palette;
          else if (cat.icon === 'Umbrella') IconComponent = Icons.Waves;
          else if (cat.icon === 'Compass') IconComponent = Icons.Compass;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all duration-300 group ${
                isActive
                  ? 'bg-sea-blue/25 border-sea-blue text-white font-semibold shadow-[0_0_15px_rgba(0,119,182,0.2)]'
                  : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10 hover:border-white/10 active:scale-[0.98]'
              }`}
            >
              <div
                className={`p-1.5 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-sea-blue text-white' 
                    : 'bg-white/5 text-gray-400 group-hover:text-sand-yellow'
                }`}
              >
                <IconComponent size={16} />
              </div>
              <div className="flex flex-col">
                <span className="text-[13px] tracking-tight">{cat.name}</span>
                {cat.count && (
                  <span className="text-[9px] font-mono text-gray-400">
                    {cat.count} Nokta
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
