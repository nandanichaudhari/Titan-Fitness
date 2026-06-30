import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Volume2, VolumeX } from 'lucide-react';

interface OpeningIntroProps {
  onComplete: () => void;
  lang: string;
  isDark: boolean;
}

const slideImages = [
  {
    title: "THE IRON",
    overlayText: "THIS IS WHERE",
    src: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1600&auto=format&fit=crop",
    desc: "Chalked hands gripping the cold steel barbell"
  },
  {
    title: "THE SWEAT",
    overlayText: "LEGENDS ARE",
    src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1600&auto=format&fit=crop",
    desc: "Athletes mid-sprint, sweat flying under bright lights"
  },
  {
    title: "THE FIRE",
    overlayText: "BORN",
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1600&auto=format&fit=crop",
    desc: "Kettlebell swing and heavy physical exertion"
  },
  {
    title: "THE COMMUNITY",
    overlayText: "NOT MADE",
    src: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1600&auto=format&fit=crop",
    desc: "A high-intensity group class working in absolute synchrony"
  },
  {
    title: "THE RESULT",
    overlayText: "FORGED",
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1600&auto=format&fit=crop",
    desc: "The ultimate peak of physical form and aesthetic symmetry"
  }
];

export default function OpeningIntro({ onComplete, lang, isDark }: OpeningIntroProps) {
  const [phase, setPhase] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(() => localStorage.getItem('titan_sound_enabled') !== 'false');
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  // Audio context for cinematic sound effects
  const audioCtxRef = useRef<AudioContext | null>(null);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  };

  const playSound = (type: 'heartbeat' | 'clang' | 'whoosh' | 'shatter') => {
    if (!soundEnabled) return;
    try {
      initAudio();
      const ctx = audioCtxRef.current;
      if (!ctx || ctx.state === 'suspended') return;

      if (type === 'heartbeat') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(55, ctx.currentTime);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.8, ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'clang') {
        // Metallic Clang (Two detuned square/triangle waves + bandpass filter)
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc1.type = 'sawtooth';
        osc2.type = 'triangle';
        osc1.frequency.setValueAtTime(220, ctx.currentTime);
        osc2.frequency.setValueAtTime(329.6, ctx.currentTime); // minor third

        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1000, ctx.currentTime);
        filter.Q.setValueAtTime(2, ctx.currentTime);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 1.2);
        osc2.stop(ctx.currentTime + 1.2);
      } else if (type === 'whoosh') {
        // Noise buffer for air whoosh
        const bufferSize = ctx.sampleRate * 0.5; // 0.5 seconds
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(100, ctx.currentTime);
        // sweep filter frequency
        filter.frequency.exponentialRampToValueAtTime(3000, ctx.currentTime + 0.4);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start();
        noise.stop(ctx.currentTime + 0.5);
      } else if (type === 'shatter') {
        // High frequency white noise burst + Deep sin wave bass drop
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.connect(oscGain);
        oscGain.connect(ctx.destination);

        osc.frequency.setValueAtTime(120, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(20, ctx.currentTime + 1.8);

        oscGain.gain.setValueAtTime(0, ctx.currentTime);
        oscGain.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 0.05);
        oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);

        // Noise for shattering glass
        const bufferSize = ctx.sampleRate * 0.8;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(4000, ctx.currentTime);

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0, ctx.currentTime);
        noiseGain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 0.02);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(ctx.destination);

        osc.start();
        noise.start();
        osc.stop(ctx.currentTime + 1.8);
        noise.stop(ctx.currentTime + 1.8);
      }
    } catch (e) {
      console.warn("Audio context not supported or user interaction blocked", e);
    }
  };

  // Phase Sequences Timing
  useEffect(() => {
    // Phase 1: Pure Black & Heartbeat pulse (0-1s)
    playSound('heartbeat');
    const timer1 = setTimeout(() => {
      setPhase(2);
      playSound('clang');
    }, 1000);

    // Phase 3: Slideshow reveal (3s)
    const timer2 = setTimeout(() => {
      setPhase(3);
    }, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Slide Rotation inside Phase 3 (3-8s)
  useEffect(() => {
    if (phase !== 3) return;
    
    playSound('whoosh');
    const slideTimer = setInterval(() => {
      setCurrentSlide(prev => {
        if (prev < 4) {
          playSound('whoosh');
          return prev + 1;
        } else {
          clearInterval(slideTimer);
          setPhase(4); // Trigger glass panel at 8s
          return prev;
        }
      });
    }, 1500);

    return () => clearInterval(slideTimer);
  }, [phase]);

  // Handle Glass Shatter Animation (Phase 5)
  const triggerShatter = () => {
    setPhase(5);
    playSound('shatter');
    
    if (dontShowAgain) {
      localStorage.setItem('titan_skip_intro', 'true');
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      // Fallback
      onComplete();
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onComplete();
      return;
    }

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Build glass shards
    const cols = 12;
    const rows = 8;
    const shardWidth = canvas.width / cols;
    const shardHeight = canvas.height / rows;

    interface Shard {
      x: number;
      y: number;
      ox: number; // original x
      oy: number; // original y
      vx: number;
      vy: number;
      rot: number;
      rotSpeed: number;
      opacity: number;
      points: { dx: number; dy: number }[];
    }

    const shards: Shard[] = [];

    // Center point of shatter (from "ENTER THE ARENA" button location approx)
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2 + 100;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const sx = c * shardWidth;
        const sy = r * shardHeight;

        // Calculate velocity pushed away from center
        const angle = Math.atan2(sy + shardHeight/2 - centerY, sx + shardWidth/2 - centerX);
        const dist = Math.sqrt((sx - centerX) ** 2 + (sy - centerY) ** 2);
        const speed = (20 + Math.random() * 30) * (1 - dist / Math.max(canvas.width, canvas.height));

        // Create jagged triangle points to look like broken glass shards
        const points = [
          { dx: 0, dy: 0 },
          { dx: shardWidth + (Math.random() * 10 - 5), dy: Math.random() * 5 },
          { dx: shardWidth, dy: shardHeight + (Math.random() * 10 - 5) },
          { dx: Math.random() * 5, dy: shardHeight }
        ];

        shards.push({
          x: sx,
          y: sy,
          ox: sx,
          oy: sy,
          vx: Math.cos(angle) * speed + (Math.random() * 10 - 5),
          vy: Math.sin(angle) * speed - (10 + Math.random() * 15), // upward explosion then fall
          rot: 0,
          rotSpeed: (Math.random() * 0.1 - 0.05),
          opacity: 1,
          points
        });
      }
    }

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw background fading to black
      ctx.fillStyle = `rgba(10, 10, 15, ${Math.max(0, 1 - frame / 60)})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      let activeShards = 0;

      shards.forEach(s => {
        if (s.opacity <= 0.02) return;
        activeShards++;

        // Update physics
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.98; // gravity
        s.vx *= 0.98; // air resistance
        s.rot += s.rotSpeed;
        s.opacity -= 0.015; // fade out

        ctx.save();
        ctx.translate(s.x + shardWidth / 2, s.y + shardHeight / 2);
        ctx.rotate(s.rot);

        // Draw Frosted Shard
        ctx.beginPath();
        ctx.moveTo(s.points[0].dx - shardWidth/2, s.points[0].dy - shardHeight/2);
        for (let i = 1; i < s.points.length; i++) {
          ctx.lineTo(s.points[i].dx - shardWidth/2, s.points[i].dy - shardHeight/2);
        }
        ctx.closePath();

        // Shard fill (frost white)
        ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity * 0.15})`;
        ctx.fill();

        // Highlight border
        ctx.strokeStyle = `rgba(0, 229, 255, ${s.opacity * 0.4})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.restore();
      });

      frame++;
      if (activeShards > 0 && frame < 90) {
        requestAnimationFrame(animate);
      } else {
        onComplete();
      }
    };

    animate();
  };

  const handleSkip = () => {
    if (dontShowAgain) {
      localStorage.setItem('titan_skip_intro', 'true');
    }
    playSound('whoosh');
    onComplete();
  };

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[9999] overflow-hidden bg-[#0A0A0F] flex flex-col items-center justify-center select-none font-sans"
      onClick={initAudio}
    >
      {/* Sound Toggle */}
      <button 
        onClick={() => {
          const nextVal = !soundEnabled;
          setSoundEnabled(nextVal);
          localStorage.setItem('titan_sound_enabled', nextVal ? 'true' : 'false');
        }}
        className="absolute top-6 left-6 z-[10000] p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer text-white flex items-center justify-center"
      >
        {soundEnabled ? <Volume2 size={20} className="text-[#00E5FF] animate-pulse" /> : <VolumeX size={20} className="text-gray-400" />}
      </button>

      {/* Film Grain overlay */}
      <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.04] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] animate-[pulse_2s_infinite]"></div>
      
      {/* Vignette */}
      <div className="absolute inset-0 z-40 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)]"></div>

      {/* Canvas for Shatter Effect */}
      <canvas 
        ref={canvasRef} 
        className={`absolute inset-0 z-[100] pointer-events-none ${phase === 5 ? 'block' : 'hidden'}`} 
      />

      <AnimatePresence mode="wait">
        {/* PHASE 1 & 2: Black Screen & Logo Reveal */}
        {(phase === 1 || phase === 2) && (
          <motion.div 
            key="logo-reveal"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center"
          >
            <div className="flex gap-2">
              {"TITAN".split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, rotateX: -90, y: 50 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  transition={{ 
                    delay: 1 + index * 0.15, 
                    type: "spring", 
                    stiffness: 100, 
                    damping: 10 
                  }}
                  className="font-display text-7xl md:text-9xl text-white font-black tracking-widest drop-shadow-[0_0_20px_rgba(0,229,255,0.4)]"
                >
                  {char}
                </motion.span>
              ))}
            </div>
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.2em" }}
              transition={{ delay: 2.0, duration: 1 }}
              className="text-xs tracking-[0.2em] uppercase font-bold text-[#FF5722] mt-4"
            >
              EST. 2019 • UNLEASH YOUR POTENTIAL
            </motion.p>
          </motion.div>
        )}

        {/* PHASE 3 & 4: Cinematic Slideshow & Frosted Glass Reveal */}
        {(phase === 3 || phase === 4) && (
          <motion.div 
            key="slideshow-pane"
            className="absolute inset-0 flex flex-col justify-between"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Background Slides */}
            <div className="absolute inset-0">
              {slideImages.map((slide, idx) => (
                <div key={idx} className="absolute inset-0 overflow-hidden">
                  {idx === currentSlide && (
                    <motion.div
                      initial={{ scale: 1.15, opacity: 0 }}
                      animate={{ scale: 1.0, opacity: 0.5 }}
                      exit={{ scale: 0.95, opacity: 0 }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                      className="w-full h-full relative"
                    >
                      <img 
                        src={slide.src} 
                        alt={slide.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter brightness-[0.35] contrast-[1.1]"
                      />
                      {/* Dynamic light leaks */}
                      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#00E5FF]/10 blur-[120px] animate-pulse"></div>
                      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-[#FF5722]/10 blur-[120px] animate-pulse delay-75"></div>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            {/* Slide Subtitles (Phase 3 only) */}
            {phase === 3 && (
              <div className="absolute bottom-24 left-12 md:left-24 z-30">
                <motion.p
                  key={`text-${currentSlide}`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.5 }}
                  className="font-display text-4xl md:text-6xl text-white font-bold tracking-wider"
                >
                  {slideImages[currentSlide].overlayText}
                </motion.p>
                <motion.h2
                  key={`title-${currentSlide}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="font-heading text-xl md:text-3xl font-black text-[#00E5FF] tracking-wider mt-2 drop-shadow-[0_0_15px_rgba(0,229,255,0.3)]"
                >
                  {slideImages[currentSlide].title}
                </motion.h2>
              </div>
            )}

            {/* Frosted Glass Reveal Screen (Phase 4) */}
            {phase === 4 && (
              <div className="absolute inset-0 flex flex-col items-center justify-end p-6 z-50">
                <motion.div
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: "spring", damping: 20, stiffness: 60 }}
                  className="w-full max-w-4xl p-8 md:p-12 mb-12 bg-white/[0.02] border border-white/10 rounded-t-[32px] rounded-b-[20px] backdrop-blur-[40px] shadow-[0_24px_64px_rgba(0,0,0,0.8)] relative overflow-hidden"
                >
                  {/* Decorative glass line light shine */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00E5FF]/40 to-transparent animate-pulse"></div>
                  
                  {/* Glass Card Content */}
                  <div className="text-center relative z-10">
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="flex justify-center gap-1.5 mb-3"
                    >
                      {"TITAN".split("").map((char, index) => (
                        <span key={index} className="font-display text-4xl md:text-5xl text-white font-black tracking-widest text-shadow-glow">
                          {char}
                        </span>
                      ))}
                    </motion.div>
                    
                    <motion.h1 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="font-heading text-lg md:text-xl font-medium text-[#00E5FF] tracking-[0.2em] mb-4"
                    >
                      PREMIUM TRAINING. REAL RESULTS. NO EXCUSES.
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="text-[#B0B8C4] text-xs md:text-sm max-w-2xl mx-auto mb-8 leading-relaxed font-sans"
                    >
                      Step into a temple where physics meet iron. Equipped with custom-engineered biomechanical load machines, advanced VO2 max cells, and therapeutic cryo chambers.
                    </motion.p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                      <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0, 229, 255, 0.4)" }}
                        whileTap={{ scale: 0.98 }}
                        onClick={triggerShatter}
                        className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#00838F] text-black font-heading font-black tracking-[0.1em] shadow-[0_0_15px_rgba(0,229,255,0.2)] cursor-pointer text-sm"
                      >
                        ENTER THE ARENA
                      </motion.button>

                      <motion.button
                        whileHover={{ backgroundColor: "rgba(255,255,255,0.08)", scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSkip}
                        className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 text-white font-heading font-bold tracking-[0.1em] backdrop-blur bg-white/[0.02] cursor-pointer text-sm"
                      >
                        SKIP INTRO
                      </motion.button>
                    </div>

                    {/* Don't show again checkbox */}
                    <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#B0B8C4]">
                      <input 
                        type="checkbox" 
                        id="dontshow" 
                        checked={dontShowAgain}
                        onChange={(e) => setDontShowAgain(e.target.checked)}
                        className="accent-[#00E5FF] h-4 w-4 rounded border-white/10 bg-black/40 cursor-pointer"
                      />
                      <label htmlFor="dontshow" className="cursor-pointer select-none">
                        Don't show this opening cinematic again
                      </label>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
