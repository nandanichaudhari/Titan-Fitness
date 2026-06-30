import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Shield, Sparkles, User, Dumbbell } from 'lucide-react';
import { LanguageCode } from '../types';

interface LiveChatProps {
  lang: LanguageCode;
  isDark: boolean;
}

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

export default function LiveChat({ lang, isDark }: LiveChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: 'Greetings, Titan. I am your biometric digital coach. State your training target, physical queries, or ask me to recommend a tailored athletic membership plan.',
      time: '12:00 PM'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setTyping(true);

    // Dynamic Intelligent Bot Response logic
    setTimeout(() => {
      let replyText = 'Biometric query compiled. For optimal force production, we recommend targeting 1.6-2.2g of protein per kg of bodyweight, paired with consistent periodized compound progressive overload. Try our TITAN HYPERTROPHY class!';
      
      const textLower = userMsg.text.toLowerCase();
      if (textLower.includes('price') || textLower.includes('membership') || textLower.includes('join') || textLower.includes('cost')) {
        replyText = 'We offer 3 distinct access modules: IRON ($99/mo) for standard flooring, TITAN ($149/mo) for group metcon and nutrition Periodization, and OLYMPUS ($249/mo) for 24/7 VIP biometric scans and private physio consultations. Which module aligns with your level?';
      } else if (textLower.includes('workout') || textLower.includes('training') || textLower.includes('program') || textLower.includes('class')) {
        replyText = 'Our weekly Battle Matrix is locked. We recommend the METCON BURN high-intensity metabolic circuit for cardiorespiratory volume, or POWERLIFTING APEX to build absolute raw skeletal force.';
      } else if (textLower.includes('trainer') || textLower.includes('coach') || textLower.includes('personal')) {
        replyText = 'We house the Elite Leadership: Coach Marcus (Strength Architect), Coach Helena (Conditioning Guru), and Dr. Alan (Sports Nutrition). You can reserve a 1-on-1 private biometric appraisal session on our trainers roster above!';
      } else if (textLower.includes('diet') || textLower.includes('nutrition') || textLower.includes('eat') || textLower.includes('protein')) {
        replyText = 'Nutrient periodization is critical. Focus on complex carbohydrates pre-workout to maximize muscular glycogen storage, followed by 30-40g of rapid-absorption whey isolate post-workout to kickstart myofibrillar protein synthesis.';
      } else if (textLower.includes('hello') || textLower.includes('hi') || textLower.includes('hey')) {
        replyText = 'Identify yourself, Warrior. How can I assist your athletic journey today?';
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9990] font-sans">
      
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            layoutId="chat-box-expand"
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.08, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="p-4 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#00838F] text-black shadow-[0_8px_32px_rgba(0,229,255,0.4)] cursor-pointer flex items-center justify-center border border-[#00E5FF]/20 z-50"
          >
            <MessageSquare size={24} />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#FF5722] rounded-full border-2 border-[#0a0a0f] animate-ping"></span>
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#FF5722] rounded-full border-2 border-[#0a0a0f]"></span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expandable Glass Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            layoutId="chat-box-expand"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className={`w-[360px] h-[480px] rounded-3xl border backdrop-blur-[32px] flex flex-col justify-between shadow-[0_24px_64px_rgba(0,0,0,0.6)] overflow-hidden ${isDark ? 'bg-[#12121A]/90 border-white/10 text-white' : 'bg-white/95 border-black/10 text-[#1A1A2E]'}`}
          >
            {/* Header */}
            <div className={`p-4 border-b flex items-center justify-between ${isDark ? 'border-white/5 bg-white/[0.02]' : 'border-black/5 bg-black/[0.01]'}`}>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#00E5FF]/10 flex items-center justify-center border border-[#00E5FF]/30">
                  <Dumbbell size={16} className="text-[#00E5FF] animate-spin-slow" />
                </div>
                <div>
                  <h4 className="text-xs font-heading font-black tracking-wider uppercase">TITAN BIOMETRIC BOT</h4>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#00E676] rounded-full animate-pulse"></span>
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">ONLINE COACH</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-white/5 text-gray-400 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Message Pane */}
            <div 
              ref={scrollRef}
              className="flex-1 p-4 overflow-y-auto space-y-4 text-xs font-sans scroll-smooth"
            >
              {messages.map(msg => (
                <div 
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="flex gap-2 max-w-[80%] items-start">
                    {msg.sender === 'bot' && (
                      <div className="w-6 h-6 rounded-full bg-[#FF5722]/10 border border-[#FF5722]/30 flex items-center justify-center shrink-0">
                        <Shield size={10} className="text-[#FF5722]" />
                      </div>
                    )}
                    <div className={`py-2.5 px-3.5 rounded-2xl border ${msg.sender === 'user' 
                      ? (isDark ? 'bg-[#00E5FF]/10 border-[#00E5FF]/30 text-white rounded-tr-none' : 'bg-[#00838F]/10 border-[#00838F]/30 text-black rounded-tr-none')
                      : (isDark ? 'bg-white/[0.03] border-white/5 text-gray-300 rounded-tl-none' : 'bg-black/[0.03] border-black/5 text-gray-700 rounded-tl-none')
                    }`}>
                      <p className="leading-relaxed">{msg.text}</p>
                      <span className="text-[8px] font-mono text-gray-500 block text-right mt-1.5">{msg.time}</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-2 items-center text-gray-500 font-mono text-[9px] uppercase tracking-widest">
                    <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
                      <Sparkles size={10} className="text-gray-400 animate-spin" />
                    </div>
                    <span>COMPILING BIO DATA...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form 
              onSubmit={handleSend}
              className={`p-3 border-t flex gap-2 ${isDark ? 'border-white/5 bg-white/[0.01]' : 'border-black/5 bg-black/[0.01]'}`}
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask training or diet advice..."
                className="flex-1 py-2 px-3 text-xs bg-black/40 text-white rounded-xl border border-white/5 focus:border-[#00E5FF] focus:outline-none"
              />
              <button 
                type="submit"
                className="p-2.5 rounded-xl bg-[#00E5FF] hover:bg-[#00838F] text-black cursor-pointer flex items-center justify-center transition-all hover:scale-105 shrink-0"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
