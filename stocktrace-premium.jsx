import React, { useState, useEffect } from 'react';

// ============================================
// STOCKTRACE - Premium Light Theme
// Layered, animated, visually striking
// ============================================

const Icons = {
  Home: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Map: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
  Cow: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="10" rx="7" ry="5"/><path d="M5 10v6c0 2.2 3.1 4 7 4s7-1.8 7-4v-6"/><path d="M5 7l-2-3M19 7l2-3"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/></svg>,
  Store: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l1-4h16l1 4"/><path d="M3 9v11a1 1 0 001 1h16a1 1 0 001-1V9"/><path d="M9 21V12h6v9"/></svg>,
  Chain: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
  Leaf: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>,
  Sparkle: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z"/></svg>,
  Bell: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  Search: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  ArrowUp: ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>,
  ArrowDown: ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
  ArrowRight: ({ size = 16 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  Check: ({ size = 16 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Alert: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  Truck: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  Sun: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  Cloud: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
  Rain: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="16" y1="13" x2="16" y2="21"/><line x1="8" y1="13" x2="8" y2="21"/><line x1="12" y1="15" x2="12" y2="23"/><path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/></svg>,
  Activity: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Signal: ({ size = 16 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/></svg>,
  Plus: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Pin: ({ size = 16 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Zap: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Target: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  Dollar: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  Shield: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  User: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Settings: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  Clipboard: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>,
  TrendingUp: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  Eye: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Upload: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  Send: ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  File: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  X: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
};

// ============================================
// COLORS
// ============================================
const colors = {
  primary: '#059669',
  primaryLight: '#10b981',
  primaryDark: '#047857',
  
  accent: '#0ea5e9',
  accentLight: '#38bdf8',
  
  warning: '#f59e0b',
  warningLight: '#fbbf24',
  
  error: '#ef4444',
  errorLight: '#f87171',
  
  purple: '#8b5cf6',
  pink: '#ec4899',
  
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  }
};

// Gradients
const gradients = {
  primary: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
  primarySoft: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
  accent: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
  accentSoft: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
  warningSoft: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
  purple: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
  purpleSoft: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
  hero: 'linear-gradient(135deg, #ecfdf5 0%, #f0f9ff 50%, #fef3c7 100%)',
  card: 'linear-gradient(180deg, #ffffff 0%, #f9fafb 100%)',
  sidebar: 'linear-gradient(180deg, #ffffff 0%, #f3f4f6 100%)',
};

// Shadows
const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -1px rgba(0, 0, 0, 0.04)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.03)',
  glow: {
    primary: '0 0 20px rgba(5, 150, 105, 0.15), 0 0 40px rgba(5, 150, 105, 0.1)',
    accent: '0 0 20px rgba(14, 165, 233, 0.15), 0 0 40px rgba(14, 165, 233, 0.1)',
    warning: '0 0 20px rgba(245, 158, 11, 0.2)',
    error: '0 0 20px rgba(239, 68, 68, 0.2)',
  },
  card: '0 4px 20px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)',
  cardHover: '0 12px 40px rgba(0, 0, 0, 0.1), 0 4px 12px rgba(0, 0, 0, 0.05)',
  float: '0 20px 40px rgba(0, 0, 0, 0.12)',
};

// ============================================
// DATA
// ============================================
const paddocks = [
  { id: 1, name: 'North Ridge', count: 145, capacity: 180, grass: 85, water: 100, fence: true, alerts: 0, area: 320 },
  { id: 2, name: 'Creek Flats', count: 98, capacity: 120, grass: 72, water: 100, fence: true, alerts: 2, area: 280 },
  { id: 3, name: 'South Hill', count: 87, capacity: 100, grass: 90, water: 85, fence: false, alerts: 0, area: 245 },
  { id: 4, name: 'Homestead', count: 72, capacity: 80, grass: 65, water: 100, fence: true, alerts: 1, area: 180 },
  { id: 5, name: 'Eastern Block', count: 65, capacity: 90, grass: 78, water: 90, fence: false, alerts: 0, area: 210 },
  { id: 6, name: 'Calf Yards', count: 80, capacity: 100, grass: 95, water: 100, fence: true, alerts: 0, area: 95 },
];

const animals = [
  { id: 1, tag: 'GFS-001', breed: 'Angus', weight: 520, predicted: 580, days: 45, score: 94, risk: 'low', status: 'Healthy', paddock: 'North Ridge' },
  { id: 2, tag: 'GFS-002', breed: 'Hereford', weight: 680, predicted: 720, days: 30, score: 91, risk: 'low', status: 'Healthy', paddock: 'Creek Flats' },
  { id: 3, tag: 'GFS-003', breed: 'Angus', weight: 545, predicted: 560, days: 60, score: 88, risk: 'medium', status: 'Pregnant', paddock: 'North Ridge' },
  { id: 4, tag: 'GFS-004', breed: 'Murray Grey', weight: 380, predicted: 420, days: 90, score: 72, risk: 'high', status: 'Treatment', paddock: 'Homestead' },
  { id: 5, tag: 'GFS-005', breed: 'Hereford', weight: 498, predicted: 550, days: 50, score: 89, risk: 'low', status: 'Healthy', paddock: 'South Hill' },
];

const weather = [
  { day: 'Today', high: 28, low: 14, rain: 0, type: 'sun' },
  { day: 'Tue', high: 26, low: 13, rain: 10, type: 'cloud' },
  { day: 'Wed', high: 22, low: 12, rain: 80, type: 'rain' },
  { day: 'Thu', high: 19, low: 11, rain: 90, type: 'rain' },
  { day: 'Fri', high: 24, low: 12, rain: 5, type: 'sun' },
];

const insights = [
  { id: 1, type: 'weather', priority: 'high', title: 'Weather Alert', desc: 'Heavy rain Wed-Thu. Move 98 head from Creek Flats to higher ground.', time: '2h ago' },
  { id: 2, type: 'market', priority: 'medium', title: 'Sale Opportunity', desc: 'Market shows 8% higher returns selling 25 steers within 14 days.', time: '4h ago' },
  { id: 3, type: 'health', priority: 'medium', title: 'Vaccination Due', desc: '45 head approaching 7-in-1 booster schedule.', time: '6h ago' },
];

const transactions = [
  { id: 'TX-001', type: 'movement', desc: 'To Warrnambool Saleyards', count: 25, hash: '0x8f3a...c721', status: 'confirmed', time: 'Dec 1' },
  { id: 'TX-002', type: 'health', desc: 'Vaccination 7in1', count: 145, hash: '0x2b7c...e892', status: 'confirmed', time: 'Nov 28' },
  { id: 'TX-003', type: 'carbon', desc: 'Credit sale 125 tCO2e', value: '$4,375', hash: '0x1e8b...f456', status: 'pending', time: 'Nov 20' },
];

// ============================================
// KEYFRAME ANIMATIONS (injected as style)
// ============================================
const styleSheet = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.7; transform: scale(0.95); }
  }
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  @keyframes glow {
    0%, 100% { box-shadow: 0 0 20px rgba(5, 150, 105, 0.2); }
    50% { box-shadow: 0 0 30px rgba(5, 150, 105, 0.4); }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes ripple {
    0% { transform: scale(1); opacity: 0.4; }
    100% { transform: scale(2.5); opacity: 0; }
  }
  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }
`;

// ============================================
// MAIN APP
// ============================================
export default function StockTrace() {
  const [page, setPage] = useState('dashboard');
  const [selectedPaddock, setSelectedPaddock] = useState(null);
  const [hoveredNav, setHoveredNav] = useState(null);

  // Inject animations
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = styleSheet;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.Home, color: colors.primary },
    { id: 'map', label: 'Paddocks', icon: Icons.Map, color: colors.primaryLight },
    { id: 'livestock', label: 'Livestock', icon: Icons.Cow, color: colors.warning },
    { id: 'market', label: 'Marketplace', icon: Icons.Store, color: colors.pink },
    { id: 'chain', label: 'Blockchain', icon: Icons.Chain, color: colors.purple },
    { id: 'carbon', label: 'Carbon', icon: Icons.Leaf, color: colors.accent },
    { id: 'ai', label: 'AI Insights', icon: Icons.Sparkle, color: colors.warning },
  ];

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: gradients.hero,
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      color: colors.gray[800],
    }}>
      {/* Sidebar */}
      <aside style={{
        width: '280px',
        background: gradients.sidebar,
        borderRight: `1px solid ${colors.gray[200]}`,
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        height: '100vh',
        boxShadow: '4px 0 24px rgba(0, 0, 0, 0.04)',
      }}>
        {/* Logo */}
        <div style={{ padding: '24px', borderBottom: `1px solid ${colors.gray[100]}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '14px',
              background: gradients.primary,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff',
              boxShadow: shadows.glow.primary,
              animation: 'float 4s ease-in-out infinite',
            }}>
              <Icons.Cow size={26} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: colors.gray[900], letterSpacing: '-0.5px' }}>StockTrace</div>
              <div style={{ fontSize: '12px', color: colors.gray[500], fontWeight: 500 }}>Livestock Management</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '20px 16px' }}>
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = page === item.id;
            const isHovered = hoveredNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                onMouseEnter={() => setHoveredNav(item.id)}
                onMouseLeave={() => setHoveredNav(null)}
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  marginBottom: '6px',
                  borderRadius: '12px',
                  border: 'none',
                  background: isActive 
                    ? `linear-gradient(135deg, ${item.color}15 0%, ${item.color}08 100%)`
                    : isHovered ? colors.gray[50] : 'transparent',
                  color: isActive ? item.color : colors.gray[600],
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  fontSize: '14px',
                  fontWeight: isActive ? 600 : 500,
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: isHovered && !isActive ? 'translateX(4px)' : 'none',
                  boxShadow: isActive ? `0 4px 12px ${item.color}20` : 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  animation: `slideIn 0.3s ease ${idx * 0.05}s both`,
                }}
              >
                {isActive && (
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '4px',
                    height: '24px',
                    borderRadius: '0 4px 4px 0',
                    background: item.color,
                  }} />
                )}
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  background: isActive ? `${item.color}20` : colors.gray[100],
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s ease',
                }}>
                  <Icon size={18} />
                </div>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Card */}
        <div style={{ padding: '20px', borderTop: `1px solid ${colors.gray[100]}` }}>
          <div style={{
            padding: '16px',
            borderRadius: '14px',
            background: '#fff',
            boxShadow: shadows.card,
            display: 'flex', alignItems: 'center', gap: '14px',
            transition: 'all 0.2s ease',
            cursor: 'pointer',
          }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '12px',
              background: gradients.accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: '15px', fontWeight: 600,
              boxShadow: shadows.glow.accent,
            }}>TW</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: colors.gray[800] }}>Tom Wilson</div>
              <div style={{ fontSize: '12px', color: colors.gray[500] }}>Farm Manager</div>
            </div>
            <div style={{ color: colors.gray[400] }}><Icons.Settings size={18} /></div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <header style={{
          height: '80px',
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${colors.gray[200]}`,
          padding: '0 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 700, color: colors.gray[900], letterSpacing: '-0.5px' }}>
              Greenfield Station
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
              <GlowBadge color={colors.primary}>NLIS Verified</GlowBadge>
              <span style={{ fontSize: '13px', color: colors.gray[500] }}>PIC: 3VGRE456</span>
              <span style={{ color: colors.gray[300] }}>•</span>
              <span style={{ fontSize: '13px', color: colors.gray[500] }}>2,000 ha • Regional Victoria</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Search */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '12px 18px', borderRadius: '14px',
              background: '#fff',
              border: `1px solid ${colors.gray[200]}`,
              boxShadow: shadows.sm,
              width: '300px',
              transition: 'all 0.2s ease',
            }}>
              <Icons.Search size={18} />
              <input
                placeholder="Search livestock, paddocks..."
                style={{
                  background: 'transparent', border: 'none', outline: 'none',
                  color: colors.gray[700], fontSize: '14px', width: '100%',
                }}
              />
              <kbd style={{
                padding: '4px 8px', borderRadius: '6px',
                background: colors.gray[100], fontSize: '11px', color: colors.gray[500],
                fontFamily: 'inherit',
              }}>⌘K</kbd>
            </div>

            {/* Notifications */}
            <NotificationBell count={3} />
          </div>
        </header>

        {/* Content */}
        <div style={{ flex: 1, padding: '32px', overflow: 'auto' }}>
          {page === 'dashboard' && <Dashboard setPage={setPage} />}
          {page === 'map' && <MapView selected={selectedPaddock} setSelected={setSelectedPaddock} />}
          {page === 'livestock' && <Livestock />}
          {page === 'market' && <Market />}
          {page === 'chain' && <Blockchain />}
          {page === 'carbon' && <Carbon />}
          {page === 'ai' && <AIInsights />}
        </div>
      </main>
    </div>
  );
}

// ============================================
// NOTIFICATION BELL
// ============================================
function NotificationBell({ count }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <button 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: '48px', height: '48px', borderRadius: '14px',
        background: '#fff',
        border: `1px solid ${colors.gray[200]}`,
        boxShadow: isHovered ? shadows.lg : shadows.sm,
        cursor: 'pointer', position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: colors.gray[600],
        transition: 'all 0.2s ease',
        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
      }}
    >
      <Icons.Bell />
      {count > 0 && (
        <span style={{
          position: 'absolute', top: '8px', right: '8px',
          minWidth: '18px', height: '18px', borderRadius: '9px',
          background: gradients.warning,
          color: '#fff', fontSize: '10px', fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: shadows.glow.warning,
          animation: 'bounce 1s ease-in-out infinite',
        }}>{count}</span>
      )}
    </button>
  );
}

// ============================================
// GLOW BADGE
// ============================================
function GlowBadge({ children, color }) {
  return (
    <span style={{
      padding: '5px 12px', borderRadius: '8px',
      background: `${color}15`,
      color: color,
      fontSize: '12px', fontWeight: 600,
      boxShadow: `0 0 12px ${color}20`,
    }}>{children}</span>
  );
}

// ============================================
// DASHBOARD
// ============================================
function Dashboard({ setPage }) {
  return (
    <div style={{ maxWidth: '1400px' }}>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '28px' }}>
        <HeroStatCard 
          label="Total Livestock" 
          value={547}
          suffix=" head"
          change="+12 this week"
          positive
          icon={<Icons.Cow />}
          gradient={gradients.primary}
          glowColor={colors.primary}
          delay={0}
        />
        <HeroStatCard 
          label="AI Health Score" 
          value={92}
          suffix="/100"
          change="Excellent"
          positive
          icon={<Icons.Activity />}
          gradient={gradients.accent}
          glowColor={colors.accent}
          delay={0.1}
        />
        <HeroStatCard 
          label="Carbon Credits" 
          value={125}
          suffix=" tCO2e"
          subtext="$4,375 value"
          icon={<Icons.Leaf />}
          gradient={gradients.purple}
          glowColor={colors.purple}
          delay={0.2}
        />
        <HeroStatCard 
          label="Market Value" 
          value="$892K"
          change="+5.4%"
          positive
          icon={<Icons.TrendingUp />}
          gradient={gradients.warning}
          glowColor={colors.warning}
          delay={0.3}
        />
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '24px' }}>
        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* AI Insights */}
          <FloatingCard 
            title="AI Insights" 
            icon={<Icons.Sparkle />}
            iconGradient={gradients.warning}
            action={{ label: 'View All', onClick: () => setPage('ai') }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {insights.map((item, i) => (
                <InsightRow key={item.id} insight={item} delay={i * 0.1} />
              ))}
            </div>
          </FloatingCard>

          {/* Paddock Overview */}
          <FloatingCard 
            title="Paddock Overview" 
            icon={<Icons.Map />}
            iconGradient={gradients.primary}
            action={{ label: 'Open Map', onClick: () => setPage('map') }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {paddocks.map((p, i) => (
                <PaddockRow key={p.id} paddock={p} delay={i * 0.05} />
              ))}
            </div>
          </FloatingCard>
        </div>

        {/* Right */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Weather */}
          <FloatingCard 
            title="Weather Forecast" 
            icon={<Icons.Sun />}
            iconGradient={gradients.warning}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {weather.map((day, i) => (
                <WeatherRow key={i} day={day} isToday={i === 0} delay={i * 0.1} />
              ))}
            </div>
          </FloatingCard>

          {/* Recent Activity */}
          <FloatingCard 
            title="Blockchain Activity" 
            icon={<Icons.Chain />}
            iconGradient={gradients.purple}
            action={{ label: 'View All', onClick: () => setPage('chain') }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {transactions.map((tx, i) => (
                <TxRow key={tx.id} tx={tx} delay={i * 0.1} />
              ))}
            </div>
          </FloatingCard>
        </div>
      </div>
    </div>
  );
}

// ============================================
// HERO STAT CARD
// ============================================
function HeroStatCard({ label, value, suffix, change, subtext, positive, icon, gradient, glowColor, delay }) {
  const [isHovered, setIsHovered] = useState(false);
  const [displayValue, setDisplayValue] = useState(0);
  
  // Animate number
  useEffect(() => {
    const numValue = typeof value === 'number' ? value : 0;
    if (numValue === 0) {
      setDisplayValue(value);
      return;
    }
    
    let start = 0;
    const duration = 1000;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(numValue * eased));
      
      if (progress < 1) requestAnimationFrame(animate);
    };
    
    setTimeout(() => animate(), delay * 1000);
  }, [value, delay]);

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: '24px',
        borderRadius: '20px',
        background: '#fff',
        boxShadow: isHovered ? shadows.cardHover : shadows.card,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        position: 'relative',
        overflow: 'hidden',
        animation: `slideIn 0.4s ease ${delay}s both`,
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: '-20px', right: '-20px',
        width: '120px', height: '120px',
        background: `radial-gradient(circle, ${glowColor}15 0%, transparent 70%)`,
        transition: 'all 0.3s ease',
        opacity: isHovered ? 1 : 0.5,
        transform: isHovered ? 'scale(1.2)' : 'scale(1)',
      }} />
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <span style={{ fontSize: '13px', color: colors.gray[500], fontWeight: 500 }}>{label}</span>
          <div style={{
            width: '44px', height: '44px', borderRadius: '12px',
            background: gradient,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff',
            boxShadow: `0 4px 14px ${glowColor}40`,
            transition: 'all 0.3s ease',
            transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1)',
          }}>{icon}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px' }}>
          <span style={{ 
            fontSize: '32px', fontWeight: 700, color: colors.gray[900],
            letterSpacing: '-1px',
          }}>
            {typeof value === 'number' ? displayValue : value}
          </span>
          {suffix && <span style={{ fontSize: '15px', color: colors.gray[500], fontWeight: 500 }}>{suffix}</span>}
        </div>
        {(change || subtext) && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px',
            fontSize: '13px', fontWeight: 600,
            color: positive ? colors.primary : colors.gray[500],
          }}>
            {positive && change && <Icons.ArrowUp size={14} />}
            {change || subtext}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================
// FLOATING CARD
// ============================================
function FloatingCard({ title, icon, iconGradient, children, action }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: '#fff',
        borderRadius: '20px',
        boxShadow: isHovered ? shadows.cardHover : shadows.card,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
        overflow: 'hidden',
      }}
    >
      <div style={{
        padding: '20px 24px',
        borderBottom: `1px solid ${colors.gray[100]}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '12px',
            background: iconGradient,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff',
            boxShadow: `0 4px 12px rgba(0,0,0,0.15)`,
          }}>{icon}</div>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: colors.gray[800] }}>{title}</h3>
        </div>
        {action && (
          <AnimatedButton onClick={action.onClick}>
            {action.label} <Icons.ArrowRight size={14} />
          </AnimatedButton>
        )}
      </div>
      <div style={{ padding: '20px 24px' }}>{children}</div>
    </div>
  );
}

