import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Eye, Map, X } from 'lucide-react';
import { translations } from '../data/translations';
import { LanguageCode } from '../types';

interface Tour360Props {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageCode;
  isDark: boolean;
}

interface TourLocation {
  id: string;
  name: string;
  img: string;
  desc: string;
  specs: string[];
}

export default function Tour360({ isOpen, onClose, lang, isDark }: Tour360Props) {
  const [activeLoc, setActiveLoc] = useState<'arena' | 'sauna' | 'cardio'>('arena');
  const [dragOffset, setDragOffset] = useState(0);
  const isDragging = useRef(false);
  const dragStart = useRef(0);
  
  const t = (key: string) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  const locations: Record<'arena' | 'sauna' | 'cardio', TourLocation> = {
    arena: {
      id: 'arena',
      name: 'THE MAIN IRON ARENA',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2400',
      desc: 'The beating heart of TITAN. Houses Olympic powerlifting racks, custom knurled barbells, and structural plates under full neon stadium lighting.',
      specs: ['10,000 SQ FT', 'COATED HEX FLOORING', '40+ SQUAT CAGES', 'AMBIENT CYBER-NEON LIGHTS']
    },
    sauna: {
      id: 'sauna',
      name: 'THE CRYOTHERAPY & THERAPEUTIC ZONE',
      img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2400',
      desc: 'The premium recovery lounge. Includes double Finnish timber saunas, dual-action 3°C cold plunges, and orthopedic compression pods.',
      specs: ['3°C COLD PLUNGES', 'DRY FINNISH TIMBER', 'INFRARED CRYOTUBES', 'COMPRESSION POD CHAIRS']
    },
    cardio: {
      id: 'cardio',
      name: 'THE VO2 MAX ENDURANCE DECK',
      img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2400',
      desc: 'Engineered metabolic conditioning sector. Stacked with pneumatic curved treadmills, air-resistance ergometers, and biometric feedback consoles.',
      specs: ['PNEUMATIC CURVED RUNNERS', 'CONCEPT2 AIR ERGOMETERS', 'REALTIME LACTATE METRIC', 'OXYGENATED AIR VENTILATION']
    }
  };

  const currentLoc = locations[activeLoc];

  // Drag panoramic photo logic
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    dragStart.current = e.clientX - dragOffset;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const offset = e.clientX - dragStart.current;
    // Bound offset so image doesn't slide off screen too far
    setDragOffset(Math.min(150, Math.max(-150, offset)));
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-md"
      />

      {/* Main Container */}
      <motion.div
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        className={`w-full max-w-5xl rounded-3xl border backdrop-blur-[32px] overflow-hidden relative z-10 shadow-[0_24px_64px_rgba(0,0,0,0.9)] flex flex-col ${isDark ? 'bg-[#0A0A0F]/90 border-white/10 text-white' : 'bg-white border-black/10 text-[#1A1A2E]'}`}
      >
        {/* Top Header */}
        <div className="p-5 border-b border-white/5 flex justify-between items-center bg-black/20">
          <div className="flex items-center gap-2">
            <Compass className="text-[#00E5FF] animate-spin-slow" size={20} />
            <h4 className="font-heading font-black tracking-wider text-sm">360° HYPER-IMMERSIVE TOUR</h4>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Panoramic Window View */}
        <div 
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className="h-[300px] md:h-[400px] relative overflow-hidden bg-black cursor-ew-resize select-none flex items-center justify-center group"
        >
          {/* Panoramic Image sliding with drag offset */}
          <div 
            className="absolute inset-0 w-[120%] h-full flex transition-transform duration-100 ease-out"
            style={{ 
              transform: `translateX(calc(-10% + ${dragOffset}px))`,
              backgroundImage: `url(${currentLoc.img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500"></div>
          </div>

          {/* Interactive Radar overlays or indicators */}
          <div className="absolute top-1/2 left-1/3 z-20 pointer-events-none transform -translate-y-1/2 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full border-2 border-[#00E5FF]/80 flex items-center justify-center bg-[#000]/60 animate-ping"></div>
            <div className="absolute w-8 h-8 rounded-full border border-[#00E5FF] flex items-center justify-center bg-black/80">
              <Eye size={12} className="text-[#00E5FF]" />
            </div>
          </div>

          {/* User instruction overlay */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur px-4 py-2 rounded-full border border-white/10 text-[10px] font-mono tracking-widest text-gray-400 pointer-events-none uppercase">
            Drag mouse horizontally to pan 360° camera
          </div>
        </div>

        {/* Bottom Location Picker and Details */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 bg-black/40">
          
          {/* Location details */}
          <div className="md:col-span-8 space-y-3">
            <h5 className="font-heading font-black text-lg text-[#00E5FF] tracking-wide">{currentLoc.name}</h5>
            <p className="text-xs text-gray-400 leading-relaxed font-sans max-w-2xl">{currentLoc.desc}</p>
            
            {/* Tech Specs tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {currentLoc.specs.map((spec, i) => (
                <span key={i} className="text-[8px] font-mono tracking-widest bg-white/5 border border-white/5 px-2 py-1 rounded-md text-gray-400">
                  {spec}
                </span>
              ))}
            </div>
          </div>

          {/* Selector columns */}
          <div className="md:col-span-4 flex flex-col gap-2 justify-center">
            {[
              { id: 'arena', label: 'IRON ARENA', desc: 'SQUAT & LIFT FLOOR' },
              { id: 'sauna', label: 'RECOVERY LOUNGE', desc: 'CRYO & HOT SAUNAS' },
              { id: 'cardio', label: 'VO2 ENDURANCE DECK', desc: 'HIIT CONSOLES' }
            ].map(loc => (
              <button
                key={loc.id}
                onClick={() => {
                  setActiveLoc(loc.id as any);
                  setDragOffset(0);
                }}
                className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition-all duration-300 cursor-pointer ${activeLoc === loc.id
                  ? 'bg-[#00E5FF]/10 border-[#00E5FF] shadow-[0_0_15px_rgba(0,229,255,0.1)]'
                  : 'bg-white/[0.02] border-white/5 hover:border-white/10'
                }`}
              >
                <div>
                  <h6 className="text-xs font-heading font-bold tracking-wide">{loc.label}</h6>
                  <span className="text-[8px] font-mono text-gray-500 tracking-wider block">{loc.desc}</span>
                </div>
                <Map size={14} className={activeLoc === loc.id ? 'text-[#00E5FF]' : 'text-gray-500'} />
              </button>
            ))}
          </div>

        </div>

      </motion.div>
    </div>
  );
}
