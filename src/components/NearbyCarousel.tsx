import React from 'react';
import { Heart, Star, Navigation } from 'lucide-react';
import { Place } from '../types';

interface NearbyCarouselProps {
  places: Place[];
  favorites: string[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onSelectPlace: (place: Place) => void;
}

export const NearbyCarousel: React.FC<NearbyCarouselProps> = ({
  places,
  favorites,
  onToggleFavorite,
  onSelectPlace,
}) => {
  return (
    <div id="nearby-spots" className="mb-6">
      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className="font-display font-semibold text-lg text-white">
          Yakındaki Noktalar
        </h3>
        <span className="text-[11px] font-mono font-medium text-gray-400">
          {places.length} Konum Bulundu
        </span>
      </div>

      {places.length === 0 ? (
        <div className="glass-card rounded-xl p-8 text-center text-gray-400 text-sm">
          Bu bölgede bu kategoriye uygun yakın nokta bulunmuyor.
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4 pt-1 px-1 no-scrollbar scroll-smooth snap-x snap-mandatory">
          {places.map((place) => {
            const isFav = favorites.includes(place.id);
            return (
              <div
                key={place.id}
                onClick={() => onSelectPlace(place)}
                className="flex-shrink-0 w-[240px] glass-card glass-card-hover rounded-2xl overflow-hidden cursor-pointer snap-start group"
              >
                {/* Image Container */}
                <div className="relative h-36 w-full overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Heart Toggle */}
                  <button
                    onClick={(e) => onToggleFavorite(place.id, e)}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 ${
                      isFav 
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
                        : 'bg-black/30 text-white/80 hover:text-white border border-white/10'
                    }`}
                  >
                    <Heart size={14} fill={isFav ? "currentColor" : "none"} />
                  </button>

                  {/* Distance Chip */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-[11px] font-mono font-bold text-sand-yellow">
                    <Navigation size={10} className="fill-sand-yellow" />
                    <span>{place.distance}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-display font-bold text-sea-blue-light uppercase tracking-wider">
                      {place.category === 'yemek' && 'Yemek Alanı'}
                      {place.category === 'bisiklet' && 'Bisiklet'}
                      {place.category === 'spor' && 'Spor & Aktivite'}
                      {place.category === 'sanat' && 'Sanat & Kültür'}
                      {place.category === 'plaj' && 'Plaj'}
                      {place.category === 'park' && 'Park'}
                    </span>
                    
                    <div className="flex items-center gap-0.5 text-sand-yellow text-[11px] font-bold">
                      <Star size={10} fill="currentColor" />
                      <span>{place.rating}</span>
                    </div>
                  </div>

                  <h4 className="font-display font-semibold text-[15px] text-white tracking-tight line-clamp-1 group-hover:text-sand-yellow transition-colors duration-200">
                    {place.name}
                  </h4>
                  
                  <p className="text-gray-400 text-[11px] line-clamp-2 mt-1 leading-relaxed">
                    {place.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
