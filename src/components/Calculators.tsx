import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Dumbbell, Flame, Sparkles } from 'lucide-react';
import { translations } from '../data/translations';
import { LanguageCode } from '../types';

interface CalculatorsProps {
  lang: LanguageCode;
  isDark: boolean;
}

export default function Calculators({ lang, isDark }: CalculatorsProps) {
  const [activeTab, setActiveTab] = useState<'bmi' | 'calories' | '1rm' | 'bodyfat'>('bmi');
  
  // Inputs
  const [height, setHeight] = useState('175');
  const [weight, setWeight] = useState('72');
  const [age, setAge] = useState('26');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activity, setActivity] = useState<'sedentary' | 'moderate' | 'active'>('moderate');
  const [reps, setReps] = useState('6');
  const [lifted, setLifted] = useState('80');
  
  // Body fat specific inputs (US Navy method)
  const [neck, setNeck] = useState('38');
  const [waist, setWaist] = useState('84');
  const [hip, setHip] = useState('94');

  // Outputs
  const [result, setResult] = useState<any>(null);

  const t = (key: string) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  const calculateBMI = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!h || !w) return;
    const bmiVal = w / (h * h);
    let status = '';
    let color = '';
    if (bmiVal < 18.5) { status = 'Underweight'; color = '#FFC107'; }
    else if (bmiVal < 25) { status = 'Normal Range'; color = '#00E676'; }
    else if (bmiVal < 30) { status = 'Overweight'; color = '#FFAB00'; }
    else { status = 'Obese'; color = '#FF5722'; }

    setResult({
      value: bmiVal.toFixed(1),
      status,
      color,
      ideal: '18.5 - 24.9',
      label: 'BODY MASS INDEX'
    });
  };

  const calculateCalories = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    if (!w || !h || !a) return;

    // Harris-Benedict Equation
    let bmr = 0;
    if (gender === 'male') {
      bmr = 88.362 + (13.397 * w) + (4.799 * h) - (5.677 * a);
    } else {
      bmr = 447.593 + (9.247 * w) + (3.098 * h) - (4.330 * a);
    }

    let multiplier = 1.2;
    if (activity === 'moderate') multiplier = 1.55;
    if (activity === 'active') multiplier = 1.9;

    const maintenance = Math.round(bmr * multiplier);

    setResult({
      value: `${maintenance} kcal`,
      status: `BMR: ${Math.round(bmr)} kcal`,
      ideal: `${maintenance - 500} kcal (Fat Loss) / ${maintenance + 400} kcal (Muscle Gain)`,
      color: '#00E5FF',
      label: 'DAILY CALORIC REQUIREMENT'
    });
  };

  const calculate1RM = () => {
    const w = parseFloat(lifted);
    const r = parseFloat(reps);
    if (!w || !r) return;

    // Epley Formula
    const oneRepMax = w * (1 + r / 30);
    const splitMap = [
      { percentage: 95, reps: 2 },
      { percentage: 90, reps: 4 },
      { percentage: 85, reps: 6 },
      { percentage: 80, reps: 8 },
      { percentage: 75, reps: 10 }
    ];

    setResult({
      value: `${Math.round(oneRepMax)} kg`,
      status: `Based on Epley formulation`,
      splits: splitMap.map(s => ({
        label: `${s.percentage}% 1RM`,
        val: `${Math.round(oneRepMax * (s.percentage / 100))} kg`
      })),
      color: '#FF5722',
      label: 'ESTIMATED 1-REP MAX'
    });
  };

  const calculateBodyFat = () => {
    const w = parseFloat(waist);
    const n = parseFloat(neck);
    const h = parseFloat(height);
    const hp = parseFloat(hip);

    if (gender === 'male') {
      if (!w || !n || !h) return;
      // US Navy formula (metric)
      const bf = 86.010 * Math.log10(w - n) - 70.041 * Math.log10(h) + 36.76;
      setResult({
        value: `${bf.toFixed(1)}%`,
        status: bf < 14 ? 'Athletic/Lean' : bf < 25 ? 'Average/Fit' : 'Higher fat range',
        ideal: '10% - 20%',
        color: '#FFC107',
        label: 'US NAVY ESTIMATION'
      });
    } else {
      if (!w || !n || !h || !hp) return;
      const bf = 163.205 * Math.log10(w + hp - n) - 97.684 * Math.log10(h) - 78.387;
      setResult({
        value: `${bf.toFixed(1)}%`,
        status: bf < 22 ? 'Athletic/Lean' : bf < 32 ? 'Average/Fit' : 'Higher fat range',
        ideal: '18% - 28%',
        color: '#FFC107',
        label: 'US NAVY ESTIMATION'
      });
    }
  };

  const triggerCalculate = () => {
    if (activeTab === 'bmi') calculateBMI();
    if (activeTab === 'calories') calculateCalories();
    if (activeTab === '1rm') calculate1RM();
    if (activeTab === 'bodyfat') calculateBodyFat();
  };

  return (
    <div className="w-full py-12">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header Title */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#00E5FF] font-black font-mono">
            {t('calc.eyebrow')}
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-black mt-1 tracking-tight">
            {t('calc.title')}
          </h2>
        </div>

        {/* Outer glass panel wrapping tabs and calculators */}
        <div className={`p-6 md:p-8 rounded-3xl border backdrop-blur-[24px] shadow-2xl relative overflow-hidden transition-all duration-500 ${isDark ? 'bg-white/[0.02] border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.4)]' : 'bg-white/90 border-black/5 shadow-lg'}`}>
          
          {/* Neon Glow spots */}
          <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-[120px] pointer-events-none ${isDark ? 'bg-[#00E5FF]/5' : 'bg-[#00838F]/5'}`}></div>

          {/* Calculator tabs */}
          <div className="flex border-b border-white/5 pb-4 mb-6 gap-2 overflow-x-auto select-none no-scrollbar">
            {[
              { id: 'bmi', label: t('calc.bmi'), icon: <Activity size={14} /> },
              { id: 'calories', label: t('calc.calories'), icon: <Flame size={14} /> },
              { id: '1rm', label: t('calc.1rm'), icon: <Dumbbell size={14} /> },
              { id: 'bodyfat', label: t('calc.bodyfat'), icon: <Sparkles size={14} /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setResult(null);
                }}
                className={`px-4 py-2.5 rounded-full border text-xs font-heading font-bold tracking-wider flex items-center gap-2 transition-all duration-300 cursor-pointer whitespace-nowrap ${activeTab === tab.id
                  ? (isDark ? 'bg-[#00E5FF] text-black border-[#00E5FF] shadow-[0_0_15px_rgba(0,229,255,0.25)]' : 'bg-[#00838F] text-white border-[#00838F]')
                  : (isDark ? 'bg-white/5 border-white/5 hover:bg-white/10 text-gray-400' : 'bg-black/5 border-black/5 hover:bg-black/10 text-gray-600')
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Input Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start relative z-10">
            
            {/* INPUT SIDE */}
            <div className="space-y-4">
              
              {/* Common Height Input */}
              {activeTab !== '1rm' && (
                <div>
                  <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1.5">{t('calc.height')}</label>
                  <input
                    type="range"
                    min="120"
                    max="220"
                    value={height}
                    onChange={(e) => { setHeight(e.target.value); setResult(null); }}
                    className="w-full accent-[#00E5FF] cursor-pointer"
                  />
                  <div className="flex justify-between font-mono text-xs text-gray-500 mt-1">
                    <span>120 cm</span>
                    <span className="text-[#00E5FF] font-bold text-sm">{height} cm</span>
                    <span>220 cm</span>
                  </div>
                </div>
              )}

              {/* Common Weight Input */}
              {activeTab !== '1rm' && (
                <div>
                  <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1.5">{t('calc.weight')}</label>
                  <input
                    type="range"
                    min="40"
                    max="150"
                    value={weight}
                    onChange={(e) => { setWeight(e.target.value); setResult(null); }}
                    className="w-full accent-[#00E5FF] cursor-pointer"
                  />
                  <div className="flex justify-between font-mono text-xs text-gray-500 mt-1">
                    <span>40 kg</span>
                    <span className="text-[#00E5FF] font-bold text-sm">{weight} kg</span>
                    <span>150 kg</span>
                  </div>
                </div>
              )}

              {/* Gender and Age inputs for Calories & Bodyfat */}
              {(activeTab === 'calories' || activeTab === 'bodyfat') && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1.5">{t('calc.gender')}</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => { setGender('male'); setResult(null); }}
                        className={`flex-1 py-2 text-xs font-bold border rounded-lg cursor-pointer transition-colors ${gender === 'male'
                          ? 'border-[#00E5FF] bg-[#00E5FF]/10 text-white'
                          : 'border-white/5 bg-white/[0.02] text-gray-400'
                        }`}
                      >
                        {t('calc.gender.male')}
                      </button>
                      <button
                        onClick={() => { setGender('female'); setResult(null); }}
                        className={`flex-1 py-2 text-xs font-bold border rounded-lg cursor-pointer transition-colors ${gender === 'female'
                          ? 'border-[#00E5FF] bg-[#00E5FF]/10 text-white'
                          : 'border-white/5 bg-white/[0.02] text-gray-400'
                        }`}
                      >
                        {t('calc.gender.female')}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1.5">{t('calc.age')}</label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => { setAge(e.target.value); setResult(null); }}
                      className="w-full py-2 px-3 text-sm rounded-lg border border-white/10 bg-black/40 text-white focus:border-[#00E5FF] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Activity Multiplier input for Calorie Calculator */}
              {activeTab === 'calories' && (
                <div>
                  <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1.5">{t('calc.activity')}</label>
                  <select
                    value={activity}
                    onChange={(e) => { setActivity(e.target.value as any); setResult(null); }}
                    className="w-full py-2.5 px-3 rounded-lg border border-white/10 bg-black text-sm text-white focus:border-[#00E5FF] focus:outline-none cursor-pointer"
                  >
                    <option value="sedentary">{t('calc.activity.sedentary')}</option>
                    <option value="moderate">{t('calc.activity.moderate')}</option>
                    <option value="active">{t('calc.activity.active')}</option>
                  </select>
                </div>
              )}

              {/* 1RM inputs */}
              {activeTab === '1rm' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1.5">{t('calc.lifted')}</label>
                    <input
                      type="number"
                      value={lifted}
                      onChange={(e) => { setLifted(e.target.value); setResult(null); }}
                      className="w-full py-2 px-3 text-sm rounded-lg border border-white/10 bg-black/40 text-white focus:border-[#00E5FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1.5">{t('calc.reps')}</label>
                    <input
                      type="number"
                      value={reps}
                      onChange={(e) => { setReps(e.target.value); setResult(null); }}
                      className="w-full py-2 px-3 text-sm rounded-lg border border-white/10 bg-black/40 text-white focus:border-[#00E5FF] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* US Navy Bodyfat Circumferences */}
              {activeTab === 'bodyfat' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1.5">{t('calc.neck')}</label>
                    <input
                      type="number"
                      value={neck}
                      onChange={(e) => { setNeck(e.target.value); setResult(null); }}
                      className="w-full py-2 px-3 text-sm rounded-lg border border-white/10 bg-black/40 text-white focus:border-[#00E5FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1.5">{t('calc.waist')}</label>
                    <input
                      type="number"
                      value={waist}
                      onChange={(e) => { setWaist(e.target.value); setResult(null); }}
                      className="w-full py-2 px-3 text-sm rounded-lg border border-white/10 bg-black/40 text-white focus:border-[#00E5FF] focus:outline-none"
                    />
                  </div>
                  {gender === 'female' && (
                    <div className="col-span-2">
                      <label className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block mb-1.5">{t('calc.hip')}</label>
                      <input
                        type="number"
                        value={hip}
                        onChange={(e) => { setHip(e.target.value); setResult(null); }}
                        className="w-full py-2 px-3 text-sm rounded-lg border border-white/10 bg-black/40 text-white focus:border-[#00E5FF] focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Action Trigger */}
              <button
                onClick={triggerCalculate}
                className="w-full mt-6 py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#FF5722] text-black font-heading font-black tracking-widest cursor-pointer hover:opacity-90 active:scale-[0.99] transition-all text-xs"
              >
                {t('calc.calculate')}
              </button>

            </div>

            {/* RESULTS SIDE PANEL */}
            <div className="h-full flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                {result ? (
                  <motion.div
                    key="calculated"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className={`w-full h-full p-6 rounded-2xl border text-center flex flex-col justify-between ${isDark ? 'bg-black/50 border-white/10' : 'bg-black/[0.03] border-black/10'}`}
                  >
                    <div>
                      <span className="text-[9px] font-mono tracking-[0.25em] text-[#FF5722] font-black uppercase">
                        {result.label}
                      </span>
                      
                      {/* Big Digital Display */}
                      <h1 
                        className="font-oswald text-5xl md:text-6xl font-black mt-4 tracking-tight"
                        style={{ color: result.color }}
                      >
                        {result.value}
                      </h1>
                      
                      <p className="text-sm font-heading font-medium tracking-wide mt-2">
                        {result.status}
                      </p>
                    </div>

                    {/* 1RM splits table */}
                    {result.splits && (
                      <div className="my-4 border-t border-b border-white/5 py-3 space-y-1.5 max-h-36 overflow-y-auto">
                        {result.splits.map((s: any, idx: number) => (
                          <div key={idx} className="flex justify-between text-xs font-mono px-4 text-gray-400">
                            <span>{s.label}:</span>
                            <span className="font-bold text-white">{s.val}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {result.ideal && (
                      <div className="mt-4 border-t border-white/5 pt-4 text-xs font-mono text-gray-400">
                        <span>{t('calc.ideal')}: </span>
                        <strong className="text-white block mt-1">{result.ideal}</strong>
                      </div>
                    )}

                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    className="w-full text-center py-12 px-6 flex flex-col items-center justify-center text-gray-500"
                  >
                    <Activity size={36} className="text-gray-600 animate-pulse mb-3" />
                    <p className="text-xs font-mono tracking-widest uppercase">AWAITING BIOMETRICS...</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
