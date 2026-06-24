import React, { useState, useEffect } from 'react';
import { 
  Menu, QrCode, Compass, BookOpen, Heart, 
  Search, Anchor, PhoneCall, Waves, Star, 
  MapPin, Sparkles, ChevronRight, X, Navigation 
} from 'lucide-react';

import { NEIGHBORHOODS, CATEGORIES } from './data';
import { Place, Neighborhood, ActiveTab } from './types';

// Component imports
import { AboutCard } from './components/AboutCard';
import { DistanceSlider } from './components/DistanceSlider';
import { NextNeighborhoodBar } from './components/NextNeighborhoodBar';
import { NearbyCarousel } from './components/NearbyCarousel';
import { Facilities } from './components/Facilities';
import { PlaceDetail } from './components/PlaceDetail';
import { QRScanner } from './components/QRScanner';
import { MiniMap } from './components/MiniMap';

export default function App() {
  // Navigation & Screen States
  const [activeTab, setActiveTab] = useState<ActiveTab>('kesfet');
  const [selectedNeighborhoodId, setSelectedNeighborhoodId] = useState<string>('denizevleri');
  const [distanceValue, setDistanceValue] = useState<number>(900); // 900m default as shown in screenshot
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // Modals & Sliders
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [showScanner, setShowScanner] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  // Favorites (Syncs with LocalStorage)
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('coastal_favorites');
    return saved ? JSON.parse(saved) : ['sanat-merkezi', 'cobanli-iskelesi']; // Preload two gorgeous sites
  });

  // Custom inside-app toast notifications
  const [notification, setNotification] = useState<string | null>(null);

  // Keep favorites synced with LocalStorage
  useEffect(() => {
    localStorage.setItem('coastal_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Toast auto-dismissal
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Synchronize neighborhood selection when dragging the distance slider!
  const handleDistanceChange = (val: number) => {
    setDistanceValue(val);
    
    // Smoothly update the active neighborhood based on distance value milestones
    if (val < 1500 && selectedNeighborhoodId !== 'denizevleri') {
      setSelectedNeighborhoodId('denizevleri');
    } else if (val >= 1500 && val < 2800 && selectedNeighborhoodId !== 'mimar-sinan') {
      setSelectedNeighborhoodId('mimar-sinan');
    } else if (val >= 2800 && val < 4200 && selectedNeighborhoodId !== 'omurevleri') {
      setSelectedNeighborhoodId('omurevleri');
    } else if (val >= 4200 && selectedNeighborhoodId !== 'kurupelit') {
      setSelectedNeighborhoodId('kurupelit');
    }
  };

  // Synchronize distance slider when selecting a neighborhood directly
  const handleNeighborhoodSelect = (id: string) => {
    setSelectedNeighborhoodId(id);
    const nObj = NEIGHBORHOODS.find(x => x.id === id);
    if (nObj) {
      setDistanceValue(nObj.distanceFromStart);
      showToast(`📍 ${nObj.name} bölgesine geçiş yapıldı.`);
    }
  };

  // Handle clicking next neighborhood bar
  const handleNextNeighborhood = () => {
    const current = NEIGHBORHOODS.find(x => x.id === selectedNeighborhoodId);
    if (current && current.nextNeighborhoodDistance > 0) {
      const nextId = current.nextNeighborhoodName === 'Mimar Sinan' ? 'mimar-sinan' 
                   : current.nextNeighborhoodName === 'Cumhuriyet' ? 'omurevleri' 
                   : current.nextNeighborhoodName === 'Güzelyalı' || current.nextNeighborhoodName === 'Kurupelit Yat Limanı' || current.nextNeighborhoodName === 'Kurupelit' ? 'kurupelit' : 'denizevleri';
      handleNeighborhoodSelect(nextId);
    }
  };

  // Toggle favorite logic
  const handleToggleFavorite = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation(); // Avoid opening place detail when clicking favorite on card
    
    setFavorites(prev => {
      const exists = prev.includes(id);
      const placeName = ALL_PLACES.find(p => p.id === id)?.name || 'Konum';
      if (exists) {
        showToast(`💔 ${placeName} favorilerden çıkarıldı.`);
        return prev.filter(x => x !== id);
      } else {
        showToast(`💖 ${placeName} favorilere eklendi!`);
        return [...prev, id];
      }
    });
  };

  // Trigger Scanner success action
  const handleScanSuccess = (neighborhoodId: string) => {
    setShowScanner(false);
    handleNeighborhoodSelect(neighborhoodId);
    const name = NEIGHBORHOODS.find(n => n.id === neighborhoodId)?.name || 'Atakum';
    showToast(`📸 QR Kod Başarıyla Tarandı! ${name} Totemi aktif.`);
  };

  const showToast = (message: string) => {
    setNotification(message);
  };

  // Find active neighborhood object
  const currentNeighborhood = NEIGHBORHOODS.find(x => x.id === selectedNeighborhoodId) || NEIGHBORHOODS[0];

  // Compile all places across all neighborhoods
  const ALL_PLACES: Place[] = NEIGHBORHOODS.reduce((acc, curr) => {
    return [...acc, ...curr.places];
  }, [] as Place[]);

  // Filter places for active neighborhood and category filter
  const filteredNearbyPlaces = currentNeighborhood.places.filter(place => {
    if (selectedCategory === 'all') return true;
    return place.category === selectedCategory;
  });

  // Filtered list for Guide search tab
  const searchedPlaces = ALL_PLACES.filter(place => {
    const matchesSearch = place.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          place.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          place.amenities.some(a => a.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || place.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Filtered list for Favorites tab
  const favoritePlaces = ALL_PLACES.filter(place => favorites.includes(place.id));

  return (
    <div className="min-h-screen bg-coastal-dark text-white font-sans max-w-md mx-auto relative flex flex-col shadow-2xl border-x border-white/5 wave-bg">
      
      {/* Toast Notification HUD */}
      {notification && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-xs bg-sea-blue border border-white/20 px-4 py-3 rounded-xl shadow-[0_10px_25px_-5px_rgba(0,119,182,0.5)] flex items-center gap-2.5 animate-in fade-in slide-in-from-top-4 duration-300">
          <Sparkles size={16} className="text-sand-yellow animate-bounce" />
          <span className="text-xs font-semibold text-white font-display">{notification}</span>
        </div>
      )}

      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-coastal-dark/90 backdrop-blur-md border-b border-white/10 px-4 py-4 flex items-center justify-between">
        <button 
          onClick={() => setSidebarOpen(true)}
          className="p-2 hover:bg-white/5 rounded-lg text-gray-300 hover:text-white transition-colors"
          id="menu-toggle-button"
        >
          <Menu size={22} />
        </button>
        
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-gray-500 uppercase">SAHİL REHBERİ</span>
          <h1 className="font-display font-bold text-[19px] text-white tracking-tight">
            {activeTab === 'kesfet' ? currentNeighborhood.name : activeTab === 'rehber' ? 'Atakum Rehberi' : 'Favorilerim'}
          </h1>
        </div>

        <button 
          onClick={() => setShowScanner(true)}
          className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-sand-yellow hover:scale-105 active:scale-95 transition-all relative group"
          id="qr-scanner-button"
          title="Totem QR Kod Tarat"
        >
          <QrCode size={22} className="drop-shadow-[0_0_6px_rgba(255,221,103,0.4)]" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-400 rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full" />
        </button>
      </header>

      {/* Main Container Scroll Box */}
      <main className="flex-grow p-4 pb-28 overflow-y-auto no-scrollbar">

        {/* COMPASS TAB: KEY EXPLAINED VIEW IN THE SCREENSHOT */}
        {activeTab === 'kesfet' && (
          <div className="space-y-4">
            
            {/* Quick Pill Horizontal Selector */}
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {NEIGHBORHOODS.map((n) => {
                const isActive = n.id === selectedNeighborhoodId;
                const buttonColor = n.color || '#ffdd67';
                return (
                  <button
                    key={n.id}
                    onClick={() => handleNeighborhoodSelect(n.id)}
                    style={isActive ? { backgroundColor: buttonColor, borderColor: buttonColor, color: '#090d10' } : {}}
                    className={`flex-shrink-0 px-4 py-2 rounded-full border text-xs font-display font-semibold transition-all ${
                      isActive 
                        ? 'shadow-md shadow-black/40' 
                        : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10 hover:border-white/10'
                    }`}
                  >
                    {n.name}
                  </button>
                );
              })}
            </div>

            {/* About district Card */}
            <AboutCard neighborhood={currentNeighborhood} />

            {/* Distance Slider Scale Card */}
            <DistanceSlider 
              distanceValue={distanceValue} 
              onChangeDistance={handleDistanceChange} 
              color={currentNeighborhood.color}
            />

            {/* Next district Strip */}
            <NextNeighborhoodBar 
              currentNeighborhood={currentNeighborhood} 
              onNavigateToNext={handleNextNeighborhood} 
            />

            {/* Interactive Vector mini map */}
            <MiniMap 
              neighborhoods={NEIGHBORHOODS} 
              selectedId={selectedNeighborhoodId} 
              onSelectId={handleNeighborhoodSelect} 
            />

            {/* Nearby carousel */}
            <NearbyCarousel 
              places={filteredNearbyPlaces}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onSelectPlace={setSelectedPlace}
            />

            {/* Facilities grid */}
            <Facilities 
              selectedCategory={selectedCategory} 
              onSelectCategory={setSelectedCategory} 
            />

          </div>
        )}

        {/* GUIDE DIR DIRECTORY TAB */}
        {activeTab === 'rehber' && (
          <div className="space-y-4">
            
            {/* Dynamic Search header */}
            <div className="glass-card rounded-2xl p-4">
              <span className="text-[10px] font-display font-bold tracking-wider text-gray-400 block mb-2 uppercase">ATAKUM SAHİL DİZİNİ</span>
              <div className="relative">
                <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Sanat merkezi, iskele, tenis..."
                  className="w-full bg-white/5 border border-white/10 focus:border-sea-blue rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none transition-all"
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            {/* Horizontal Category quick list */}
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex-shrink-0 px-4 py-2 rounded-xl border text-xs font-semibold transition-all ${
                      isActive 
                        ? 'bg-sea-blue border-sea-blue text-white font-bold' 
                        : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:border-white/10'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            {/* Interactive Vector mini map on directory tab too */}
            <MiniMap 
              neighborhoods={NEIGHBORHOODS} 
              selectedId={selectedNeighborhoodId} 
              onSelectId={handleNeighborhoodSelect} 
            />

            {/* List Results */}
            <div className="space-y-3">
              <div className="flex justify-between items-center px-1">
                <span className="text-xs font-display font-bold tracking-wider text-gray-400">SONUÇLAR ({searchedPlaces.length})</span>
                <span className="text-[10px] text-gray-500 font-mono">Tüm Atakum Sahil Bandı</span>
              </div>

              {searchedPlaces.length === 0 ? (
                <div className="glass-card rounded-xl p-10 text-center text-gray-400 space-y-2">
                  <Waves size={32} className="mx-auto text-gray-600 animate-pulse" />
                  <p className="text-sm">Aramanıza uygun bir rekreasyon alanı bulunamadı.</p>
                  <button 
                    onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
                    className="text-xs text-sand-yellow font-bold mt-2"
                  >
                    Filtreleri Temizle
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {searchedPlaces.map((place) => {
                    const isFav = favorites.includes(place.id);
                    const nName = NEIGHBORHOODS.find(n => n.id === place.neighborhoodId)?.name || '';
                    
                    return (
                      <div
                        key={place.id}
                        onClick={() => setSelectedPlace(place)}
                        className="glass-card glass-card-hover rounded-xl p-3 flex gap-3.5 cursor-pointer relative group"
                      >
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 relative">
                          <img 
                            src={place.image} 
                            alt={place.name} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-1 left-1 bg-black/60 px-1 py-0.5 rounded text-[8px] font-mono font-bold text-sand-yellow">
                            {place.distance}
                          </span>
                        </div>

                        <div className="flex-grow flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <span className="text-[9px] font-mono bg-white/5 text-gray-400 px-1.5 py-0.5 rounded">
                                {nName}
                              </span>
                              
                              <div className="flex items-center gap-0.5 text-sand-yellow text-[11px] font-bold">
                                <Star size={10} fill="currentColor" />
                                <span>{place.rating}</span>
                              </div>
                            </div>
                            <h4 className="font-display font-semibold text-sm text-white tracking-tight mt-1 line-clamp-1 group-hover:text-sand-yellow transition-colors">
                              {place.name}
                            </h4>
                            <p className="text-gray-400 text-[11px] line-clamp-1 mt-0.5 leading-relaxed">
                              {place.description}
                            </p>
                          </div>

                          <div className="flex justify-between items-center mt-1 pt-1 border-t border-white/5">
                            <span className="text-[9px] font-bold text-sea-blue-light uppercase tracking-widest">
                              {place.category === 'yemek' && 'Yemek Alanı'}
                              {place.category === 'bisiklet' && 'Bisiklet'}
                              {place.category === 'spor' && 'Spor & Aktivite'}
                              {place.category === 'sanat' && 'Sanat & Kültür'}
                              {place.category === 'plaj' && 'Plaj'}
                              {place.category === 'park' && 'Park'}
                            </span>
                            
                            <button
                              onClick={(e) => handleToggleFavorite(place.id, e)}
                              className={`p-1.5 rounded-full transition-colors ${
                                isFav ? 'text-red-400' : 'text-gray-500 hover:text-white'
                              }`}
                            >
                              <Heart size={14} fill={isFav ? "currentColor" : "none"} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            </div>

          </div>
        )}

        {/* FAVORITES TAB */}
        {activeTab === 'favoriler' && (
          <div className="space-y-4">
            
            <div className="flex justify-between items-center px-1">
              <span className="text-xs font-display font-bold tracking-wider text-gray-400">FAVORİ NOKTALARINIZ ({favoritePlaces.length})</span>
              {favoritePlaces.length > 0 && (
                <button 
                  onClick={() => { setFavorites([]); showToast('🗑️ Tüm favoriler temizlendi.'); }}
                  className="text-[10px] text-red-400 font-bold"
                >
                  Tümünü Sil
                </button>
              )}
            </div>

            {favoritePlaces.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center text-gray-400 space-y-4">
                <div className="w-20 h-20 bg-sea-blue/10 rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <Anchor size={36} className="text-sea-blue" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-semibold text-white text-base">Favori Listeniz Boş</h4>
                  <p className="text-xs text-gray-500 leading-relaxed max-w-xs mx-auto">
                    Beğendiğiniz plajları, kafeleri ve sosyal alanları kalp ikonuna tıklayarak buraya ekleyebilirsiniz.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('kesfet')}
                  className="inline-flex items-center gap-2 bg-sea-blue text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-sea-blue/20 transition-all active:scale-95"
                >
                  <span>Sahili Keşfet</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {favoritePlaces.map((place) => {
                  const nName = NEIGHBORHOODS.find(n => n.id === place.neighborhoodId)?.name || '';
                  return (
                    <div
                      key={place.id}
                      onClick={() => setSelectedPlace(place)}
                      className="glass-card glass-card-hover rounded-xl p-3 flex gap-3.5 cursor-pointer relative group"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 relative">
                        <img 
                          src={place.image} 
                          alt={place.name} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-1 left-1 bg-black/60 px-1 py-0.5 rounded text-[8px] font-mono font-bold text-sand-yellow">
                          {place.distance}
                        </span>
                      </div>

                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] font-mono bg-white/5 text-gray-400 px-1.5 py-0.5 rounded">
                              {nName}
                            </span>
                            <button
                              onClick={(e) => handleToggleFavorite(place.id, e)}
                              className="text-red-400 p-1 hover:scale-110 active:scale-90 transition-all"
                            >
                              <Heart size={14} fill="currentColor" />
                            </button>
                          </div>
                          <h4 className="font-display font-semibold text-sm text-white tracking-tight mt-1 line-clamp-1 group-hover:text-sand-yellow transition-colors">
                            {place.name}
                          </h4>
                          <span className="text-[9px] font-bold text-gray-400">
                            Puan: {place.rating} • {place.workingHours}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Quick coastal security disclaimer panel */}
            <div className="glass-card rounded-2xl p-4 flex gap-3.5 items-start">
              <Waves size={18} className="text-sea-blue-light flex-shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="text-[10px] font-display font-bold tracking-wider text-gray-400 block uppercase">Güvenli Sahil Hatırlatması</span>
                <p className="text-[11px] text-gray-500 leading-relaxed">
                  Cankurtaran hizmeti yalnızca mavi bayraklı plajlarda 08:00 - 19:00 saatleri arasında verilmektedir. Lütfen emniyet şeritlerinin dışına çıkmayınız.
                </p>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* FOOTER PERSISTENT GLASS NAVIGATION BAR */}
      <nav className="fixed bottom-0 inset-x-0 max-w-md mx-auto h-[76px] glass-bar rounded-t-3xl flex items-center justify-around px-4 z-30">
        
        {/* KEŞFET Tab button */}
        <button
          onClick={() => { setActiveTab('kesfet'); setSelectedCategory('all'); }}
          className="flex flex-col items-center justify-center w-20 h-full group focus:outline-none relative"
        >
          <div className={`p-2.5 rounded-full transition-all duration-300 ${
            activeTab === 'kesfet'
              ? 'bg-sea-blue text-white scale-110 -translate-y-2.5 nav-glow'
              : 'text-gray-400 hover:text-white'
          }`}>
            <Compass size={20} className={activeTab === 'kesfet' ? 'animate-spin' : ''} style={{ animationDuration: '20s' }} />
          </div>
          <span className={`text-[10px] font-display font-bold tracking-wider transition-all mt-1 ${
            activeTab === 'kesfet' ? 'opacity-100 text-white scale-100' : 'opacity-60 text-gray-400 group-hover:text-white'
          }`}>
            Keşfet
          </span>
          {activeTab === 'kesfet' && (
            <div className="absolute bottom-1 w-1 h-1 bg-sand-yellow rounded-full" />
          )}
        </button>

        {/* REHBER Tab button */}
        <button
          onClick={() => { setActiveTab('rehber'); setSelectedCategory('all'); }}
          className="flex flex-col items-center justify-center w-20 h-full group focus:outline-none relative"
        >
          <div className={`p-2.5 rounded-full transition-all duration-300 ${
            activeTab === 'rehber'
              ? 'bg-sea-blue text-white scale-110 -translate-y-2.5 nav-glow'
              : 'text-gray-400 hover:text-white'
          }`}>
            <BookOpen size={20} />
          </div>
          <span className={`text-[10px] font-display font-bold tracking-wider transition-all mt-1 ${
            activeTab === 'rehber' ? 'opacity-100 text-white scale-100' : 'opacity-60 text-gray-400 group-hover:text-white'
          }`}>
            Rehber
          </span>
          {activeTab === 'rehber' && (
            <div className="absolute bottom-1 w-1 h-1 bg-sand-yellow rounded-full" />
          )}
        </button>

        {/* FAVORİLER Tab button */}
        <button
          onClick={() => setActiveTab('favoriler')}
          className="flex flex-col items-center justify-center w-20 h-full group focus:outline-none relative"
        >
          <div className={`p-2.5 rounded-full transition-all duration-300 ${
            activeTab === 'favoriler'
              ? 'bg-sea-blue text-white scale-110 -translate-y-2.5 nav-glow'
              : 'text-gray-400 hover:text-white'
          }`}>
            <Heart size={20} fill={activeTab === 'favoriler' ? "currentColor" : "none"} />
          </div>
          <span className={`text-[10px] font-display font-bold tracking-wider transition-all mt-1 ${
            activeTab === 'favoriler' ? 'opacity-100 text-white scale-100' : 'opacity-60 text-gray-400 group-hover:text-white'
          }`}>
            Favoriler
          </span>
          {activeTab === 'favoriler' && (
            <div className="absolute bottom-1 w-1 h-1 bg-sand-yellow rounded-full" />
          )}
        </button>

      </nav>

      {/* SLIDE OUT HAMBURGER DRAWER / SIDEBAR */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
          />

          {/* Drawer Body */}
          <div className="relative w-80 max-w-[85vw] bg-coastal-dark h-full border-r border-white/10 flex flex-col justify-between p-6 z-10 animate-in slide-in-from-left duration-300">
            <div>
              {/* Header */}
              <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <Waves size={20} className="text-sea-blue-light animate-pulse" />
                  <span className="font-display font-extrabold text-lg tracking-tight text-white">Atakum Sahili</span>
                </div>
                <button 
                  onClick={() => setSidebarOpen(false)}
                  className="p-1.5 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Weather parameters */}
              <div className="glass-card rounded-xl p-4 mb-6">
                <span className="text-[9px] font-mono text-gray-500 font-bold block mb-1">CANLI DURUM • SAMSUN</span>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xl font-bold text-white block">26°C</span>
                    <span className="text-[11px] text-gray-400">Az Bulutlu, Esintili 💨</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-sea-blue-light block font-semibold">Su Sıcaklığı: 22°C</span>
                    <span className="text-[10px] text-green-400">Dalga Boyu: 0.3m</span>
                  </div>
                </div>
              </div>

              {/* Navigation list */}
              <div className="space-y-4">
                <span className="text-[9px] font-display font-bold tracking-wider text-gray-400 block uppercase">Hızlı Navigasyon</span>
                
                <div className="space-y-2">
                  {NEIGHBORHOODS.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => {
                        handleNeighborhoodSelect(n.id);
                        setSidebarOpen(false);
                        setActiveTab('kesfet');
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                        selectedNeighborhoodId === n.id 
                          ? 'bg-sea-blue/20 border border-sea-blue/30 text-white' 
                          : 'bg-white/5 hover:bg-white/10 text-gray-300'
                      }`}
                    >
                      <span>{n.name} Mahallesi</span>
                      <ChevronRight size={12} className="text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Safety emergency panel */}
              <div className="mt-8 space-y-3">
                <span className="text-[9px] font-display font-bold tracking-wider text-gray-400 block uppercase">ACİL DURUM TELEFONLARI</span>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs bg-red-500/10 border border-red-500/20 p-2.5 rounded-xl">
                    <div className="flex items-center gap-2 text-red-400">
                      <PhoneCall size={12} />
                      <span className="font-semibold">Cankurtaran Birimi</span>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-white">Alo 112</span>
                  </div>

                  <div className="flex items-center justify-between text-xs bg-white/5 p-2.5 rounded-xl">
                    <div className="flex items-center gap-2 text-gray-400">
                      <PhoneCall size={12} />
                      <span>Atakum Zabıta</span>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-white">444 40 55</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Credit branding signature */}
            <div className="border-t border-white/5 pt-4 text-center">
              <span className="text-[9px] font-mono text-gray-500 block leading-normal">
                Samsun Atakum Belediyesi<br />
                © 2026 Sahil Akıllı Bilgi Ağı
              </span>
            </div>
          </div>
        </div>
      )}

      {/* DETAIL VIEW OVERLAY MODAL */}
      {selectedPlace && (
        <PlaceDetail 
          place={selectedPlace} 
          isFavorite={favorites.includes(selectedPlace.id)}
          onToggleFavorite={() => handleToggleFavorite(selectedPlace.id)}
          onClose={() => setSelectedPlace(null)}
          onShowNotification={showToast}
        />
      )}

      {/* QR SCANNER SIMULATION MODAL */}
      {showScanner && (
        <QRScanner 
          onClose={() => setShowScanner(false)} 
          neighborhoods={NEIGHBORHOODS}
          onScanSuccess={handleScanSuccess}
        />
      )}

    </div>
  );
}