// ============================================
// ANIMATED BUTTON
// ============================================
function AnimatedButton({ children, onClick, variant = 'ghost' }) {
  const [isHovered, setIsHovered] = useState(false);
  
  const styles = {
    ghost: {
      background: 'transparent',
      color: colors.primary,
      border: 'none',
    },
    primary: {
      background: gradients.primary,
      color: '#fff',
      border: 'none',
      boxShadow: isHovered ? shadows.glow.primary : 'none',
    },
    outline: {
      background: '#fff',
      color: colors.gray[700],
      border: `1px solid ${colors.gray[300]}`,
    },
  };
  
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        padding: variant === 'ghost' ? '8px 12px' : '12px 20px',
        borderRadius: '10px',
        fontSize: '14px', fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        transform: isHovered ? 'translateX(4px)' : 'none',
        ...styles[variant],
      }}
    >
      {children}
    </button>
  );
}

// ============================================
// INSIGHT ROW
// ============================================
function InsightRow({ insight, delay }) {
  const [isHovered, setIsHovered] = useState(false);
  
  const priorityStyles = {
    high: { 
      gradient: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
      border: '#fca5a5',
      dot: colors.error,
      glow: shadows.glow.error,
    },
    medium: { 
      gradient: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
      border: '#fcd34d',
      dot: colors.warning,
      glow: shadows.glow.warning,
    },
    low: { 
      gradient: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
      border: colors.gray[300],
      dot: colors.gray[400],
      glow: 'none',
    },
  };
  
  const s = priorityStyles[insight.priority];

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: '16px 18px',
        borderRadius: '14px',
        background: s.gradient,
        border: `1px solid ${s.border}40`,
        display: 'flex', alignItems: 'flex-start', gap: '14px',
        transition: 'all 0.2s ease',
        transform: isHovered ? 'translateX(4px)' : 'none',
        boxShadow: isHovered ? s.glow : 'none',
        cursor: 'pointer',
        animation: `slideIn 0.3s ease ${delay}s both`,
      }}
    >
      <div style={{ 
        width: '10px', height: '10px', borderRadius: '50%', 
        background: s.dot, marginTop: '5px', flexShrink: 0,
        boxShadow: `0 0 8px ${s.dot}60`,
        animation: insight.priority === 'high' ? 'pulse 2s ease-in-out infinite' : 'none',
      }} />
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontSize: '14px', fontWeight: 600, color: colors.gray[800] }}>{insight.title}</span>
          <span style={{ fontSize: '12px', color: colors.gray[500] }}>{insight.time}</span>
        </div>
        <p style={{ margin: 0, fontSize: '13px', color: colors.gray[600], lineHeight: 1.5 }}>{insight.desc}</p>
      </div>
    </div>
  );
}

