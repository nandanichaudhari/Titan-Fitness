import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { translations } from '../data/translations';
import { LanguageCode } from '../types';

interface LoaderProps {
  onComplete: () => void;
  lang: LanguageCode;
  isDark: boolean;
}

export default function Loader({ onComplete, lang, isDark }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [glitchText, setGlitchText] = useState('INITIALIZING...');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ekgCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Get translated texts with fail-safes
  const t = (key: string) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  // EKG Heartbeat wave
  useEffect(() => {
    const ekgCanvas = ekgCanvasRef.current;
    if (!ekgCanvas) return;
    const ctx = ekgCanvas.getContext('2d');
    if (!ctx) return;

    ekgCanvas.width = 400;
    ekgCanvas.height = 60;

    let time = 0;
    let animationId: number;

    const drawEKG = () => {
      ctx.clearRect(0, 0, ekgCanvas.width, ekgCanvas.height);
      ctx.beginPath();
      ctx.strokeStyle = isDark ? '#00E5FF' : '#00838F';
      ctx.lineWidth = 2.5;
      ctx.shadowBlur = 10;
      ctx.shadowColor = isDark ? 'rgba(0, 229, 255, 0.5)' : 'rgba(0, 131, 143, 0.5)';

      for (let x = 0; x < ekgCanvas.width; x++) {
        const xPos = (x + time) % ekgCanvas.width;
        let y = ekgCanvas.height / 2;

        // Create heartbeat spikes based on index
        const tVal = (x % 150);
        if (tVal > 30 && tVal < 36) {
          y -= (tVal - 30) * 8; // Small up spike
        } else if (tVal >= 36 && tVal < 42) {
          y += (tVal - 36) * 12; // Massive down spike
        } else if (tVal >= 42 && tVal < 48) {
          y -= (tVal - 42) * 16; // Massive up spike
        } else if (tVal >= 48 && tVal < 52) {
          y += (tVal - 48) * 4; // Return to baseline
        }

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      time += 4;
      animationId = requestAnimationFrame(drawEKG);
    };

    drawEKG();
    return () => cancelAnimationFrame(animationId);
  }, [isDark]);

  // 3D Rotating Dumbbell
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 200;
    canvas.height = 200;

    // Dumbbell 3D Model Coordinates (vertices)
    interface Point3D {
      x: number;
      y: number;
      z: number;
    }

    const vertices: Point3D[] = [];
    const faces: number[][] = [];

    // Shaft of barbell
    const shaftLen = 80;
    const shaftRad = 5;
    const segments = 8;
    
    // Left plate
    const plateL1_Rad = 25;
    const plateL2_Rad = 35;
    
    // Generate dumbbell vertices
    // We'll approximate with key circles along the Y axis (rotated to X)
    // Shaft circles
    const zPositions = [-40, -35, -25, -20, 20, 25, 35, 40];
    const radii = [12, 35, 35, 12, 12, 35, 35, 12];

    zPositions.forEach((z, zIdx) => {
      const r = radii[zIdx];
      for (let s = 0; s < segments; s++) {
        const theta = (s / segments) * Math.PI * 2;
        vertices.push({
          x: Math.cos(theta) * r,
          y: Math.sin(theta) * r,
          z: z
        });
      }
    });

    // Shaft points (connecting centers)
    vertices.push({ x: 0, y: 0, z: -55 });
    vertices.push({ x: 0, y: 0, z: 55 });

    let angleX = 0.02;
    let angleY = 0.03;
    let angleZ = 0.01;

    let animFrame: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);

      // Rotate vertices
      const sinX = Math.sin(angleX);
      const cosX = Math.cos(angleX);
      const sinY = Math.sin(angleY);
      const cosY = Math.cos(angleY);
      const sinZ = Math.sin(angleZ);
      const cosZ = Math.cos(angleZ);

      const projected = vertices.map(v => {
        // Rotate X
        let y1 = v.y * cosX - v.z * sinX;
        let z1 = v.z * cosX + v.y * sinX;

        // Rotate Y
        let x2 = v.x * cosY + z1 * sinY;
        let z2 = z1 * cosY - v.x * sinY;

        // Rotate Z
        let x3 = x2 * cosZ - y1 * sinZ;
        let y3 = y1 * cosZ + x2 * sinZ;

        // Orthographic projection
        const scale = 1.3;
        return {
          x: x3 * scale,
          y: y3 * scale,
          depth: z2
        };
      });

      // Draw connection lines between segments (circles)
      const segmentsCount = 8;
      const circlesCount = 8;

      ctx.strokeStyle = isDark ? '#00E5FF' : '#00838F';
      ctx.lineWidth = 1.2;

      for (let c = 0; c < circlesCount; c++) {
        ctx.beginPath();
        ctx.shadowBlur = 4;
        ctx.shadowColor = isDark ? 'rgba(0, 229, 255, 0.3)' : 'rgba(0, 131, 143, 0.3)';
        const startIdx = c * segmentsCount;
        ctx.moveTo(projected[startIdx].x, projected[startIdx].y);
        for (let s = 1; s < segmentsCount; s++) {
          ctx.lineTo(projected[startIdx + s].x, projected[startIdx + s].y);
        }
        ctx.closePath();
        ctx.stroke();

        // Connect back to previous circle to make 3D mesh cylindrical blocks
        if (c > 0 && c !== 4) { // don't connect across the central handle gap
          ctx.beginPath();
          const prevStart = (c - 1) * segmentsCount;
          for (let s = 0; s < segmentsCount; s++) {
            ctx.moveTo(projected[prevStart + s].x, projected[prevStart + s].y);
            ctx.lineTo(projected[startIdx + s].x, projected[startIdx + s].y);
          }
          ctx.stroke();
        }
      }

      // Draw central handle bar
      ctx.beginPath();
      ctx.lineWidth = 3;
      ctx.strokeStyle = isDark ? '#FF5722' : '#E64A19';
      // Connect plate ends (circle index 3 to circle index 4)
      for (let s = 0; s < segmentsCount; s++) {
        ctx.moveTo(projected[3 * segmentsCount + s].x, projected[3 * segmentsCount + s].y);
        ctx.lineTo(projected[4 * segmentsCount + s].x, projected[4 * segmentsCount + s].y);
      }
      ctx.stroke();

      ctx.restore();

      angleX += 0.015;
      angleY += 0.02;
      angleZ += 0.008;

      animFrame = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animFrame);
  }, [isDark]);

  // Loading Progress Logic
  useEffect(() => {
    const start = Date.now();
    const duration = 2400; // 2.4s loading duration

    const update = () => {
      const now = Date.now();
      const elapsed = now - start;
      const nextProgress = Math.min(100, Math.floor((elapsed / duration) * 100));

      setProgress(nextProgress);

      if (nextProgress < 100) {
        requestAnimationFrame(update);
      } else {
        setTimeout(onComplete, 300); // Small transition buffer
      }
    };

    requestAnimationFrame(update);
  }, [onComplete]);

  // Glitch text effect
  useEffect(() => {
    const phrases = [
      t('loader.initializing'),
      'CALIBRATING BIOMETRICS...',
      'FORGING IRON MESH...',
      'IGNITING CORE DYNAMO...',
      t('loader.initializing')
    ];
    let phraseIdx = 0;

    const glitchTimer = setInterval(() => {
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setGlitchText(phrases[phraseIdx]);
    }, 600);

    return () => clearInterval(glitchTimer);
  }, [lang]);

  return (
    <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center font-sans select-none transition-colors duration-500 ${isDark ? 'bg-[#0A0A0F] text-white' : 'bg-[#FAFAFA] text-[#1A1A2E]'}`}>
      
      {/* 3D Rotating Dumbbell Arena */}
      <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
        {/* Progress ring back */}
        <div className={`absolute inset-0 rounded-full border-2 ${isDark ? 'border-white/5' : 'border-black/5'}`}></div>
        
        {/* Animated Progress ring neon */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="92"
            fill="transparent"
            stroke={isDark ? '#00E5FF' : '#00838F'}
            strokeWidth="3.5"
            strokeDasharray={`${2 * Math.PI * 92}`}
            strokeDashoffset={`${2 * Math.PI * 92 * (1 - progress / 100)}`}
            className="transition-all duration-100 ease-out"
            strokeLinecap="round"
            style={{ filter: isDark ? 'drop-shadow(0 0 8px rgba(0,229,255,0.6))' : 'none' }}
          />
        </svg>

        {/* The projected 3D dumbbell canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        
        {/* Center Percentage Display */}
        <div className="absolute font-oswald text-2xl font-black tracking-widest flex flex-col items-center">
          <span>{progress}%</span>
          <span className="text-[9px] uppercase tracking-[0.2em] opacity-40">IGNITION</span>
        </div>
      </div>

      {/* Glitching Status Text */}
      <div className="h-6 overflow-hidden flex items-center justify-center">
        <motion.p
          animate={{ opacity: [1, 0.4, 1, 0.8, 1], scale: [1, 1.02, 0.98, 1.01, 1] }}
          transition={{ duration: 0.3, repeat: Infinity, repeatType: "mirror" }}
          className="font-mono text-xs tracking-[0.25em] uppercase font-bold text-center text-[#FF5722] min-w-[280px]"
        >
          {glitchText}
        </motion.p>
      </div>

      {/* Heartbeat EKG visualizer bar */}
      <div className="w-80 h-16 mt-6 overflow-hidden relative flex items-center justify-center">
        <canvas ref={ekgCanvasRef} className="opacity-70" />
      </div>

      {/* Skip Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onComplete}
        className={`mt-10 px-6 py-2 rounded-full border text-[10px] uppercase font-bold tracking-[0.25em] transition-all cursor-pointer ${isDark ? 'bg-white/5 border-white/10 text-white hover:bg-[#00E5FF]/20 hover:text-white hover:border-[#00E5FF]/40' : 'bg-black/5 border-black/10 text-[#1A1A2E] hover:bg-[#00838F]/10 hover:border-[#00838F]/40'}`}
      >
        {t('loader.anykey')}
      </motion.button>
    </div>
  );
}
