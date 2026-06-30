import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  ReferenceDot
} from 'recharts';
import { 
  TrendingUp, 
  Dumbbell, 
  Plus, 
  Sparkles, 
  Sliders, 
  Weight, 
  Activity, 
  Heart, 
  Calendar, 
  Info,
  Undo2,
  Target,
  Download,
  RefreshCw,
  Palette,
  Trophy
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { translations } from '../data/translations';
import { LanguageCode } from '../types';

interface BiometricTrajectoryProps {
  lang: LanguageCode;
  isDark: boolean;
}

interface BiometricDataPoint {
  id: string;
  date: string;
  weight: number;      // in kg
  strength: number;    // Max Bench/Squat average index in kg
  endurance: number;   // VO2 Max estimated score or minutes active
}

const initialDailyData: BiometricDataPoint[] = [
  { id: 'd1', date: 'Jun 14', weight: 78.5, strength: 115, endurance: 48.0 },
  { id: 'd2', date: 'Jun 15', weight: 78.2, strength: 115, endurance: 48.2 },
  { id: 'd3', date: 'Jun 16', weight: 78.4, strength: 116, endurance: 48.5 },
  { id: 'd4', date: 'Jun 17', weight: 78.0, strength: 118, endurance: 48.7 },
  { id: 'd5', date: 'Jun 18', weight: 77.9, strength: 118, endurance: 49.0 },
  { id: 'd6', date: 'Jun 19', weight: 77.5, strength: 120, endurance: 49.5 },
  { id: 'd7', date: 'Jun 20', weight: 77.6, strength: 120, endurance: 49.8 },
  { id: 'd8', date: 'Jun 21', weight: 77.2, strength: 121, endurance: 50.0 },
  { id: 'd9', date: 'Jun 22', weight: 77.1, strength: 122, endurance: 50.1 },
  { id: 'd10', date: 'Jun 23', weight: 77.3, strength: 122, endurance: 50.4 },
  { id: 'd11', date: 'Jun 24', weight: 76.8, strength: 124, endurance: 50.6 },
  { id: 'd12', date: 'Jun 25', weight: 76.5, strength: 125, endurance: 51.0 },
  { id: 'd13', date: 'Jun 26', weight: 76.1, strength: 126, endurance: 51.2 },
  { id: 'd14', date: 'Jun 27', weight: 76.2, strength: 126, endurance: 51.5 },
];

const initialWeeklyData: BiometricDataPoint[] = [
  { id: 'w1', date: 'Week 1', weight: 82.5, strength: 95, endurance: 42.0 },
  { id: 'w2', date: 'Week 2', weight: 81.2, strength: 100, endurance: 43.5 },
  { id: 'w3', date: 'Week 3', weight: 80.0, strength: 105, endurance: 45.0 },
  { id: 'w4', date: 'Week 4', weight: 78.8, strength: 105, endurance: 46.2 },
  { id: 'w5', date: 'Week 5', weight: 77.5, strength: 112, endurance: 48.0 },
  { id: 'w6', date: 'Week 6', weight: 76.2, strength: 120, endurance: 50.5 },
];

export type ColorSchemeId = 'neon' | 'noir' | 'vivid';

export interface SchemeColors {
  weight: string;
  strength: string;
  endurance: string;
}

export const COLOR_SCHEMES: Record<ColorSchemeId, { name: string; nameHi: string; colors: SchemeColors }> = {
  neon: {
    name: 'Neon Cyberpunk',
    nameHi: 'नियोन साइबरपंक',
    colors: {
      weight: '#00E5FF',
      strength: '#FF5722',
      endurance: '#00E676',
    }
  },
  noir: {
    name: 'Minimalist Noir',
    nameHi: 'मिनिमलिस्ट नॉयर',
    colors: {
      weight: '#E2E8F0',
      strength: '#94A3B8',
      endurance: '#475569',
    }
  },
  vivid: {
    name: 'Vivid Studio',
    nameHi: 'विविड स्टूडियो',
    colors: {
      weight: '#FFC107',
      strength: '#3F51B5',
      endurance: '#E91E63',
    }
  }
};

export interface MilestoneAchievement {
  id: string;
  metric: 'weight' | 'strength' | 'endurance';
  threshold: number;
  condition: 'above' | 'below';
  date: string;
  value: number;
  yAxisId: 'left' | 'right';
  badgeLabel: string;
  badgeLabelHi: string;
  description: string;
  descriptionHi: string;
  icon: string;
  color: string;
}

export const MILESTONE_DEFINITIONS = [
  {
    metric: 'strength' as const,
    threshold: 100,
    condition: 'above' as const,
    badgeLabel: '100kg Club',
    badgeLabelHi: '100kg क्लब',
    description: 'Reached 100kg strength threshold',
    descriptionHi: '100kg ताकत सीमा पार की',
    icon: '🏋️',
  },
  {
    metric: 'strength' as const,
    threshold: 120,
    condition: 'above' as const,
    badgeLabel: 'Iron Warrior',
    badgeLabelHi: 'आयरन वॉरियर',
    description: 'Reached 120kg Elite strength index',
    descriptionHi: '120kg संभ्रांत ताकत सीमा पार की',
    icon: '🏆',
  },
  {
    metric: 'endurance' as const,
    threshold: 50,
    condition: 'above' as const,
    badgeLabel: 'VO₂ Elite',
    badgeLabelHi: 'VO₂ एलीट',
    description: 'Reached 50+ Cardio VO₂ Max',
    descriptionHi: '50+ कार्डियो VO₂ मैक्स हासिल किया',
    icon: '🏃',
  },
  {
    metric: 'weight' as const,
    threshold: 78,
    condition: 'below' as const,
    badgeLabel: 'Target Weight',
    badgeLabelHi: 'लक्ष्य वजन',
    description: 'Dropped below 78kg bodyweight',
    descriptionHi: '78kg वजन सीमा से नीचे पहुंचे',
    icon: '📉',
  },
  {
    metric: 'weight' as const,
    threshold: 77,
    condition: 'below' as const,
    badgeLabel: 'Lean & Mean',
    badgeLabelHi: 'लीन एंड मीन',
    description: 'Dropped below 77kg bodyweight',
    descriptionHi: '77kg वजन सीमा से नीचे पहुंचे',
    icon: '⚡',
  }
];

const detectMilestones = (
  dataPoints: BiometricDataPoint[],
  lang: LanguageCode,
  colors: SchemeColors
): MilestoneAchievement[] => {
  const achievements: MilestoneAchievement[] = [];
  
  MILESTONE_DEFINITIONS.forEach(def => {
    // Find first data point where the condition is met
    const matchedPoint = dataPoints.find(point => {
      const val = point[def.metric];
      return def.condition === 'above' ? val >= def.threshold : val <= def.threshold;
    });

    if (matchedPoint) {
      achievements.push({
        id: `milestone-${def.metric}-${def.threshold}`,
        metric: def.metric,
        threshold: def.threshold,
        condition: def.condition,
        date: matchedPoint.date,
        value: matchedPoint[def.metric],
        yAxisId: def.metric === 'weight' ? 'left' : 'right',
        badgeLabel: def.badgeLabel,
        badgeLabelHi: def.badgeLabelHi,
        description: def.description,
        descriptionHi: def.descriptionHi,
        icon: def.icon,
        color: def.metric === 'weight' ? colors.weight : (def.metric === 'strength' ? colors.strength : colors.endurance)
      });
    }
  });

  return achievements;
};

interface ChartEventAnnotation {
  id: string;
  metric: 'weight' | 'strength' | 'endurance';
  type: 'plateau' | 'spike';
  date: string;
  value: number;
  yAxisId: 'left' | 'right';
  label: string;
  color: string;
  description: string;
}

const getLocalizedEventDescription = (
  metric: 'weight' | 'strength' | 'endurance',
  type: 'plateau' | 'spike',
  signedDiff: string,
  date: string,
  val: number,
  lang: LanguageCode
) => {
  const metricLabel = {
    weight: lang === 'hi' ? 'वजन' : 'Weight',
    strength: lang === 'hi' ? 'ताकत सूचकांक' : 'Strength Index',
    endurance: lang === 'hi' ? 'कार्डियो VO₂' : 'Cardio VO₂'
  }[metric];

  if (type === 'plateau') {
    return lang === 'hi'
      ? `${metricLabel} ${date} के आसपास ${val} पर स्थिर (Plateau) हो गया है`
      : `${metricLabel} has plateaued around ${val} at ${date}`;
  } else {
    return lang === 'hi'
      ? `${metricLabel} में ${date} को ${signedDiff} का अचानक परिवर्तन देखा गया`
      : `${metricLabel} registered a sudden shift of ${signedDiff} on ${date}`;
  }
};

const detectEvents = (
  dataPoints: BiometricDataPoint[], 
  mode: 'daily' | 'weekly', 
  lang: LanguageCode,
  colors: SchemeColors
): ChartEventAnnotation[] => {
  const events: ChartEventAnnotation[] = [];
  if (dataPoints.length < 3) return events;

  const metrics: Array<{ key: 'weight' | 'strength' | 'endurance'; yAxisId: 'left' | 'right'; label: string; color: string }> = [
    { key: 'weight', yAxisId: 'left', label: 'Weight', color: colors.weight },
    { key: 'strength', yAxisId: 'right', label: 'Strength', color: colors.strength },
    { key: 'endurance', yAxisId: 'right', label: 'VO₂ Max', color: colors.endurance }
  ];

  metrics.forEach(({ key, yAxisId, label, color }) => {
    // 1. Detect spikes (consecutive sudden changes)
    for (let i = 1; i < dataPoints.length; i++) {
      const prevVal = dataPoints[i - 1][key];
      const curVal = dataPoints[i][key];
      const diff = curVal - prevVal;
      const absDiff = Math.abs(diff);

      let isSpike = false;
      if (key === 'weight') {
        isSpike = mode === 'daily' ? absDiff >= 0.8 : absDiff >= 1.5;
      } else if (key === 'strength') {
        isSpike = mode === 'daily' ? absDiff >= 3 : absDiff >= 6;
      } else if (key === 'endurance') {
        isSpike = mode === 'daily' ? absDiff >= 0.8 : absDiff >= 1.5;
      }

      if (isSpike) {
        const direction = diff > 0 ? '▲' : '▼';
        const signedDiff = diff > 0 ? `+${diff.toFixed(1)}` : `${diff.toFixed(1)}`;
        events.push({
          id: `spike-${key}-${i}`,
          metric: key,
          type: 'spike',
          date: dataPoints[i].date,
          value: curVal,
          yAxisId,
          label: `${direction} ${signedDiff}`,
          color,
          description: getLocalizedEventDescription(key, 'spike', signedDiff, dataPoints[i].date, curVal, lang)
        });
      }
    }

    // 2. Detect plateaus (flat lining for 3 or more points)
    for (let i = 2; i < dataPoints.length; i++) {
      const p1 = dataPoints[i - 2][key];
      const p2 = dataPoints[i - 1][key];
      const p3 = dataPoints[i][key];

      const maxVal = Math.max(p1, p2, p3);
      const minVal = Math.min(p1, p2, p3);
      const range = maxVal - minVal;

      let isPlateau = false;
      if (key === 'weight') {
        isPlateau = mode === 'daily' ? range <= 0.15 : range <= 0.3;
      } else if (key === 'strength') {
        isPlateau = range === 0;
      } else if (key === 'endurance') {
        isPlateau = mode === 'daily' ? range <= 0.1 : range <= 0.2;
      }

      if (isPlateau) {
        const prevWasPlateau = events.some(e => e.metric === key && e.type === 'plateau' && e.date === dataPoints[i-1].date);
        if (!prevWasPlateau) {
          events.push({
            id: `plateau-${key}-${i}`,
            metric: key,
            type: 'plateau',
            date: dataPoints[i].date,
            value: p3,
            yAxisId,
            label: lang === 'hi' ? 'स्थिरता' : 'Plateau',
            color,
            description: getLocalizedEventDescription(key, 'plateau', '', dataPoints[i].date, p3, lang)
          });
        }
      }
    }
  });

  return events;
};

export default function BiometricTrajectory({ lang, isDark }: BiometricTrajectoryProps) {
  const [dailyData, setDailyData] = useState<BiometricDataPoint[]>(initialDailyData);
  const [weeklyData, setWeeklyData] = useState<BiometricDataPoint[]>(initialWeeklyData);
  const [viewMode, setViewMode] = useState<'daily' | 'weekly'>('weekly');

  // Color Scheme Selector State
  const [colorScheme, setColorScheme] = useState<ColorSchemeId>('neon');
  const activeColors = COLOR_SCHEMES[colorScheme].colors;

  // Currently active view list
  const data = viewMode === 'daily' ? dailyData : weeklyData;

  // Auto-detect plateaus and spikes
  const detectedEvents = detectEvents(data, viewMode, lang, activeColors);

  // Milestone Display State
  const [showMilestones, setShowMilestones] = useState(true);
  
  // Auto-detect milestones reached
  const detectedMilestones = detectMilestones(data, lang, activeColors);

  const [visibleMetrics, setVisibleMetrics] = useState({
    weight: true,
    strength: true,
    endurance: true,
  });
  
  // Goal and projection state
  const [targetMetric, setTargetMetric] = useState<'weight' | 'strength' | 'endurance'>('weight');
  const [goals, setGoals] = useState({
    weight: 72.0,
    strength: 140,
    endurance: 55.0,
  });
  
  // Form states for adding new log
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMonth, setNewMonth] = useState('Week 7');
  const [newWeight, setNewWeight] = useState('75.5');
  const [newStrength, setNewStrength] = useState('125');
  const [newEndurance, setNewEndurance] = useState('52');
  const [errorMessage, setErrorMessage] = useState('');

  // Active highlighted metric in cards
  const [hoveredMetric, setHoveredMetric] = useState<string | null>(null);

  // Viewport observer state and ref for Recharts drawing animation
  const [isInView, setIsInView] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  // Wearable Device Sync States
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncNotification, setSyncNotification] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const handleWearableSync = () => {
    setIsSyncing(true);
    setSyncNotification(null);

    // Simulate API request to wearable health endpoints (Fitbit, Garmin, Apple Health)
    setTimeout(() => {
      try {
        if (viewMode === 'daily') {
          // Add a new daily data point
          setDailyData((prev) => {
            const lastPoint = prev[prev.length - 1];
            // Compute next day
            let nextDayNum = 28;
            if (lastPoint && lastPoint.date.startsWith('Jun')) {
              const parsed = parseInt(lastPoint.date.replace('Jun', '').trim());
              if (!isNaN(parsed)) {
                nextDayNum = parsed + 1;
              }
            } else if (lastPoint && lastPoint.date.startsWith('Jul')) {
              const parsed = parseInt(lastPoint.date.replace('Jul', '').trim());
              if (!isNaN(parsed)) {
                nextDayNum = parsed + 1;
              }
            }

            const monthStr = nextDayNum > 30 ? 'Jul' : 'Jun';
            const displayDay = nextDayNum > 30 ? nextDayNum - 30 : nextDayNum;
            const dateStr = `${monthStr} ${displayDay}`;

            // Create progressive variations
            const weightDelta = (Math.random() * 0.3 - 0.2); // slight tendency to weight loss
            const strengthDelta = Math.random() > 0.4 ? 1 : 0; // occasional strength gain
            const enduranceDelta = parseFloat((Math.random() * 0.4 - 0.1).toFixed(2)); // gradual endurance improvements

            const newPoint: BiometricDataPoint = {
              id: `d_sync_${prev.length + 1}`,
              date: dateStr,
              weight: parseFloat((lastPoint.weight + weightDelta).toFixed(1)),
              strength: lastPoint.strength + strengthDelta,
              endurance: parseFloat((lastPoint.endurance + enduranceDelta).toFixed(1)),
            };

            setSyncNotification({
              message: lang === 'hi' 
                ? `स्मार्टवॉच समन्वयन सफल! नया डेटा जोड़ा गया: ${dateStr}` 
                : `Smartwatch sync successful! Retrieved sensor data for ${dateStr}.`,
              type: 'success',
            });

            return [...prev, newPoint];
          });
        } else {
          // Add a new weekly data point
          setWeeklyData((prev) => {
            const lastPoint = prev[prev.length - 1];
            let nextWeekNum = prev.length + 1;
            if (lastPoint && lastPoint.date.startsWith('Week')) {
              const parsed = parseInt(lastPoint.date.replace('Week', '').trim());
              if (!isNaN(parsed)) {
                nextWeekNum = parsed + 1;
              }
            }
            const dateStr = `Week ${nextWeekNum}`;

            const weightDelta = (Math.random() * 0.8 - 0.6); // healthy weekly weight loss slope
            const strengthDelta = Math.floor(Math.random() * 4) + 1; // weekly strength increments
            const enduranceDelta = parseFloat((Math.random() * 0.8 + 0.2).toFixed(2)); // weekly endurance boost

            const newPoint: BiometricDataPoint = {
              id: `w_sync_${prev.length + 1}`,
              date: dateStr,
              weight: parseFloat((lastPoint.weight + weightDelta).toFixed(1)),
              strength: lastPoint.strength + strengthDelta,
              endurance: parseFloat((lastPoint.endurance + enduranceDelta).toFixed(1)),
            };

            setSyncNotification({
              message: lang === 'hi' 
                ? `वेयरेबल्स सिंक पूरा! नया मील का पत्थर लोड किया गया: ${dateStr}` 
                : `Wearables API Sync Complete! Loaded aggregated milestones for ${dateStr}.`,
              type: 'success',
            });

            return [...prev, newPoint];
          });
        }
      } catch (err) {
        setSyncNotification({
          message: lang === 'hi' ? 'कनेक्शन विफल रहा। कृपया सेंसर की जांच करें।' : 'Sync Failed. Please check device sensor connection.',
          type: 'error',
        });
      } finally {
        setIsSyncing(false);
      }
    }, 1800); // realistic network delay
  };

  useEffect(() => {
    if (syncNotification) {
      const timer = setTimeout(() => {
        setSyncNotification(null);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [syncNotification]);

  const exportChartAsPng = () => {
    if (!chartRef.current) return;
    setIsExporting(true);
    
    toPng(chartRef.current, {
      backgroundColor: '#0a0a0a',
      style: {
        transform: 'scale(1)',
      },
      cacheBust: true,
    })
      .then((dataUrl) => {
        const link = document.createElement('a');
        const timestamp = new Date().toISOString().slice(0, 10);
        link.download = `biometrics-trajectory-${viewMode}-${timestamp}.png`;
        link.href = dataUrl;
        link.click();
        setIsExporting(false);
      })
      .catch((err) => {
        console.error('Failed to export chart PNG:', err);
        setIsExporting(false);
      });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (chartRef.current) {
      observer.observe(chartRef.current);
    }

    return () => {
      if (chartRef.current) {
        observer.unobserve(chartRef.current);
      }
    };
  }, []);

  const t = (key: string) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  // Calculations for stats
  const getLatest = (): BiometricDataPoint => data[data.length - 1] || { id: '0', date: 'Jan', weight: 0, strength: 0, endurance: 0 };
  const getFirst = (): BiometricDataPoint => data[0] || { id: '0', date: 'Jan', weight: 0, strength: 0, endurance: 0 };

  const latest = getLatest();
  const first = getFirst();

  const weightDiff = latest.weight - first.weight;
  const strengthDiff = latest.strength - first.strength;
  const enduranceDiff = latest.endurance - first.endurance;

  const getJourneyPercentage = () => {
    const currentVal = latest[targetMetric];
    const startVal = first[targetMetric];
    const targetVal = goals[targetMetric];
    if (targetMetric === 'weight') {
      const totalDist = startVal - targetVal;
      if (totalDist !== 0) {
        return Math.max(0, Math.min(100, ((startVal - currentVal) / totalDist) * 100));
      }
    } else {
      const totalDist = targetVal - startVal;
      if (totalDist !== 0) {
        return Math.max(0, Math.min(100, ((currentVal - startVal) / totalDist) * 100));
      }
    }
    return 100;
  };

  // Least squares linear regression slope calculator
  const calculateTrend = (metric: 'weight' | 'strength' | 'endurance') => {
    if (data.length < 2) return 0;
    
    const n = data.length;
    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumXX = 0;
    
    for (let i = 0; i < n; i++) {
      const y = data[i][metric];
      sumX += i;
      sumY += y;
      sumXY += i * y;
      sumXX += i * i;
    }
    
    const denominator = (n * sumXX - sumX * sumX);
    if (denominator === 0) return 0;
    
    return (n * sumXY - sumX * sumY) / denominator;
  };

  // Predictive Date extrapolation helper
  const getProjectedDateString = (timeRemaining: number, mode: 'daily' | 'weekly') => {
    const baseDate = new Date('2026-06-28'); // System base date
    if (mode === 'daily') {
      baseDate.setDate(baseDate.getDate() + Math.ceil(timeRemaining));
    } else {
      // In weekly, timeRemaining represents weeks
      baseDate.setDate(baseDate.getDate() + Math.ceil(timeRemaining * 7));
    }
    
    const monthsAbbrev = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${monthsAbbrev[baseDate.getMonth()]} ${baseDate.getDate()}, ${baseDate.getFullYear()}`;
  };

  // Goal projection engine
  const getProjection = (metric: 'weight' | 'strength' | 'endurance') => {
    const currentVal = latest[metric];
    const targetVal = goals[metric];
    const slope = calculateTrend(metric);
    const difference = targetVal - currentVal;

    // Check if achieved
    const isWeightLoss = first.weight > targetVal;
    const isAchieved = metric === 'weight'
      ? (isWeightLoss ? currentVal <= targetVal : currentVal >= targetVal)
      : currentVal >= targetVal;

    if (isAchieved) {
      return { 
        status: 'achieved', 
        message: lang === 'hi' ? 'लक्ष्य प्राप्त कर लिया गया है! उत्कृष्ट कार्य।' : 'Goal reached! Your dedication has paid off. Time to set a higher peak.',
        monthsRemaining: 0,
        projectedDate: 'Completed'
      };
    }

    if (Math.abs(slope) < 0.001) {
      return { 
        status: 'stable', 
        message: lang === 'hi' ? 'स्थिर प्रवृत्ति। आगे बढ़ने के लिए अपनी तीव्रता बढ़ाएं।' : 'Stable plateau. Increase your training/caloric intensity to break the trend.',
        monthsRemaining: null,
        projectedDate: 'N/A'
      };
    }

    // Check direction
    const isMovingTowards = metric === 'weight'
      ? (targetVal < currentVal ? slope < 0 : slope > 0)
      : slope > 0;

    if (!isMovingTowards) {
      return { 
        status: 'opposite', 
        message: lang === 'hi' ? 'वर्तमान प्रवृत्ति लक्ष्य से दूर जा रही है। सुधार के लिए प्रशिक्षण या आहार को समायोजित करें।' : 'Current trajectory is drifting away from target. Adjust calories or training frequency to align path.',
        monthsRemaining: null,
        projectedDate: 'Divergent'
      };
    }

    // Time periods remaining
    const periodsRemaining = Math.abs(difference / slope);
    const projectedDateString = getProjectedDateString(periodsRemaining, viewMode);

    if (viewMode === 'daily') {
      return {
        status: 'projected',
        monthsRemaining: periodsRemaining / 30.4, // Keep structured variable
        slope,
        projectedDate: projectedDateString,
        message: lang === 'hi' 
          ? `वर्तमान ${Math.abs(slope).toFixed(2)} यूनिट/दिन की दर पर लगभग ${periodsRemaining.toFixed(1)} दिनों (${projectedDateString}) में लक्ष्य तक पहुँचने का अनुमान है।`
          : `At current pace of ${slope > 0 ? '+' : ''}${slope.toFixed(2)} units/day, you are projected to reach your target in ${periodsRemaining.toFixed(1)} days (${projectedDateString}).`
      };
    }

    return {
      status: 'projected',
      monthsRemaining: periodsRemaining / 4.34, // Weeks to months
      slope,
      projectedDate: projectedDateString,
      message: lang === 'hi' 
        ? `वर्तमान ${Math.abs(slope).toFixed(2)} यूनिट/सप्ताह की दर पर लगभग ${periodsRemaining.toFixed(1)} सप्ताह (${projectedDateString}) में लक्ष्य तक पहुँचने का अनुमान है।`
        : `At current pace of ${slope > 0 ? '+' : ''}${slope.toFixed(2)} units/week, you are projected to reach your target in ${periodsRemaining.toFixed(1)} weeks (${projectedDateString}).`
    };
  };

  const handleGoalChange = (metric: 'weight' | 'strength' | 'endurance', val: string) => {
    const num = parseFloat(val);
    if (!isNaN(num) && num > 0) {
      setGoals(prev => ({ ...prev, [metric]: num }));
    }
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMonth.trim() || !newWeight || !newStrength || !newEndurance) {
      setErrorMessage('Please fill in all biometric fields.');
      return;
    }

    const w = parseFloat(newWeight);
    const s = parseFloat(newStrength);
    const endur = parseFloat(newEndurance);

    if (isNaN(w) || isNaN(s) || isNaN(endur)) {
      setErrorMessage('All values must be valid numbers.');
      return;
    }

    const newPoint: BiometricDataPoint = {
      id: Math.random().toString(36).substring(2, 9),
      date: newMonth,
      weight: w,
      strength: s,
      endurance: endur
    };

    if (viewMode === 'daily') {
      setDailyData([...dailyData, newPoint]);
    } else {
      setWeeklyData([...weeklyData, newPoint]);
    }
    setNewMonth('');
    setShowAddForm(false);
    setErrorMessage('');
  };

  const handleReset = () => {
    if (viewMode === 'daily') {
      setDailyData(initialDailyData);
    } else {
      setWeeklyData(initialWeeklyData);
    }
  };


  // Toggle visible metrics
  const toggleMetric = (metric: 'weight' | 'strength' | 'endurance') => {
    setVisibleMetrics(prev => ({
      ...prev,
      [metric]: !prev[metric]
    }));
  };

  return (
    <div id="biometric-trajectory" className="max-w-7xl mx-auto px-6 py-4">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#00E5FF] font-black font-mono">
              {lang === 'hi' ? 'बायोमेट्रिक ट्रैक' : 'ANALYTIC TELEMETRY'}
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-black tracking-tight uppercase">
            {lang === 'hi' ? 'बायोमेट्रिक प्रक्षेपवक्र' : 'BIOMETRIC TRAJECTORY'}
          </h2>
          <p className="text-gray-400 mt-2 max-w-xl text-sm leading-relaxed font-sans">
            {lang === 'hi'
              ? 'समय के साथ अपने शरीर के परिवर्तनों और शक्ति विकास को ट्रैक करें। वास्तविक समय में अपने स्वास्थ्य डेटा की कल्पना करें।'
              : 'Monitor physical transformation and strength progression over time. Click on a metric card to toggle visibility or add new logs to update your custom trajectory.'}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Daily vs Weekly Aggregation View Switch */}
          <div className="flex items-center p-1 bg-white/5 border border-white/10 rounded-full">
            <button
              onClick={() => {
                setViewMode('daily');
                setNewMonth(`Jun ${dailyData.length + 15}`);
              }}
              className={`px-4 py-1.5 rounded-full text-[10px] font-heading font-black tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                viewMode === 'daily'
                  ? 'bg-[#00E5FF] text-black shadow-[0_0_12px_rgba(0,229,255,0.25)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {lang === 'hi' ? 'दैनिक' : 'Daily'}
            </button>
            <button
              onClick={() => {
                setViewMode('weekly');
                setNewMonth(`Week ${weeklyData.length + 1}`);
              }}
              className={`px-4 py-1.5 rounded-full text-[10px] font-heading font-black tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                viewMode === 'weekly'
                  ? 'bg-[#00E5FF] text-black shadow-[0_0_12px_rgba(0,229,255,0.25)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {lang === 'hi' ? 'साप्ताहिक' : 'Weekly'}
            </button>
          </div>

          {/* Color Scheme Selector */}
          <div className="flex items-center gap-2 p-1 bg-white/5 border border-white/10 rounded-full pl-3 pr-1.5 h-[34px]">
            <Palette size={12} style={{ color: activeColors.weight }} />
            <select
              value={colorScheme}
              onChange={(e) => setColorScheme(e.target.value as ColorSchemeId)}
              className="bg-transparent text-gray-300 hover:text-white font-heading font-black text-[10px] tracking-wider uppercase focus:outline-none cursor-pointer pr-1"
              id="color-scheme-select"
            >
              <option value="neon" className="bg-[#0a0a0a] text-gray-300 uppercase font-mono text-[10px]">
                {lang === 'hi' ? 'नियोन' : 'Neon'}
              </option>
              <option value="noir" className="bg-[#0a0a0a] text-gray-300 uppercase font-mono text-[10px]">
                {lang === 'hi' ? 'नॉयर' : 'Noir'}
              </option>
              <option value="vivid" className="bg-[#0a0a0a] text-gray-300 uppercase font-mono text-[10px]">
                {lang === 'hi' ? 'विविड' : 'Vivid'}
              </option>
            </select>
          </div>

          {/* Milestone Toggle */}
          <button
            onClick={() => setShowMilestones(!showMilestones)}
            className={`flex items-center gap-1.5 px-3.5 h-[34px] rounded-full border text-[10px] font-heading font-black tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              showMilestones
                ? 'bg-white/10 text-white border-white/20'
                : 'bg-transparent text-gray-500 border-white/5 hover:border-white/10 hover:text-gray-300'
            }`}
            style={showMilestones ? { borderColor: `${activeColors.weight}33`, boxShadow: `0 0 10px ${activeColors.weight}15` } : {}}
            id="milestone-toggle-btn"
          >
            <Trophy size={11} style={{ color: showMilestones ? activeColors.weight : '#6b7280' }} />
            <span>{lang === 'hi' ? 'मील के पत्थर' : 'Milestones'}</span>
            <span className={`h-1.5 w-1.5 rounded-full ${showMilestones ? 'bg-[#00E676] animate-pulse' : 'bg-gray-600'}`} />
          </button>

          <button
            onClick={() => {
              if (viewMode === 'daily') {
                setNewMonth(`Jun ${dailyData.length + 15}`);
              } else {
                setNewMonth(`Week ${weeklyData.length + 1}`);
              }
              setShowAddForm(!showAddForm);
            }}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#00B0FF] text-black font-heading font-black text-xs tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <Plus size={14} className="stroke-[3]" />
            {viewMode === 'daily'
              ? (lang === 'hi' ? 'दैनिक लॉग जोड़ें' : 'Log Daily Progress')
              : (lang === 'hi' ? 'साप्ताहिक लॉग जोड़ें' : 'Log Weekly Progress')
            }
          </button>
          
          <button
            onClick={exportChartAsPng}
            disabled={isExporting}
            className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white font-heading font-black text-xs tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer disabled:opacity-50"
            title="Export chart as PNG"
          >
            <Download size={14} className={isExporting ? 'animate-bounce' : ''} />
            {isExporting 
              ? (lang === 'hi' ? 'निर्यात हो रहा है...' : 'Exporting...') 
              : (lang === 'hi' ? 'PNG निर्यात' : 'Export PNG')
            }
          </button>

          <button
            onClick={handleWearableSync}
            disabled={isSyncing}
            className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white font-heading font-black text-xs tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer disabled:opacity-50"
            title="Sync wearable API data"
          >
            <RefreshCw size={14} className={isSyncing ? 'animate-spin' : ''} />
            {isSyncing 
              ? (lang === 'hi' ? 'सिंक हो रहा है...' : 'Syncing...') 
              : (lang === 'hi' ? 'वियरेबल सिंक' : 'Sync Wearable')
            }
          </button>
          
          {(viewMode === 'daily' ? dailyData.length !== initialDailyData.length : weeklyData.length !== initialWeeklyData.length) && (
            <button
              onClick={handleReset}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
              title="Reset to Demo Data"
            >
              <Undo2 size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Wearable Device Sync Notification Alert */}
      <AnimatePresence>
        {syncNotification && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            className="overflow-hidden mb-6"
          >
            <div className={`p-4 rounded-xl backdrop-blur-md border flex items-center justify-between gap-3 ${
              syncNotification.type === 'success' 
                ? 'bg-[#00E676]/10 border-[#00E676]/20 text-[#00E676]' 
                : 'bg-[#FF5722]/10 border-[#FF5722]/20 text-[#FF5722]'
            }`}>
              <div className="flex items-center gap-2.5">
                <span className={`flex h-2 w-2 rounded-full ${
                  syncNotification.type === 'success' ? 'bg-[#00E676]' : 'bg-[#FF5722]'
                } animate-ping`} />
                <p className="text-xs font-mono font-bold tracking-wide">
                  {syncNotification.message}
                </p>
              </div>
              <button 
                onClick={() => setSyncNotification(null)}
                className="text-[10px] uppercase font-bold tracking-widest text-gray-400 hover:text-white cursor-pointer px-2 py-1 bg-white/5 rounded border border-white/5"
              >
                Dismiss
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Weight Card */}
        <motion.div
          whileHover={{ y: -4 }}
          onClick={() => toggleMetric('weight')}
          onMouseEnter={() => setHoveredMetric('weight')}
          onMouseLeave={() => setHoveredMetric(null)}
          className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden select-none ${
            visibleMetrics.weight 
              ? 'bg-black/45 border-[#00E5FF]/25 shadow-[0_0_15px_rgba(0,229,255,0.05)]' 
              : 'bg-black/10 border-white/5 opacity-50'
          }`}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00E5FF]/5 rounded-full filter blur-3xl -mr-16 -mt-16 pointer-events-none" />
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20">
              <Weight size={20} />
            </div>
            <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full ${
              weightDiff <= 0 ? 'bg-[#00E676]/10 text-[#00E676]' : 'bg-[#FF5722]/10 text-[#FF5722]'
            }`}>
              {weightDiff <= 0 ? '' : '+'}{weightDiff.toFixed(1)} kg {weightDiff <= 0 ? '(Loss)' : '(Gain)'}
            </span>
          </div>
          <span className="text-xs font-mono text-gray-500 tracking-wider uppercase block">Body Weight</span>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-3xl font-heading font-black">{latest.weight}</span>
            <span className="text-xs font-mono text-gray-400">kg</span>
          </div>
          <p className="text-[10px] text-gray-500 font-mono mt-3 uppercase tracking-wider">
            {visibleMetrics.weight ? '● Graph Visible (Left Axis)' : '○ Hidden from graph'}
          </p>
        </motion.div>

        {/* Strength Card */}
        <motion.div
          whileHover={{ y: -4 }}
          onClick={() => toggleMetric('strength')}
          onMouseEnter={() => setHoveredMetric('strength')}
          onMouseLeave={() => setHoveredMetric(null)}
          className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden select-none ${
            visibleMetrics.strength 
              ? 'bg-black/45 border-[#FF5722]/25 shadow-[0_0_15px_rgba(255,87,34,0.05)]' 
              : 'bg-black/10 border-white/5 opacity-50'
          }`}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF5722]/5 rounded-full filter blur-3xl -mr-16 -mt-16 pointer-events-none" />
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-[#FF5722]/10 text-[#FF5722] border border-[#FF5722]/20">
              <Dumbbell size={20} />
            </div>
            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#00E676]/10 text-[#00E676]">
              +{strengthDiff} kg ({Math.round((strengthDiff / (first.strength || 1)) * 100)}%)
            </span>
          </div>
          <span className="text-xs font-mono text-gray-500 tracking-wider uppercase block">Est. 1RM Strength</span>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-3xl font-heading font-black">{latest.strength}</span>
            <span className="text-xs font-mono text-gray-400">kg Avg</span>
          </div>
          <p className="text-[10px] text-gray-500 font-mono mt-3 uppercase tracking-wider">
            {visibleMetrics.strength ? '● Graph Visible (Right Axis)' : '○ Hidden from graph'}
          </p>
        </motion.div>

        {/* Endurance Card */}
        <motion.div
          whileHover={{ y: -4 }}
          onClick={() => toggleMetric('endurance')}
          onMouseEnter={() => setHoveredMetric('endurance')}
          onMouseLeave={() => setHoveredMetric(null)}
          className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden select-none ${
            visibleMetrics.endurance 
              ? 'bg-black/45 border-[#00E676]/25 shadow-[0_0_15px_rgba(0,230,118,0.05)]' 
              : 'bg-black/10 border-white/5 opacity-50'
          }`}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00E676]/5 rounded-full filter blur-3xl -mr-16 -mt-16 pointer-events-none" />
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-[#00E676]/10 text-[#00E676] border border-[#00E676]/20">
              <Heart size={20} />
            </div>
            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#00E676]/10 text-[#00E676]">
              +{enduranceDiff.toFixed(1)} VO₂ Max (+{Math.round((enduranceDiff / (first.endurance || 1)) * 100)}%)
            </span>
          </div>
          <span className="text-xs font-mono text-gray-500 tracking-wider uppercase block">Cardio Capacity</span>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-3xl font-heading font-black">{latest.endurance}</span>
            <span className="text-xs font-mono text-gray-400">VO₂ Max</span>
          </div>
          <p className="text-[10px] text-gray-500 font-mono mt-3 uppercase tracking-wider">
            {visibleMetrics.endurance ? '● Graph Visible (Right Axis)' : '○ Hidden from graph'}
          </p>
        </motion.div>

      </div>

      {/* Add Log Modal/Collapsible */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="overflow-hidden mb-8"
          >
            <div className="p-6 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-md">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={16} className="text-[#00E5FF]" />
                <h3 className="font-heading font-black tracking-wider uppercase text-sm">
                  {lang === 'hi' ? 'नया स्वास्थ्य माप लॉग करें' : 'LOG BIOMETRIC TELEMETRY'}
                </h3>
              </div>
              
              <form onSubmit={handleAddLog} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                    {viewMode === 'daily'
                      ? (lang === 'hi' ? 'दिन / तिथि' : 'Day / Date')
                      : (lang === 'hi' ? 'सप्ताह / महीना' : 'Week / Month')
                    }
                  </label>
                  <input
                    type="text"
                    value={newMonth}
                    onChange={(e) => setNewMonth(e.target.value)}
                    placeholder={viewMode === 'daily' ? "e.g., Jun 28" : "e.g., Week 7"}
                    className="w-full bg-white/5 border border-white/15 focus:border-[#00E5FF] rounded-lg px-3 py-2 text-sm text-white focus:outline-none transition-colors font-mono"
                    maxLength={10}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    placeholder="75.2"
                    className="w-full bg-white/5 border border-white/15 focus:border-[#00E5FF] rounded-lg px-3 py-2 text-sm text-white focus:outline-none transition-colors font-mono"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Strength Avg (kg)</label>
                  <input
                    type="number"
                    value={newStrength}
                    onChange={(e) => setNewStrength(e.target.value)}
                    placeholder="120"
                    className="w-full bg-white/5 border border-white/15 focus:border-[#00E5FF] rounded-lg px-3 py-2 text-sm text-white focus:outline-none transition-colors font-mono"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Cardio VO₂ Max</label>
                  <input
                    type="number"
                    step="0.5"
                    value={newEndurance}
                    onChange={(e) => setNewEndurance(e.target.value)}
                    placeholder="51"
                    className="w-full bg-white/5 border border-white/15 focus:border-[#00E5FF] rounded-lg px-3 py-2 text-sm text-white focus:outline-none transition-colors font-mono"
                  />
                </div>

                <div className="sm:col-span-4 flex items-center justify-between mt-2 pt-2 border-t border-white/5">
                  <span className="text-xs text-red-400 font-mono">{errorMessage}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold uppercase transition-colors tracking-wider text-gray-300 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-lg bg-[#00E5FF] text-black text-xs font-bold uppercase hover:shadow-[0_0_12px_rgba(0,229,255,0.3)] transition-all cursor-pointer"
                    >
                      Save Log
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Graph Card */}
      <div ref={chartRef} className="p-6 rounded-2xl bg-black/45 border border-white/10 backdrop-blur-md relative">
        <div className="absolute top-4 right-4 flex items-center gap-1 text-[10px] font-mono text-gray-400 bg-white/5 px-2.5 py-1 rounded border border-white/5">
          <Info size={12} style={{ color: activeColors.weight }} />
          <span>Dual Y-Axes Enabled</span>
        </div>

        <h4 className="font-heading font-black tracking-widest text-xs uppercase text-gray-400 mb-6 flex items-center gap-2">
          <Sliders size={14} style={{ color: activeColors.weight }} />
          Performance Over Time
        </h4>

        {/* Responsive Chart Container */}
        <div className="w-full h-[360px] md:h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              key={isInView ? 'in-view' : 'not-in-view'}
              data={data}
              margin={{ top: 15, right: 10, left: -10, bottom: 5 }}
            >
              <defs>
                {/* Weight line glow filter */}
                <filter id="weightGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                {/* Strength line glow filter */}
                <filter id="strengthGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                {/* Endurance line glow filter */}
                <filter id="enduranceGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="rgba(255, 255, 255, 0.05)" 
                vertical={false}
              />
              
              <XAxis 
                dataKey="date" 
                stroke="rgba(255, 255, 255, 0.3)" 
                tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 10, fontFamily: 'monospace' }}
                axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
              />
              
              {/* Left Y Axis for weight */}
              {visibleMetrics.weight && (
                <YAxis 
                  yAxisId="left"
                  domain={['dataMin - 2', 'dataMax + 2']}
                  stroke={activeColors.weight}
                  tick={{ fill: activeColors.weight, opacity: 0.7, fontSize: 10, fontFamily: 'monospace' }}
                  axisLine={false}
                  tickLine={false}
                />
              )}

              {/* Right Y Axis for Strength & Endurance */}
              {(visibleMetrics.strength || visibleMetrics.endurance) && (
                <YAxis 
                  yAxisId="right"
                  orientation="right"
                  domain={['dataMin - 5', 'dataMax + 10']}
                  stroke={activeColors.strength}
                  tick={{ fill: activeColors.strength, opacity: 0.7, fontSize: 10, fontFamily: 'monospace' }}
                  axisLine={false}
                  tickLine={false}
                />
              )}

              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0, 0, 0, 0.9)',
                  borderColor: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
                  backdropFilter: 'blur(10px)',
                  fontFamily: 'monospace',
                  fontSize: '11px',
                }}
                labelStyle={{ color: '#fff', fontWeight: 'bold', fontSize: '12px', marginBottom: '8px', fontFamily: 'sans-serif' }}
                itemStyle={{ padding: '2px 0' }}
              />

              <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconType="circle"
                wrapperStyle={{
                  fontSize: '10px',
                  fontFamily: 'monospace',
                  paddingTop: '20px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                }}
              />

              {/* Weight Line */}
              {visibleMetrics.weight && (
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="weight"
                  name="Weight (kg)"
                  stroke={activeColors.weight}
                  strokeWidth={hoveredMetric === 'weight' ? 4 : 2.5}
                  dot={{ r: 4, strokeWidth: 1.5, stroke: activeColors.weight, fill: '#000' }}
                  activeDot={{ r: 6, strokeWidth: 0, fill: activeColors.weight }}
                  filter="url(#weightGlow)"
                  isAnimationActive={isInView}
                  animationDuration={1500}
                />
              )}

              {/* Strength Line */}
              {visibleMetrics.strength && (
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="strength"
                  name="Strength Index"
                  stroke={activeColors.strength}
                  strokeWidth={hoveredMetric === 'strength' ? 4 : 2.5}
                  dot={{ r: 4, strokeWidth: 1.5, stroke: activeColors.strength, fill: '#000' }}
                  activeDot={{ r: 6, strokeWidth: 0, fill: activeColors.strength }}
                  filter="url(#strengthGlow)"
                  isAnimationActive={isInView}
                  animationDuration={1500}
                />
              )}

              {/* Endurance Line */}
              {visibleMetrics.endurance && (
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="endurance"
                  name="Cardio VO₂"
                  stroke={activeColors.endurance}
                  strokeWidth={hoveredMetric === 'endurance' ? 4 : 2.5}
                  dot={{ r: 4, strokeWidth: 1.5, stroke: activeColors.endurance, fill: '#000' }}
                  activeDot={{ r: 6, strokeWidth: 0, fill: activeColors.endurance }}
                  filter="url(#enduranceGlow)"
                  isAnimationActive={isInView}
                  animationDuration={1500}
                />
              )}

              {/* Automated Plateau & Spike Reference Dots */}
              {detectedEvents
                .filter(event => visibleMetrics[event.metric])
                .map(event => (
                  <ReferenceDot
                    key={event.id}
                    yAxisId={event.yAxisId}
                    x={event.date}
                    y={event.value}
                    r={5}
                    fill={event.type === 'spike' ? '#FF1744' : '#FFFFFF'}
                    stroke={event.color}
                    strokeWidth={1.5}
                    label={{
                      position: 'top',
                      fill: event.color,
                      fontSize: 10,
                      fontWeight: 'bold',
                      fontFamily: 'monospace',
                      value: event.label,
                      offset: 6,
                    }}
                  />
                ))}

              {/* Milestone Achievement Badges */}
              {showMilestones && detectedMilestones
                .filter(milestone => visibleMetrics[milestone.metric])
                .map(milestone => (
                  <ReferenceDot
                    key={milestone.id}
                    yAxisId={milestone.yAxisId}
                    x={milestone.date}
                    y={milestone.value}
                    r={6}
                    fill="#000000"
                    stroke={milestone.color}
                    strokeWidth={2}
                    label={{
                      position: 'top',
                      fill: milestone.color,
                      fontSize: 9,
                      fontWeight: 'bold',
                      fontFamily: 'monospace',
                      value: `${milestone.icon} ${lang === 'hi' ? milestone.badgeLabelHi : milestone.badgeLabel}`,
                      offset: 12,
                    }}
                  />
                ))}

              {showMilestones && detectedMilestones
                .filter(milestone => visibleMetrics[milestone.metric])
                .map(milestone => (
                  <ReferenceDot
                    key={`${milestone.id}-ring`}
                    yAxisId={milestone.yAxisId}
                    x={milestone.date}
                    y={milestone.value}
                    r={14}
                    fill="none"
                    stroke={milestone.color}
                    strokeWidth={1.5}
                    strokeDasharray="3 3"
                  />
                ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Dynamic Telemetry Insights / Anomalies Panel */}
        {detectedEvents.filter(e => visibleMetrics[e.metric]).length > 0 && (
          <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-2.5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
              {lang === 'hi' ? 'टेलीमेट्री विसंगति विश्लेषण:' : 'Biometric Telemetry Insights:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {detectedEvents
                .filter(e => visibleMetrics[e.metric])
                .map(event => (
                  <div 
                    key={event.id} 
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono text-gray-300 transition-all duration-300 hover:bg-white/10"
                  >
                    <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: event.color }} />
                    <span className="font-extrabold uppercase tracking-wider bg-white/10 px-1.5 py-0.5 rounded text-[8px]" style={{ color: event.color }}>
                      {lang === 'hi' ? (event.type === 'spike' ? 'अचानक बदलाव' : 'स्थिरता') : event.type}
                    </span>
                    <span>{event.description}</span>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Milestone Achievement Badges Gallery */}
        {showMilestones && (
          <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
                <Trophy size={12} className="text-yellow-400 animate-pulse" />
                {lang === 'hi' ? 'अर्जित मील के पत्थर:' : 'Milestone Achievements Reached:'}
                <span className="ml-1 px-1.5 py-0.5 rounded bg-white/5 text-[9px] text-white">
                  {detectedMilestones.filter(m => visibleMetrics[m.metric]).length} / {MILESTONE_DEFINITIONS.filter(m => visibleMetrics[m.metric]).length}
                </span>
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5">
              {MILESTONE_DEFINITIONS.map((def) => {
                const achievement = detectedMilestones.find(m => m.metric === def.metric && m.threshold === def.threshold);
                const isMetricVisible = visibleMetrics[def.metric];
                if (!isMetricVisible) return null;

                if (achievement) {
                  return (
                    <motion.div
                      key={`gallery-${def.metric}-${def.threshold}`}
                      whileHover={{ scale: 1.02 }}
                      className="flex flex-col gap-1 p-2.5 rounded-xl border bg-gradient-to-br from-white/[0.04] to-transparent border-white/10"
                      style={{ borderColor: `${achievement.color}33` }}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm">{def.icon}</span>
                        <span className="text-[10px] font-heading font-black tracking-wider uppercase text-white truncate">
                          {lang === 'hi' ? def.badgeLabelHi : def.badgeLabel}
                        </span>
                      </div>
                      <span className="text-[8px] font-mono text-gray-400 truncate">
                        {lang === 'hi' ? 'अर्जित:' : 'Achieved:'} {achievement.date}
                      </span>
                      <span className="text-[9px] font-sans text-gray-300 leading-tight line-clamp-1">
                        {lang === 'hi' ? def.descriptionHi : def.description}
                      </span>
                    </motion.div>
                  );
                } else {
                  return (
                    <div
                      key={`gallery-locked-${def.metric}-${def.threshold}`}
                      className="flex flex-col gap-1 p-2.5 rounded-xl border border-white/5 bg-black/20 opacity-40 select-none"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px]">🔒</span>
                        <span className="text-[10px] font-heading font-semibold tracking-wider uppercase text-gray-500 truncate">
                          {lang === 'hi' ? def.badgeLabelHi : def.badgeLabel}
                        </span>
                      </div>
                      <span className="text-[8px] font-mono text-gray-500">
                        {lang === 'hi' ? 'अनलॉक करें:' : 'Target:'} {def.condition === 'above' ? '≥' : '≤'}{def.threshold}{def.metric === 'weight' ? 'kg' : def.metric === 'strength' ? 'kg' : ''}
                      </span>
                      <span className="text-[9px] font-sans text-gray-500 leading-tight truncate">
                        {lang === 'hi' ? def.descriptionHi : def.description}
                      </span>
                    </div>
                  );
                }
              })}
            </div>
          </div>
        )}
      </div>

      {/* Predictive Goal Projection Center */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Goal Setting & Adjuster Panel (Left) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-black/45 border border-white/10 backdrop-blur-md flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Target size={18} className="text-[#00E5FF] animate-pulse" />
              <h3 className="font-heading font-black tracking-widest text-sm uppercase">
                {lang === 'hi' ? 'भविष्य कहनेवाला लक्ष्य योजनाकार' : 'PREDICTIVE GOAL PLANNER'}
              </h3>
            </div>
            
            <p className="text-xs text-gray-400 leading-relaxed mb-6 font-sans">
              {lang === 'hi'
                ? 'एक मुख्य स्वास्थ्य मीट्रिक चुनें, अपना लक्ष्य मान समायोजित करें और हमारे एल्गोरिदम को आपकी ऐतिहासिक प्रगति की व्याख्या करने दें।'
                : 'Select a primary biomarker target below. Adjust the slider to set your custom goal, and our telemetry engine will instantly recalculate your projected milestone timeframe based on current slopes.'}
            </p>

            {/* Metric Tab Selector */}
            <div className="grid grid-cols-3 gap-2 p-1.5 bg-white/5 rounded-xl border border-white/5 mb-6">
              {(['weight', 'strength', 'endurance'] as const).map((metric) => {
                const isActive = targetMetric === metric;
                const activeColors = {
                  weight: 'bg-[#00E5FF] text-black font-black shadow-[0_0_12px_rgba(0,229,255,0.2)]',
                  strength: 'bg-[#FF5722] text-white font-black shadow-[0_0_12px_rgba(255,87,34,0.2)]',
                  endurance: 'bg-[#00E676] text-black font-black shadow-[0_0_12px_rgba(0,230,118,0.2)]',
                };
                const label = {
                  weight: lang === 'hi' ? 'वजन' : 'Weight',
                  strength: lang === 'hi' ? 'ताकत' : 'Strength',
                  endurance: lang === 'hi' ? 'सहनशक्ति' : 'Endurance',
                };
                return (
                  <button
                    key={metric}
                    onClick={() => setTargetMetric(metric)}
                    className={`py-2 rounded-lg text-[10px] font-heading font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      isActive ? activeColors[metric] : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {label[metric]}
                  </button>
                );
              })}
            </div>

            {/* Target Input and Slider Controls */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                    {lang === 'hi' ? 'वर्तमान मान' : 'CURRENT PEAK'}
                  </span>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                    {lang === 'hi' ? 'लक्ष्य मान' : 'TARGET GOAL'}
                  </span>
                </div>
                
                <div className="flex justify-between items-baseline gap-2 mb-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-heading font-black text-gray-300">
                      {latest[targetMetric]}
                    </span>
                    <span className="text-xs font-mono text-gray-500">
                      {targetMetric === 'weight' ? 'kg' : targetMetric === 'strength' ? 'kg' : 'VO₂'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      step={targetMetric === 'strength' ? '1' : '0.1'}
                      value={goals[targetMetric]}
                      onChange={(e) => handleGoalChange(targetMetric, e.target.value)}
                      className="w-24 bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-right text-lg font-heading font-black focus:outline-none focus:border-[#00E5FF] transition-colors font-mono"
                    />
                    <span className="text-xs font-mono text-gray-400">
                      {targetMetric === 'weight' ? 'kg' : targetMetric === 'strength' ? 'kg' : 'VO₂'}
                    </span>
                  </div>
                </div>

                {/* Slider Input */}
                <input
                  type="range"
                  min={targetMetric === 'weight' ? '50' : targetMetric === 'strength' ? '60' : '30'}
                  max={targetMetric === 'weight' ? '130' : targetMetric === 'strength' ? '240' : '70'}
                  step={targetMetric === 'strength' ? '1' : '0.5'}
                  value={goals[targetMetric]}
                  onChange={(e) => handleGoalChange(targetMetric, e.target.value)}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00E5FF] transition-all hover:bg-white/15"
                />
              </div>

              {/* Journey Tracker progress bar */}
              <div>
                <div className="flex justify-between text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-2">
                  <span>Journey Progress</span>
                  <span className="text-white font-bold">{getJourneyPercentage().toFixed(0)}%</span>
                </div>
                <div className="w-full h-2 bg-white/5 border border-white/5 rounded-full overflow-hidden relative">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#00E5FF] to-[#FF5722] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${getJourneyPercentage()}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-[10px] font-mono text-gray-500">
            <Info size={12} className="text-[#00E5FF]" />
            <span>Mathematical projection. Real biological variables and consistency will affect performance.</span>
          </div>
        </div>

        {/* Predictive Output Card (Right) */}
        {(() => {
          const projection = getProjection(targetMetric);
          const accentColor = targetMetric === 'weight' 
            ? 'text-[#00E5FF] border-[#00E5FF]/20' 
            : targetMetric === 'strength' 
              ? 'text-[#FF5722] border-[#FF5722]/20' 
              : 'text-[#00E676] border-[#00E676]/20';

          return (
            <div className="lg:col-span-5 p-6 rounded-2xl bg-black/45 border border-white/10 backdrop-blur-md flex flex-col justify-between relative overflow-hidden">
              {/* Background ambient lighting */}
              <div className={`absolute -top-16 -right-16 w-36 h-36 rounded-full filter blur-3xl opacity-10 pointer-events-none ${
                targetMetric === 'weight' ? 'bg-[#00E5FF]' : targetMetric === 'strength' ? 'bg-[#FF5722]' : 'bg-[#00E676]'
              }`} />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                    {lang === 'hi' ? 'पूर्वानुमान' : 'PROJECTION MODEL'}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-mono text-[#00E5FF] bg-[#00E5FF]/10 px-2.5 py-0.5 rounded-full border border-[#00E5FF]/20 font-bold">
                    <Activity size={10} className="animate-pulse" />
                    Live
                  </span>
                </div>

                {/* Calendar / Projection Display Box */}
                <div className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/5 rounded-2xl text-center mb-6 relative">
                  {projection.status === 'projected' ? (
                    <>
                      <div className="p-3.5 rounded-2xl bg-[#00E5FF]/10 text-[#00E5FF] mb-3.5 border border-[#00E5FF]/20 relative">
                        <Calendar size={32} className="stroke-[1.5]" />
                        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[2px] text-[10px] font-heading font-black uppercase text-[#00E5FF]">
                          GOAL
                        </span>
                      </div>
                      <span className="text-xs font-mono text-gray-400 uppercase tracking-[0.2em] mb-1">
                        {lang === 'hi' ? 'अनुमानित लक्ष्य तिथि' : 'ESTIMATED GOAL DATE'}
                      </span>
                      <h4 className="font-heading text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 uppercase tracking-tight">
                        {projection.projectedDate}
                      </h4>
                      <div className="mt-3 flex items-center gap-1.5 text-[10px] font-mono bg-white/[0.03] border border-white/5 px-3 py-1 rounded-full text-gray-300">
                        <TrendingUp size={12} className="text-[#00E5FF]" />
                        <span>
                          {projection.monthsRemaining?.toFixed(1)} {lang === 'hi' ? 'महीने शेष' : 'months remaining'}
                        </span>
                      </div>
                    </>
                  ) : projection.status === 'achieved' ? (
                    <>
                      <div className="p-4 rounded-full bg-[#00E676]/10 text-[#00E676] mb-3 border border-[#00E676]/20">
                        <Sparkles size={36} className="animate-spin-slow text-[#00E676]" />
                      </div>
                      <span className="text-xs font-mono text-[#00E676] uppercase tracking-[0.2em] mb-1">
                        {lang === 'hi' ? 'लक्ष्य पूरा हुआ!' : 'TARGET UNLOCKED'}
                      </span>
                      <h4 className="font-heading text-2xl md:text-3xl font-black text-white uppercase">
                        {lang === 'hi' ? 'सफलता' : 'ACHIEVED'}
                      </h4>
                    </>
                  ) : projection.status === 'opposite' ? (
                    <>
                      <div className="p-4 rounded-full bg-[#FF5722]/10 text-[#FF5722] mb-3 border border-[#FF5722]/20">
                        <TrendingUp size={36} className="rotate-180" />
                      </div>
                      <span className="text-xs font-mono text-[#FF5722] uppercase tracking-[0.2em] mb-1">
                        {lang === 'hi' ? 'विपरीत दिशा' : 'TREND DIVERGENCE'}
                      </span>
                      <h4 className="font-heading text-xl font-black text-white uppercase">
                        {lang === 'hi' ? 'विचलन' : 'DIVERGENT'}
                      </h4>
                    </>
                  ) : (
                    <>
                      <div className="p-4 rounded-full bg-white/5 text-gray-400 mb-3 border border-white/10">
                        <Activity size={36} />
                      </div>
                      <span className="text-xs font-mono text-gray-400 uppercase tracking-[0.2em] mb-1">
                        {lang === 'hi' ? 'कोई प्रवृत्ती नहीं' : 'TRAJECTORY STABLE'}
                      </span>
                      <h4 className="font-heading text-xl font-black text-white uppercase">
                        {lang === 'hi' ? 'स्थिर पठार' : 'PLATEAU'}
                      </h4>
                    </>
                  )}
                </div>

                {/* Coaching Insight Message */}
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-3">
                  <div className="p-1.5 rounded-lg bg-white/5 shrink-0 mt-0.5">
                    <Sparkles size={12} className="text-[#00E5FF]" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest font-black block">
                      PERSONALIZED COACHING INSIGHT
                    </span>
                    <p className="text-[11px] text-gray-300 font-sans leading-relaxed">
                      {projection.message}
                    </p>
                  </div>
                </div>
              </div>

              {/* Monthly Velocity details */}
              <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-gray-400">
                <span>MONTHLY PACING</span>
                <span className={`font-bold ${accentColor}`}>
                  {calculateTrend(targetMetric) > 0 ? '+' : ''}
                  {calculateTrend(targetMetric).toFixed(2)}{' '}
                  {targetMetric === 'weight' ? 'kg' : targetMetric === 'strength' ? 'kg' : 'VO₂'} / mo
                </span>
              </div>
            </div>
          );
        })()}

      </div>
    </div>
  );
}
