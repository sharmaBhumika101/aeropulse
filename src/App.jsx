import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plane, Search, CreditCard, TrendingUp, Wifi, Battery, 
  ChevronRight, Globe, Shield, Zap, BarChart3, Terminal, 
  MapPin, Calendar, ArrowRight, CheckCircle, Layers
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';

// --- FONTS & GLOBAL STYLES ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700;900&family=Rajdhani:wght@300;500;600;700&display=swap');

    :root {
      --neon-cyan: #00f3ff;
      --neon-blue: #0a84ff;
      --neon-purple: #bc13fe;
      --neon-pink: #ff00ff;
      --bg-dark: #020203;
      --glass-border: rgba(0, 243, 255, 0.2);
    }

    body {
      background-color: var(--bg-dark);
      color: #ffffff;
      font-family: 'Rajdhani', sans-serif;
      overflow-x: hidden;
    }

    .font-cyber {
      font-family: 'Orbitron', sans-serif;
    }

    /* Custom Scrollbar */
    ::-webkit-scrollbar {
      width: 6px;
    }
    ::-webkit-scrollbar-track {
      background: #050505; 
    }
    ::-webkit-scrollbar-thumb {
      background: var(--neon-cyan); 
      border-radius: 3px;
    }

    /* Neon Utilities */
    .text-glow-cyan { text-shadow: 0 0 10px rgba(0, 243, 255, 0.7); }
    .text-glow-purple { text-shadow: 0 0 10px rgba(188, 19, 254, 0.7); }
    
    .box-glow-cyan { box-shadow: 0 0 15px rgba(0, 243, 255, 0.15), inset 0 0 10px rgba(0, 243, 255, 0.05); }
    .box-glow-purple { box-shadow: 0 0 15px rgba(188, 19, 254, 0.15), inset 0 0 10px rgba(188, 19, 254, 0.05); }

    /* Background Grid Animation */
    .cyber-grid {
      background-size: 40px 40px;
      background-image: linear-gradient(to right, rgba(0, 243, 255, 0.05) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(0, 243, 255, 0.05) 1px, transparent 1px);
      mask-image: radial-gradient(circle at center, black 40%, transparent 100%);
    }

    /* Glitch Effect for Text */
    .glitch-text:hover {
      animation: glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite;
      color: var(--neon-cyan);
    }
    @keyframes glitch {
      0% { transform: translate(0) }
      20% { transform: translate(-2px, 2px) }
      40% { transform: translate(-2px, -2px) }
      60% { transform: translate(2px, 2px) }
      80% { transform: translate(2px, -2px) }
      100% { transform: translate(0) }
    }

    /* Scanline Overlay */
    .scanlines {
      background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.2));
      background-size: 100% 4px;
      pointer-events: none;
    }
  `}</style>
);

// --- API SERVICE ---
const MockApi = {
  fetchFlightData: async (searchParams) => {
    console.log("Initializing neural scan for:", searchParams);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { day: 'Mon', price: 420, projected: 410 },
          { day: 'Tue', price: 380, projected: 350 },
          { day: 'Wed', price: 340, projected: 310 }, // Lowest
          { day: 'Thu', price: 450, projected: 460 },
          { day: 'Fri', price: 590, projected: 600 },
          { day: 'Sat', price: 650, projected: 680 },
          { day: 'Sun', price: 600, projected: 620 },
        ]);
      }, 1500); // Simulate network latency
    });
  },

  fetchRewardsData: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            name: "NEXUS TITANIUM",
            multiplier: "5X",
            category: "Points",
            color: "from-cyan-500 to-blue-600",
            icon: <Zap className="w-6 h-6" />,
            perks: ["Lounge Access", "Priority Boarding"],
            glow: "shadow-cyan-500/50"
          },
          {
            id: 2,
            name: "VOID BLACK",
            multiplier: "3%",
            category: "Cashback",
            color: "from-purple-600 to-pink-600",
            icon: <Layers className="w-6 h-6" />,
            perks: ["No FX Fees", "Travel Insurance"],
            glow: "shadow-purple-500/50"
          },
          {
            id: 3,
            name: "ORBIT MILES",
            multiplier: "2X",
            category: "Miles",
            color: "from-yellow-500 to-orange-600",
            icon: <Globe className="w-6 h-6" />,
            perks: ["Free Checked Bag"],
            glow: "shadow-yellow-500/50"
          }
        ]);
      }, 1200);
    });
  }
};

// --- UI COMPONENTS ---

const CyberLogo = () => (
  <div className="flex items-center gap-3 group cursor-pointer">
    <div className="relative w-10 h-10 flex items-center justify-center bg-cyan-900/20 border border-cyan-400 rounded-sm transform group-hover:rotate-45 transition-all duration-500">
      <Plane className="w-6 h-6 text-cyan-400 group-hover:-rotate-45 transition-all duration-500" />
      <div className="absolute inset-0 border border-cyan-400 blur-[2px] opacity-50"></div>
    </div>
    <div className="flex flex-col">
      <h1 className="font-cyber text-xl font-bold tracking-wider text-white group-hover:text-cyan-400 transition-colors">
        AERO<span className="text-cyan-400">PULSE</span>
      </h1>
      <div className="flex items-center gap-1">
        <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></div>
        <span className="text-[10px] text-gray-400 tracking-[0.2em] uppercase">System Online</span>
      </div>
    </div>
  </div>
);

const GlowButton = ({ children, onClick, variant = "cyan", className = "" }) => {
  const colors = {
    cyan: "border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(0,243,255,0.4)]",
    purple: "border-purple-500 text-purple-400 hover:bg-purple-500/10 hover:shadow-[0_0_20px_rgba(188,19,254,0.4)]",
    filled: "bg-cyan-500 text-black font-bold hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(0,243,255,0.6)] border-transparent"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        relative px-6 py-3 font-cyber text-sm tracking-widest uppercase border 
        transition-all duration-300 clip-path-polygon
        flex items-center justify-center gap-2 ${colors[variant]} ${className}
      `}
      style={{ clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)" }}
    >
      {children}
      {variant !== 'filled' && (
        <>
          <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-current opacity-100"></span>
          <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-current opacity-100"></span>
        </>
      )}
    </motion.button>
  );
};