// ============================================
// PADDOCK ROW
// ============================================
function PaddockRow({ paddock, delay }) {
  const [isHovered, setIsHovered] = useState(false);
  const util = Math.round((paddock.count / paddock.capacity) * 100);
  
  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '14px',
        padding: '14px 16px', borderRadius: '12px',
        background: isHovered ? colors.gray[50] : 'transparent',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        animation: `slideIn 0.3s ease ${delay}s both`,
      }}
    >
      <div style={{
        width: '12px', height: '12px', borderRadius: '50%',
        background: paddock.fence ? gradients.primary : colors.gray[300],
        boxShadow: paddock.fence ? `0 0 8px ${colors.primary}40` : 'none',
        transition: 'all 0.2s ease',
      }} />
      <span style={{ flex: 1, fontSize: '14px', fontWeight: 500, color: colors.gray[700] }}>{paddock.name}</span>
      <span style={{ 
        fontSize: '16px', fontWeight: 700, color: colors.gray[800], 
        width: '50px', textAlign: 'right',
        transition: 'all 0.2s ease',
        transform: isHovered ? 'scale(1.1)' : 'scale(1)',
      }}>{paddock.count}</span>
      <div style={{
        width: '80px', height: '8px', borderRadius: '4px',
        background: colors.gray[200],
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${util}%`,
          background: util > 80 ? gradients.warning : gradients.primary,
          borderRadius: '4px',
          transition: 'width 0.5s ease',
        }} />
      </div>
      <span style={{
        padding: '4px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 600,
        background: util > 80 ? `${colors.warning}15` : colors.gray[100],
        color: util > 80 ? colors.warning : colors.gray[600],
        minWidth: '44px', textAlign: 'center',
      }}>{util}%</span>
    </div>
  );
}

// ============================================
// WEATHER ROW
// ============================================
function WeatherRow({ day, isToday, delay }) {
  const [isHovered, setIsHovered] = useState(false);
  const icons = { sun: Icons.Sun, cloud: Icons.Cloud, rain: Icons.Rain };
  const WeatherIcon = icons[day.type];
  const iconColors = { sun: colors.warning, cloud: colors.gray[500], rain: colors.accent };

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '16px',
        padding: '14px 16px', borderRadius: '12px',
        background: isToday 
          ? 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)'
          : isHovered ? colors.gray[50] : 'transparent',
        border: isToday ? `1px solid ${colors.primary}30` : '1px solid transparent',
        boxShadow: isToday ? shadows.glow.primary : 'none',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        animation: `slideIn 0.3s ease ${delay}s both`,
      }}
    >
      <span style={{ 
        width: '50px', fontSize: '13px', fontWeight: isToday ? 700 : 500, 
        color: isToday ? colors.primary : colors.gray[700] 
      }}>{day.day}</span>
      <div style={{ 
        color: iconColors[day.type],
        transition: 'all 0.3s ease',
        transform: isHovered ? 'scale(1.2) rotate(10deg)' : 'scale(1)',
      }}>
        <WeatherIcon size={24} />
      </div>
      <span style={{ flex: 1, fontWeight: 700, fontSize: '16px', color: colors.gray[800] }}>{day.high}°</span>
      <span style={{ color: colors.gray[500], fontSize: '14px' }}>{day.low}°</span>
      {day.rain > 0 && (
        <span style={{ 
          fontSize: '13px', fontWeight: 600,
          color: day.rain > 50 ? colors.accent : colors.gray[500],
          padding: '4px 8px', borderRadius: '6px',
          background: day.rain > 50 ? `${colors.accent}15` : 'transparent',
        }}>{day.rain}%</span>
      )}
    </div>
  );
}

// ============================================
// TRANSACTION ROW
// ============================================
function TxRow({ tx, delay }) {
  const [isHovered, setIsHovered] = useState(false);
  
  const typeStyles = {
    movement: { gradient: gradients.accent, color: colors.accent },
    health: { gradient: gradients.primary, color: colors.primary },
    carbon: { gradient: gradients.purple, color: colors.purple },
  };
  const s = typeStyles[tx.type];

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '14px',
        padding: '14px 16px', borderRadius: '12px',
        background: isHovered ? colors.gray[50] : 'transparent',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        animation: `slideIn 0.3s ease ${delay}s both`,
      }}
    >
      <div style={{
        padding: '6px 12px', borderRadius: '8px',
        background: `${s.color}15`,
        fontSize: '12px', fontWeight: 600, color: s.color,
        textTransform: 'capitalize',
      }}>{tx.type}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '14px', fontWeight: 500, color: colors.gray[700] }}>{tx.desc}</div>
        <div style={{ fontSize: '11px', color: colors.gray[500], fontFamily: 'monospace' }}>{tx.hash}</div>
      </div>
      {tx.status === 'confirmed' ? (
        <div style={{ color: colors.primary, display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', fontWeight: 500 }}>
          <Icons.Check size={16} /> 
        </div>
      ) : (
        <div style={{ 
          width: '10px', height: '10px', borderRadius: '50%',
          background: colors.warning,
          animation: 'pulse 1.5s ease-in-out infinite',
          boxShadow: shadows.glow.warning,
        }} />
      )}
    </div>
  );
}

// ============================================
// MAP VIEW
// ============================================
function MapView({ selected, setSelected }) {
  return (
    <div style={{ maxWidth: '1400px' }}>
      <PageHeader title="Paddock Map" subtitle="Virtual fencing and livestock distribution">
        <Button variant="primary" icon={<Icons.Plus />}>Add Paddock</Button>
      </PageHeader>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
        {/* Map */}
        <FloatingCard noPadding>
          <div style={{ padding: '20px' }}>
            <InteractiveMap selected={selected} setSelected={setSelected} />
          </div>
        </FloatingCard>

        {/* Side Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {selected ? (
            <PaddockDetailCard paddock={selected} />
          ) : (
            <EmptyStateCard />
          )}
          <VirtualFenceCard />
        </div>
      </div>
    </div>
  );
}

// ============================================
// INTERACTIVE MAP
// ============================================
function InteractiveMap({ selected, setSelected }) {
  const [hoveredPaddock, setHoveredPaddock] = useState(null);
  
  const shapes = [
    { id: 1, path: "M380,20 L620,30 L660,140 L600,200 L450,180 L380,100 Z", cx: 520, cy: 105 },
    { id: 2, path: "M20,80 L160,70 L200,180 L160,260 L30,240 L10,160 Z", cx: 105, cy: 165 },
    { id: 3, path: "M450,260 L680,240 L700,400 L620,450 L470,430 L430,330 Z", cx: 565, cy: 345 },
    { id: 4, path: "M20,280 L180,260 L220,400 L160,460 L30,450 L10,360 Z", cx: 115, cy: 360 },
    { id: 5, path: "M250,60 L370,50 L390,160 L330,210 L230,190 L220,120 Z", cx: 305, cy: 130 },
    { id: 6, path: "M80,20 L230,10 L260,80 L220,130 L100,120 L70,60 Z", cx: 165, cy: 70 },
  ];

  return (
    <svg viewBox="0 0 800 480" style={{ width: '100%', height: '460px' }}>
      <defs>
        <pattern id="grass" patternUnits="userSpaceOnUse" width="30" height="30">
          <rect width="30" height="30" fill="#e8f5e9"/>
          <circle cx="8" cy="8" r="1.5" fill="#c8e6c9"/>
          <circle cx="22" cy="22" r="1.5" fill="#c8e6c9"/>
          <circle cx="15" cy="15" r="1" fill="#d4edda"/>
        </pattern>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <linearGradient id="waterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4"/>
        </linearGradient>
        <linearGradient id="selectedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ecfdf5"/>
          <stop offset="100%" stopColor="#d1fae5"/>
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="800" height="480" fill="url(#grass)" rx="16" />
      
      {/* Water */}
      <path d="M0 200 Q100 180, 180 220 Q260 270, 350 240 Q440 210, 500 240" 
        fill="none" stroke="url(#waterGrad)" strokeWidth="20" strokeLinecap="round" />

      {/* Paddocks */}
      {shapes.map((shape, i) => {
        const p = paddocks[i];
        const isSelected = selected?.id === p.id;
        const isHovered = hoveredPaddock === p.id;
        
        return (
          <g 
            key={p.id} 
            onClick={() => setSelected(p)} 
            onMouseEnter={() => setHoveredPaddock(p.id)}
            onMouseLeave={() => setHoveredPaddock(null)}
            style={{ cursor: 'pointer' }}
          >
            {/* Shadow */}
            <path
              d={shape.path}
              fill="rgba(0,0,0,0.05)"
              transform="translate(3, 3)"
            />
            
            {/* Main shape */}
            <path
              d={shape.path}
              fill={isSelected ? 'url(#selectedGrad)' : isHovered ? '#f0fdf4' : '#ffffff'}
              stroke={isSelected ? colors.primary : isHovered ? colors.primaryLight : colors.gray[300]}
              strokeWidth={isSelected ? 3 : isHovered ? 2 : 1.5}
              filter={isSelected ? 'url(#glow)' : 'none'}
              style={{ transition: 'all 0.2s ease' }}
            />
            
            {/* Virtual fence */}
            {p.fence && (
              <path 
                d={shape.path} 
                fill="none" 
                stroke={colors.primary} 
                strokeWidth="2.5" 
                strokeDasharray="10 5" 
                opacity="0.5" 
              />
            )}
            
            {/* Label card */}
            <g style={{ 
              transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              transformOrigin: `${shape.cx}px ${shape.cy}px`,
              transition: 'transform 0.2s ease',
            }}>
              <rect 
                x={shape.cx - 44} y={shape.cy - 26} 
                width="88" height="52" rx="10" 
                fill="#fff" 
                stroke={isSelected ? colors.primary : colors.gray[200]}
                strokeWidth={isSelected ? 2 : 1}
                style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.1))' }}
              />
              <text x={shape.cx} y={shape.cy - 6} textAnchor="middle" fontSize="12" fontWeight="600" fill={colors.gray[700]}>{p.name}</text>
              <text x={shape.cx} y={shape.cy + 14} textAnchor="middle" fontSize="18" fontWeight="700" fill={colors.primary}>{p.count}</text>
            </g>
            
            {/* Alert badge */}
            {p.alerts > 0 && (
              <g>
                <circle cx={shape.cx + 42} cy={shape.cy - 22} r="14" fill={colors.error} style={{ filter: 'drop-shadow(0 2px 4px rgba(239,68,68,0.4))' }} />
                <text x={shape.cx + 42} y={shape.cy - 18} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">{p.alerts}</text>
              </g>
            )}
          </g>
        );
      })}

      {/* Road */}
      <path d="M0 320 Q200 300, 400 340 Q600 380, 800 350" fill="none" stroke={colors.gray[300]} strokeWidth="10" strokeLinecap="round" />
      <path d="M0 320 Q200 300, 400 340 Q600 380, 800 350" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="12 8" />

      {/* Buildings */}
      <rect x="360" y="340" width="34" height="26" fill={colors.gray[500]} rx="4" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }} />
      <rect x="400" y="346" width="40" height="20" fill={colors.gray[500]} rx="4" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }} />
    </svg>
  );
}

// ============================================
// PADDOCK DETAIL CARD
// ============================================
function PaddockDetailCard({ paddock }) {
  return (
    <FloatingCard title={paddock.name} icon={<Icons.Pin />} iconGradient={gradients.primary}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
        <MiniStat label="Livestock" value={paddock.count} unit="head" />
        <MiniStat label="Area" value={paddock.area} unit="ha" />
        <MiniStat label="Capacity" value={paddock.capacity} unit="head" />
        <MiniStat label="Utilization" value={Math.round((paddock.count / paddock.capacity) * 100)} unit="%" />
      </div>
      
      <AnimatedProgress label="Pasture Quality" value={paddock.grass} color={colors.primary} />
      <AnimatedProgress label="Water Level" value={paddock.water} color={colors.accent} />

      <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
        <Button variant="primary" style={{ flex: 1 }}>View Animals</Button>
        <Button variant="outline" style={{ flex: 1 }}>Move Stock</Button>
      </div>
    </FloatingCard>
  );
}

// ============================================
// EMPTY STATE CARD
// ============================================
function EmptyStateCard() {
  return (
    <FloatingCard>
      <div style={{ textAlign: 'center', padding: '40px 20px' }}>
        <div style={{ 
          width: '64px', height: '64px', borderRadius: '16px', 
          background: gradients.primarySoft,
          display: 'flex', alignItems: 'center', justifyContent: 'center', 
          margin: '0 auto 16px', color: colors.primary,
          animation: 'float 3s ease-in-out infinite',
        }}>
          <Icons.Pin size={28} />
        </div>
        <div style={{ fontSize: '16px', fontWeight: 600, color: colors.gray[700] }}>Select a paddock</div>
        <div style={{ fontSize: '14px', color: colors.gray[500], marginTop: '6px' }}>Click on the map to view details</div>
      </div>
    </FloatingCard>
  );
}

// ============================================
// VIRTUAL FENCE CARD
// ============================================
function VirtualFenceCard() {
  return (
    <FloatingCard title="Virtual Fence Status" icon={<Icons.Signal />} iconGradient={gradients.accent}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {paddocks.map((p, i) => (
          <div key={p.id} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 14px', borderRadius: '10px',
            background: colors.gray[50],
            animation: `slideIn 0.3s ease ${i * 0.05}s both`,
          }}>
            <span style={{ fontSize: '14px', fontWeight: 500, color: colors.gray[700] }}>{p.name}</span>
            <AnimatedToggle checked={p.fence} />
          </div>
        ))}
      </div>
    </FloatingCard>
  );
}

// ============================================
// ANIMATED TOGGLE
// ============================================
function AnimatedToggle({ checked }) {
  return (
    <div style={{
      width: '48px', height: '26px', borderRadius: '13px', padding: '3px',
      background: checked ? gradients.primary : colors.gray[200],
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: checked ? shadows.glow.primary : 'none',
    }}>
      <div style={{
        width: '20px', height: '20px', borderRadius: '50%',
        background: '#fff',
        transform: checked ? 'translateX(22px)' : 'translateX(0)',
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
      }} />
    </div>
  );
}

// ============================================
// ANIMATED PROGRESS
// ============================================
function AnimatedProgress({ label, value, color }) {
  const [width, setWidth] = useState(0);
  
  useEffect(() => {
    setTimeout(() => setWidth(value), 100);
  }, [value]);
  
  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ fontSize: '13px', color: colors.gray[600] }}>{label}</span>
        <span style={{ fontSize: '13px', fontWeight: 600, color: colors.gray[800] }}>{value}%</span>
      </div>
      <div style={{ height: '10px', borderRadius: '5px', background: colors.gray[100], overflow: 'hidden' }}>
        <div style={{ 
          height: '100%', 
          width: `${width}%`, 
          background: `linear-gradient(90deg, ${color} 0%, ${color}cc 100%)`,
          borderRadius: '5px', 
          transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: `0 0 10px ${color}40`,
        }} />
      </div>
    </div>
  );
}

// ============================================
// MINI STAT
// ============================================
function MiniStat({ label, value, unit }) {
  return (
    <div style={{
      padding: '16px', borderRadius: '12px',
      background: gradients.primarySoft,
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '22px', fontWeight: 700, color: colors.gray[900] }}>{value}</div>
      <div style={{ fontSize: '12px', color: colors.gray[500], marginTop: '4px' }}>{unit || label}</div>
    </div>
  );
}

// ============================================
// LIVESTOCK PAGE
// ============================================
function Livestock() {
  return (
    <div style={{ maxWidth: '1400px' }}>
      <PageHeader title="Livestock Management" subtitle="AI-powered health monitoring and predictions">
        <div style={{ display: 'flex', gap: '12px' }}>
          <Button variant="outline" icon={<Icons.Clipboard />}>Export</Button>
          <Button variant="primary" icon={<Icons.Plus />}>Add Animal</Button>
        </div>
      </PageHeader>

      {/* Health Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <HealthCard value="92" label="AI Health Score" desc="Excellent" gradient={gradients.primary} delay={0} />
        <HealthCard value="542" label="Low Risk" desc="Healthy animals" gradient={gradients.primary} delay={0.1} />
        <HealthCard value="4" label="Medium Risk" desc="Monitoring" gradient={gradients.warning} delay={0.2} />
        <HealthCard value="1" label="High Risk" desc="Treatment needed" gradient={gradients.warning} delay={0.3} />
      </div>

      {/* Table */}
      <FloatingCard>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.gray[200]}` }}>
              {['Animal', 'Breed', 'Paddock', 'Weight', 'AI Predicted', 'Health Score', 'Status'].map((h) => (
                <th key={h} style={{
                  textAlign: 'left', padding: '14px 16px',
                  fontSize: '12px', fontWeight: 600, color: colors.gray[500],
                  textTransform: 'uppercase', letterSpacing: '0.5px',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {animals.map((a, i) => (
              <AnimatedTableRow key={a.id} animal={a} delay={i * 0.05} />
            ))}
          </tbody>
        </table>
      </FloatingCard>
    </div>
  );
}

// ============================================
// HEALTH CARD
// ============================================
function HealthCard({ value, label, desc, gradient, delay }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: '24px',
        borderRadius: '16px',
        background: gradient,
        color: '#fff',
        boxShadow: isHovered ? shadows.float : shadows.lg,
        transition: 'all 0.3s ease',
        transform: isHovered ? 'translateY(-4px)' : 'none',
        animation: `slideIn 0.4s ease ${delay}s both`,
      }}
    >
      <div style={{ fontSize: '36px', fontWeight: 700, marginBottom: '4px' }}>{value}</div>
      <div style={{ fontSize: '15px', fontWeight: 600, opacity: 0.95 }}>{label}</div>
      {desc && <div style={{ fontSize: '13px', opacity: 0.8, marginTop: '4px' }}>{desc}</div>}
    </div>
  );
}

