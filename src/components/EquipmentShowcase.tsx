import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Cpu, Flame, Hammer, Activity } from 'lucide-react';
import { translations } from '../data/translations';
import { LanguageCode } from '../types';

interface EquipmentShowcaseProps {
  lang: LanguageCode;
  isDark: boolean;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface EquipmentItem {
  id: string;
  name: string;
  modelType: 'kettlebell' | 'barbell' | 'plateStack';
  desc: string;
  stats: { label: string; value: string }[];
  blueprints: string[];
}

export default function EquipmentShowcase({ lang, isDark }: EquipmentShowcaseProps) {
  const [selected, setSelected] = useState<'kettlebell' | 'barbell' | 'plateStack'>('kettlebell');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Interaction states
  const [rotation, setRotation] = useState<Point3D>({ x: 0.5, y: 0.6, z: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1.1);

  const t = (key: string) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  const equipmentList: EquipmentItem[] = [
    {
      id: 'kettlebell',
      name: 'TITAN HEX KETTLEBELL',
      modelType: 'kettlebell',
      desc: 'Formed from premium grade structural ductile iron. Features an angular hexagonal base to prevent rolling and a matte tactical knurled grip for optimal chalk adherence.',
      stats: [
        { label: 'MATERIAL', value: 'DUCTILE IRON' },
        { label: 'GRIP DIAMETER', value: '35MM STEEL' },
        { label: 'COATING', value: 'CERAKOTE ORANGE' },
        { label: 'STABILITY INDEX', value: '99.8% VERTICAL' }
      ],
      blueprints: [
        'BIO-FORM ARCHED HANDLE',
        'HEXAGONAL REINFORCED BASE',
        'CENTER OF MASS ALIGNMENT',
        'CHALK RETENTION MICRO-TEXTURE'
      ]
    },
    {
      id: 'barbell',
      name: 'APEX OLYMPIC BARBELL',
      modelType: 'barbell',
      desc: 'A structural engineering marvel rated for up to 1,500 lbs. Machined with signature dual knurl marks, premium needle bearing sleeves for frictionless spin, and custom anodized finish.',
      stats: [
        { label: 'TENSILE STRENGTH', value: '215,000 PSI' },
        { label: 'SLEEVE SPIN', value: '10 NEEDLE BEARINGS' },
        { label: 'BAR LENGTH', value: '2.2 METERS' },
        { label: 'WHIP INDEX', value: 'OPTIMAL SPRINGBACK' }
      ],
      blueprints: [
        'FRICTIONLESS COPPER BUSHING',
        'VOLCANIC MULTI-PATTERN KNURL',
        'TITANIUM-NITRIDE SHANK CORE',
        'DUST-PROOF SLEEVE CAPS'
      ]
    },
    {
      id: 'plateStack',
      name: 'OLYMPUS POWER STACK',
      modelType: 'plateStack',
      desc: 'Precision balanced calibrated plate stacks. Features hard chrome guide rods, magnetic selection pins, and noise-damping structural polyurethane bumpers.',
      stats: [
        { label: 'INCREMENTS', value: '5KG CALIBRATED' },
        { label: 'GUIDE RODS', value: 'CARBON STEEL' },
        { label: 'SELECTION SYSTEM', value: 'NEODYMIUM MAGNETS' },
        { label: 'BUMPER SYSTEMS', value: 'SORBOTHANE DAMPER' }
      ],
      blueprints: [
        'ANTI-FRICTION TEFLON INSERT',
        'NEODYMIUM INTERNAL SECURITY PIN',
        'AEROSPACE GRADE CABLE CORE',
        'BIOMECHANIC LOAD ADJUSTER'
      ]
    }
  ];

  const currentItem = equipmentList.find(e => e.id === selected) || equipmentList[0];

  // Draw 3D wireframe apparatus onto the canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Responsive scaling
    canvas.width = 450;
    canvas.height = 400;

    let vertices: Point3D[] = [];
    let edges: [number, number][] = [];

    // Generate Vertices and Edges based on selected apparatus
    if (selected === 'kettlebell') {
      // 1. Generate Kettlebell shape
      // Bottom hexagonal base
      const sides = 6;
      const baseRadius = 40;
      const baseHeight = -30;
      for (let i = 0; i < sides; i++) {
        const theta = (i / sides) * Math.PI * 2;
        vertices.push({
          x: Math.cos(theta) * baseRadius,
          y: Math.sin(theta) * baseRadius,
          z: baseHeight
        });
      }
      // Middle bulging ring
      const midRadius = 60;
      const midHeight = 10;
      for (let i = 0; i < sides; i++) {
        const theta = (i / sides) * Math.PI * 2;
        vertices.push({
          x: Math.cos(theta) * midRadius,
          y: Math.sin(theta) * midRadius,
          z: midHeight
        });
      }
      // Top neck circle
      const neckRadius = 25;
      const neckHeight = 40;
      for (let i = 0; i < sides; i++) {
        const theta = (i / sides) * Math.PI * 2;
        vertices.push({
          x: Math.cos(theta) * neckRadius,
          y: Math.sin(theta) * neckRadius,
          z: neckHeight
        });
      }
      // Arched handle points
      const handleWidth = 45;
      const handleHeight = 85;
      vertices.push({ x: -handleWidth/2, y: 0, z: neckHeight });
      vertices.push({ x: -handleWidth/2, y: 0, z: handleHeight });
      vertices.push({ x: -handleWidth/4, y: 0, z: handleHeight + 10 });
      vertices.push({ x: handleWidth/4, y: 0, z: handleHeight + 10 });
      vertices.push({ x: handleWidth/2, y: 0, z: handleHeight });
      vertices.push({ x: handleWidth/2, y: 0, z: neckHeight });

      // Connect Base Edges
      for (let i = 0; i < sides; i++) {
        edges.push([i, (i + 1) % sides]); // base circle
        edges.push([i + sides, (i + 1) % sides + sides]); // mid circle
        edges.push([i + sides * 2, (i + 1) % sides + sides * 2]); // neck circle
        
        edges.push([i, i + sides]); // base to mid vertical
        edges.push([i + sides, i + sides * 2]); // mid to neck vertical
      }

      // Connect Handle Edges
      const handleStart = sides * 3;
      edges.push([handleStart, handleStart + 1]);
      edges.push([handleStart + 1, handleStart + 2]);
      edges.push([handleStart + 2, handleStart + 3]);
      edges.push([handleStart + 3, handleStart + 4]);
      edges.push([handleStart + 4, handleStart + 5]);

    } else if (selected === 'barbell') {
      // 2. Generate Barbell
      const plateWidth = 10;
      const segments = 8;
      
      // Shaft line points (Z axis)
      vertices.push({ x: 0, y: 0, z: -150 });
      vertices.push({ x: 0, y: 0, z: 150 });
      edges.push([0, 1]);

      // Left plates (X offset = -90)
      const leftZOffsets = [-100, -90, -80];
      const leftPlateRadii = [40, 45, 45];
      let vIdx = 2;

      leftZOffsets.forEach((z, idx) => {
        const rad = leftPlateRadii[idx];
        const ringStart = vIdx;
        for (let s = 0; s < segments; s++) {
          const theta = (s / segments) * Math.PI * 2;
          vertices.push({ x: Math.cos(theta) * rad, y: Math.sin(theta) * rad, z });
          vIdx++;
        }
        for (let s = 0; s < segments; s++) {
          edges.push([ringStart + s, ringStart + (s + 1) % segments]);
          if (idx > 0) {
            edges.push([ringStart - segments + s, ringStart + s]); // cylinder side
          }
        }
      });

      // Right plates (X offset = 80)
      const rightZOffsets = [80, 90, 100];
      const rightPlateRadii = [45, 45, 40];

      rightZOffsets.forEach((z, idx) => {
        const rad = rightPlateRadii[idx];
        const ringStart = vIdx;
        for (let s = 0; s < segments; s++) {
          const theta = (s / segments) * Math.PI * 2;
          vertices.push({ x: Math.cos(theta) * rad, y: Math.sin(theta) * rad, z });
          vIdx++;
        }
        for (let s = 0; s < segments; s++) {
          edges.push([ringStart + s, ringStart + (s + 1) % segments]);
          if (idx > 0) {
            edges.push([ringStart - segments + s, ringStart + s]);
          }
        }
      });

    } else if (selected === 'plateStack') {
      // 3. Plate Stack / Cable Tower
      // Generate vertical guide rods
      vertices.push({ x: -25, y: -120, z: -20 });
      vertices.push({ x: -25, y: 120, z: -20 });
      vertices.push({ x: 25, y: -120, z: -20 });
      vertices.push({ x: 25, y: 120, z: -20 });
      edges.push([0, 1]);
      edges.push([2, 3]);

      // Main heavy base
      const baseVerticesStart = 4;
      const bw = 50;
      const bh = 15;
      const bd = 40;
      const baseH = -120;

      // Base Box (8 points)
      const boxPoints = [
        { x: -bw, y: baseH, z: -bd }, { x: bw, y: baseH, z: -bd },
        { x: bw, y: baseH, z: bd }, { x: -bw, y: baseH, z: bd },
        { x: -bw, y: baseH + bh, z: -bd }, { x: bw, y: baseH + bh, z: -bd },
        { x: bw, y: baseH + bh, z: bd }, { x: -bw, y: baseH + bh, z: bd }
      ];
      boxPoints.forEach(p => vertices.push(p));
      const boxEdges = [
        [4, 5], [5, 6], [6, 7], [7, 4],
        [8, 9], [9, 10], [10, 11], [11, 8],
        [4, 8], [5, 9], [6, 10], [7, 11]
      ];
      boxEdges.forEach(e => edges.push(e as [number, number]));

      // Stacked Calibrated weight plates (multiple boxes)
      let currentV = 12;
      const plateCount = 6;
      for (let p = 0; p < plateCount; p++) {
        const pHeight = 12;
        const pY = -70 + p * 20;
        const pw = 35;
        const pd = 25;
        const platePoints = [
          { x: -pw, y: pY, z: -pd }, { x: pw, y: pY, z: -pd },
          { x: pw, y: pY, z: pd }, { x: -pw, y: pY, z: pd },
          { x: -pw, y: pY + pHeight, z: -pd }, { x: pw, y: pY + pHeight, z: -pd },
          { x: pw, y: pY + pHeight, z: pd }, { x: -pw, y: pY + pHeight, z: pd }
        ];
        platePoints.forEach(pt => vertices.push(pt));
        const pEdges = [
          [currentV, currentV+1], [currentV+1, currentV+2], [currentV+2, currentV+3], [currentV+3, currentV+4],
          [currentV+4, currentV+5], [currentV+5, currentV+6], [currentV+6, currentV+7], [currentV+7, currentV+4],
          [currentV, currentV+4], [currentV+1, currentV+5], [currentV+2, currentV+6], [currentV+3, currentV+7]
        ];
        pEdges.forEach(e => edges.push(e as [number, number]));
        currentV += 8;
      }
    }

    let frame = 0;
    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);

      // Trigonometric rotation
      const rotX = rotation.x + (isDragging ? 0 : Math.sin(frame * 0.01) * 0.1);
      const rotY = rotation.y + (isDragging ? 0 : frame * 0.007);
      const rotZ = rotation.z;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosZ = Math.cos(rotZ);
      const sinZ = Math.sin(rotZ);

      // Project vertices
      const projected = vertices.map(v => {
        // Rotations
        let y1 = v.y * cosX - v.z * sinX;
        let z1 = v.z * cosX + v.y * sinX;

        let x2 = v.x * cosY + z1 * sinY;
        let z2 = z1 * cosY - v.x * sinY;

        let x3 = x2 * cosZ - y1 * sinZ;
        let y3 = y1 * cosZ + x2 * sinZ;

        // Perspective scaling
        const dist = 300;
        const scale = (dist / (dist - z2)) * 1.5 * zoom;

        return {
          x: x3 * scale,
          y: y3 * scale,
          z: z2
        };
      });

      // Ambient Grid Ring for 3D floor reference
      ctx.strokeStyle = isDark ? 'rgba(0, 229, 255, 0.08)' : 'rgba(0, 131, 143, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let r = 20; r <= 160; r += 25) {
        ctx.arc(0, 80, r, 0, Math.PI * 2);
      }
      ctx.stroke();