const HoloCard = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className={`
      relative bg-slate-900/60 backdrop-blur-md border border-white/10 
      overflow-hidden group ${className}
    `}
  >
    {/* Holographic Gradients */}
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
    <div className="absolute bottom-0 right-0 w-20 h-20 bg-cyan-500/10 blur-3xl rounded-full"></div>
    <div className="absolute top-0 left-0 w-20 h-20 bg-purple-500/10 blur-3xl rounded-full"></div>
    
    {/* Grid Overlay */}
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay"></div>
    
    <div className="relative z-10 h-full">
      {children}
    </div>
  </motion.div>
);

const NavItem = ({ active, onClick, label, icon: Icon }) => (
  <button 
    onClick={onClick}
    className={`
      flex flex-col items-center justify-center p-4 transition-all duration-300
      border-b-2 hover:bg-white/5 w-full md:w-auto
      ${active ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-gray-500 hover:text-gray-300'}
    `}
  >
    <Icon className={`w-5 h-5 mb-1 ${active ? 'drop-shadow-[0_0_5px_rgba(0,243,255,0.8)]' : ''}`} />
    <span className="text-[10px] font-cyber tracking-widest uppercase">{label}</span>
  </button>
);

// --- VIEWS ---

// 1. HERO VIEW
const HomeView = ({ onStart }) => (
  <div className="min-h-full py-20 flex flex-col items-center justify-center relative z-10 px-4 overflow-hidden">
    
    {/* Hero Background Image */}
    <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#020203] z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#020203] via-transparent to-[#020203] z-10"></div>
      <img 
        src="https://images.unsplash.com/photo-1555685812-4b943f3e9942?q=80&w=2070&auto=format&fit=crop" 
        alt="Cyberpunk Skyline"
        className="w-full h-full object-cover opacity-50 mix-blend-luminosity"
      />
    </div>

    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="text-center max-w-4xl mx-auto relative z-20"
    >
      <div className="flex items-center justify-center gap-4 mb-6">
        <span className="px-3 py-1 border border-cyan-500/30 text-cyan-400 text-xs font-cyber tracking-[0.3em] bg-cyan-900/10 rounded-full backdrop-blur-md">
          AI-POWERED ANALYTICS
        </span>
      </div>
      
      <h1 className="font-cyber text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 mb-6 leading-tight drop-shadow-2xl">
        PREDICT THE SKIES.<br />
        <span className="text-cyan-400 text-glow-cyan">TRAVEL THE FUTURE.</span>
      </h1>
      
      <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light drop-shadow-lg">
        Optimize travel costs with neural network predictions. 
        AeroPulse analyzes millions of data points to secure the lowest fares.
      </p>

      {/* Search Module */}
      <HoloCard className="p-6 max-w-3xl mx-auto border-cyan-500/30 box-glow-cyan backdrop-blur-xl bg-black/60">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative group">
            <MapPin className="absolute left-3 top-3 text-gray-500 group-hover:text-cyan-400 transition-colors w-5 h-5" />
            <input 
              type="text" 
              placeholder="ORIGIN (NYC)" 
              className="w-full bg-black/50 border border-gray-700 text-white pl-10 pr-4 py-3 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none font-cyber text-sm tracking-wider transition-all"
            />
          </div>
          <div className="relative group">
            <Globe className="absolute left-3 top-3 text-gray-500 group-hover:text-cyan-400 transition-colors w-5 h-5" />
            <input 
              type="text" 
              placeholder="DESTINATION (TYO)" 
              className="w-full bg-black/50 border border-gray-700 text-white pl-10 pr-4 py-3 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none font-cyber text-sm tracking-wider transition-all"
            />
          </div>
          <div className="relative group">
            <Calendar className="absolute left-3 top-3 text-gray-500 group-hover:text-cyan-400 transition-colors w-5 h-5" />
            <input 
              type="text" 
              placeholder="DATE" 
              className="w-full bg-black/50 border border-gray-700 text-white pl-10 pr-4 py-3 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none font-cyber text-sm tracking-wider transition-all"
            />
          </div>
        </div>
        
        <GlowButton variant="filled" className="w-full" onClick={onStart}>
          <Search className="w-4 h-4" />
          Initialize Scan
        </GlowButton>
      </HoloCard>

      {/* Decorative Elements */}
      <div className="absolute top-1/2 -left-20 w-40 h-40 bg-purple-600/20 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 -right-20 w-60 h-60 bg-cyan-600/20 blur-[100px] pointer-events-none"></div>
    </motion.div>
  </div>
);

