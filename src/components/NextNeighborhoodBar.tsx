import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Neighborhood } from '../types';

interface NextNeighborhoodBarProps {
  currentNeighborhood: Neighborhood;
  onNavigateToNext: () => void;
}

export const NextNeighborhoodBar: React.FC<NextNeighborhoodBarProps> = ({
  currentNeighborhood,
  onNavigateToNext
}) => {
  const hasNext = currentNeighborhood.nextNeighborhoodDistance > 0;
  const nColor = currentNeighborhood.color || '#ffdd67';

  return (
    <button
      id="next-neighborhood-bar"
      onClick={hasNext ? onNavigateToNext : undefined}
      disabled={!hasNext}
      style={hasNext ? { borderColor: `${nColor}15` } : {}}
      className={`w-full glass-card rounded-xl px-5 py-4 mb-6 flex items-center justify-between text-left transition-all duration-300 group ${
        hasNext 
          ? 'cursor-pointer active:scale-[0.99] hover:border-white/20' 
          : 'opacity-60 cursor-not-allowed'
      }`}
    >
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-display font-bold tracking-[0.1em] text-gray-400">
          SONRAKİ MAHALLE
        </span>
        {hasNext && (
          <span className="text-[12px] font-sans font-bold text-white bg-white/5 px-2 py-0.5 rounded-md">
            {currentNeighborhood.nextNeighborhoodName.toUpperCase()}
          </span>
        )}
      </div>
      
      {hasNext ? (
        <div className="flex items-center gap-2">
          <span 
            className="text-[14px] font-mono font-bold tracking-tight group-hover:scale-105 transition-transform"
            style={{ color: nColor }}
          >
            {currentNeighborhood.nextNeighborhoodDistance}m
          </span>
          <ArrowRight 
            size={14} 
            className="group-hover:translate-x-1 transition-transform" 
            style={{ color: nColor }}
          />
        </div>
      ) : (
        <span className="text-[12px] font-sans font-bold text-gray-500">
          KÖRFEZ
        </span>
      )}
    </button>
  );
};