// ============================================
// ANIMATED TABLE ROW
// ============================================
function AnimatedTableRow({ animal, delay }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <tr 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ 
        borderBottom: `1px solid ${colors.gray[100]}`,
        background: isHovered ? colors.gray[50] : 'transparent',
        transition: 'all 0.2s ease',
        animation: `slideIn 0.3s ease ${delay}s both`,
      }}
    >
      <td style={{ padding: '16px' }}>
        <div style={{ fontWeight: 600, color: colors.gray[900] }}>{animal.tag}</div>
      </td>
      <td style={{ padding: '16px', color: colors.gray[600] }}>{animal.breed}</td>
      <td style={{ padding: '16px', color: colors.gray[600] }}>{animal.paddock}</td>
      <td style={{ padding: '16px' }}>
        <span style={{ fontWeight: 600 }}>{animal.weight}</span>
        <span style={{ color: colors.gray[500] }}> kg</span>
      </td>
      <td style={{ padding: '16px' }}>
        <span style={{ color: colors.primary, fontWeight: 600 }}>{animal.predicted} kg</span>
        <span style={{ color: colors.gray[500], fontSize: '12px', marginLeft: '4px' }}>in {animal.days}d</span>
      </td>
      <td style={{ padding: '16px' }}>
        <ScoreBadge score={animal.score} risk={animal.risk} />
      </td>
      <td style={{ padding: '16px' }}>
        <StatusPill status={animal.status} />
      </td>
    </tr>
  );
}

