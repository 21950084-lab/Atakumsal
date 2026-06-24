import React from 'react';
import { Compass, Anchor, MapPin } from 'lucide-react';
import { Neighborhood } from '../types';

interface MiniMapProps {
  neighborhoods: Neighborhood[];
  selectedId: string;
  onSelectId: (id: string) => void;
}

export const MiniMap: React.FC<MiniMapProps> = ({
  neighborhoods,
  selectedId,
  onSelectId,
}) => {
  return (
    <div id="interactive-minimap" className="glass-card rounded-2xl p-5 mb-6 relative overflow-hidden wave-bg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Compass size={16} className="text-sea-blue-light animate-spin" style={{ animationDuration: '10s' }} />
          <h3 className="font-display font-semibold text-sm text-white uppercase tracking-wider">
            ATAKUM ETKİLEŞİMLİ SAHİL HARİTASI
          </h3>
        </div>
        <span className="text-[9px] font-mono font-bold bg-sea-blue/20 text-sea-blue-light px-2 py-0.5 rounded-full">
          VEKTÖR GPS
        </span>
      </div>

      {/* Styled Blueprint Coastline Map Canvas (SVG) */}
      <div className="relative w-full h-[150px] bg-black/40 rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        {/* Sea Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px]" />
        
        {/* Shoreline wave background */}
        <div className="absolute inset-x-0 top-0 h-10 bg-sea-blue/10 border-b border-sea-blue/20 flex items-center justify-center">
          <span className="text-[10px] font-display font-bold tracking-[0.2em] text-sea-blue-light/50">
            KARADENİZ (BLACK SEA)
          </span>
        </div>

        {/* Sandy beach band */}
        <div className="absolute inset-x-0 top-10 h-6 bg-sand-yellow/5 border-b border-white/5" />

        {/* Inter-state Wayfinder Track (Cycling & Walk path) */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Main Cycling Path */}
          <path 
            d="M 15,100 Q 100,85 190,95 T 375,90" 
            fill="none" 
            stroke="rgba(255, 255, 255, 0.1)" 
            strokeWidth="4" 
            strokeLinecap="round"
          />
          {/* Glowing active path connector */}
          <path 
            d="M 15,100 Q 100,85 190,95 T 375,90" 
            fill="none" 
            stroke="url(#coastal-blue-glow)" 
            strokeWidth="2" 
            strokeLinecap="round"
            className="animate-pulse"
          />

          <defs>
            <linearGradient id="coastal-blue-glow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0077b6" stopOpacity="0.8" />
              <stop offset="50%" stopColor={neighborhoods.find(n => n.id === selectedId)?.color || '#ffdd67'} stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0077b6" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>

        {/* Nodes Layer */}
        <div className="absolute inset-x-0 top-0 bottom-0 flex justify-between items-end pb-8 px-6 z-10">
          {neighborhoods.map((n, index) => {
            const isSelected = n.id === selectedId;
            const nodeColor = n.color || '#ffdd67';
            
            // Positioning variables for custom staggered rendering
            const staggerY = index % 2 === 0 ? '-translate-y-2' : 'translate-y-1';
            
            return (
              <button
                key={n.id}
                onClick={() => onSelectId(n.id)}
                className={`relative flex flex-col items-center group focus:outline-none transition-all duration-300 ${staggerY}`}
              >
                {/* Connection marker dot */}
                <div 
                  className={`w-4 h-4 rounded-full flex items-center justify-center transition-all ${
                    isSelected 
                      ? 'text-black scale-125 ring-4' 
                      : 'bg-sea-blue text-white hover:bg-sea-blue-light ring-2 ring-white/10'
                  }`}
                  style={isSelected ? { backgroundColor: nodeColor, ringColor: `${nodeColor}4d`, outlineColor: `${nodeColor}4d` } : {}}
                >
                  {isSelected ? (
                    <MapPin size={8} className="fill-black text-black" />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </div>

                {/* Popover mini title */}
                <div 
                  className="absolute -bottom-7 px-2 py-0.5 rounded-md whitespace-nowrap text-[9px] font-display font-bold tracking-tight transition-all"
                  style={isSelected ? { backgroundColor: nodeColor, color: '#090d10' } : { backgroundColor: 'rgba(0, 0, 0, 0.8)', color: '#d1d5db' }}
                >
                  {n.name}
                </div>

                {/* Glow ring for selected node */}
                {isSelected && (
                  <div 
                    className="absolute -top-3 w-10 h-10 rounded-full animate-ping pointer-events-none" 
                    style={{ backgroundColor: `${nodeColor}1a` }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Floating Yacht Marina icon decoration */}
        <div className="absolute top-16 right-12 opacity-40 flex items-center gap-1">
          <Anchor size={12} className="text-gray-400" />
          <span className="text-[8px] font-mono text-gray-500 font-semibold uppercase">Yat Limanı</span>
        </div>
      </div>

      <div className="mt-3 flex justify-between items-center text-[10px] text-gray-400 px-1">
        <span>⬅️ Güzelyalı</span>
        <span className="font-mono text-gray-500">Mesafe: 8.0 KM Sahil Şeridi</span>
        <span>Çobanlı İskelesi ➡️</span>
      </div>
    </div>
  );
};
