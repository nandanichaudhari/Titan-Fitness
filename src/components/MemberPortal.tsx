import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Lock, Award, Zap, LogOut, CheckCircle2, QrCode, Sparkles } from 'lucide-react';
import { translations } from '../data/translations';
import { LanguageCode } from '../types';

interface MemberPortalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageCode;
  isDark: boolean;
}

export default function MemberPortal({ isOpen, onClose, lang, isDark }: MemberPortalProps) {
  const [username, setUsername] = useState('titan_member');
  const [password, setPassword] = useState('password');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);

  const t = (key: string) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsLoggedIn(true);
    }, 1200);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        className={`w-full max-w-lg p-6 md:p-8 rounded-3xl border backdrop-blur-[40px] shadow-[0_24px_64px_rgba(0,0,0,0.8)] relative z-10 overflow-hidden ${isDark ? 'bg-white/[0.03] border-white/10 text-white' : 'bg-white border-black/10 text-[#1A1A2E]'}`}
      >
        
        {/* Animated glows */}
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#00E5FF]/5 blur-[80px]"></div>
        <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-[#FF5722]/5 blur-[80px]"></div>

        <AnimatePresence mode="wait">
          {!isLoggedIn ? (
            /* LOGIN PANEL */
            <motion.div
              key="login-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className="text-center mb-8">
                <span className="text-[10px] font-mono tracking-[0.25em] text-[#00E5FF] font-black uppercase">
                  {t('portal.title')}
                </span>
                <h3 className="font-heading text-2xl font-black mt-1">
                  {t('portal.login')}
                </h3>
                <p className="text-xs text-gray-400 font-sans mt-2">
                  Enter your encrypted key to open the biometrics dashboard.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                {/* User Input */}
                <div>
                  <label className="text-[9px] font-mono tracking-widest text-gray-500 block mb-1">MEMBER KEY / EMAIL</label>
                  <div className="relative">
                    <User size={14} className="absolute left-3.5 top-3.5 text-gray-500" />
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full py-3 pl-10 pr-4 bg-black/40 text-sm border border-white/10 rounded-xl focus:border-[#00E5FF] focus:outline-none text-white"
                      placeholder="e.g. titan_member"
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <label className="text-[9px] font-mono tracking-widest text-gray-500 block mb-1">PASSWORD CODE</label>
                  <div className="relative">
                    <Lock size={14} className="absolute left-3.5 top-3.5 text-gray-500" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full py-3 pl-10 pr-4 bg-black/40 text-sm border border-white/10 rounded-xl focus:border-[#00E5FF] focus:outline-none text-white"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 mt-6 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00838F] text-black font-heading font-black tracking-widest text-xs cursor-pointer hover:opacity-90 active:scale-[0.99] transition-all disabled:opacity-50"
                >
                  {loading ? 'AUTHENTICATING BIOMETRICS...' : t('portal.btn')}
                </button>
              </form>
            </motion.div>
          ) : (
            /* MEMBER CORE DASHBOARD */
            <motion.div
              key="dashboard-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              {/* Header profile */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full border border-[#00E5FF]/40 overflow-hidden bg-[#0A0A0F] flex items-center justify-center">
                    <span className="font-heading font-black text-lg text-[#00E5FF]">TF</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-base text-white">TITAN GUEST</h4>
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">RANK: APEX WARRIOR</span>
                  </div>
                </div>
                
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
                >
                  <LogOut size={16} />
                </button>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-2 gap-4">
                {/* Streak card */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 relative overflow-hidden flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">{t('portal.streak')}</span>
                    <Zap size={14} className="text-[#FF5722]" />
                  </div>
                  <div className="mt-4">
                    <span className="font-oswald text-4xl font-black text-white tabular-nums">14</span>
                    <span className="text-xs text-[#FF5722] font-heading font-bold uppercase ml-1.5">{t('portal.days')}</span>
                  </div>
                  <p className="text-[10px] text-gray-400 font-sans mt-2">Active training consecutive cycle.</p>
                </div>

                {/* Energy Burned card */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 relative overflow-hidden flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">CALORIES WEEKLY</span>
                    <Award size={14} className="text-[#FFC107]" />
                  </div>
                  <div className="mt-4">
                    <span className="font-oswald text-4xl font-black text-white tabular-nums">4,850</span>
                    <span className="text-xs text-[#FFC107] font-heading font-bold uppercase ml-1.5">KCAL</span>
                  </div>
                  <p className="text-[10px] text-gray-400 font-sans mt-2">Biometric estimated effort output.</p>
                </div>
              </div>

              {/* QR and Booking center */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between gap-4">
                <div className="flex-1">
                  <span className="text-[9px] font-mono tracking-widest text-[#00E5FF] font-black uppercase">SECURE PASSCODE</span>
                  <h5 className="font-heading font-bold text-sm text-white mt-1">ARENA GATE ENTRY KEY</h5>
                  <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                    Present this encrypted QR key card to the biometric reader at the gym floor lobby entrance.
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-white flex items-center justify-center border border-white/10 shrink-0">
                  <QrCode size={52} className="text-black" />
                </div>
              </div>

              {/* Class Schedule Register */}
              <div className="p-4 rounded-2xl bg-[#00E5FF]/5 border border-[#00E5FF]/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-mono tracking-widest text-[#00E5FF] font-black uppercase">{t('portal.nextclass')}</span>
                  <span className="text-[9px] font-mono font-bold py-0.5 px-2 bg-[#00E676]/10 text-[#00E676] rounded-full border border-[#00E676]/20">
                    {t('portal.booked')}
                  </span>
                </div>
                <h5 className="font-heading font-black text-sm text-white">TITAN METCON BURN</h5>
                <p className="text-xs text-[#B0B8C4] font-mono mt-1">Today • 04:30 PM - 06:00 PM • Arena B</p>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-white font-heading font-bold tracking-widest text-xs cursor-pointer transition-all"
              >
                RETURN TO THE ARENA
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}
