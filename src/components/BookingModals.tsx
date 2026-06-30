import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, ShieldCheck, Clock, X, AlertTriangle } from 'lucide-react';
import { translations } from '../data/translations';
import { LanguageCode } from '../types';

interface BookingModalsProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageCode;
  isDark: boolean;
  type: 'class' | 'trainer';
  targetName: string;
}

export default function BookingModals({ isOpen, onClose, lang, isDark, type, targetName }: BookingModalsProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    slot: '09:00 AM - 10:30 AM',
    terms: false
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const t = (key: string) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  const slots = [
    '06:00 AM - 07:30 AM',
    '09:00 AM - 10:30 AM',
    '12:00 PM - 01:30 PM',
    '04:30 PM - 06:00 PM',
    '07:30 PM - 09:00 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setError('Please fill in all security clearance coordinates.');
      return;
    }
    if (!formData.terms) {
      setError('You must accept terms of high performance training.');
      return;
    }

    // Success Simulation
    setError('');
    setSuccess(true);
    setTimeout(() => {
      // Auto close after 3 seconds
      setSuccess(false);
      onClose();
      // Reset
      setFormData({ name: '', email: '', phone: '', slot: '09:00 AM - 10:30 AM', terms: false });
    }, 2500);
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
        className={`w-full max-w-md p-6 rounded-3xl border backdrop-blur-[40px] shadow-[0_24px_64px_rgba(0,0,0,0.8)] relative z-10 overflow-hidden ${isDark ? 'bg-white/[0.03] border-white/10 text-white' : 'bg-white border-black/10 text-[#1A1A2E]'}`}
      >
        {/* Top bar */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#FF5722] font-black uppercase">
              {type === 'class' ? 'TACTICAL CLASS BOOKING' : 'ELITE COACH PRIVATE SLOT'}
            </span>
            <h3 className="font-heading text-lg font-black tracking-tight mt-1">
              {targetName.toUpperCase()}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Success screen */}
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="text-center py-8"
            >
              <div className="w-16 h-16 rounded-full bg-[#00E676]/15 flex items-center justify-center mx-auto mb-4 border border-[#00E676]/30">
                <ShieldCheck size={32} className="text-[#00E676] animate-bounce" />
              </div>
              <h4 className="font-heading text-xl font-bold text-[#00E676] mb-2">ARENA BOOKING CONFIRMED</h4>
              <p className="text-xs text-gray-400 font-sans px-4">
                Your coordinates have been locked. Check your email inbox for your secure entry QR code and biometric guidelines.
              </p>
            </motion.div>
          ) : (
            <motion.form 
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* Name */}
              <div>
                <label className="text-[9px] font-mono tracking-widest text-gray-500 block mb-1">YOUR NAME</label>
                <div className="relative">
                  <User size={14} className="absolute left-3 top-3 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full py-2.5 pl-10 pr-4 bg-black/40 text-sm border border-white/10 rounded-xl focus:border-[#00E5FF] focus:outline-none"
                    placeholder="e.g. John Doe"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-[9px] font-mono tracking-widest text-gray-500 block mb-1">SECURE EMAIL</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full py-2.5 px-4 bg-black/40 text-sm border border-white/10 rounded-xl focus:border-[#00E5FF] focus:outline-none"
                  placeholder="e.g. titan@arena.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="text-[9px] font-mono tracking-widest text-gray-500 block mb-1">CELL PHONE</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full py-2.5 px-4 bg-black/40 text-sm border border-white/10 rounded-xl focus:border-[#00E5FF] focus:outline-none"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              {/* Slots */}
              <div>
                <label className="text-[9px] font-mono tracking-widest text-gray-500 block mb-1">SELECT TIME COORDINATE</label>
                <div className="relative">
                  <Clock size={14} className="absolute left-3 top-3.5 text-gray-500" />
                  <select
                    value={formData.slot}
                    onChange={(e) => setFormData({ ...formData, slot: e.target.value })}
                    className="w-full py-2.5 pl-10 pr-4 bg-black text-sm border border-white/10 rounded-xl focus:border-[#00E5FF] focus:outline-none cursor-pointer text-white"
                  >
                    {slots.map((s, i) => (
                      <option key={i} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Terms checkbox */}
              <div className="flex items-start gap-2 pt-2">
                <input
                  type="checkbox"
                  id="agree"
                  checked={formData.terms}
                  onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
                  className="mt-1 accent-[#00E5FF] h-4 w-4 rounded bg-black border-white/10 cursor-pointer"
                />
                <label htmlFor="agree" className="text-[10px] text-gray-400 cursor-pointer select-none leading-relaxed">
                  I accept the risk guidelines and understand that TITAN FITNESS expects maximum workout effort, absolute discipline, and no excuses.
                </label>
              </div>

              {/* Error messages */}
              {error && (
                <div className="flex items-center gap-2 p-3 bg-[#FF5722]/10 border border-[#FF5722]/20 rounded-xl text-xs text-[#FF5722]">
                  <AlertTriangle size={14} />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                className="w-full py-3 mt-4 rounded-xl bg-[#00E5FF] hover:bg-[#00838F] text-black font-heading font-black tracking-widest text-xs transition-colors cursor-pointer"
              >
                REQUEST SECURITY PASS
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