      // Draw shadow circle under the model
      const baseShadowRadius = selected === 'barbell' ? 90 : 50;
      ctx.fillStyle = isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.06)';
      ctx.beginPath();
      ctx.ellipse(0, 100, baseShadowRadius, baseShadowRadius / 3, 0, 0, Math.PI * 2);
      ctx.fill();

      // Render wireframe edges
      edges.forEach(([u, v]) => {
        if (!projected[u] || !projected[v]) return;
        const p1 = projected[u];
        const p2 = projected[v];

        // Depth-based opacity shading (darker further back)
        const avgDepth = (p1.z + p2.z) / 2;
        const opacity = Math.min(1, Math.max(0.15, (avgDepth + 100) / 200));

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);

        // Styling
        ctx.strokeStyle = isDark 
          ? `rgba(0, 229, 255, ${opacity * 0.85})` 
          : `rgba(0, 131, 143, ${opacity * 0.85})`;
        ctx.lineWidth = isDark ? 1.4 : 1.6;

        if (isDark) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = 'rgba(0, 229, 255, 0.3)';
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.stroke();
      });

      // Special highlight nodes/hotspots at key points
      const keyNodes = selected === 'kettlebell' ? [0, 6, 12, 19] : selected === 'barbell' ? [0, 1, 10, 25] : [0, 4, 15, 30];
      keyNodes.forEach((nodeIdx) => {
        const node = projected[nodeIdx];
        if (!node) return;

        // Glow ring around nodes
        ctx.shadowBlur = isDark ? 8 : 4;
        ctx.shadowColor = isDark ? '#FF5722' : '#E64A19';
        ctx.fillStyle = isDark ? '#FF5722' : '#E64A19';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
      frame++;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [selected, rotation, isDragging, zoom, isDark]);

  // Drag interaction handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;

    setRotation(prev => ({
      x: prev.x + dy * 0.007,
      y: prev.y + dx * 0.007,
      z: prev.z
    }));

    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    setZoom(prev => Math.min(1.8, Math.max(0.6, prev - e.deltaY * 0.001)));
  };

  return (
    <div className="w-full relative py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Information Display */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <span className="text-xs uppercase tracking-[0.25em] text-[#FF5722] font-black font-mono">
            {t('equipment.eyebrow')}
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-black mt-2 mb-6 tracking-tight">
            {t('equipment.title')}
          </h2>
          <p className={`mb-8 leading-relaxed font-sans ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t('equipment.desc')}
          </p>

          {/* Selector pills */}
          <div className="flex flex-col gap-3 mb-8">
            {equipmentList.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setSelected(item.modelType);
                  setRotation({ x: 0.5, y: 0.6, z: 0 });
                }}
                className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer ${selected === item.id 
                  ? (isDark ? 'bg-[#00E5FF]/10 border-[#00E5FF] shadow-[0_0_15px_rgba(0,229,255,0.15)]' : 'bg-[#00838F]/10 border-[#00838F]')
                  : (isDark ? 'bg-white/[0.02] border-white/5 hover:border-white/10' : 'bg-black/[0.02] border-black/5 hover:border-black/10')
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${selected === item.id ? 'bg-[#FF5722]/20 text-[#FF5722]' : 'bg-white/5 text-[#B0B8C4]'}`}>
                    {item.modelType === 'kettlebell' ? <Flame size={18} /> : item.modelType === 'barbell' ? <Hammer size={18} /> : <Activity size={18} />}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm tracking-wide">{item.name}</h4>
                    <span className="text-[10px] text-gray-500 font-mono tracking-wider">{item.stats[0].value}</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono tracking-[0.15em] text-gray-400">0{equipmentList.indexOf(item) + 1}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Center/Right: Visual 3D Arena */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center">
          
          {/* Glass interactive cage */}
          <div 
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            onWheel={handleWheel}
            className={`w-full max-w-[500px] h-[450px] relative rounded-3xl border flex items-center justify-center cursor-grab active:cursor-grabbing backdrop-blur-md overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.5)] ${isDark ? 'bg-white/[0.01] border-white/10 hover:border-white/20' : 'bg-black/[0.01] border-black/10 hover:border-black/20'}`}
          >
            {/* Ambient watermarks inside the grid */}
            <div className="absolute top-4 left-6 pointer-events-none flex items-center gap-2">
              <Shield size={12} className="text-[#FF5722] opacity-30 animate-pulse" />
              <span className="text-[9px] font-mono tracking-[0.2em] text-gray-500 opacity-40">TITAN LABS STRENGTH CORE</span>
            </div>
            
            <div className="absolute bottom-4 right-6 pointer-events-none text-right">
              <span className="text-[9px] font-mono tracking-[0.15em] text-gray-500 opacity-40">DRAG TO ROTATE • SCROLL TO ZOOM</span>
            </div>

            {/* The mathematical 3D canvas */}
            <canvas ref={canvasRef} className="z-10" />

            {/* Glowing neon backdrop elements */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-[100px] pointer-events-none transition-colors duration-500 ${isDark ? 'bg-[#00E5FF]/5' : 'bg-[#00838F]/5'}`}></div>
          </div>

          {/* Blueprint Detail Board underneath */}
          <div className="w-full max-w-[500px] mt-6">
            <motion.div 
              key={selected}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-5 rounded-2xl border backdrop-blur-md grid grid-cols-2 gap-4 ${isDark ? 'bg-white/[0.02] border-white/5' : 'bg-white/90 border-black/5 shadow-md'}`}
            >
              <div className="col-span-2">
                <span className="text-[10px] font-mono tracking-[0.15em] text-[#FF5722] font-black uppercase">
                  {t('equipment.details')}
                </span>
                <p className={`text-xs mt-1 leading-relaxed font-sans ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {currentItem.desc}
                </p>
              </div>
              
              <div className="border-t border-white/5 pt-3">
                <span className="text-[9px] font-mono text-gray-500 block uppercase">METRIC</span>
                <ul className="mt-1 space-y-1">
                  {currentItem.stats.map((st, idx) => (
                    <li key={idx} className="text-[10px] font-mono flex justify-between">
                      <span className="text-gray-500">{st.label}:</span>
                      <span className="font-bold">{st.value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/5 pt-3">
                <span className="text-[9px] font-mono text-gray-500 block uppercase">ENGINEERING COMPONENTS</span>
                <ul className="mt-1 space-y-0.5">
                  {currentItem.blueprints.map((bp, idx) => (
                    <li key={idx} className="text-[9px] font-sans flex items-center gap-1.5 text-gray-400">
                      <div className="w-1 h-1 rounded-full bg-[#00E5FF]"></div>
                      <span>{bp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </div>
  );
}
