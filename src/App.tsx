import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, Moon, Globe, Dumbbell, Calendar, Users, Info, DollarSign, BookOpen, 
  Phone, ArrowRight, ArrowUp, ChevronLeft, ChevronRight, Check, Star, 
  Award, Percent, Gift, Heart, UserPlus, HelpCircle, Eye, RefreshCw, Sparkles, MapPin, Mail, Clock,
  Volume2, VolumeX, Play, Pause, Settings
} from 'lucide-react';

import { LanguageCode, Program, Trainer, BlogPost, Testimonial, TransformationItem } from './types';
import { languages, translations } from './data/translations';

// Utilities
import { ambientGymSynth } from './utils/ambientSynth';

// Components
import OpeningIntro from './components/OpeningIntro';
import Loader from './components/Loader';
import EquipmentShowcase from './components/EquipmentShowcase';
import Calculators from './components/Calculators';
import BiometricTrajectory from './components/BiometricTrajectory';
import BookingModals from './components/BookingModals';
import MemberPortal from './components/MemberPortal';
import LiveChat from './components/LiveChat';
import Tour360 from './components/Tour360';
import CookieAge from './components/CookieAge';

export default function App() {
  // Theme state
  const [isDark, setIsDark] = useState(true);

  // Sound state
  const [soundEnabled, setSoundEnabled] = useState(() => localStorage.getItem('titan_sound_enabled') !== 'false');
  
  // Language state
  const [lang, setLang] = useState<LanguageCode>('en');
  const [langOpen, setLangOpen] = useState(false);

  // Sequence loaders
  const [showIntro, setShowIntro] = useState(true);
  const [showLoader, setShowLoader] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  // Auxiliary modals
  const [bookingModal, setBookingModal] = useState<{ open: boolean; type: 'class' | 'trainer'; name: string }>({
    open: false,
    type: 'class',
    name: ''
  });
  const [portalOpen, setPortalOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [corporateOpen, setCorporateOpen] = useState(false);
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  // Navigation indicator
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Testimonial index
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Before/After slider position (percentage 0-100)
  const [sliderPos, setSliderPos] = useState<Record<string, number>>({
    '1': 50, '2': 50, '3': 50, '4': 50
  });

  // Schedule filtering state
  const [scheduleDay, setScheduleDay] = useState<'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'>('Mon');
  const [scheduleCategory, setScheduleCategory] = useState<string>('all');

  // Transformation filter
  const [transformFilter, setTransformFilter] = useState<'all' | 'weight' | 'muscle' | 'endurance'>('all');

  // Pricing Interval Toggle
  const [pricePeriod, setPricePeriod] = useState<'monthly' | 'yearly'>('monthly');

  // Live member count counter
  const [liveMembers, setLiveMembers] = useState(72);

  // Hero Video state & ref
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [videoSpeed, setVideoSpeed] = useState(1);
  const [videoPreset, setVideoPreset] = useState<'standard' | 'noir' | 'cyberpunk' | 'vivid'>('standard');
  const [showVideoSettings, setShowVideoSettings] = useState(false);
  const [videoCurrentTime, setVideoCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(1);
  const [isDraggingVideo, setIsDraggingVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Translate helper
  const t = (key: string) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  // Setup Theme & Skip Intro Pref on load
  useEffect(() => {
    const savedTheme = localStorage.getItem('titan_theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialThemeDark = savedTheme ? savedTheme === 'dark' : systemPrefersDark;
    setIsDark(initialThemeDark);

    if (initialThemeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const skipped = localStorage.getItem('titan_skip_intro') === 'true';
    if (skipped) {
      setShowIntro(false);
      setShowLoader(true);
    }

    // Dynamic live members simulation
    const interval = setInterval(() => {
      setLiveMembers(prev => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.min(98, Math.max(54, prev + delta));
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Theme Toggler
  const toggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    localStorage.setItem('titan_theme', nextTheme ? 'dark' : 'light');
    if (nextTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Scroll detection for Nav
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Synchronized Ambient Gym Sound Control
  useEffect(() => {
    if (showIntro || showLoader) {
      ambientGymSynth.stop();
      return;
    }

    // Set initial mute/unmute value
    ambientGymSynth.setMuted(!soundEnabled);

    // Use IntersectionObserver on Hero section '#home' to start and stop loops
    const heroElement = document.getElementById('home');
    if (!heroElement) {
      // Fallback: start immediately if hero element doesn't exist yet
      ambientGymSynth.start();
      ambientGymSynth.setMuted(!soundEnabled);
      return () => {
        ambientGymSynth.stop();
      };
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          ambientGymSynth.start();
          ambientGymSynth.setMuted(!soundEnabled);
        } else {
          // Smoothly mute/suspend when user scrolls away from the Hero section
          ambientGymSynth.setMuted(true);
        }
      });
    }, { threshold: 0.1 });

    observer.observe(heroElement);

    return () => {
      observer.unobserve(heroElement);
      ambientGymSynth.stop();
    };
  }, [showIntro, showLoader, soundEnabled]);

  // Manual Video Playback Toggle
  const toggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isVideoPlaying) {
      video.pause();
      setIsVideoPlaying(false);
    } else {
      video.play().then(() => {
        setIsVideoPlaying(true);
      }).catch(err => {
        console.warn("Failed to play video:", err);
      });
    }
  };

  // Hero Video state synchronization
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isVideoPlaying) {
      video.play().catch(() => {
        setIsVideoPlaying(false);
      });
    } else {
      video.pause();
    }
  }, [isVideoPlaying]);
 
  // Synchronize playback speed with state
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.playbackRate = videoSpeed;
    }
  }, [videoSpeed, isVideoPlaying]);

  // Scrubbing logic for the progress bar
  const handleScrub = (clientX: number) => {
    const video = videoRef.current;
    if (!video || !videoDuration) return;

    const track = document.getElementById('hero-video-track');
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const pos = (clientX - rect.left) / rect.width;
    const clampedPos = Math.max(0, Math.min(1, pos));
    
    video.currentTime = clampedPos * videoDuration;
    setVideoCurrentTime(clampedPos * videoDuration);
  };

  const handleProgressMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDraggingVideo(true);
    handleScrub(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsDraggingVideo(true);
    if (e.touches[0]) {
      handleScrub(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    if (!isDraggingVideo) return;

    const handleMouseMove = (e: MouseEvent) => {
      handleScrub(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        handleScrub(e.touches[0].clientX);
      }
    };

    const handleMouseUp = () => {
      setIsDraggingVideo(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDraggingVideo, videoDuration]);

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs === Infinity) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const getVideoFilter = () => {
    switch (videoPreset) {
      case 'noir':
        return isDark 
          ? 'grayscale(100%) brightness(0.25) contrast(140%)' 
          : 'grayscale(100%) brightness(0.6) contrast(130%)';
      case 'cyberpunk':
        return isDark 
          ? 'hue-rotate(130deg) saturate(180%) contrast(125%) brightness(0.4)' 
          : 'hue-rotate(130deg) saturate(160%) contrast(115%) brightness(0.7)';
      case 'vivid':
        return isDark 
          ? 'saturate(190%) contrast(120%) brightness(0.35) sepia(5%)' 
          : 'saturate(180%) contrast(115%) brightness(0.7) sepia(5%)';
      case 'standard':
      default:
        return isDark 
          ? 'brightness(0.35) contrast(105%)' 
          : 'brightness(0.7) grayscale(0%) contrast(95%)';
    }
  };

  // Pause Hero Video when scrolled out of view to optimize performance
  useEffect(() => {
    if (showIntro || showLoader) return;

    const heroElement = document.getElementById('home');
    if (!heroElement) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const video = videoRef.current;
        if (!video) return;

        if (entry.isIntersecting) {
          if (isVideoPlaying) {
            video.play().catch(() => {});
          }
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.1 });

    observer.observe(heroElement);
    return () => {
      observer.unobserve(heroElement);
    };
  }, [showIntro, showLoader, isVideoPlaying]);

  // Back to top rocket
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Data rosters
  const programs: Program[] = [
    {
      id: 'p1',
      titleKey: 'program.hypertrophy.title',
      descKey: 'program.hypertrophy.desc',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600',
      intensity: 'High',
      duration: '60 Min',
      calories: '650 kcal',
      category: 'strength'
    },
    {
      id: 'p2',
      titleKey: 'program.cardio.title',
      descKey: 'program.cardio.desc',
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600',
      intensity: 'Extreme',
      duration: '45 Min',
      calories: '800 kcal',
      category: 'cardio'
    },
    {
      id: 'p3',
      titleKey: 'program.power.title',
      descKey: 'program.power.desc',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600',
      intensity: 'Extreme',
      duration: '75 Min',
      calories: '550 kcal',
      category: 'strength'
    },
    {
      id: 'p4',
      titleKey: 'program.hiit.title',
      descKey: 'program.hiit.desc',
      image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=600',
      intensity: 'High',
      duration: '50 Min',
      calories: '700 kcal',
      category: 'hiit'
    },
    {
      id: 'p5',
      titleKey: 'program.yoga.title',
      descKey: 'program.yoga.desc',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600',
      intensity: 'Medium',
      duration: '60 Min',
      calories: '300 kcal',
      category: 'mind'
    },
    {
      id: 'p6',
      titleKey: 'program.crossfit.title',
      descKey: 'program.crossfit.desc',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600',
      intensity: 'Extreme',
      duration: '60 Min',
      calories: '750 kcal',
      category: 'hiit'
    },
    {
      id: 'p7',
      titleKey: 'program.boxing.title',
      descKey: 'program.boxing.desc',
      image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=600',
      intensity: 'High',
      duration: '60 Min',
      calories: '680 kcal',
      category: 'combat'
    },
    {
      id: 'p8',
      titleKey: 'program.calisthenics.title',
      descKey: 'program.calisthenics.desc',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600',
      intensity: 'High',
      duration: '45 Min',
      calories: '450 kcal',
      category: 'strength'
    }
  ];

  const trainers: Trainer[] = [
    {
      id: 't1',
      name: 'Marcus Sterling',
      roleKey: 'trainer.role.strength',
      bioKey: 'trainer.bio.strength',
      image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600',
      specialties: ['Compound Lift Precision', 'CNS Periodization', 'Biomechanical Adjustments'],
      instagram: '@marcus_sterling_titan'
    },
    {
      id: 't2',
      name: 'Helena Vance',
      roleKey: 'trainer.role.hiit',
      bioKey: 'trainer.bio.hiit',
      image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600',
      specialties: ['VO2 Max Conditioning', 'Pneumatic Drill Sets', 'Lactate Threshold'],
      instagram: '@helena_conditioning'
    },
    {
      id: 't3',
      name: 'Dr. Alan Mercer',
      roleKey: 'trainer.role.nutrition',
      bioKey: 'trainer.bio.nutrition',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600',
      specialties: ['Macro Periodization', 'Skeletal Symmetry Diets', 'Supplement Chemistry'],
      instagram: '@mercer_sports_science'
    },
    {
      id: 't4',
      name: 'Yuri Ivanov',
      roleKey: 'trainer.role.combat',
      bioKey: 'trainer.bio.combat',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600',
      specialties: ['Pro Kickboxing Rhythms', 'Fighter Conditioning', 'Explosive Stamina'],
      instagram: '@yuri_combat_titan'
    },
    {
      id: 't5',
      name: 'Sakura Tanaka',
      roleKey: 'trainer.role.yoga',
      bioKey: 'trainer.bio.yoga',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600',
      specialties: ['Active Myofascial Release', 'Breathing Biomechanics', 'Orthopedic Longevity'],
      instagram: '@sakura_mobility'
    },
    {
      id: 't6',
      name: 'Damon Pierce',
      roleKey: 'trainer.role.prep',
      bioKey: 'trainer.bio.prep',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600',
      specialties: ['Muscular Symmetry Prep', 'Sarcoplasmic Overload', 'Rest-Pause Drills'],
      instagram: '@damon_prep_co'
    }
  ];

  const pricingTiers = [
    {
      id: 'plan_iron',
      nameKey: 'plan.iron.name',
      priceMonthly: 99,
      priceYearly: 79,
      featuresKeys: ['pricing.feat1', 'pricing.feat2', 'pricing.feat3', 'pricing.feat6', 'pricing.feat7'],
      popular: false,
      color: 'border-slate-500'
    },
    {
      id: 'plan_titan',
      nameKey: 'plan.titan.name',
      priceMonthly: 149,
      priceYearly: 119,
      featuresKeys: ['pricing.feat1', 'pricing.feat2', 'pricing.feat3', 'pricing.feat4', 'pricing.feat5', 'pricing.feat6', 'pricing.feat7'],
      popular: true,
      color: 'border-[#00E5FF]'
    },
    {
      id: 'plan_olympus',
      nameKey: 'plan.olympus.name',
      priceMonthly: 249,
      priceYearly: 199,
      featuresKeys: ['pricing.feat1', 'pricing.feat2', 'pricing.feat3', 'pricing.feat4', 'pricing.feat5', 'pricing.feat6', 'pricing.feat7', 'pricing.feat8', 'pricing.feat9'],
      popular: false,
      color: 'border-[#FF5722]'
    }
  ];

  const timetableItems = [
    { id: '1', classNameKey: 'program.hypertrophy.title', time: '09:00 AM - 10:30 AM', trainer: 'Marcus Sterling', spots: 3, room: 'Arena A', day: 'Mon', category: 'strength' },
    { id: '2', classNameKey: 'program.cardio.title', time: '12:00 PM - 01:30 PM', trainer: 'Helena Vance', spots: 8, room: 'Cardio B', day: 'Mon', category: 'cardio' },
    { id: '3', classNameKey: 'program.power.title', time: '04:30 PM - 06:00 PM', trainer: 'Marcus Sterling', spots: 2, room: 'Platform C', day: 'Mon', category: 'strength' },
    { id: '4', classNameKey: 'program.hiit.title', time: '07:30 PM - 09:00 PM', trainer: 'Helena Vance', spots: 12, room: 'Metcon Zone', day: 'Mon', category: 'hiit' },
    
    { id: '5', classNameKey: 'program.yoga.title', time: '09:00 AM - 10:30 AM', trainer: 'Sakura Tanaka', spots: 5, room: 'Mind Deck', day: 'Tue', category: 'mind' },
    { id: '6', classNameKey: 'program.crossfit.title', time: '04:30 PM - 06:00 PM', trainer: 'Helena Vance', spots: 0, room: 'Arena B', day: 'Tue', category: 'hiit' },
    { id: '7', classNameKey: 'program.boxing.title', time: '07:30 PM - 09:00 PM', trainer: 'Yuri Ivanov', spots: 6, room: 'Fight Ring', day: 'Tue', category: 'combat' },
    
    { id: '8', classNameKey: 'program.hypertrophy.title', time: '09:00 AM - 10:30 AM', trainer: 'Damon Pierce', spots: 4, room: 'Arena A', day: 'Wed', category: 'strength' },
    { id: '9', classNameKey: 'program.cardio.title', time: '12:00 PM - 01:30 PM', trainer: 'Helena Vance', spots: 7, room: 'Cardio B', day: 'Wed', category: 'cardio' },
    { id: '10', classNameKey: 'program.power.title', time: '04:30 PM - 06:00 PM', trainer: 'Marcus Sterling', spots: 1, room: 'Platform C', day: 'Wed', category: 'strength' },
    
    { id: '11', classNameKey: 'program.calisthenics.title', time: '12:00 PM - 01:30 PM', trainer: 'Damon Pierce', spots: 9, room: 'Calisthenics Rail', day: 'Thu', category: 'strength' },
    { id: '12', classNameKey: 'program.yoga.title', time: '07:30 PM - 09:00 PM', trainer: 'Sakura Tanaka', spots: 14, room: 'Mind Deck', day: 'Thu', category: 'mind' }
  ];

  const transformations: TransformationItem[] = [
    {
      id: '1',
      name: 'Marcus A.',
      beforeImg: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&blur=10',
      afterImg: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600',
      duration: '12 WEEKS',
      lossGain: '-14 KG FAT LOSS',
      statLabel: '9.8% BODY FAT REACHED',
      category: 'weight'
    },
    {
      id: '2',
      name: 'Elena R.',
      beforeImg: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&blur=10',
      afterImg: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600',
      duration: '16 WEEKS',
      lossGain: '+6 KG MUSCLE MASS',
      statLabel: 'DENSITY & FORCE MULTIPLIED',
      category: 'muscle'
    },
    {
      id: '3',
      name: 'Jackson T.',
      beforeImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&blur=10',
      afterImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600',
      duration: '8 WEEKS',
      lossGain: '+40KG DEADLIFT MAX',
      statLabel: 'ATHLETIC POWER APEX',
      category: 'endurance'
    }
  ];

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Alexei Volkov',
      roleKey: 'Elite Weightlifter',
      quoteKey: 'The biomechanical accuracy of the lifting plates and racks is unparalleled. This is not a gym; it is an engineered church of raw human strength.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150',
      stat: '+80KG',
      statLabelKey: 'Compound Total Growth'
    },
    {
      id: '2',
      name: 'Sarah Jenkins',
      roleKey: 'Ironman Competitor',
      quoteKey: 'The combination of high-flux VO2 conditioned cardio cells and instant 3°C cold therapy plunges cut my performance recovery period in half.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=150',
      stat: '5:40 Min',
      statLabelKey: 'VO2 Max Mile Cut'
    }
  ];

  const blogPosts: BlogPost[] = [
    {
      id: 'b1',
      titleKey: 'blog.title.1',
      categoryKey: 'blog.cat.hypertrophy',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400',
      date: 'JUNE 20, 2026',
      readTime: '6 MINS',
      author: 'Dr. Alan Mercer',
      summaryKey: 'blog.desc.1'
    },
    {
      id: 'b2',
      titleKey: 'blog.title.2',
      categoryKey: 'blog.cat.cardio',
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=400',
      date: 'MAY 14, 2026',
      readTime: '8 MINS',
      author: 'Helena Vance',
      summaryKey: 'blog.desc.2'
    },
    {
      id: 'b3',
      titleKey: 'blog.title.3',
      categoryKey: 'blog.cat.nutrition',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400',
      date: 'APRIL 02, 2026',
      readTime: '5 MINS',
      author: 'Marcus Sterling',
      summaryKey: 'blog.desc.3'
    }
  ];

  // Before/After mouse move handler
  const handleSliderMove = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(prev => ({ ...prev, [id]: percentage }));
  };

  const handleSliderTouchMove = (id: string, e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(prev => ({ ...prev, [id]: percentage }));
  };

  const handleOpeningComplete = () => {
    setShowIntro(false);
    setShowLoader(true);
  };

  const handleLoaderComplete = () => {
    setShowLoader(false);
  };

  return (
    <div 
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={`min-h-screen relative overflow-x-hidden ${isDark ? 'bg-[#0A0A0F] text-white' : 'bg-[#FAFAFA] text-[#1A1A2E]'} transition-colors duration-500`}
    >
      
      {/* 1. CINEMATIC OPENING INTRO */}
      {showIntro && (
        <OpeningIntro 
          onComplete={handleOpeningComplete} 
          lang={lang} 
          isDark={isDark} 
        />
      )}

      {/* 2. LOADING INITIALIZER */}
      {showLoader && !showIntro && (
        <Loader 
          onComplete={handleLoaderComplete} 
          lang={lang} 
          isDark={isDark} 
        />
      )}

      {/* 3. COMPLIANCE PRIVACY gates */}
      <CookieAge 
        lang={lang} 
        isDark={isDark} 
        onVerified={() => setIsVerified(true)} 
      />

      {/* 4. MAIN LAYOUT HEADER */}
      {!showIntro && !showLoader && (
        <>
          {/* TOP NAV BAR - COMMAND CENTER */}
          <header 
            className={`fixed top-0 left-0 right-0 z-[8000] h-[72px] flex items-center justify-between px-6 md:px-12 transition-all duration-300 ${scrolled 
              ? (isDark ? 'bg-[#0A0A0F]/80 backdrop-blur-md border-b border-white/5' : 'bg-white/80 backdrop-blur-md border-b border-black/5 shadow-sm')
              : 'bg-transparent'
            }`}
          >
            {/* Logo */}
            <a href="#home" className="flex items-center gap-1.5 group select-none">
              <Dumbbell className={`text-[#00E5FF] group-hover:rotate-12 transition-transform duration-300 ${isDark ? 'drop-shadow-[0_0_10px_rgba(0,229,255,0.4)]' : ''}`} size={20} />
              <span className="font-display text-2xl tracking-[0.1em] font-black uppercase text-shadow-glow">TITAN</span>
            </a>

            {/* Desktop Navigation links */}
            <nav className="hidden lg:flex items-center gap-8 text-[11px] font-heading font-black tracking-[0.18em]">
              <a href="#home" className="hover:text-[#00E5FF] transition-colors">{t('nav.home')}</a>
              <a href="#programs" className="hover:text-[#00E5FF] transition-colors">{t('nav.programs')}</a>
              <a href="#trainers" className="hover:text-[#00E5FF] transition-colors">{t('nav.trainers')}</a>
              <a href="#schedule" className="hover:text-[#00E5FF] transition-colors">{t('nav.schedule')}</a>
              <a href="#pricing" className="hover:text-[#00E5FF] transition-colors">{t('nav.pricing')}</a>
              <a href="#blog" className="hover:text-[#00E5FF] transition-colors">{t('nav.blog')}</a>
              <a href="#contact" className="hover:text-[#00E5FF] transition-colors">{t('nav.contact')}</a>
            </nav>

            {/* Action panel */}
            <div className="flex items-center gap-4">
              
              {/* Language Picker Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setLangOpen(!langOpen)}
                  className="p-2 rounded-full hover:bg-white/5 transition-colors text-gray-400 hover:text-white cursor-pointer flex items-center justify-center"
                >
                  <Globe size={18} />
                  <span className="text-[10px] font-mono font-bold uppercase ml-1">{lang}</span>
                </button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className={`absolute right-0 mt-2 w-40 rounded-xl border p-2 backdrop-blur-md shadow-xl max-h-60 overflow-y-auto ${isDark ? 'bg-black/90 border-white/10' : 'bg-white border-black/15'}`}
                    >
                      {languages.map(l => (
                        <button
                          key={l.code}
                          onClick={() => {
                            setLang(l.code);
                            setLangOpen(false);
                          }}
                          className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-colors cursor-pointer flex justify-between items-center ${lang === l.code 
                            ? 'bg-[#00E5FF]/10 text-[#00E5FF]' 
                            : 'hover:bg-white/5 text-gray-400'
                          }`}
                        >
                          <span>{l.name}</span>
                          {lang === l.code && <Check size={12} />}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme Toggle */}
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-white/5 transition-colors text-gray-400 hover:text-white cursor-pointer flex items-center justify-center"
              >
                {isDark ? <Sun size={18} className="text-[#FFC107] rotate-180 transition-transform duration-500" /> : <Moon size={18} className="text-[#FF5722] transition-transform duration-500" />}
              </button>

              {/* Global Audio/Mute Toggle */}
              <button 
                onClick={() => {
                  const nextVal = !soundEnabled;
                  setSoundEnabled(nextVal);
                  localStorage.setItem('titan_sound_enabled', nextVal ? 'true' : 'false');
                  ambientGymSynth.setMuted(!nextVal);
                }}
                className="p-2 rounded-full hover:bg-white/5 transition-colors text-gray-400 hover:text-white cursor-pointer flex items-center justify-center"
                title={soundEnabled ? "Mute Background Sound" : "Unmute Background Sound"}
              >
                {soundEnabled ? (
                  <Volume2 size={18} className="text-[#00E5FF] animate-pulse" />
                ) : (
                  <VolumeX size={18} className="text-gray-400" />
                )}
              </button>

              {/* Member Login Button */}
              <button
                onClick={() => setPortalOpen(true)}
                className={`hidden md:block px-5 py-2 rounded-full text-[10px] font-heading font-black tracking-widest border transition-all cursor-pointer ${isDark 
                  ? 'border-white/10 hover:border-[#00E5FF] hover:bg-[#00E5FF]/10 hover:text-white' 
                  : 'border-black/10 hover:border-[#00838F] hover:bg-[#00838F]/10 text-black'}`}
              >
                {t('portal.title')}
              </button>

              {/* Join CTA */}
              <a
                href="#pricing"
                className="hidden lg:block px-6 py-2 rounded-full bg-[#00E5FF] hover:bg-[#00838F] text-black font-heading font-black tracking-wider text-[10px] shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all"
              >
                {t('nav.join')}
              </a>

              {/* Mobile menu hamburger toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-gray-400 hover:text-white cursor-pointer"
              >
                <div className="w-6 h-5 flex flex-col justify-between">
                  <span className={`w-full h-0.5 bg-current transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                  <span className={`w-full h-0.5 bg-current transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                  <span className={`w-full h-0.5 bg-current transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                </div>
              </button>
            </div>
          </header>

          {/* MOBILE NAVIGATION DRAWER OVERLAY */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, x: "100%" }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: "100%" }}
                className="fixed inset-0 z-[7999] bg-[#0A0A0F] pt-[100px] px-8 flex flex-col gap-6 text-center text-white"
              >
                <nav className="flex flex-col gap-6 font-display text-4xl font-black tracking-widest">
                  {[
                    { href: '#home', label: t('nav.home') },
                    { href: '#programs', label: t('nav.programs') },
                    { href: '#trainers', label: t('nav.trainers') },
                    { href: '#schedule', label: t('nav.schedule') },
                    { href: '#pricing', label: t('nav.pricing') },
                    { href: '#blog', label: t('nav.blog') },
                    { href: '#contact', label: t('nav.contact') }
                  ].map(link => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="hover:text-[#00E5FF] transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>

                <div className="border-t border-white/5 pt-6 flex flex-col gap-4 mt-8">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setPortalOpen(true);
                    }}
                    className="w-full py-3 rounded-full border border-white/15 font-heading font-black tracking-widest text-xs"
                  >
                    {t('portal.title')}
                  </button>
                  <a
                    href="#pricing"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-full bg-[#00E5FF] text-black font-heading font-black tracking-widest text-xs"
                  >
                    {t('nav.join')}
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 5. HERO ARENA SECTION */}
          <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 select-none">
            {/* Cinematic Video/Image background */}
            <div className="absolute inset-0 bg-[#0A0A0F]">
              {/* Loop video with fallback image underneath */}
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000" 
                alt="Gym Background fallback"
                referrerPolicy="no-referrer"
                style={{ filter: getVideoFilter() }}
                className="absolute inset-0 w-full h-full object-cover object-center filter transition-all duration-700"
              />
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                onPlay={() => { if (videoRef.current) videoRef.current.playbackRate = videoSpeed; }}
                onLoadedMetadata={(e) => {
                  const video = e.currentTarget;
                  video.playbackRate = videoSpeed;
                  if (video.duration && !isNaN(video.duration)) {
                    setVideoDuration(video.duration);
                  }
                }}
                onTimeUpdate={(e) => {
                  const video = e.currentTarget;
                  setVideoCurrentTime(video.currentTime);
                  if (video.duration && !isNaN(video.duration)) {
                    setVideoDuration(video.duration);
                  }
                }}
                style={{ filter: getVideoFilter() }}
                className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000"
              >
                <source src="https://player.vimeo.com/external/517602120.sd.mp4?s=b612140ebba30e062f689e4198cf9dfb51c8f1aa&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
                <source src="https://assets.mixkit.co/videos/preview/mixkit-man-working-out-in-the-gym-43048-large.mp4" type="video/mp4" />
              </video>

              {/* Theme-shifting low-opacity color overlay */}
              <div 
                className={`absolute inset-0 transition-all duration-700 pointer-events-none mix-blend-multiply ${
                  isDark 
                    ? 'bg-gradient-to-br from-[#00E5FF]/10 via-transparent to-[#0A0A0F]/90' 
                    : 'bg-gradient-to-br from-slate-400/15 via-transparent to-[#FAFAFA]/90'
                }`} 
              />
              <div 
                className={`absolute inset-0 transition-all duration-700 pointer-events-none ${
                  isDark 
                    ? 'bg-[#00E5FF]/5 mix-blend-color' 
                    : 'bg-slate-300/10 mix-blend-color'
                }`} 
              />

              {/* Dynamic lighting */}
              <div className="absolute top-10 right-10 w-[300px] h-[300px] rounded-full bg-[#00E5FF]/5 blur-[120px]" />
              <div className="absolute bottom-10 left-10 w-[300px] h-[300px] rounded-full bg-[#FF5722]/5 blur-[120px]" />
            </div>

            {/* Inner Content */}
            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center space-y-6">
              
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-block py-1 px-4 rounded-full text-[9px] font-mono tracking-[0.25em] bg-white/5 border border-white/5 text-gray-400 font-bold uppercase"
              >
                {t('hero.eyebrow')}
              </motion.span>

              <h1 className="font-display text-6xl sm:text-8xl md:text-9xl font-black uppercase tracking-wider leading-none select-none">
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="block text-shadow-glow"
                >
                  {t('hero.headline.1')}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF5722] to-[#FFC107] text-shadow-glow-orange"
                >
                  {t('hero.headline.2')}
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className={`text-sm md:text-base max-w-2xl mx-auto font-sans leading-relaxed ${isDark ? 'text-[#B0B8C4]' : 'text-gray-700'}`}
              >
                {t('hero.subheadline')}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
              >
                <a
                  href="#pricing"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#00E5FF] hover:bg-[#00838F] text-black font-heading font-black tracking-widest text-xs shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:scale-105 active:scale-[0.98] transition-all text-center"
                >
                  {t('hero.cta.primary')}
                </a>
                <button
                  onClick={() => setTourOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 text-white font-heading font-bold tracking-widest text-xs backdrop-blur cursor-pointer text-center"
                >
                  {t('hero.cta.secondary')}
                </button>
              </motion.div>

              {/* Live Counter */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="pt-10 flex justify-center items-center gap-2.5 text-xs font-mono text-gray-500"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#00E676] animate-ping" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#00E676] absolute" />
                <span>
                  <strong className="text-white font-bold">{liveMembers}</strong> {t('hero.counter')}
                </span>
              </motion.div>

            </div>

            {/* Play/Pause & Video Speed Control Overlay */}
            <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-30 flex items-center gap-2 relative">
              <AnimatePresence>
                {showVideoSettings && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 350, damping: 26 }}
                    className="absolute bottom-16 right-0 flex flex-col gap-4 p-4 rounded-2xl bg-black/90 border border-white/10 backdrop-blur-md shadow-2xl min-w-[260px] text-left z-50 mr-1"
                  >
                    {/* Header */}
                    <div className="border-b border-white/5 pb-2 mb-1">
                      <span className="text-[11px] font-heading font-black tracking-widest text-[#00E5FF] uppercase block">
                        CINEMATIC MONTAGE SETTINGS
                      </span>
                    </div>

                    {/* Playback Speed Row */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[9px] font-mono text-gray-400 tracking-wider uppercase font-semibold">
                        Playback Speed
                      </span>
                      <div className="flex items-center gap-1">
                        {([0.75, 1, 1.25] as const).map((speed) => (
                          <button
                            key={speed}
                            onClick={() => setVideoSpeed(speed)}
                            className={`flex-1 py-1 rounded text-[10px] font-mono font-bold transition-all cursor-pointer text-center ${
                              videoSpeed === speed
                                ? 'bg-[#00E5FF] text-black shadow-md font-black'
                                : 'text-gray-300 hover:text-white hover:bg-white/10 border border-white/5 bg-white/5'
                            }`}
                          >
                            {speed === 1 ? '1.0x' : `${speed}x`}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Color Grade Preset Row */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[9px] font-mono text-gray-400 tracking-wider uppercase font-semibold">
                        Cinematic Color Grade
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(['standard', 'noir', 'cyberpunk', 'vivid'] as const).map((preset) => {
                          const labels: Record<string, string> = {
                            standard: 'Standard',
                            noir: 'Noir (B&W)',
                            cyberpunk: 'Cyberpunk',
                            vivid: 'Vivid'
                          };
                          return (
                            <button
                              key={preset}
                              onClick={() => setVideoPreset(preset)}
                              className={`py-1.5 px-2 rounded text-[9px] font-heading tracking-wider font-bold uppercase transition-all cursor-pointer text-center border ${
                                videoPreset === preset
                                  ? 'bg-[#FF5722] border-[#FF5722] text-white shadow-md'
                                  : 'text-gray-300 hover:text-white hover:bg-white/10 border-white/5 bg-white/5'
                              }`}
                            >
                              {labels[preset]}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Settings Toggle Button */}
              <button
                onClick={() => setShowVideoSettings(!showVideoSettings)}
                className={`p-3 md:p-3.5 rounded-full border border-white/10 text-white transition-all duration-300 flex items-center justify-center shadow-lg group backdrop-blur-sm cursor-pointer ${
                  showVideoSettings ? 'bg-[#00E5FF]/20 border-[#00E5FF]/40' : 'bg-black/45 hover:bg-black/70 hover:border-[#00E5FF]/40'
                }`}
                title="Cinematic Speed Settings"
              >
                <Settings 
                  size={18} 
                  className={`text-white transition-transform duration-500 ${
                    showVideoSettings ? 'rotate-90 text-[#00E5FF]' : 'group-hover:rotate-45'
                  }`} 
                />
              </button>

              {/* Play/Pause Button */}
              <button
                onClick={toggleVideoPlayback}
                className="p-3 md:p-3.5 rounded-full bg-black/45 hover:bg-black/70 border border-white/10 hover:border-[#00E5FF]/40 text-white transition-all duration-300 flex items-center justify-center shadow-lg group backdrop-blur-sm cursor-pointer"
                title={isVideoPlaying ? "Pause Cinematic Video" : "Play Cinematic Video"}
              >
                {isVideoPlaying ? (
                  <Pause size={18} className="text-[#00E5FF] group-hover:scale-110 transition-transform" />
                ) : (
                  <Play size={18} className="text-[#FF5722] translate-x-[1px] group-hover:scale-110 transition-transform" />
                )}
              </button>
            </div>

            {/* Cinematic Playback Progress Bar & Scrubber */}
            <div className="absolute bottom-16 left-0 w-full px-6 sm:px-12 z-30 select-none">
              <div className="max-w-2xl mx-auto flex items-center gap-4 bg-black/60 border border-white/10 backdrop-blur-md rounded-full px-4 py-2 transition-all shadow-xl hover:border-[#00E5FF]/30">
                {/* Active status pulse */}
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-[#00E5FF] tracking-wider uppercase font-bold shrink-0">
                  <span className={`w-1.5 h-1.5 rounded-full bg-[#00E5FF] ${isVideoPlaying ? 'animate-ping' : ''}`} />
                  <span className="hidden sm:inline">Montage</span>
                </div>

                {/* Scrubber slider track */}
                <div 
                  id="hero-video-track"
                  className="flex-1 h-4 flex items-center group/scrub cursor-pointer relative"
                  onMouseDown={handleProgressMouseDown}
                  onTouchStart={handleTouchStart}
                >
                  <div className="w-full h-1 bg-white/15 rounded-full relative transition-all duration-300 group-hover/scrub:h-1.5">
                    {/* Filled bar track */}
                    <div 
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#00E5FF] to-[#FF5722] rounded-full shadow-[0_0_10px_rgba(0,229,255,0.5)]"
                      style={{ width: `${(videoCurrentTime / videoDuration) * 100}%` }}
                    />
                    {/* Scrubber knob handle */}
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border border-[#00E5FF] shadow-[0_0_8px_rgba(0,229,255,0.8)] scale-100 md:scale-0 group-hover/scrub:scale-100 transition-transform duration-200 pointer-events-none"
                      style={{ left: `calc(${(videoCurrentTime / videoDuration) * 100}% - 6px)` }}
                    />
                  </div>
                </div>

                {/* Video Playback Time Indicator */}
                <div className="text-[10px] font-mono text-gray-400 min-w-[75px] text-right shrink-0">
                  {formatTime(videoCurrentTime)} <span className="opacity-40">/</span> {formatTime(videoDuration)}
                </div>
              </div>
            </div>

            {/* Downward Arrow Scroll helper */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
              <span className="text-[9px] font-mono tracking-widest text-gray-400">SCROLL DOWN</span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowUp className="rotate-180 text-white" size={14} />
              </motion.div>
            </div>
          </section>

          {/* 6. INFINITE MARQUEE STRIP */}
          <div className="relative py-4 bg-[#00E5FF]/5 border-t border-b border-[#00E5FF]/20 overflow-hidden select-none whitespace-nowrap">
            <div className="inline-block animate-[marquee_25s_linear_infinite] font-display text-xl tracking-[0.2em] font-bold text-[#00E5FF]">
              {t('marquee.text')} &nbsp; {t('marquee.text')}
            </div>
            <style>{`
              @keyframes marquee {
                0% { transform: translate3d(0, 0, 0); }
                100% { transform: translate3d(-50%, 0, 0); }
              }
            `}</style>
          </div>

          {/* 7. ABOUT THE TEMPLE */}
          <section id="about" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left text column */}
              <div className="lg:col-span-5 space-y-6">
                <span className="text-xs uppercase tracking-[0.25em] text-[#FF5722] font-black font-mono">
                  {t('about.eyebrow')}
                </span>
                <h2 className="font-heading text-3xl md:text-5xl font-black leading-tight">
                  {t('about.title')}
                </h2>
                <p className={`text-sm leading-relaxed font-sans ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t('about.p1')}
                </p>
                <p className={`text-sm leading-relaxed font-sans ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t('about.p2')}
                </p>

                {/* Grid stats */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                  {[
                    { num: '35,000+', label: t('about.stat1.label') },
                    { num: '12', label: t('about.stat2.label') },
                    { num: '5,000+', label: t('about.stat3.label') },
                    { num: '12,500', label: t('about.stat4.label') }
                  ].map((st, i) => (
                    <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                      <span className="font-oswald text-2xl md:text-3xl font-black text-[#00E5FF]">{st.num}</span>
                      <p className="text-[9px] font-heading font-bold text-gray-500 tracking-wider uppercase mt-1">{st.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right image/float card column */}
              <div className="lg:col-span-7 relative flex items-center justify-center">
                
                {/* Core floating image */}
                <div className="w-full max-w-[500px] h-[380px] rounded-3xl overflow-hidden relative border border-white/15 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200" 
                    alt="Lifting Arena"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>

                {/* Absolute overlay glass card */}
                <div className="absolute bottom-6 right-6 p-5 rounded-2xl border border-white/15 bg-black/60 backdrop-blur-xl shadow-xl max-w-[280px]">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="text-[#FF5722]" size={18} />
                    <span className="text-[10px] font-mono tracking-widest text-[#FF5722] font-black uppercase">BIOMECHANICAL LAB</span>
                  </div>
                  <p className="text-[10px] text-gray-300 leading-relaxed font-sans">
                    Every rack, selector pin, and cable core is calibrated to reduce articular force stress on critical skeletal joints.
                  </p>
                </div>

              </div>

            </div>
          </section>

          {/* 8. PROGRAMS ARSENAL SECTION */}
          <section id="programs" className="py-24 bg-black/20 relative">
            <div className="max-w-7xl mx-auto px-6">
              
              <div className="text-center mb-16">
                <span className="text-xs uppercase tracking-[0.25em] text-[#00E5FF] font-black font-mono">
                  {t('programs.eyebrow')}
                </span>
                <h2 className="font-heading text-3xl md:text-5xl font-black mt-1 tracking-tight">
                  {t('programs.title')}
                </h2>
              </div>

              {/* Programs Grid (Bento style 3 Columns) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {programs.map(p => (
                  <div
                    key={p.id}
                    className="group rounded-2xl overflow-hidden border border-white/5 bg-[#12121A]/40 backdrop-blur hover:border-[#00E5FF]/40 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Thumbnail */}
                    <div className="h-48 overflow-hidden relative">
                      <img 
                        src={p.image} 
                        alt={p.id} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent"></div>
                      
                      {/* Intensity badge */}
                      <span className={`absolute top-4 right-4 py-1 px-3.5 rounded-full text-[8px] font-mono tracking-widest uppercase font-black ${p.intensity === 'Extreme' ? 'bg-[#FF5722] text-white' : 'bg-white/5 text-gray-300'}`}>
                        {p.intensity}
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="p-6 space-y-4">
                      <h3 className="font-heading font-black text-lg text-white group-hover:text-[#00E5FF] transition-colors">
                        {t(p.titleKey)}
                      </h3>
                      <p className="text-xs text-gray-400 font-sans leading-relaxed">
                        {t(p.descKey)}
                      </p>

                      {/* Stats list */}
                      <div className="grid grid-cols-2 gap-2 border-t border-white/5 pt-3 text-[10px] font-mono text-gray-500">
                        <div>
                          <span>{t('programs.duration')}:</span>
                          <strong className="text-white block mt-0.5">{p.duration}</strong>
                        </div>
                        <div>
                          <span>{t('programs.calories')}:</span>
                          <strong className="text-white block mt-0.5">{p.calories}</strong>
                        </div>
                      </div>

                      {/* Action booking */}
                      <button
                        onClick={() => setBookingModal({ open: true, type: 'class', name: t(p.titleKey) })}
                        className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-[#00E5FF] text-white hover:text-black font-heading font-bold tracking-widest text-[10px] transition-colors cursor-pointer text-center"
                      >
                        {t('programs.book')}
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* 9. 3D EQUIPMENT SHOWCASE */}
          <section className="py-24 relative overflow-hidden">
            <EquipmentShowcase lang={lang} isDark={isDark} />
          </section>

          {/* 10. ELITE TRAINERS */}
          <section id="trainers" className="py-24 bg-black/20 relative">
            <div className="max-w-7xl mx-auto px-6">
              
              <div className="text-center mb-16">
                <span className="text-xs uppercase tracking-[0.25em] text-[#FF5722] font-black font-mono">
                  {t('trainers.eyebrow')}
                </span>
                <h2 className="font-heading text-3xl md:text-5xl font-black mt-1 tracking-tight">
                  {t('trainers.title')}
                </h2>
              </div>

              {/* Trainers grid list */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {trainers.map(tr => (
                  <div
                    key={tr.id}
                    className="group rounded-3xl overflow-hidden border border-white/5 bg-[#12121A]/30 backdrop-blur-md hover:border-[#FF5722]/30 transition-all duration-300"
                  >
                    {/* Grayscale to color image hover container */}
                    <div className="h-[280px] overflow-hidden relative">
                      <img 
                        src={tr.image} 
                        alt={tr.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-102"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent"></div>
                      
                      {/* Instagram link tag */}
                      <span className="absolute bottom-4 left-4 text-[9px] font-mono tracking-widest text-gray-400 bg-black/60 backdrop-blur py-1 px-2.5 rounded-md border border-white/5">
                        {tr.instagram}
                      </span>
                    </div>

                    {/* Trainer bio body */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h4 className="font-heading font-black text-xl text-white">{tr.name}</h4>
                        <span className="text-[10px] font-mono font-bold text-[#FF5722] uppercase tracking-[0.15em] block mt-0.5">{t(tr.roleKey)}</span>
                      </div>
                      
                      <p className="text-xs text-gray-400 leading-relaxed font-sans">{t(tr.bioKey)}</p>

                      {/* Specialties tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {tr.specialties.map((spec, i) => (
                          <span key={i} className="text-[8px] font-mono bg-white/5 border border-white/5 px-2 py-0.5 rounded text-gray-300">
                            {spec}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => setBookingModal({ open: true, type: 'trainer', name: tr.name })}
                        className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-[#FF5722] text-white hover:text-black font-heading font-bold tracking-widest text-[10px] transition-colors cursor-pointer text-center"
                      >
                        {t('trainers.book')}
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* 11. CALCULATOR BIOMETRIC CENTER */}
          <section className="py-24 relative overflow-hidden">
            <Calculators lang={lang} isDark={isDark} />
          </section>

          {/* 11B. BIOMETRIC TRAJECTORY SECTION */}
          <section className="py-24 bg-black/10 relative border-t border-white/5">
            <BiometricTrajectory lang={lang} isDark={isDark} />
          </section>

          {/* 12. MEMBERSHIP PRICING */}
          <section id="pricing" className="py-24 bg-black/20 relative">
            <div className="max-w-7xl mx-auto px-6">
              
              <div className="text-center mb-10">
                <span className="text-xs uppercase tracking-[0.25em] text-[#00E5FF] font-black font-mono">
                  {t('pricing.eyebrow')}
                </span>
                <h2 className="font-heading text-3xl md:text-5xl font-black mt-1 tracking-tight">
                  {t('pricing.title')}
                </h2>

                {/* Period toggle monthly/yearly */}
                <div className="flex items-center justify-center gap-3 mt-8">
                  <span className={`text-xs font-heading font-bold tracking-wider ${pricePeriod === 'monthly' ? 'text-white' : 'text-gray-500'}`}>
                    {t('pricing.monthly')}
                  </span>
                  <button
                    onClick={() => setPricePeriod(pricePeriod === 'monthly' ? 'yearly' : 'monthly')}
                    className="w-12 h-6 bg-white/10 hover:bg-white/15 rounded-full relative p-0.5 transition-colors cursor-pointer flex items-center"
                  >
                    <div className={`w-5 h-5 rounded-full bg-[#00E5FF] transition-transform ${pricePeriod === 'yearly' ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                  <span className={`text-xs font-heading font-bold tracking-wider flex items-center gap-1.5 ${pricePeriod === 'yearly' ? 'text-white' : 'text-gray-500'}`}>
                    <span>{t('pricing.yearly')}</span>
                    <span className="text-[9px] font-mono tracking-widest bg-[#FF5722] text-white py-0.5 px-2 rounded-full font-black uppercase">20% SAVE</span>
                  </span>
                </div>
              </div>

              {/* Tiers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-8">
                {pricingTiers.map(tier => {
                  const price = pricePeriod === 'monthly' ? tier.priceMonthly : tier.priceYearly;
                  return (
                    <div
                      key={tier.id}
                      className={`rounded-3xl p-6 md:p-8 border backdrop-blur-md flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${tier.popular 
                        ? 'bg-[#12121A]/60 border-[#00E5FF] shadow-[0_20px_48px_rgba(0,229,255,0.15)] scale-[1.03]' 
                        : 'bg-[#12121A]/30 border-white/5 hover:border-white/10'
                      }`}
                    >
                      {/* Popular ribbon */}
                      {tier.popular && (
                        <span className="absolute top-4 right-4 py-1 px-3 bg-[#00E5FF] text-black font-heading font-black tracking-widest text-[8px] rounded-full uppercase">
                          {t('pricing.popular')}
                        </span>
                      )}

                      <div className="space-y-6">
                        <div>
                          <h4 className="font-heading font-black text-xl tracking-wide">{t(tier.nameKey)}</h4>
                          <div className="flex items-baseline gap-1 mt-4">
                            <span className="font-oswald text-4xl md:text-5xl font-black text-white">$</span>
                            <span className="font-oswald text-5xl md:text-6xl font-black text-white tracking-tight leading-none">{price}</span>
                            <span className="text-xs text-gray-500 font-mono tracking-wider">/MO</span>
                          </div>
                        </div>

                        {/* Features checklist */}
                        <ul className="space-y-3.5 border-t border-white/5 pt-6 text-xs text-gray-300 font-sans">
                          {tier.featuresKeys.map((fKey, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <Check className="text-[#00E5FF] shrink-0 mt-0.5" size={14} />
                              <span className="leading-relaxed">{t(fKey)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => setBookingModal({ open: true, type: 'class', name: t(tier.nameKey) })}
                        className={`w-full py-3.5 mt-8 rounded-xl font-heading font-black tracking-widest text-[10px] cursor-pointer transition-all ${tier.popular
                          ? 'bg-[#00E5FF] hover:bg-[#00838F] text-black shadow-[0_4px_15px_rgba(0,229,255,0.2)]'
                          : 'bg-white/5 hover:bg-white/10 text-white'
                        }`}
                      >
                        {t('pricing.select')}
                      </button>
                    </div>
                  );
                })}
              </div>

            </div>
          </section>

          {/* 13. WEEKLY CLASS TIMETABLE GRID */}
          <section id="schedule" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
              
              <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-12">
                <div>
                  <span className="text-xs uppercase tracking-[0.25em] text-[#FF5722] font-black font-mono">
                    {t('schedule.eyebrow')}
                  </span>
                  <h2 className="font-heading text-3xl md:text-5xl font-black mt-1 tracking-tight">
                    {t('schedule.title')}
                  </h2>
                </div>

                {/* Day picker filters row */}
                <div className="flex gap-1.5 overflow-x-auto pb-2 select-none no-scrollbar">
                  {(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const).map(day => (
                    <button
                      key={day}
                      onClick={() => setScheduleDay(day)}
                      className={`px-4 py-2 rounded-xl text-xs font-heading font-black tracking-wider border transition-all cursor-pointer ${scheduleDay === day
                        ? 'bg-[#FF5722] border-[#FF5722] text-white'
                        : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      {day.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid content list of schedule items */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {timetableItems
                  .filter(item => item.day === scheduleDay)
                  .map(item => (
                    <div
                      key={item.id}
                      className="p-5 rounded-2xl border border-white/5 bg-[#12121A]/30 backdrop-blur flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <span className="text-[9px] font-mono tracking-widest text-[#00E5FF] uppercase bg-[#00E5FF]/10 py-1 px-2.5 rounded border border-[#00E5FF]/20">
                            {item.room}
                          </span>
                          <span className="text-[10px] font-mono text-gray-500">{item.time}</span>
                        </div>

                        <div>
                          <h4 className="font-heading font-black text-base text-white">{t(item.classNameKey)}</h4>
                          <span className="text-[10px] text-gray-500 font-sans block mt-1">Instructor: <strong>{item.trainer}</strong></span>
                        </div>
                      </div>

                      <div className="border-t border-white/5 pt-4 mt-5 flex items-center justify-between">
                        <span className="text-[9px] font-mono text-gray-500">
                          {item.spots > 0 ? `${item.spots} ${t('schedule.spots')}` : 'CLASS FULL'}
                        </span>

                        {item.spots > 0 ? (
                          <button
                            onClick={() => setBookingModal({ open: true, type: 'class', name: t(item.classNameKey) })}
                            className="py-1.5 px-4 rounded-lg bg-[#00E5FF]/10 hover:bg-[#00E5FF] border border-[#00E5FF]/20 hover:border-[#00E5FF] text-[#00E5FF] hover:text-black font-heading font-black tracking-widest text-[9px] transition-colors cursor-pointer"
                          >
                            {t('programs.book')}
                          </button>
                        ) : (
                          <button
                            onClick={() => setWaitlistOpen(true)}
                            className="py-1.5 px-4 rounded-lg bg-[#FF5722]/10 hover:bg-[#FF5722] border border-[#FF5722]/20 hover:border-[#FF5722] text-[#FF5722] hover:text-black font-heading font-black tracking-widest text-[9px] transition-colors cursor-pointer"
                          >
                            {t('schedule.waitlist')}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
              </div>

            </div>
          </section>

          {/* 14. TRANSFORMATION BEFORE/AFTER SLIDER */}
          <section className="py-24 bg-black/20 relative">
            <div className="max-w-7xl mx-auto px-6">
              
              <div className="text-center mb-16">
                <span className="text-xs uppercase tracking-[0.25em] text-[#00E5FF] font-black font-mono">
                  {t('transform.eyebrow')}
                </span>
                <h2 className="font-heading text-3xl md:text-5xl font-black mt-1 tracking-tight">
                  {t('transform.title')}
                </h2>
              </div>

              {/* Transformations row/grid slider */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {transformations.map(item => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 rounded-3xl p-5 border border-white/5 bg-[#12121A]/40 backdrop-blur relative overflow-hidden"
                  >
                    {/* Before / After custom comparative sliding widget */}
                    <div 
                      onMouseMove={(e) => handleSliderMove(item.id, e)}
                      onTouchMove={(e) => handleSliderTouchMove(item.id, e)}
                      className="h-72 w-full rounded-2xl relative overflow-hidden cursor-ew-resize select-none border border-white/10"
                    >
                      {/* After view (base image) */}
                      <img 
                        src={item.afterImg} 
                        alt="After" 
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <span className="absolute bottom-3 right-3 py-1 px-2.5 rounded font-mono text-[8px] bg-[#00E676] text-black font-bold uppercase z-20">
                        {t('transform.after')}
                      </span>

                      {/* Before view (absolute clipped layer) */}
                      <div 
                        className="absolute inset-y-0 left-0 overflow-hidden"
                        style={{ width: `${sliderPos[item.id]}%` }}
                      >
                        <img 
                          src={item.beforeImg} 
                          alt="Before" 
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 h-full w-[100%] max-w-none object-cover"
                          style={{ width: '100%', height: '100%' }}
                        />
                        <span className="absolute bottom-3 left-3 py-1 px-2.5 rounded font-mono text-[8px] bg-red-600 text-white font-bold uppercase z-20">
                          {t('transform.before')}
                        </span>
                      </div>

                      {/* Sliding visual bar divider line */}
                      <div 
                        className="absolute inset-y-0 w-[2px] bg-white z-30 flex items-center justify-center cursor-ew-resize"
                        style={{ left: `${sliderPos[item.id]}%` }}
                      >
                        <div className="w-6 h-6 rounded-full bg-white border border-black flex items-center justify-center shrink-0 shadow shadow-black">
                          <Eye size={10} className="text-black" />
                        </div>
                      </div>

                    </div>

                    {/* Metadata text details */}
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-heading font-black text-base text-white">{item.name}</h4>
                        <span className="text-[9px] font-mono text-gray-500">{item.duration} COURSE</span>
                      </div>
                      
                      <div className="mt-3 space-y-1">
                        <span className="text-xs font-heading font-black text-[#FF5722] block">{item.lossGain}</span>
                        <span className="text-[10px] font-mono text-gray-400 block">{item.statLabel}</span>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* 15. TESTIMONIALS 3D CAROUSEL */}
          <section className="py-24 relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-6">
              
              <div className="text-center mb-12">
                <span className="text-xs uppercase tracking-[0.25em] text-[#FF5722] font-black font-mono">
                  {t('testimonials.eyebrow')}
                </span>
                <h2 className="font-heading text-3xl md:text-5xl font-black mt-1 tracking-tight">
                  {t('testimonials.title')}
                </h2>
              </div>

              {/* Main quote card carousel */}
              <div className="relative">
                <div className="flex justify-center">
                  {testimonials.map((test, index) => {
                    if (index !== activeTestimonial) return null;
                    return (
                      <motion.div
                        key={test.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="p-6 md:p-8 rounded-3xl border border-white/5 bg-[#12121A]/30 backdrop-blur-md text-center max-w-2xl relative"
                      >
                        <div className="flex justify-center gap-1.5 mb-4">
                          {[...Array(test.rating)].map((_, i) => (
                            <Star key={i} size={14} className="fill-[#FFC107] text-[#FFC107]" />
                          ))}
                        </div>

                        <p className="font-heading text-base md:text-lg font-medium leading-relaxed italic mb-6">
                          "{test.quoteKey}"
                        </p>

                        <div className="flex flex-col items-center">
                          <img 
                            src={test.image} 
                            alt={test.name} 
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-full object-cover border border-[#00E5FF]/40 mb-3"
                          />
                          <h4 className="font-heading font-black text-sm text-white">{test.name}</h4>
                          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mt-0.5">{test.roleKey}</span>
                        </div>

                        {/* Extra Stat badge overlay */}
                        <div className="mt-6 border-t border-white/5 pt-4 flex justify-between max-w-xs mx-auto text-xs font-mono">
                          <span className="text-gray-500 uppercase">{test.statLabelKey}:</span>
                          <span className="font-bold text-[#00E5FF]">{test.stat}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Left / Right buttons */}
                <div className="flex justify-center gap-4 mt-8">
                  <button
                    onClick={() => setActiveTestimonial(prev => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                    className="p-2.5 rounded-full border border-white/5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => setActiveTestimonial(prev => (prev === testimonials.length - 1 ? 0 : prev + 1))}
                    className="p-2.5 rounded-full border border-white/5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

            </div>
          </section>

          {/* 16. BLOG / NUTRITION HUB */}
          <section id="blog" className="py-24 bg-black/20 relative">
            <div className="max-w-7xl mx-auto px-6">
              
              <div className="text-center mb-16">
                <span className="text-xs uppercase tracking-[0.25em] text-[#00E5FF] font-black font-mono">
                  {t('blog.eyebrow')}
                </span>
                <h2 className="font-heading text-3xl md:text-5xl font-black mt-1 tracking-tight">
                  {t('blog.title')}
                </h2>
              </div>

              {/* Magazine blog layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {blogPosts.map(post => (
                  <div
                    key={post.id}
                    className="group rounded-2xl overflow-hidden border border-white/5 bg-[#12121A]/40 backdrop-blur-md hover:border-[#00E5FF]/40 transition-all duration-300"
                  >
                    <div className="h-44 overflow-hidden relative">
                      <img 
                        src={post.image} 
                        alt={post.id} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                      
                      {/* Category tag */}
                      <span className="absolute bottom-3 left-3 text-[8px] font-mono tracking-widest text-[#00E5FF] bg-black/60 backdrop-blur py-1 px-2.5 rounded border border-[#00E5FF]/20 uppercase">
                        {t(post.categoryKey)}
                      </span>
                    </div>

                    <div className="p-5 space-y-4">
                      <div className="flex justify-between items-center text-[9px] font-mono text-gray-500">
                        <span>{post.date}</span>
                        <span>{post.readTime} READ</span>
                      </div>

                      <h4 className="font-heading font-black text-base text-white group-hover:text-[#00E5FF] transition-colors leading-snug">
                        {t(post.titleKey)}
                      </h4>
                      
                      <p className="text-xs text-gray-400 font-sans leading-relaxed line-clamp-2">
                        {t(post.summaryKey)}
                      </p>

                      <div className="border-t border-white/5 pt-3 flex justify-between items-center">
                        <span className="text-[10px] font-mono text-gray-500">BY: <strong>{post.author}</strong></span>
                        <a 
                          href="#contact" 
                          className="text-[9px] font-mono font-bold text-[#00E5FF] hover:underline flex items-center gap-1 uppercase"
                        >
                          {t('blog.readmore')} <ArrowRight size={10} />
                        </a>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* 17. CONTACT FORM / LOCATION */}
          <section id="contact" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Form Grid Area left (col-7) */}
              <div className="lg:col-span-7">
                <span className="text-xs uppercase tracking-[0.25em] text-[#FF5722] font-black font-mono">
                  {t('contact.eyebrow')}
                </span>
                <h2 className="font-heading text-3xl md:text-5xl font-black mt-1 mb-8 tracking-tight">
                  {t('contact.title')}
                </h2>

                {/* Custom Glass form */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert(t('contact.success'));
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] font-mono tracking-widest text-gray-500 block mb-1">FULL NAME</label>
                      <input
                        type="text"
                        required
                        className="w-full py-2.5 px-4 bg-black/40 text-sm border border-white/10 rounded-xl focus:border-[#FF5722] focus:outline-none"
                        placeholder={t('contact.name')}
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono tracking-widest text-gray-500 block mb-1">EMAIL ADDRESS</label>
                      <input
                        type="email"
                        required
                        className="w-full py-2.5 px-4 bg-black/40 text-sm border border-white/10 rounded-xl focus:border-[#FF5722] focus:outline-none"
                        placeholder={t('contact.email')}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] font-mono tracking-widest text-gray-500 block mb-1">MOBILE PHONE</label>
                      <input
                        type="tel"
                        className="w-full py-2.5 px-4 bg-black/40 text-sm border border-white/10 rounded-xl focus:border-[#FF5722] focus:outline-none"
                        placeholder={t('contact.phone')}
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono tracking-widest text-gray-500 block mb-1">TARGET REQUISITION</label>
                      <select 
                        className="w-full py-2.5 px-4 bg-black text-sm border border-white/10 rounded-xl focus:border-[#FF5722] focus:outline-none cursor-pointer"
                      >
                        <option value="olympus">OLYMPUS ELITE MEMBERSHIP</option>
                        <option value="titan">TITAN SIGNATURE MEMBERSHIP</option>
                        <option value="iron">IRON MEMBER ACCESS</option>
                        <option value="corporate">CORPORATE WELLNESS</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] font-mono tracking-widest text-gray-500 block mb-1">MESSAGE BRIEF</label>
                    <textarea
                      rows={4}
                      required
                      className="w-full py-2.5 px-4 bg-black/40 text-sm border border-white/10 rounded-xl focus:border-[#FF5722] focus:outline-none"
                      placeholder={t('contact.msg')}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 mt-4 rounded-xl bg-[#FF5722] hover:bg-[#E64A19] text-white font-heading font-black tracking-widest text-xs transition-colors cursor-pointer uppercase shadow-[0_0_15px_rgba(255,87,34,0.2)]"
                  >
                    {t('contact.send')}
                  </button>
                </form>
              </div>

              {/* Vector Location Map right (col-5) */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div className={`p-6 rounded-3xl border ${isDark ? 'bg-[#12121A]/50 border-white/5' : 'bg-white/90 border-black/5 shadow-md'} space-y-6`}>
                  
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-[#FF5722] font-black uppercase">
                      {t('contact.info')}
                    </span>
                    <h4 className="font-heading text-lg font-black mt-1">THE TITAN ARENA DOCK</h4>
                  </div>

                  <div className="space-y-4 text-xs font-sans">
                    <div className="flex items-start gap-3">
                      <MapPin size={16} className="text-[#00E5FF] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-mono text-gray-500 block text-[9px]">ADDRESS</span>
                        <p className="text-gray-300 font-bold mt-0.5">{t('contact.addr')}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail size={16} className="text-[#00E5FF] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-mono text-gray-500 block text-[9px]">ENQUIRIES</span>
                        <p className="text-gray-300 font-bold mt-0.5">clearance@titanfitness.com</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock size={16} className="text-[#00E5FF] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-mono text-gray-500 block text-[9px]">ARENA TIMINGS</span>
                        <p className="text-gray-300 font-bold mt-0.5">{t('contact.hours')}</p>
                      </div>
                    </div>
                  </div>

                  {/* Vector mock dark map design (incredibly visual, 100% compliant) */}
                  <div className="h-44 w-full rounded-2xl bg-slate-950 border border-white/5 relative overflow-hidden flex items-center justify-center">
                    {/* SVG map background lines */}
                    <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                      <line x1="0" y1="50" x2="400" y2="50" stroke="white" strokeWidth="1" />
                      <line x1="0" y1="110" x2="400" y2="110" stroke="white" strokeWidth="1" />
                      <line x1="120" y1="0" x2="120" y2="200" stroke="white" strokeWidth="1" />
                      <line x1="280" y1="0" x2="280" y2="200" stroke="white" strokeWidth="1" />
                      
                      <circle cx="120" cy="110" r="14" fill="#00E5FF" fillOpacity="0.1" />
                      <circle cx="120" cy="110" r="6" fill="#00E5FF" />
                    </svg>
                    
                    {/* Floating Location tag */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-12 -translate-y-12 py-1 px-2.5 rounded font-mono text-[8px] bg-[#00E5FF] text-black font-black uppercase tracking-widest z-10 shadow">
                      TITAN ARENA
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </section>

          {/* 18. FOOTER FINISH LINE */}
          <footer className="relative bg-[#0A0A0F] pt-16 pb-8 border-t border-white/5 font-sans select-none">
            
            {/* Watermark Logo */}
            <div className="absolute top-0 right-10 -translate-y-1/2 font-display text-7xl md:text-9xl text-white/5 font-black tracking-widest pointer-events-none uppercase">
              TITAN
            </div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/5">
              
              {/* Brand column */}
              <div className="space-y-4 col-span-1">
                <div className="flex items-center gap-2">
                  <Dumbbell className="text-[#00E5FF]" size={18} />
                  <span className="font-display text-xl tracking-[0.1em] font-black uppercase text-white">TITAN FITNESS</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  "Unleash Your Potential"<br />
                  Est. 2019 • Luxury Strength Biomechanics & Cryo Zone.
                </p>
                
                {/* Watch intro replay */}
                <button
                  onClick={() => setShowIntro(true)}
                  className="text-[10px] font-mono tracking-widest text-[#00E5FF] hover:underline flex items-center gap-1 pt-2 uppercase cursor-pointer"
                >
                  <RefreshCw size={10} className="animate-spin-slow" /> {t('footer.watchintro')}
                </button>
              </div>

              {/* Links columns */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">{t('footer.links')}</span>
                <ul className="space-y-2 text-xs font-heading font-medium text-gray-400">
                  <li><a href="#home" className="hover:text-[#00E5FF] transition-colors">{t('nav.home')}</a></li>
                  <li><a href="#programs" className="hover:text-[#00E5FF] transition-colors">{t('nav.programs')}</a></li>
                  <li><a href="#trainers" className="hover:text-[#00E5FF] transition-colors">{t('nav.trainers')}</a></li>
                  <li><a href="#schedule" className="hover:text-[#00E5FF] transition-colors">{t('nav.schedule')}</a></li>
                </ul>
              </div>

              <div className="space-y-4">
                <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">{t('footer.legal')}</span>
                <ul className="space-y-2 text-xs font-heading font-medium text-gray-400">
                  <li><a href="#about" className="hover:text-[#00E5FF] transition-colors">GDPR COMPLIANCE</a></li>
                  <li><a href="#home" className="hover:text-[#00E5FF] transition-colors">REQUISITION LAWS</a></li>
                  <li><a href="#home" className="hover:text-[#00E5FF] transition-colors">SECURITY CLEARANCE</a></li>
                </ul>
              </div>

              {/* Newsletter subscribe */}
              <div className="space-y-4 col-span-1">
                <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">{t('footer.newsletter')}</span>
                <p className="text-[10px] text-gray-400 leading-relaxed">{t('footer.subdesc')}</p>
                <form 
                  onSubmit={(e) => { e.preventDefault(); alert('Subscribed to Titan Chronicles.'); }}
                  className="flex gap-2"
                >
                  <input
                    type="email"
                    required
                    placeholder="Email code..."
                    className="flex-1 bg-white/5 border border-white/5 text-xs py-2 px-3 rounded-lg text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                  <button
                    type="submit"
                    className="py-2 px-4 bg-[#00E5FF] hover:bg-[#00838F] text-black font-heading font-black tracking-widest text-[9px] rounded-lg transition-colors cursor-pointer uppercase"
                  >
                    {t('footer.subbtn')}
                  </button>
                </form>
              </div>

            </div>

            {/* Subfooter */}
            <div className="max-w-7xl mx-auto px-6 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-gray-500 gap-4">
              <span>© {new Date().getFullYear()} TITAN FITNESS INC. {t('footer.rights')}</span>
              
              <button 
                onClick={scrollToTop}
                className="flex items-center gap-1 bg-white/5 border border-white/5 py-1 px-3.5 rounded-full hover:bg-[#00E5FF] hover:text-black hover:border-[#00E5FF] transition-all cursor-pointer uppercase"
              >
                BACK TO TOP <ArrowUp size={10} className="animate-bounce" />
              </button>
            </div>

          </footer>

          {/* 19. DIGITAL BIOMETRIC CHAT ASSISTANT BOT */}
          <LiveChat lang={lang} isDark={isDark} />

          {/* 20. POPUP MODALS CENTER CONTAINER */}
          <BookingModals 
            isOpen={bookingModal.open}
            onClose={() => setBookingModal({ ...bookingModal, open: false })}
            lang={lang}
            isDark={isDark}
            type={bookingModal.type}
            targetName={bookingModal.name}
          />

          <MemberPortal 
            isOpen={portalOpen}
            onClose={() => setPortalOpen(false)}
            lang={lang}
            isDark={isDark}
          />

          <Tour360 
            isOpen={tourOpen}
            onClose={() => setTourOpen(false)}
            lang={lang}
            isDark={isDark}
          />

          {/* Waitlist Modal Simulation */}
          <AnimatePresence>
            {waitlistOpen && (
              <div className="fixed inset-0 z-[10100] flex items-center justify-center p-4">
                <div onClick={() => setWaitlistOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
                <motion.div
                  initial={{ scale: 0.9, y: 15 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9, y: 15 }}
                  className={`p-6 rounded-3xl border backdrop-blur-[40px] max-w-sm w-full relative z-10 text-center ${isDark ? 'bg-white/[0.03] border-white/10 text-white' : 'bg-white border-black/10 text-[#1A1A2E]'}`}
                >
                  <span className="text-[9px] font-mono tracking-widest text-[#FF5722] block mb-2 font-black uppercase">CLASS WAITLIST REGISTER</span>
                  <h4 className="font-heading font-black text-lg mb-4">CONFIRM TACTICAL QUEUE ENTRY</h4>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed mb-6">
                    This class is currently operating at maximum biomechanical density. Enter the list to be notified instantly when a slot is cleared.
                  </p>
                  
                  <form 
                    onSubmit={(e) => { e.preventDefault(); setWaitlistOpen(false); alert('Waitlist entry approved.'); }}
                    className="space-y-3"
                  >
                    <input 
                      type="email" 
                      required 
                      placeholder="Your secure email..." 
                      className="w-full py-2.5 px-3 bg-black/40 text-xs border border-white/10 rounded-xl focus:border-[#FF5722] focus:outline-none"
                    />
                    <button 
                      type="submit" 
                      className="w-full py-3 rounded-xl bg-[#FF5722] text-white font-heading font-black tracking-widest text-xs cursor-pointer"
                    >
                      SECURE WAITLIST CLEARANCE
                    </button>
                  </form>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </>
      )}

    </div>
  );
}
