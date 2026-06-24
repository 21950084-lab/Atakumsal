import React, { useState } from 'react';
import { 
  X, Heart, Star, Clock, CheckCircle2, 
  Map, Navigation, Share2, Compass, ArrowRight 
} from 'lucide-react';
import { Place } from '../types';

interface PlaceDetailProps {
  place: Place;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onClose: () => void;
  onShowNotification: (msg: string) => void;
}

export const PlaceDetail: React.FC<PlaceDetailProps> = ({
  place,
  isFavorite,
  onToggleFavorite,
  onClose,
  onShowNotification,
}) => {
  const [showDirections, setShowDirections] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  // Generate some mock direction steps based on distance
  const directionSteps = [
    {
      title: 'Yürüyüş Yoluna Çıkın',
      desc: 'Mevcut konumunuzdan sahil bandı bisiklet ve yürüyüş yoluna paralel şekilde ilerleyin.',
      distance: '50m'
    },
    {
      title: 'İşaretçileri Takip Edin',
      desc: `Sahildeki mavi/sarı renkli yön levhalarını takip ederek ${place.neighborhoodId === 'denizevleri' ? 'Denizevleri' : 'Mimar Sinan'} yönüne doğru devam edin.`,
      distance: `${Math.round(place.distanceVal * 0.7)}m`
    },
    {
      title: 'Deniz Yönüne Dönün',
      desc: `${place.name} tabelasını göreceksiniz. Park/Plaj alanından içeriye doğru geçin.`,
      distance: '50m'
    },
    {
      title: 'Varış Noktası',
      desc: `${place.name} tam karşınızda kalacak. Keyifli vakit geçirmenizi dileriz!`,
      distance: '0m'
    }
  ];

  const handleShare = () => {
    const url = `${window.location.origin}/place/${place.id}`;
    navigator.clipboard.writeText(url).then(() => {
      onShowNotification('🔗 Paylaşım linki panoya kopyalandı!');
    }).catch(() => {
      onShowNotification('🔗 Link kopyalandı!');
    });
  };

  const handleNextStep = () => {
    if (activeStep < directionSteps.length - 1) {
      setActiveStep(prev => prev + 1);
    } else {
      setShowDirections(false);
      setActiveStep(0);
      onShowNotification('🏁 Rotayı tamamladınız!');
    }
  };

  return (
    <div id="place-detail-overlay" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4">
      {/* Background click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Container */}
      <div className="relative w-full max-w-lg bg-coastal-dark/95 border-t sm:border border-white/10 rounded-t-3xl sm:rounded-2xl overflow-hidden glass-card max-h-[90vh] sm:max-h-[85vh] flex flex-col z-10 animate-in slide-in-from-bottom duration-300">
        
        {/* Decorative Wave Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-sea-blue via-sand-yellow to-sea-blue" />

        {/* Hero Section */}
        <div className="relative h-56 sm:h-64 w-full flex-shrink-0">
          <img 
            src={place.image} 
            alt={place.name} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coastal-dark via-transparent to-black/40" />

          {/* Top Actions */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <button 
              onClick={onClose}
              className="p-2.5 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full border border-white/10 text-white transition-all active:scale-95"
            >
              <X size={18} />
            </button>
            
            <div className="flex gap-2">
              <button 
                onClick={handleShare}
                className="p-2.5 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-full border border-white/10 text-white transition-all active:scale-95"
                title="Paylaş"
              >
                <Share2 size={18} />
              </button>
              <button 
                onClick={onToggleFavorite}
                className={`p-2.5 backdrop-blur-md rounded-full border transition-all active:scale-95 ${
                  isFavorite 
                    ? 'bg-red-500/20 border-red-500/30 text-red-400' 
                    : 'bg-black/50 border-white/10 text-white hover:text-red-400'
                }`}
                title="Favorilere Ekle"
              >
                <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          {/* Floating Distance Badge */}
          <div className="absolute bottom-4 left-4 right-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sea-blue backdrop-blur-md border border-white/20 rounded-full text-xs font-mono font-bold text-white mb-2 shadow-[0_4px_12px_rgba(0,119,182,0.3)]">
              <Compass size={12} className="animate-spin" style={{ animationDuration: '6s' }} />
              <span>{place.distance} UZAKLIKTA</span>
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight leading-tight yellow-glow">
              {place.name}
            </h2>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto no-scrollbar flex-grow space-y-5">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex items-center gap-3">
              <div className="p-2 bg-sand-yellow/10 rounded-lg text-sand-yellow">
                <Star size={16} fill="currentColor" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block font-bold font-mono">Puan</span>
                <span className="text-sm font-semibold text-white">{place.rating} / 5.0</span>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex items-center gap-3">
              <div className="p-2 bg-sea-blue/10 rounded-lg text-sea-blue-light">
                <Clock size={16} />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block font-bold font-mono">Çalışma Saatleri</span>
                <span className="text-xs font-semibold text-white line-clamp-1">{place.workingHours}</span>
              </div>
            </div>
          </div>

          {/* Interactive Simulated Directions Module */}
          {showDirections ? (
            <div className="bg-sea-blue/10 border border-sea-blue/30 rounded-2xl p-4 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
                <div className="flex items-center gap-2 text-sand-yellow">
                  <Navigation size={16} className="animate-pulse" />
                  <span className="text-xs font-display font-bold tracking-wider">AKTİF ROTA KILAVUZU</span>
                </div>
                <button 
                  onClick={() => setShowDirections(false)}
                  className="text-xs text-gray-400 hover:text-white"
                >
                  Rotayı Kapat
                </button>
              </div>

              {/* Progress Steps Visualizer */}
              <div className="relative pl-6 space-y-4">
                <div className="absolute top-1.5 bottom-1.5 left-2 w-0.5 bg-white/10" />
                
                {directionSteps.map((step, idx) => {
                  const isCurrent = activeStep === idx;
                  const isPast = idx < activeStep;
                  
                  return (
                    <div 
                      key={idx} 
                      className={`relative transition-opacity duration-300 ${
                        isCurrent ? 'opacity-100' : isPast ? 'opacity-40' : 'opacity-25'
                      }`}
                    >
                      {/* Step Indicator Dot */}
                      <div className={`absolute -left-[22px] top-1 w-3 h-3 rounded-full border-2 transition-colors ${
                        isCurrent 
                          ? 'bg-sand-yellow border-sand-yellow scale-125' 
                          : isPast 
                          ? 'bg-sea-blue border-sea-blue' 
                          : 'bg-coastal-dark border-white/20'
                      }`} />

                      <div className="flex justify-between items-start">
                        <span className={`text-xs font-semibold block ${isCurrent ? 'text-sand-yellow font-bold' : 'text-white'}`}>
                          {step.title}
                        </span>
                        {step.distance !== '0m' && (
                          <span className="text-[9px] font-mono bg-white/5 text-gray-300 px-1.5 py-0.5 rounded">
                            {step.distance}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Interactive Steps Action */}
              <button
                onClick={handleNextStep}
                className="w-full mt-4 bg-sand-yellow hover:bg-sand-yellow-dim text-black font-semibold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
              >
                <span>{activeStep === directionSteps.length - 1 ? 'Rotayı Bitir' : 'Sonraki Adıma Geç'}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  setShowDirections(true);
                  setActiveStep(0);
                  onShowNotification('🧭 Yol tarifi simülasyonu başlatıldı!');
                }}
                className="flex-1 bg-sea-blue hover:bg-sea-blue-light text-white font-semibold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors active:scale-[0.98] shadow-lg shadow-sea-blue/20"
              >
                <Navigation size={16} fill="currentColor" />
                <span>YOL TARİFİ AL</span>
              </button>
            </div>
          )}

          {/* Description */}
          <div>
            <h3 className="text-xs font-display font-bold text-gray-400 tracking-[0.1em] uppercase mb-1.5">
              AÇIKLAMA
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              {place.description}
            </p>
          </div>

          {/* Facilities & Perks */}
          <div>
            <h3 className="text-xs font-display font-bold text-gray-400 tracking-[0.1em] uppercase mb-2">
              ÖZELLİKLER & ALTYAPI
            </h3>
            <div className="flex flex-wrap gap-2">
              {place.amenities.map((amenity, index) => (
                <span 
                  key={index}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/5 rounded-xl text-xs text-gray-300 font-medium"
                >
                  <CheckCircle2 size={12} className="text-sea-blue-light" />
                  <span>{amenity}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Disclaimer on Iframe restrictions */}
          <div className="bg-white/5 border border-white/5 rounded-xl p-3.5 text-center">
            <span className="text-[10px] text-gray-400 leading-normal block">
              📍 Bu bir dijital yönlendirme panosu simülasyonudur. Atakum sahilindeki totem barkodlarını okutarak doğrudan bu ekranlara erişebilirsiniz.
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};