// 2. PREDICTION VIEW
const PredictionView = ({ data, onNext }) => (
  <div className="p-6 space-y-6 pb-24">
    <div className="flex items-center justify-between mb-8">
      <div>
        <h2 className="font-cyber text-3xl text-white mb-1">PRICE FORECAST</h2>
        <p className="text-cyan-400 text-xs tracking-[0.2em]">NEURAL NETWORK CONFIDENCE: 98.4%</p>
      </div>
      <div className="flex items-center gap-2">
         <span className="w-2 h-2 bg-red-500 animate-ping rounded-full"></span>
         <span className="text-xs text-gray-400 font-mono">LIVE DATA STREAM</span>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Chart */}
      <HoloCard className="lg:col-span-2 p-6 min-h-[400px] flex flex-col box-glow-cyan border-cyan-500/20">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <TrendingUp className="text-cyan-400" />
            7-DAY TRAJECTORY
          </h3>
          <div className="flex gap-2">
            {['1D', '1W', '1M'].map(period => (
              <button key={period} className={`px-3 py-1 text-xs border ${period === '1W' ? 'border-cyan-400 text-cyan-400 bg-cyan-400/10' : 'border-gray-700 text-gray-500'} hover:border-cyan-400 transition-colors`}>
                {period}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 w-full h-full min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
                </linearGradient>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis 
                dataKey="day" 
                stroke="#6b7280" 
                tick={{fill: '#9ca3af', fontSize: 12, fontFamily: 'Rajdhani'}}
                axisLine={false}
              />
              <YAxis 
                stroke="#6b7280" 
                tick={{fill: '#9ca3af', fontSize: 12, fontFamily: 'Rajdhani'}}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#020203', borderColor: '#00f3ff', color: '#fff' }}
                itemStyle={{ color: '#00f3ff' }}
                cursor={{stroke: '#00f3ff', strokeWidth: 1, strokeDasharray: '5 5'}}
              />
              <Area 
                type="monotone" 
                dataKey="price" 
                stroke="#00f3ff" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorPrice)" 
                filter="url(#glow)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </HoloCard>

      {/* Stats Panel */}
      <div className="space-y-4">
        <HoloCard className="p-6 border-l-4 border-l-cyan-400">
          <p className="text-gray-400 text-sm mb-1">CURRENT PRICE</p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-cyber text-white">$420</span>
            <span className="text-red-400 text-sm mb-1 flex items-center">
              <ArrowRight className="w-3 h-3 rotate-45" /> +2.4%
            </span>
          </div>
        </HoloCard>

        <HoloCard className="p-6 border-l-4 border-l-purple-500 bg-purple-900/10">
          <div className="flex justify-between items-start mb-2">
            <p className="text-purple-300 text-sm">PREDICTED LOW</p>
            <div className="p-1 bg-purple-500/20 rounded">
              <Terminal className="w-4 h-4 text-purple-400" />
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-cyber text-white text-glow-purple">$340</span>
            <span className="text-sm text-gray-400 mb-1">on Wed</span>
          </div>
          <div className="mt-4 w-full bg-gray-800 h-1 rounded-full overflow-hidden">
            <div className="bg-purple-500 h-full w-[80%] shadow-[0_0_10px_#a855f7]"></div>
          </div>
          <p className="text-[10px] text-gray-400 mt-2 text-right">SAVINGS PROBABILITY: HIGH</p>
        </HoloCard>

        <GlowButton onClick={onNext} className="w-full h-14 text-lg" variant="purple">
          OPTIMIZE REWARDS <ChevronRight className="w-5 h-5" />
        </GlowButton>
      </div>
    </div>

    {/* Forecast Grid */}
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mt-6">
      {data && data.map((item, idx) => (
        <motion.div
          key={item.day}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className={`
            p-4 border rounded-sm flex flex-col items-center justify-center relative overflow-hidden
            ${item.price === 340 ? 'border-cyan-400 bg-cyan-900/20 box-glow-cyan' : 'border-white/10 bg-black/40'}
          `}
        >
          {item.price === 340 && (
            <div className="absolute top-0 left-0 w-full text-[8px] bg-cyan-500 text-black text-center font-bold py-[2px]">
              BEST BUY
            </div>
          )}
          <span className="text-gray-400 text-xs mb-1 font-cyber">{item.day}</span>
          <span className={`text-lg font-bold ${item.price === 340 ? 'text-cyan-400' : 'text-white'}`}>
            ${item.price}
          </span>
          {item.price === 340 && <div className="absolute bottom-0 w-full h-[2px] bg-cyan-400 box-glow-cyan"></div>}
        </motion.div>
      ))}
    </div>
  </div>
);

// 3. REWARDS VIEW
const RewardsView = ({ data, onNext }) => (
  <div className="min-h-full py-20 p-6 flex flex-col items-center justify-center">
    <div className="text-center mb-10">
      <h2 className="font-cyber text-3xl md:text-4xl text-white mb-2">PAYMENT OPTIMIZER</h2>
      <p className="text-gray-400 max-w-md mx-auto">
        Algorithm has identified <span className="text-purple-400 font-bold">3 optimal payment methods</span> for this itinerary.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl perspective-1000">
      {data && data.map((card, index) => (
        <motion.div
          key={card.id}
          initial={{ opacity: 0, rotateY: 90 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          whileHover={{ scale: 1.05, rotateX: 5, zIndex: 10 }}
          className="relative group perspective-card"
        >
          {/* Card Structure */}
          <div className={`
            relative h-64 w-full rounded-xl p-6 flex flex-col justify-between
            bg-gradient-to-br ${card.color} bg-opacity-10 backdrop-blur-xl
            border border-white/20 ${card.glow} transition-all duration-300
            overflow-hidden
          `}>
             {/* Hologram Texture */}
             <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
             
             {/* Chip */}
             <div className="w-12 h-10 rounded bg-gradient-to-br from-yellow-200 to-yellow-600 opacity-80 mb-4 border border-yellow-400/50 flex items-center justify-center">
                <Wifi className="rotate-90 text-black/50 w-6 h-6" />
             </div>

             <div>
               <div className="flex justify-between items-start mb-2">
                  <h3 className="font-cyber text-xl tracking-widest text-white shadow-black drop-shadow-md">{card.name}</h3>
                  <div className="bg-black/30 p-2 rounded-full backdrop-blur-sm">
                    {card.icon}
                  </div>
               </div>
               <p className="font-mono text-sm text-white/80 tracking-[0.2em]">•••• •••• •••• 8842</p>
             </div>

             <div className="flex justify-between items-end border-t border-white/20 pt-4">
                <div>
                  <p className="text-[10px] uppercase text-white/60">Reward Rate</p>
                  <p className="text-2xl font-bold text-white">{card.multiplier}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase text-white/60">Savings</p>
                  <p className="text-lg font-bold text-white">
                    ${(420 * (parseFloat(card.multiplier)/100 || 0.05)).toFixed(0)}
                  </p>
                </div>
             </div>

             {/* Animated Shine */}
             <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 group-hover:animate-shine transition-all"></div>
          </div>

          {/* Perks List (Hover reveal) */}
          <div className="mt-4 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             {card.perks.map(perk => (
               <div key={perk} className="flex items-center gap-2 text-sm text-gray-300">
                 <CheckCircle className="w-4 h-4 text-cyan-400" /> {perk}
               </div>
             ))}
          </div>

          {index === 0 && (
             <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cyan-500 text-black text-xs font-bold px-3 py-1 rounded-full shadow-[0_0_15px_#00f3ff]">
               RECOMMENDED
             </div>
          )}
        </motion.div>
      ))}
    </div>

    <div className="mt-12">
      <GlowButton onClick={onNext} className="px-12 py-4 text-xl" variant="filled">
         GENERATE SUMMARY
      </GlowButton>
    </div>
  </div>
);

// 4. SUMMARY VIEW
const SummaryView = ({ onReset }) => (
  <div className="min-h-full py-20 p-6 flex flex-col items-center justify-center">
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="w-full max-w-4xl"
    >
      <div className="flex items-center justify-center mb-8 gap-4">
        <Shield className="w-8 h-8 text-cyan-400" />
        <h2 className="font-cyber text-3xl text-white">MISSION REPORT</h2>
        <Shield className="w-8 h-8 text-cyan-400" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <HoloCard className="p-8 border-cyan-500/40 flex flex-col justify-center items-center text-center bg-cyan-900/10">
          <p className="text-gray-400 text-sm font-cyber tracking-widest mb-2">LOCKED PRICE</p>
          <div className="text-6xl font-cyber text-white text-glow-cyan mb-4">$340</div>
          <div className="bg-cyan-500/20 px-4 py-2 rounded text-cyan-300 border border-cyan-500/30">
            NYC <ArrowRight className="inline w-4 h-4 mx-2" /> TYO
          </div>
          <p className="mt-6 text-sm text-gray-400">Recommended Booking: Wednesday, 14:00</p>
        </HoloCard>

        <HoloCard className="p-8 border-purple-500/40 flex flex-col justify-center items-center text-center bg-purple-900/10">
          <p className="text-gray-400 text-sm font-cyber tracking-widest mb-2">TOTAL SAVINGS</p>
          <div className="text-6xl font-cyber text-white text-glow-purple mb-4">$112</div>
          <div className="space-y-2 w-full max-w-xs text-left text-sm text-gray-300">
             <div className="flex justify-between border-b border-gray-700 pb-1">
               <span>Base Fare Opt.</span>
               <span className="text-cyan-400">-$80</span>
             </div>
             <div className="flex justify-between border-b border-gray-700 pb-1">
               <span>Card Points (5X)</span>
               <span className="text-purple-400">-$32</span>
             </div>
          </div>
        </HoloCard>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
         <GlowButton variant="cyan" onClick={() => alert("Itinerary exported to neural link.")}>
            DOWNLOAD ITINERARY
         </GlowButton>
         <GlowButton variant="purple" onClick={onReset}>
            START NEW SCAN
         </GlowButton>
      </div>
    </motion.div>
  </div>
);

// --- MAIN APP LAYOUT ---

const App = () => {
  const [view, setView] = useState('home'); // home, prediction, rewards, summary
  const [loading, setLoading] = useState(false);
  const [flightData, setFlightData] = useState(null);
  const [rewardsData, setRewardsData] = useState(null);

  const handleSearch = async () => {
    setLoading(true);
    try {
      // Execute parallel data fetching
      const [flights, rewards] = await Promise.all([
        MockApi.fetchFlightData({ origin: 'NYC', destination: 'TYO' }),
        MockApi.fetchRewardsData()
      ]);
      
      setFlightData(flights);
      setRewardsData(rewards);
      setView('prediction');
    } catch (error) {
      console.error("System Malfunction: Unable to retrieve data streams.", error);
      // Handle error state here in a real app
    } finally {
      setLoading(false);
    }
  };

  const handleNavigation = (target) => {
    setView(target);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#020203] text-white overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      <GlobalStyles />
      
      {/* Ambient Background Layers */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none z-0"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(10,132,255,0.15),transparent_50%)] z-0"></div>
      <div className="absolute inset-0 scanlines z-50 pointer-events-none opacity-30"></div>
      
      {/* Main Layout */}
      <div className="relative z-10 flex flex-col h-screen">
        {/* Navbar */}
        <header className="h-20 border-b border-white/5 bg-black/40 backdrop-blur-md px-6 flex items-center justify-between flex-shrink-0">
          <CyberLogo />
          <div className="hidden md:flex items-center gap-8">
             <div className="text-right">
               <div className="text-[10px] text-gray-500 font-cyber tracking-widest">SYSTEM STATUS</div>
               <div className="text-xs text-green-400 flex items-center justify-end gap-2">
                 OPTIMAL <Wifi className="w-3 h-3" />
               </div>
             </div>
             <div className="text-right border-l border-gray-800 pl-8">
               <div className="text-[10px] text-gray-500 font-cyber tracking-widest">USER</div>
               <div className="text-xs text-cyan-400">K. V.</div>
             </div>
             <div className="w-10 h-10 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-full border-2 border-white/20 shadow-[0_0_10px_#00f3ff]"></div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 relative overflow-y-auto">
          <AnimatePresence mode="wait">
             {loading ? (
                <motion.div 
                  key="loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-black z-50"
                >
                  <div className="w-16 h-16 border-4 border-t-cyan-400 border-r-purple-500 border-b-cyan-400 border-l-purple-500 rounded-full animate-spin mb-4 blur-[1px]"></div>
                  <div className="text-cyan-400 font-cyber animate-pulse tracking-widest">CONNECTING TO NEURAL NET...</div>
                  <div className="text-purple-400 text-xs font-mono mt-2">DOWNLOADING 24TB FLIGHT DATA</div>
                </motion.div>
             ) : (
               <motion.div
                  key={view}
                  initial={{ opacity: 0, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, filter: 'blur(10px)' }}
                  transition={{ duration: 0.5 }}
                  className="h-full"
               >
                 {view === 'home' && <HomeView onStart={handleSearch} />}
                 {view === 'prediction' && <PredictionView data={flightData} onNext={() => handleNavigation('rewards')} />}
                 {view === 'rewards' && <RewardsView data={rewardsData} onNext={() => handleNavigation('summary')} />}
                 {view === 'summary' && <SummaryView onReset={() => handleNavigation('home')} />}
               </motion.div>
             )}
          </AnimatePresence>
        </main>

        {/* Bottom Navigation / Footer Status */}
        <footer className="h-16 border-t border-white/5 bg-black/80 backdrop-blur-xl flex items-center justify-center gap-2 px-4 flex-shrink-0">
          <div className="flex items-center gap-1 md:gap-8 max-w-2xl w-full justify-between md:justify-center">
             <NavItem 
                active={view === 'home'} 
                onClick={() => handleNavigation('home')} 
                label="Search" 
                icon={Search} 
             />
             <div className="h-8 w-px bg-gray-800 hidden md:block"></div>
             <NavItem 
                active={view === 'prediction'} 
                onClick={() => handleNavigation('prediction')} 
                label="Forecast" 
                icon={BarChart3} 
             />
             <div className="h-8 w-px bg-gray-800 hidden md:block"></div>
             <NavItem 
                active={view === 'rewards'} 
                onClick={() => handleNavigation('rewards')} 
                label="Wallet" 
                icon={CreditCard} 
             />
             <div className="h-8 w-px bg-gray-800 hidden md:block"></div>
             <NavItem 
                active={view === 'summary'} 
                onClick={() => handleNavigation('summary')} 
                label="Report" 
                icon={Layers} 
             />
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;