// ============================================
// SCORE BADGE
// ============================================
function ScoreBadge({ score, risk }) {
  const riskStyles = {
    low: { gradient: gradients.primary, color: colors.primary },
    medium: { gradient: gradients.warning, color: colors.warning },
    high: { gradient: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)', color: colors.error },
  };
  const s = riskStyles[risk];
  
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '8px',
      padding: '8px 14px', borderRadius: '10px',
      background: `${s.color}15`,
    }}>
      <Icons.Activity size={16} />
      <span style={{ fontWeight: 700, color: s.color }}>{score}</span>
    </div>
  );
}

// ============================================
// STATUS PILL
// ============================================
function StatusPill({ status }) {
  const styles = {
    Healthy: { bg: `${colors.primary}15`, color: colors.primary },
    Pregnant: { bg: '#fce7f3', color: '#db2777' },
    Treatment: { bg: `${colors.error}15`, color: colors.error },
  };
  const s = styles[status] || styles.Healthy;
  
  return (
    <span style={{ 
      padding: '6px 14px', borderRadius: '10px', 
      background: s.bg, fontSize: '13px', fontWeight: 600, color: s.color,
    }}>{status}</span>
  );
}

// ============================================
// MARKET PAGE
// ============================================
function Market() {
  return (
    <div style={{ maxWidth: '1400px' }}>
      <PageHeader title="Marketplace" subtitle="Buy, sell, and source premium genetics" />

      {/* AI Banner */}
      <div style={{
        padding: '24px',
        borderRadius: '20px',
        background: gradients.primarySoft,
        border: `1px solid ${colors.primaryLight}30`,
        marginBottom: '24px',
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        boxShadow: shadows.glow.primary,
      }}>
        <div style={{
          width: '56px', height: '56px', borderRadius: '16px',
          background: gradients.primary,
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          boxShadow: shadows.glow.primary,
          animation: 'float 3s ease-in-out infinite',
        }}>
          <Icons.Sparkle size={28} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '16px', fontWeight: 600, color: colors.gray[800], marginBottom: '6px' }}>AI Genetics Recommendation</div>
          <div style={{ fontSize: '14px', color: colors.gray[600], lineHeight: 1.5 }}>
            Based on your herd composition (52% Angus), we recommend bulls with high EMA (+7.0) and moderate birth weight for optimal progeny outcomes.
          </div>
        </div>
        <Button variant="primary">View Bulls</Button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <MiniStatCard label="Avg Steer Price" value="$1,847" change="+3.2%" positive />
        <MiniStatCard label="Avg Heifer Price" value="$1,623" change="-1.1%" />
        <MiniStatCard label="Active Listings" value="156" />
        <MiniStatCard label="Auctions This Week" value="8" />
      </div>

      <FloatingCard title="Featured Bulls" icon={<Icons.Target />} iconGradient={gradients.warning}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {[
            { name: 'Millah Murrah Donatello K102', stud: 'Millah Murrah', breed: 'Angus', price: 32000, index: 158 },
            { name: 'Texas Iceman T510', stud: 'Texas Angus', breed: 'Angus', price: 28000, index: 152 },
            { name: 'Wilaura Dozer D150', stud: 'Wilaura Poll', breed: 'Hereford', price: 22000, index: 142 },
          ].map((bull, i) => (
            <BullCard key={i} bull={bull} delay={i * 0.1} />
          ))}
        </div>
      </FloatingCard>
    </div>
  );
}

// ============================================
// BULL CARD
// ============================================
function BullCard({ bull, delay }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: '24px',
        borderRadius: '16px',
        background: isHovered ? gradients.primarySoft : colors.gray[50],
        border: `1px solid ${isHovered ? colors.primary : colors.gray[200]}`,
        transition: 'all 0.3s ease',
        transform: isHovered ? 'translateY(-4px)' : 'none',
        boxShadow: isHovered ? shadows.lg : 'none',
        animation: `slideIn 0.4s ease ${delay}s both`,
      }}
    >
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '15px', fontWeight: 600, color: colors.gray[800], marginBottom: '4px' }}>{bull.name}</div>
        <div style={{ fontSize: '13px', color: colors.gray[500] }}>{bull.stud} • {bull.breed}</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ fontSize: '24px', fontWeight: 700, color: colors.primary }}>${bull.price.toLocaleString()}</div>
        <GlowBadge color={colors.purple}>Index: {bull.index}</GlowBadge>
      </div>
      <Button variant="outline" style={{ width: '100%' }}>View Profile</Button>
    </div>
  );
}

// ============================================
// MINI STAT CARD
// ============================================
function MiniStatCard({ label, value, change, positive, icon }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: '20px',
        borderRadius: '14px',
        background: '#fff',
        border: `1px solid ${colors.gray[200]}`,
        boxShadow: isHovered ? shadows.lg : shadows.sm,
        transition: 'all 0.2s ease',
        transform: isHovered ? 'translateY(-2px)' : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        {icon && <span style={{ color: colors.gray[400] }}>{icon}</span>}
        <span style={{ fontSize: '12px', color: colors.gray[500] }}>{label}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
        <span style={{ fontSize: '22px', fontWeight: 700, color: colors.gray[900] }}>{value}</span>
        {change && (
          <span style={{ 
            fontSize: '13px', fontWeight: 600, 
            color: positive ? colors.primary : positive === false ? colors.error : colors.gray[500],
            display: 'flex', alignItems: 'center', gap: '2px',
          }}>
            {positive && <Icons.ArrowUp size={12} />}
            {positive === false && <Icons.ArrowDown size={12} />}
            {change}
          </span>
        )}
      </div>
    </div>
  );
}

