import React from 'react';
import { MapPin } from 'lucide-react';

interface DistanceSliderProps {
  distanceValue: number; // in meters (0 to 8000)
  onChangeDistance: (val: number) => void;
  color?: string;
}

export const DistanceSlider: React.FC<DistanceSliderProps> = ({ 
  distanceValue, 
  onChangeDistance,
  color = '#ffdd67'
}) => {
  // Convert meters to display text (e.g., "900m" or "1.2km")
  const formatDistance = (m: number) => {
    if (m < 1000) {
      return `${m}m`;
    }
    return `${(m / 1000).toFixed(2)} KM`;
  };

  // Handle slide bar input
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChangeDistance(Number(e.target.value));
  };

  const percentage = (distanceValue / 8000) * 100;

  return (
    <div id="distance-tracker" className="glass-card rounded-2xl p-6 mb-4 flex flex-col items-center relative overflow-hidden">
      {/* Background glow behind pin */}
      <div 
        className="absolute top-0 w-32 h-32 rounded-full blur-2xl -translate-y-12 pointer-events-none" 
        style={{ backgroundColor: `${color}0d` }}
      />

      {/* Top pin decoration */}
      <div 
        className="mb-1 animate-bounce"
        style={{ color: color, filter: `drop-shadow(0 0 8px ${color}80)` }}
      >
        <MapPin size={24} />
      </div>

      {/* Main distance read out */}
      <div 
        className="font-display font-bold text-4xl text-white tracking-tight mb-4"
        style={{ textShadow: `0 0 10px ${color}80` }}
      >
        {formatDistance(distanceValue)}
      </div>

      {/* Progress slider bar container */}
      <div className="w-full px-2 mb-2 relative">
        <input 
          type="range" 
          min="0" 
          max="8000" 
          step="50"
          value={distanceValue} 
          onChange={handleSliderChange}
          className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer focus:outline-none transition-all"
          style={{
            background: `linear-gradient(to right, ${color} 0%, ${color} ${percentage}%, rgba(255, 255, 255, 0.1) ${percentage}%, rgba(255, 255, 255, 0.1) 100%)`
          }}
        />
        
        {/* Track milestones under the bar */}
        <div className="flex justify-between text-[11px] font-mono text-gray-400 font-semibold mt-2 px-0.5">
          <span>0</span>
          <span className="opacity-40">2 KM</span>
          <span className="opacity-40">4 KM</span>
          <span className="opacity-40">6 KM</span>
          <span>8 KM</span>
        </div>
      </div>

      {/* Current location label */}
      <div className="text-[11px] font-display font-bold tracking-[0.15em] text-gray-400 mt-2">
        MEVCUT KONUM (SAHİL BANDI)
      </div>
      
      {/* Subtle helper tooltip */}
      <div className="text-[10px] text-gray-500 font-medium mt-1 font-mono">
        Konumunuzu değiştirmek için çubuğu sürükleyin
      </div>
    </div>
  );
};
