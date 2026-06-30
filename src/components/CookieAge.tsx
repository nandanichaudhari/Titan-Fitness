import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, UserCheck, AlertTriangle } from 'lucide-react';
import { translations } from '../data/translations';
import { LanguageCode } from '../types';

interface CookieAgeProps {
  lang: LanguageCode;
  isDark: boolean;
  onVerified: () => void;
}

export default function CookieAge({ lang, isDark, onVerified }: CookieAgeProps) {
  const [showAgeGate, setShowAgeGate] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  const t = (key: string) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  useEffect(() => {
    // Check local storage for confirmations
    const ageVerified = localStorage.getItem('titan_age_verified');
    const cookieConsented = localStorage.getItem('titan_cookie_consented');

    if (!ageVerified) {
      setShowAgeGate(true);
    } else {
      onVerified();
    }

    if (!cookieConsented) {
      // Delay cookie banner slightly
      const timer = setTimeout(() => {
        setShowCookieBanner(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [onVerified]);

  const handleAgeVerify = (isAdult: boolean) => {
    localStorage.setItem('titan_age_verified', 'true');
    setShowAgeGate(false);
    onVerified();
  };

  const handleCookieConsent = (accepted: boolean) => {
    localStorage.setItem('titan_cookie_consented', accepted ? 'accepted' : 'declined');
    setShowCookieBanner(false);
  };

  return (
    <>
      {/* 1. AGE VERIFICATION GATE */}
      <AnimatePresence>
        {showAgeGate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[11000] bg-[#0A0A0F] flex items-center justify-center p-4 font-sans select-none"
          >
            {/* Ambient visual background highlights */}
            <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#00E5FF]/5 blur-[120px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#FF5722]/5 blur-[120px]"></div>

            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="w-full max-w-md p-8 rounded-3xl border border-white/10 backdrop-blur-[40px] bg-white/[0.02] text-center shadow-[0_24px_64px_rgba(0,0,0,0.8)] relative overflow-hidden"
            >
              {/* Highlight line */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FF5722]/40 to-transparent"></div>

              <div className="w-14 h-14 rounded-full bg-[#FF5722]/15 border border-[#FF5722]/30 flex items-center justify-center mx-auto mb-5">
                <AlertTriangle size={26} className="text-[#FF5722]" />
              </div>

              <h4 className="font-heading text-xl font-black text-white tracking-wide uppercase mb-3">
                {t('age.title')}
              </h4>
              <p className="text-xs text-[#B0B8C4] leading-relaxed font-sans mb-8">
                {t('age.text')}
              </p>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => handleAgeVerify(true)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00838F] text-black font-heading font-black tracking-widest text-xs cursor-pointer hover:opacity-90 active:scale-[0.99] transition-all shadow-[0_0_15px_rgba(0,229,255,0.2)]"
                >
                  {t('age.yes')}
                </button>
                <button
                  onClick={() => handleAgeVerify(false)}
                  className="w-full py-3.5 rounded-xl border border-white/10 hover:bg-white/5 text-gray-400 text-xs font-heading font-bold tracking-widest cursor-pointer transition-colors"
                >
                  {t('age.no')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. GDPR COOKIE CONSENT TOAST */}
      <AnimatePresence>
        {showCookieBanner && !showAgeGate && (
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 80 }}
            className={`fixed bottom-6 left-6 z-[9900] w-full max-w-sm p-5 rounded-2xl border backdrop-blur-[24px] shadow-[0_16px_48px_rgba(0,0,0,0.5)] flex flex-col gap-4 ${isDark ? 'bg-[#12121A]/95 border-white/10 text-white' : 'bg-white border-black/10 text-[#1A1A2E]'}`}
          >
            <div className="flex items-start gap-3">
              <ShieldCheck className="text-[#00E5FF] shrink-0 mt-0.5" size={18} />
              <div className="space-y-1">
                <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">GDPR COMPLIANCE SECURITY</span>
                <p className="text-[10px] text-gray-400 leading-relaxed font-sans">
                  {t('gdpr.text')}
                </p>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                onClick={() => handleCookieConsent(false)}
                className="px-3 py-2 rounded-lg text-[9px] font-mono tracking-widest text-gray-500 hover:text-white transition-colors cursor-pointer"
              >
                {t('gdpr.decline')}
              </button>
              <button
                onClick={() => handleCookieConsent(true)}
                className="px-4 py-2 rounded-lg bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/20 text-[#00E5FF] text-[9px] font-heading font-black tracking-widest cursor-pointer transition-all"
              >
                {t('gdpr.accept')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
