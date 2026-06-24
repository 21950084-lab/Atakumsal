import React, { useState } from 'react';
import { Info, ChevronDown } from 'lucide-react';
import { Neighborhood } from '../types';

interface AboutCardProps {
  neighborhood: Neighborhood;
}

export const AboutCard: React.FC<AboutCardProps> = ({ neighborhood }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div id="about-card" className="glass-card rounded-2xl p-5 mb-5 transition-all duration-300 relative overflow-hidden">
      {/* Decorative ocean wave background line */}
      <div 
        className="absolute top-0 right-0 left-0 h-[2px] opacity-60" 
        style={{ backgroundImage: `linear-gradient(to right, transparent, ${neighborhood.color || '#ffdd67'}, transparent)` }}
      />
      
      <div className="flex items-center gap-3 mb-3">
        <div 
          className="p-2 rounded-lg"
          style={{ backgroundColor: `${neighborhood.color || '#ffdd67'}15`, color: neighborhood.color || '#ffdd67' }}
        >
          <Info size={18} />
        </div>
        <h2 className="font-display font-semibold text-[17px] text-white">
          {neighborhood.name} Hakkında
        </h2>
      </div>

      <div className="relative">
        <p 
          className={`text-gray-300 text-[14px] leading-relaxed transition-all duration-300 ${
            isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-20 overflow-hidden line-clamp-3 opacity-90'
          }`}
        >
          {neighborhood.about}
        </p>
        
        {!isExpanded && (
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-coastal-dark/30 to-transparent pointer-events-none" />
        )}
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={{ color: neighborhood.color || '#ffdd67' }}
        className="flex items-center gap-1.5 text-xs font-semibold hover:opacity-80 transition-colors mt-3 pt-2"
      >
        <span>{isExpanded ? 'Daha Az Göster' : 'Devamını Oku'}</span>
        <ChevronDown 
          size={14} 
          className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'rotate-0'}`} 
        />
      </button>
    </div>
  );
};
