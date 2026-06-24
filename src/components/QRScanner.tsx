import React from 'react';
import { X, QrCode, ShieldAlert, CheckCircle2, RefreshCw } from 'lucide-react';
import { Neighborhood } from '../types';

interface QRScannerProps {
  onClose: () => void;
  neighborhoods: Neighborhood[];
  onScanSuccess: (neighborhoodId: string) => void;
}

export const QRScanner: React.FC<QRScannerProps> = ({
  onClose,
  neighborhoods,
  onScanSuccess,
}) => {
  const handleSimulatedScan = (id: string, name: string) => {
    onScanSuccess(id);
  };

  return (
    <div id="qr-scanner-overlay" className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4">
      {/* HUD Frame container */}
      <div className="relative w-full max-w-md bg-coastal-dark/90 border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-6 flex flex-col items-center">
        
        {/* Top Header */}
        <div className="w-full flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 text-sand-yellow">
            <QrCode size={18} />
            <h3 className="font-display font-semibold text-sm text-white tracking-wider">
              KİOSK TOTEM TARAYICI
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Informative text */}
        <p className="text-center text-xs text-gray-400 mb-5 leading-relaxed">
          Sahil boyunca yer alan akıllı totellerin üzerindeki QR kodları taratarak o bölgedeki rekreasyon imkanlarına ve yol tariflerine anında erişin.
        </p>

        {/* Viewfinder simulation box */}
        <div className="relative w-64 h-64 bg-black/60 rounded-xl border-2 border-white/10 overflow-hidden flex items-center justify-center mb-6">
          
          {/* Pulsing Scan Laser line */}
          <div className="absolute left-0 right-0 h-0.5 bg-green-400/80 shadow-[0_0_10px_2px_rgba(74,222,128,0.5)] animate-scan" />

          {/* Corner Guides */}
          <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-green-400 rounded-tl" />
          <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-green-400 rounded-tr" />
          <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-green-400 rounded-bl" />
          <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-green-400 rounded-br" />

          {/* QR Icon in center */}
          <QrCode size={48} className="text-white/10 animate-pulse" />

          {/* Glowing ripple background */}
          <div className="absolute w-44 h-44 border border-green-400/20 rounded-full animate-ripple pointer-events-none" />
        </div>

        {/* Simulation Selector Panel */}
        <div className="w-full">
          <div className="flex items-center gap-1.5 mb-3 px-1 text-gray-400">
            <ShieldAlert size={12} />
            <span className="text-[10px] font-display font-bold uppercase tracking-wider">Mevcut QR Totem Simülasyonu</span>
          </div>

          <div className="space-y-2">
            {neighborhoods.map((n) => (
              <button
                key={n.id}
                onClick={() => handleSimulatedScan(n.id, n.name)}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-xl px-4 py-3 text-left transition-all flex items-center justify-between group active:scale-[0.99]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-500/10 text-green-400 flex items-center justify-center text-xs font-mono font-bold group-hover:bg-green-500/20 transition-colors">
                    QR
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-white group-hover:text-sand-yellow transition-colors">
                      {n.name} Totemi
                    </span>
                    <span className="text-[9px] text-gray-500 font-mono">
                      Totem Kodu: ATS-{n.id.substring(0,3).toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-green-400 font-medium">
                  <CheckCircle2 size={12} />
                  <span className="text-[10px] font-mono">Kodu Oku</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer info status */}
        <div className="mt-5 flex items-center gap-2 text-[10px] font-mono text-gray-500">
          <RefreshCw size={10} className="animate-spin" style={{ animationDuration: '4s' }} />
          <span>KAMERA SENSÖRÜ HAZIR...</span>
        </div>

      </div>
    </div>
  );
};