// ============================================
// BLOCKCHAIN PAGE
// ============================================
function Blockchain() {
  return (
    <div style={{ maxWidth: '1400px' }}>
      <PageHeader title="Blockchain Ledger" subtitle="Immutable traceability and provenance" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <MiniStatCard label="On-Chain Records" value="2,847" icon={<Icons.Chain />} />
        <MiniStatCard label="Verified Movements" value="156" icon={<Icons.Truck />} />
        <MiniStatCard label="Health Records" value="1,423" icon={<Icons.Activity />} />
        <MiniStatCard label="Carbon Credits" value="125 tCO2e" icon={<Icons.Leaf />} />
      </div>

      <FloatingCard title="Transaction History" icon={<Icons.Chain />} iconGradient={gradients.purple}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${colors.gray[200]}` }}>
              {['Transaction', 'Type', 'Description', 'Hash', 'Status', 'Time'].map((h) => (
                <th key={h} style={{
                  textAlign: 'left', padding: '14px 16px',
                  fontSize: '12px', fontWeight: 600, color: colors.gray[500],
                  textTransform: 'uppercase', letterSpacing: '0.5px',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, i) => (
              <tr key={tx.id} style={{ 
                borderBottom: `1px solid ${colors.gray[100]}`,
                animation: `slideIn 0.3s ease ${i * 0.1}s both`,
              }}>
                <td style={{ padding: '16px', fontFamily: 'monospace', fontSize: '13px', color: colors.gray[600] }}>{tx.id}</td>
                <td style={{ padding: '16px' }}>
                  <GlowBadge color={tx.type === 'movement' ? colors.accent : tx.type === 'health' ? colors.primary : colors.purple}>
                    {tx.type}
                  </GlowBadge>
                </td>
                <td style={{ padding: '16px', color: colors.gray[700] }}>{tx.desc}</td>
                <td style={{ padding: '16px', fontFamily: 'monospace', fontSize: '12px', color: colors.gray[500] }}>{tx.hash}</td>
                <td style={{ padding: '16px' }}>
                  {tx.status === 'confirmed' ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: colors.primary, fontSize: '13px', fontWeight: 500 }}>
                      <Icons.Check size={16} /> Confirmed
                    </div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: colors.warning, fontSize: '13px', fontWeight: 500 }}>
                      <div style={{ 
                        width: '8px', height: '8px', borderRadius: '50%', background: colors.warning,
                        animation: 'pulse 1.5s ease-in-out infinite',
                      }} />
                      Pending
                    </div>
                  )}
                </td>
                <td style={{ padding: '16px', color: colors.gray[500], fontSize: '13px' }}>{tx.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </FloatingCard>
    </div>
  );
}

// ============================================
// CARBON PAGE
// ============================================
function Carbon() {
  const breakdown = [
    { label: 'Enteric Fermentation', value: 791, pct: 88.2, color: colors.error },
    { label: 'Feed Production', value: 67.5, pct: 7.5, color: colors.warning },
    { label: 'Manure Management', value: 23, pct: 2.6, color: colors.primary },
    { label: 'Energy Use', value: 15.1, pct: 1.7, color: colors.accent },
  ];

  return (
    <div style={{ maxWidth: '1400px' }}>
      <PageHeader title="Carbon Management" subtitle="Track, reduce, and monetize your footprint" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <HeroStatCard label="Total Emissions" value={896.6} suffix=" tCO2e" change="-3.2%" positive icon={<Icons.Leaf />} gradient={gradients.primary} glowColor={colors.primary} delay={0} />
        <HeroStatCard label="Per Head" value={1.64} suffix=" tCO2e" subtext="Top 25% benchmark" icon={<Icons.Target />} gradient={gradients.accent} glowColor={colors.accent} delay={0.1} />
        <HeroStatCard label="Credits Available" value={125} suffix=" tCO2e" icon={<Icons.Shield />} gradient={gradients.purple} glowColor={colors.purple} delay={0.2} />
        <HeroStatCard label="Credit Value" value="$4,375" change="+$875" positive icon={<Icons.Dollar />} gradient={gradients.warning} glowColor={colors.warning} delay={0.3} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <FloatingCard title="Emissions Breakdown" icon={<Icons.Activity />} iconGradient={gradients.warning}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {breakdown.map((item, i) => (
              <div key={item.label} style={{ animation: `slideIn 0.3s ease ${i * 0.1}s both` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '14px', color: colors.gray[700] }}>{item.label}</span>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>{item.value} tCO2e ({item.pct}%)</span>
                </div>
                <AnimatedProgress label="" value={item.pct} color={item.color} />
              </div>
            ))}
          </div>
        </FloatingCard>

        <FloatingCard title="Carbon Trading" icon={<Icons.Dollar />} iconGradient={gradients.primary}>
          <div style={{
            padding: '28px',
            borderRadius: '16px',
            background: gradients.primarySoft,
            marginBottom: '24px',
            boxShadow: shadows.glow.primary,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ color: colors.gray[600], fontSize: '15px' }}>Available Credits</span>
              <span style={{ fontSize: '28px', fontWeight: 700, color: colors.primary }}>125 tCO2e</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: colors.gray[500], fontSize: '14px' }}>Market Rate: $35/tonne</span>
              <span style={{ color: colors.primary, fontWeight: 600, fontSize: '18px' }}>≈ $4,375</span>
            </div>
          </div>
          <Button variant="primary" style={{ width: '100%' }}>List Credits for Sale</Button>
        </FloatingCard>
      </div>
    </div>
  );
}

// ============================================
// AI INSIGHTS PAGE WITH CHAT INTERFACE
// ============================================
function AIInsights() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: "G'day! I'm your StockTrace AI assistant. I can help you analyze your livestock data, generate reports, and provide insights about your operation. You can ask me questions or upload files for analysis.",
      time: 'Just now',
    },
    {
      id: 2,
      role: 'assistant',
      type: 'insights',
      content: "Here are today's priority insights based on your farm data:",
      insights: [
        { priority: 'high', title: 'Weather Alert', desc: 'Heavy rain Wed-Thu. Consider moving 98 head from Creek Flats.' },
        { priority: 'medium', title: 'Sale Opportunity', desc: 'Market shows 8% higher returns selling 25 steers within 14 days.' },
        { priority: 'medium', title: 'Vaccination Due', desc: '45 head approaching 7-in-1 booster schedule.' },
      ],
      time: 'Just now',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = React.useRef(null);
  const messagesEndRef = React.useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim() && uploadedFiles.length === 0) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputValue,
      files: uploadedFiles.length > 0 ? [...uploadedFiles] : null,
      time: 'Just now',
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setUploadedFiles([]);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = getAIResponse(inputValue, uploadedFiles);
      setMessages(prev => [...prev, ...responses]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (query, files) => {
    const q = query.toLowerCase();
    
    if (files && files.length > 0) {
      return [{
        id: Date.now(),
        role: 'assistant',
        type: 'analysis',
        content: `I've analyzed the uploaded file${files.length > 1 ? 's' : ''}. Here's what I found:`,
        analysis: {
          title: 'File Analysis Report',
          items: [
            { label: 'Records Processed', value: '2,847', change: '+12%' },
            { label: 'Data Quality Score', value: '94%', status: 'good' },
            { label: 'Anomalies Detected', value: '3', status: 'warning' },
            { label: 'Recommendations', value: '5', status: 'info' },
          ],
          summary: 'The uploaded data shows healthy livestock performance metrics. I identified 3 potential anomalies in weight gain patterns for animals in the Homestead paddock that may warrant investigation. Overall data quality is excellent with 94% completeness.',
          actions: ['View detailed anomaly report', 'Export cleaned data', 'Generate trend analysis'],
        },
        time: 'Just now',
      }];
    }

    if (q.includes('report') || q.includes('summary')) {
      return [{
        id: Date.now(),
        role: 'assistant',
        type: 'report',
        content: "Here's your livestock performance report:",
        report: {
          title: 'Weekly Performance Summary',
          period: 'Nov 25 - Dec 2, 2024',
          sections: [
            {
              title: 'Herd Overview',
              stats: [
                { label: 'Total Head', value: '547', change: '+12' },
                { label: 'Avg Weight', value: '524 kg', change: '+8 kg' },
                { label: 'Health Score', value: '92/100', change: '+2' },
              ],
            },
            {
              title: 'Financial Metrics',
              stats: [
                { label: 'Est. Value', value: '$892,400', change: '+5.4%' },
                { label: 'Feed Cost', value: '$12,340', change: '-3.2%' },
                { label: 'Carbon Credits', value: '$4,375', change: '+$875' },
              ],
            },
          ],
          insights: [
            'Weight gain is 12% above seasonal average',
            'Feed conversion ratio improved by 8%',
            'Carbon intensity decreased to 1.64 tCO2e/head',
          ],
        },
        time: 'Just now',
      }];
    }

    if (q.includes('weight') || q.includes('growth')) {
      return [{
        id: Date.now(),
        role: 'assistant',
        type: 'chart',
        content: "Here's the weight gain analysis for your herd:",
        chartData: {
          title: 'Average Daily Weight Gain',
          subtitle: 'Last 30 days by paddock',
          data: [
            { name: 'North Ridge', value: 1.8, target: 1.5 },
            { name: 'Creek Flats', value: 1.6, target: 1.5 },
            { name: 'South Hill', value: 1.9, target: 1.5 },
            { name: 'Homestead', value: 1.2, target: 1.5 },
            { name: 'Eastern Block', value: 1.7, target: 1.5 },
          ],
          insight: 'Homestead paddock is underperforming. AI analysis suggests potential feed quality issues or overcrowding stress.',
        },
        time: 'Just now',
      }];
    }

    if (q.includes('sell') || q.includes('market') || q.includes('price')) {
      return [{
        id: Date.now(),
        role: 'assistant',
        content: "Based on current market conditions and your herd data, here's my recommendation:",
        time: 'Just now',
      }, {
        id: Date.now() + 1,
        role: 'assistant',
        type: 'recommendation',
        recommendation: {
          action: 'Sell 25 steers within 14 days',
          confidence: 87,
          reasoning: [
            'Current steer prices are 8% above 3-month average',
            'Your 25 heaviest steers have reached optimal market weight (580-620kg)',
            'Weather forecast shows potential feed shortage in 3 weeks',
            'Historical data suggests prices typically drop 5-7% in late December',
          ],
          impact: {
            revenue: '$46,750',
            perHead: '$1,870',
            vsWaiting: '+$3,400',
          },
        },
        time: 'Just now',
      }];
    }

    // Default response
    return [{
      id: Date.now(),
      role: 'assistant',
      content: "I can help you with that! Here are some things I can analyze for you:\n\n• **Livestock Reports** - Generate performance summaries, health reports, or financial analyses\n• **Weight & Growth Analysis** - Track weight gain trends and predict future weights\n• **Market Timing** - Get AI recommendations on optimal selling times\n• **File Analysis** - Upload CSV, Excel, or PDF files for data analysis\n• **Paddock Optimization** - Get recommendations for stocking rates and rotations\n\nWhat would you like to explore?",
      time: 'Just now',
    }];
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const newFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: formatFileSize(file.size),
      type: file.type,
    }));
    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    const newFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: formatFileSize(file.size),
      type: file.type,
    }));
    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const removeFile = (id) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  };

  const suggestedQuestions = [
    'Generate a weekly report',
    'Analyze weight gain trends',
    'When should I sell?',
    'Show paddock performance',
  ];

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: 'calc(100vh - 144px)',
      maxWidth: '1000px',
      margin: '0 auto',
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '16px',
        marginBottom: '20px',
        paddingBottom: '20px',
        borderBottom: `1px solid ${colors.gray[200]}`,
      }}>
        <div style={{
          width: '52px', height: '52px', borderRadius: '16px',
          background: gradients.warning,
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          boxShadow: shadows.glow.warning,
        }}>
          <Icons.Sparkle size={26} />
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: colors.gray[900] }}>AI Assistant</h2>
          <p style={{ margin: '4px 0 0', color: colors.gray[500], fontSize: '14px' }}>
            Ask questions, upload files, and get intelligent insights
          </p>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
          <Button variant="outline" icon={<Icons.Clipboard size={16} />}>Export Chat</Button>
          <Button variant="outline" icon={<Icons.Plus size={16} />}>New Chat</Button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        style={{ 
          flex: 1, 
          overflowY: 'auto', 
          paddingRight: '8px',
          marginRight: '-8px',
        }}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        {/* Drop overlay */}
        {dragOver && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5, 150, 105, 0.1)',
            border: `3px dashed ${colors.primary}`,
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            backdropFilter: 'blur(4px)',
          }}>
            <div style={{ textAlign: 'center' }}>
              <Icons.Upload size={48} />
              <div style={{ fontSize: '18px', fontWeight: 600, marginTop: '12px', color: colors.primary }}>
                Drop files to analyze
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {messages.map((msg, i) => (
            <ChatMessage key={msg.id} message={msg} delay={i * 0.05} />
          ))}
          
          {isTyping && (
            <div style={{ display: 'flex', gap: '14px', animation: 'slideIn 0.3s ease' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '12px',
                background: gradients.warning,
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
                flexShrink: 0,
              }}>
                <Icons.Sparkle size={18} />
              </div>
              <div style={{
                padding: '16px 20px',
                borderRadius: '16px',
                background: '#fff',
                boxShadow: shadows.card,
              }}>
                <TypingIndicator />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Suggested Questions */}
      {messages.length <= 2 && (
        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          flexWrap: 'wrap',
          padding: '16px 0',
        }}>
          {suggestedQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => setInputValue(q)}
              style={{
                padding: '10px 16px',
                borderRadius: '12px',
                background: colors.gray[50],
                border: `1px solid ${colors.gray[200]}`,
                color: colors.gray[700],
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                animation: `slideIn 0.3s ease ${i * 0.05}s both`,
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#ecfdf5';
                e.currentTarget.style.borderColor = colors.primary;
                e.currentTarget.style.color = colors.primary;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = colors.gray[50];
                e.currentTarget.style.borderColor = colors.gray[200];
                e.currentTarget.style.color = colors.gray[700];
              }}
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Uploaded Files Preview */}
      {uploadedFiles.length > 0 && (
        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          flexWrap: 'wrap',
          padding: '12px 0',
        }}>
          {uploadedFiles.map((file) => (
            <div
              key={file.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 14px',
                borderRadius: '10px',
                background: colors.gray[50],
                border: `1px solid ${colors.gray[200]}`,
              }}
            >
              <Icons.File size={18} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: colors.gray[700] }}>{file.name}</div>
                <div style={{ fontSize: '11px', color: colors.gray[500] }}>{file.size}</div>
              </div>
              <button
                onClick={() => removeFile(file.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: colors.gray[400],
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icons.X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Input Area */}
      <div style={{
        display: 'flex',
        gap: '12px',
        padding: '20px',
        background: '#fff',
        borderRadius: '20px',
        boxShadow: shadows.lg,
        marginTop: '16px',
      }}>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          style={{ display: 'none' }}
          multiple
          accept=".csv,.xlsx,.xls,.pdf,.json"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          style={{
            width: '48px', height: '48px', borderRadius: '14px',
            background: colors.gray[50],
            border: `1px solid ${colors.gray[200]}`,
            color: colors.gray[600],
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s ease',
            flexShrink: 0,
          }}
          title="Upload files for analysis"
        >
          <Icons.Upload size={20} />
        </button>
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '0 16px',
          borderRadius: '14px',
          background: colors.gray[50],
          border: `1px solid ${colors.gray[200]}`,
        }}>
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about your livestock, request reports, or upload files..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '15px',
              color: colors.gray[800],
              padding: '14px 0',
            }}
          />
        </div>
        <button
          onClick={handleSend}
          disabled={!inputValue.trim() && uploadedFiles.length === 0}
          style={{
            width: '48px', height: '48px', borderRadius: '14px',
            background: inputValue.trim() || uploadedFiles.length > 0 ? gradients.primary : colors.gray[200],
            border: 'none',
            color: '#fff',
            cursor: inputValue.trim() || uploadedFiles.length > 0 ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s ease',
            boxShadow: inputValue.trim() || uploadedFiles.length > 0 ? shadows.glow.primary : 'none',
            flexShrink: 0,
          }}
        >
          <Icons.Send size={20} />
        </button>
      </div>
    </div>
  );
}

// ============================================
// CHAT MESSAGE
// ============================================
function ChatMessage({ message, delay }) {
  const isUser = message.role === 'user';

  return (
    <div style={{
      display: 'flex',
      gap: '14px',
      flexDirection: isUser ? 'row-reverse' : 'row',
      animation: `slideIn 0.3s ease ${delay}s both`,
    }}>
      {/* Avatar */}
      <div style={{
        width: '36px', height: '36px', borderRadius: '12px',
        background: isUser ? gradients.accent : gradients.warning,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontSize: '14px', fontWeight: 600,
        flexShrink: 0,
      }}>
        {isUser ? 'TW' : <Icons.Sparkle size={18} />}
      </div>

      {/* Content */}
      <div style={{
        maxWidth: '75%',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}>
        {/* Files */}
        {message.files && message.files.length > 0 && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {message.files.map((file) => (
              <div key={file.id} style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '12px 16px', borderRadius: '12px',
                background: isUser ? 'rgba(255,255,255,0.2)' : colors.gray[50],
                border: `1px solid ${isUser ? 'rgba(255,255,255,0.3)' : colors.gray[200]}`,
              }}>
                <Icons.File size={18} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 500 }}>{file.name}</div>
                  <div style={{ fontSize: '11px', opacity: 0.7 }}>{file.size}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Text */}
        {message.content && (
          <div style={{
            padding: '16px 20px',
            borderRadius: '16px',
            background: isUser ? gradients.accent : '#fff',
            color: isUser ? '#fff' : colors.gray[800],
            boxShadow: shadows.card,
            fontSize: '14px',
            lineHeight: 1.6,
            whiteSpace: 'pre-wrap',
          }}>
            {message.content.split('**').map((part, i) => 
              i % 2 === 1 ? <strong key={i}>{part}</strong> : part
            )}
          </div>
        )}

        {/* Insights */}
        {message.type === 'insights' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {message.insights.map((insight, i) => (
              <MiniInsightCard key={i} insight={insight} delay={i * 0.1} />
            ))}
          </div>
        )}

        {/* Analysis Report */}
        {message.type === 'analysis' && message.analysis && (
          <AnalysisCard analysis={message.analysis} />
        )}

        {/* Report */}
        {message.type === 'report' && message.report && (
          <ReportCard report={message.report} />
        )}

        {/* Chart */}
        {message.type === 'chart' && message.chartData && (
          <ChartCard data={message.chartData} />
        )}

        {/* Recommendation */}
        {message.type === 'recommendation' && message.recommendation && (
          <RecommendationCard rec={message.recommendation} />
        )}
      </div>
    </div>
  );
}

// ============================================
// MINI INSIGHT CARD
// ============================================
function MiniInsightCard({ insight, delay }) {
  const [isHovered, setIsHovered] = useState(false);
  
  const priorityStyles = {
    high: { bg: '#fef2f2', border: '#fca5a5', dot: colors.error },
    medium: { bg: '#fffbeb', border: '#fcd34d', dot: colors.warning },
    low: { bg: colors.gray[50], border: colors.gray[300], dot: colors.gray[400] },
  };
  const s = priorityStyles[insight.priority];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: '14px 16px',
        borderRadius: '12px',
        background: s.bg,
        border: `1px solid ${s.border}50`,
        display: 'flex', alignItems: 'flex-start', gap: '12px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        transform: isHovered ? 'translateX(4px)' : 'none',
        boxShadow: isHovered ? shadows.md : 'none',
      }}
    >
      <div style={{
        width: '8px', height: '8px', borderRadius: '50%',
        background: s.dot, marginTop: '6px', flexShrink: 0,
        boxShadow: `0 0 8px ${s.dot}60`,
      }} />
      <div>
        <div style={{ fontSize: '14px', fontWeight: 600, color: colors.gray[800], marginBottom: '4px' }}>{insight.title}</div>
        <div style={{ fontSize: '13px', color: colors.gray[600], lineHeight: 1.4 }}>{insight.desc}</div>
      </div>
      <Icons.ArrowRight size={16} style={{ marginLeft: 'auto', color: colors.gray[400], flexShrink: 0 }} />
    </div>
  );
}

// ============================================
// ANALYSIS CARD
// ============================================
function AnalysisCard({ analysis }) {
  return (
    <div style={{
      padding: '20px',
      borderRadius: '16px',
      background: '#fff',
      boxShadow: shadows.card,
      border: `1px solid ${colors.gray[200]}`,
    }}>
      <div style={{ fontSize: '16px', fontWeight: 600, color: colors.gray[800], marginBottom: '16px' }}>
        {analysis.title}
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '16px' }}>
        {analysis.items.map((item, i) => (
          <div key={i} style={{
            padding: '14px',
            borderRadius: '12px',
            background: item.status === 'warning' ? '#fffbeb' : item.status === 'good' ? '#ecfdf5' : colors.gray[50],
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '20px', fontWeight: 700, color: colors.gray[900] }}>{item.value}</div>
            <div style={{ fontSize: '12px', color: colors.gray[500], marginTop: '4px' }}>{item.label}</div>
          </div>
        ))}
      </div>

      <div style={{
        padding: '14px',
        borderRadius: '10px',
        background: colors.gray[50],
        fontSize: '14px',
        color: colors.gray[700],
        lineHeight: 1.6,
        marginBottom: '16px',
      }}>
        {analysis.summary}
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {analysis.actions.map((action, i) => (
          <button key={i} style={{
            padding: '8px 14px',
            borderRadius: '8px',
            background: i === 0 ? gradients.primary : '#fff',
            color: i === 0 ? '#fff' : colors.gray[700],
            border: i === 0 ? 'none' : `1px solid ${colors.gray[300]}`,
            fontSize: '13px',
            fontWeight: 500,
            cursor: 'pointer',
          }}>
            {action}
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================
// REPORT CARD
// ============================================
function ReportCard({ report }) {
  return (
    <div style={{
      padding: '24px',
      borderRadius: '16px',
      background: '#fff',
      boxShadow: shadows.card,
      border: `1px solid ${colors.gray[200]}`,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div>
          <div style={{ fontSize: '18px', fontWeight: 700, color: colors.gray[900] }}>{report.title}</div>
          <div style={{ fontSize: '13px', color: colors.gray[500], marginTop: '4px' }}>{report.period}</div>
        </div>
        <button style={{
          padding: '8px 14px',
          borderRadius: '8px',
          background: colors.gray[50],
          border: `1px solid ${colors.gray[200]}`,
          fontSize: '13px',
          fontWeight: 500,
          color: colors.gray[700],
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: '6px',
        }}>
          <Icons.Clipboard size={14} /> Export
        </button>
      </div>

      {report.sections.map((section, i) => (
        <div key={i} style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '14px', fontWeight: 600, color: colors.gray[700], marginBottom: '12px' }}>
            {section.title}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            {section.stats.map((stat, j) => (
              <div key={j} style={{
                padding: '16px',
                borderRadius: '12px',
                background: colors.gray[50],
              }}>
                <div style={{ fontSize: '22px', fontWeight: 700, color: colors.gray[900] }}>{stat.value}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                  <span style={{ fontSize: '12px', color: colors.gray[500] }}>{stat.label}</span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: colors.primary }}>{stat.change}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div style={{
        padding: '16px',
        borderRadius: '12px',
        background: '#ecfdf5',
        border: `1px solid ${colors.primary}30`,
      }}>
        <div style={{ fontSize: '13px', fontWeight: 600, color: colors.primary, marginBottom: '10px' }}>
          Key Insights
        </div>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          {report.insights.map((insight, i) => (
            <li key={i} style={{ fontSize: '13px', color: colors.gray[700], marginBottom: '6px', lineHeight: 1.5 }}>
              {insight}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ============================================
// CHART CARD
// ============================================
function ChartCard({ data }) {
  const maxValue = Math.max(...data.data.map(d => d.value));
  
  return (
    <div style={{
      padding: '24px',
      borderRadius: '16px',
      background: '#fff',
      boxShadow: shadows.card,
      border: `1px solid ${colors.gray[200]}`,
    }}>
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '16px', fontWeight: 600, color: colors.gray[800] }}>{data.title}</div>
        <div style={{ fontSize: '13px', color: colors.gray[500], marginTop: '4px' }}>{data.subtitle}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
        {data.data.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '100px', fontSize: '13px', color: colors.gray[700], fontWeight: 500 }}>
              {item.name}
            </div>
            <div style={{ flex: 1, height: '28px', background: colors.gray[100], borderRadius: '6px', overflow: 'hidden', position: 'relative' }}>
              {/* Target line */}
              <div style={{
                position: 'absolute',
                left: `${(item.target / maxValue) * 100}%`,
                top: 0, bottom: 0,
                width: '2px',
                background: colors.gray[400],
                zIndex: 1,
              }} />
              {/* Value bar */}
              <div style={{
                height: '100%',
                width: `${(item.value / maxValue) * 100}%`,
                background: item.value >= item.target ? gradients.primary : gradients.warning,
                borderRadius: '6px',
                transition: 'width 0.5s ease',
              }} />
            </div>
            <div style={{ 
              width: '50px', 
              fontSize: '14px', 
              fontWeight: 600, 
              color: item.value >= item.target ? colors.primary : colors.warning,
              textAlign: 'right',
            }}>
              {item.value} kg
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: gradients.primary }} />
          <span style={{ fontSize: '12px', color: colors.gray[600] }}>Above target</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: gradients.warning }} />
          <span style={{ fontSize: '12px', color: colors.gray[600] }}>Below target</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '12px', height: '2px', background: colors.gray[400] }} />
          <span style={{ fontSize: '12px', color: colors.gray[600] }}>Target (1.5 kg/day)</span>
        </div>
      </div>

      <div style={{
        padding: '14px',
        borderRadius: '10px',
        background: '#fffbeb',
        border: `1px solid ${colors.warning}30`,
        display: 'flex', alignItems: 'flex-start', gap: '10px',
      }}>
        <Icons.Alert size={18} style={{ color: colors.warning, flexShrink: 0, marginTop: '2px' }} />
        <span style={{ fontSize: '13px', color: colors.gray[700], lineHeight: 1.5 }}>{data.insight}</span>
      </div>
    </div>
  );
}

// ============================================
// RECOMMENDATION CARD
// ============================================
function RecommendationCard({ rec }) {
  return (
    <div style={{
      padding: '24px',
      borderRadius: '16px',
      background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
      border: `1px solid ${colors.primary}30`,
      boxShadow: shadows.glow.primary,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '20px' }}>
        <div style={{
          width: '44px', height: '44px', borderRadius: '12px',
          background: gradients.primary,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', flexShrink: 0,
        }}>
          <Icons.Zap size={22} />
        </div>
        <div>
          <div style={{ fontSize: '18px', fontWeight: 700, color: colors.gray[900] }}>{rec.action}</div>
          <div style={{ fontSize: '14px', color: colors.primary, fontWeight: 600, marginTop: '4px' }}>
            {rec.confidence}% confidence
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '13px', fontWeight: 600, color: colors.gray[700], marginBottom: '10px' }}>
          Why this recommendation:
        </div>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          {rec.reasoning.map((reason, i) => (
            <li key={i} style={{ fontSize: '13px', color: colors.gray[700], marginBottom: '6px', lineHeight: 1.5 }}>
              {reason}
            </li>
          ))}
        </ul>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '12px',
        marginBottom: '20px',
      }}>
        <div style={{ padding: '14px', borderRadius: '12px', background: '#fff', textAlign: 'center' }}>
          <div style={{ fontSize: '22px', fontWeight: 700, color: colors.primary }}>{rec.impact.revenue}</div>
          <div style={{ fontSize: '12px', color: colors.gray[500], marginTop: '4px' }}>Est. Revenue</div>
        </div>
        <div style={{ padding: '14px', borderRadius: '12px', background: '#fff', textAlign: 'center' }}>
          <div style={{ fontSize: '22px', fontWeight: 700, color: colors.gray[800] }}>{rec.impact.perHead}</div>
          <div style={{ fontSize: '12px', color: colors.gray[500], marginTop: '4px' }}>Per Head</div>
        </div>
        <div style={{ padding: '14px', borderRadius: '12px', background: '#fff', textAlign: 'center' }}>
          <div style={{ fontSize: '22px', fontWeight: 700, color: colors.primary }}>{rec.impact.vsWaiting}</div>
          <div style={{ fontSize: '12px', color: colors.gray[500], marginTop: '4px' }}>vs. Waiting</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px' }}>
        <Button variant="primary" style={{ flex: 1 }}>Accept Recommendation</Button>
        <Button variant="outline">Modify Parameters</Button>
      </div>
    </div>
  );
}

// ============================================
// TYPING INDICATOR
// ============================================
function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: colors.gray[400],
            animation: `pulse 1.4s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

// ============================================
// COMMON COMPONENTS
// ============================================
function PageHeader({ title, subtitle, children }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px' }}>
      <div>
        <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: colors.gray[900], letterSpacing: '-0.5px' }}>{title}</h2>
        {subtitle && <p style={{ margin: '8px 0 0', color: colors.gray[500], fontSize: '15px' }}>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function Button({ children, variant = 'primary', icon, style, ...props }) {
  const [isHovered, setIsHovered] = useState(false);
  
  const variants = {
    primary: { 
      background: gradients.primary, 
      color: '#fff', 
      border: 'none',
      boxShadow: isHovered ? shadows.glow.primary : shadows.md,
    },
    outline: { 
      background: '#fff', 
      color: colors.gray[700], 
      border: `1px solid ${colors.gray[300]}`,
      boxShadow: isHovered ? shadows.md : shadows.sm,
    },
  };
  const v = variants[variant];
  
  return (
    <button 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
        padding: '12px 22px',
        borderRadius: '12px', cursor: 'pointer',
        fontSize: '14px', fontWeight: 600,
        transition: 'all 0.2s ease',
        transform: isHovered ? 'translateY(-1px)' : 'none',
        ...v,
        ...style,
      }} {...props}
    >
      {icon}
      {children}
    </button>
  );
}
