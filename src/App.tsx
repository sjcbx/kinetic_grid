import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Settings, Play, RefreshCw, Palette, Zap, Grid3X3, Sun, Shuffle, Power } from 'lucide-react';
import GridSpinner from './components/GridSpinner';

type Pattern = 'rotate' | 'pulse' | 'random' | 'snake' | 'random_snake' | 'wave' | 'cross' | 'spiral' | 'zigzag' | 'diamond' | 'checkerboard' | 'columns' | 'glitch' | 'rain' | 'spark' | 'organic' | 'strobe';

const PATTERNS: { id: Pattern; label: string }[] = [
  { id: 'rotate', label: 'Rotation' },
  { id: 'snake', label: 'Snake' },
  { id: 'random_snake', label: 'Wild Snake' },
  { id: 'spiral', label: 'Spiral' },
  { id: 'zigzag', label: 'ZigZag' },
  { id: 'wave', label: 'Wave' },
  { id: 'columns', label: 'Columns' },
  { id: 'cross', label: 'Cross' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'checkerboard', label: 'Checker' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'random', label: 'Chaos' },
  { id: 'glitch', label: 'Glitch' },
  { id: 'organic', label: 'Organic' },
  { id: 'spark', label: 'Spark' },
  { id: 'rain', label: 'Rain' },
  { id: 'strobe', label: 'Strobe' },
];

const COLORS = [
  { name: 'Pure White', value: '#ffffff' },
  { name: 'Amber Glow', value: '#fbbf24' },
  { name: 'Electric Blue', value: '#3b82f6' },
  { name: 'Crimson Pulse', value: '#ef4444' },
  { name: 'Neon Green', value: '#22c55e' },
  { name: 'Soft Pink', value: '#f472b6' },
];

const GRID_SIZES = [3, 5, 7];

export default function App() {
  const [pattern, setPattern] = useState<Pattern>('random');
  const [color, setColor] = useState('#ffffff');
  const [speed, setSpeed] = useState(0.2);
  const [size, setSize] = useState(64);
  const [gridSize, setGridSize] = useState(3);
  const [glowIntensity, setGlowIntensity] = useState(4);
  const [isGlowEnabled, setIsGlowEnabled] = useState(true);
  const [autoCyclePatterns, setAutoCyclePatterns] = useState(true);

  useEffect(() => {
    if (!autoCyclePatterns) return;
    const interval = setInterval(() => {
      setPattern(prev => {
        const available = PATTERNS.filter(p => p.id !== prev);
        return available[Math.floor(Math.random() * available.length)].id;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [autoCyclePatterns]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-zinc-950 selection:bg-white/10">
      <div className="w-full max-w-md space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-light tracking-tight text-zinc-100"
          >
            Kinetic <span className="bold serif text-zinc-400">Grid</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-zinc-500 font-mono uppercase tracking-widest"
          >
            {gridSize}x{gridSize} Kinetic Pattern Generator
          </motion.p>
        </div>

        {/* Spinner Display */}
        <div className="relative aspect-square w-full max-w-[240px] mx-auto flex items-center justify-center bg-zinc-900/50 rounded-3xl border border-zinc-800/50 shadow-2xl overflow-hidden group">
          <div className="absolute inset-0 bg-radial-gradient from-zinc-800/20 to-transparent opacity-50" />
          
          <div 
            className={`relative z-10 scale-150 ${isGlowEnabled ? 'glow-effect' : ''}`}
            style={{ 
              color: color,
              '--glow-intensity': isGlowEnabled ? glowIntensity : 0 
            } as React.CSSProperties}
          >
            <GridSpinner 
              pattern={pattern} 
              color={color} 
              speed={speed} 
              size={size} 
              gridSize={gridSize}
              glowEnabled={isGlowEnabled}
            />
          </div>

          {/* Decorative elements */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center px-2">
            <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-tighter">Status: Active</span>
            <div className="flex gap-1">
              <div className="w-1 h-1 rounded-full bg-zinc-700 animate-pulse" />
              <div className="w-1 h-1 rounded-full bg-zinc-700 animate-pulse delay-75" />
              <div className="w-1 h-1 rounded-full bg-zinc-700 animate-pulse delay-150" />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 gap-8 pt-8 border-t border-zinc-900">
          
          {/* Grid Size Selection */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-zinc-400">
              <Grid3X3 size={14} />
              <span className="text-xs font-mono uppercase tracking-wider">Matrix Size</span>
            </div>
            <div className="flex gap-2">
              {GRID_SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => setGridSize(s)}
                  className={`flex-1 py-2 text-[11px] font-mono rounded-lg border transition-all duration-200 ${
                    gridSize === s 
                      ? 'bg-zinc-100 text-zinc-950 border-zinc-100' 
                      : 'bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  {s}x{s}
                </button>
              ))}
            </div>
          </div>

          {/* Pattern Selection */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-zinc-400">
                <RefreshCw size={14} />
                <span className="text-xs font-mono uppercase tracking-wider">Pattern</span>
              </div>
              <button
                onClick={() => setAutoCyclePatterns(!autoCyclePatterns)}
                className={`flex items-center gap-1.5 px-2 py-1 text-[10px] font-mono uppercase tracking-wider rounded border transition-colors ${
                  autoCyclePatterns 
                    ? 'bg-zinc-100 text-zinc-950 border-zinc-100' 
                    : 'bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <Shuffle size={10} />
                Auto
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {PATTERNS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPattern(p.id)}
                  className={`px-3 py-2 text-[11px] rounded-lg border transition-all duration-200 ${
                    pattern === p.id 
                      ? 'bg-zinc-100 text-zinc-950 border-zinc-100' 
                      : 'bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-zinc-400">
              <Palette size={14} />
              <span className="text-xs font-mono uppercase tracking-wider">Illumination</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setColor(c.value)}
                  className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                    color === c.value ? 'border-zinc-100' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c.value, boxShadow: color === c.value ? `0 0 10px ${c.value}` : 'none' }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Speed & Size & Glow */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-zinc-400">
                <Zap size={14} />
                <span className="text-xs font-mono uppercase tracking-wider">Velocity</span>
              </div>
              <input 
                type="range" 
                min="0.05" 
                max="1" 
                step="0.05" 
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                className="w-full accent-zinc-100"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-zinc-400">
                <Settings size={14} />
                <span className="text-xs font-mono uppercase tracking-wider">Scale</span>
              </div>
              <input 
                type="range" 
                min="32" 
                max="128" 
                step="8" 
                value={size}
                onChange={(e) => setSize(parseInt(e.target.value))}
                className="w-full accent-zinc-100"
              />
            </div>
            <div className="space-y-4 col-span-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-zinc-400">
                  <Sun size={14} />
                  <span className="text-xs font-mono uppercase tracking-wider">Glow Effect</span>
                </div>
                <button
                  onClick={() => setIsGlowEnabled(!isGlowEnabled)}
                  className={`flex items-center gap-1.5 px-2 py-1 text-[10px] font-mono uppercase tracking-wider rounded border transition-colors ${
                    isGlowEnabled 
                      ? 'bg-zinc-100 text-zinc-950 border-zinc-100' 
                      : 'bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <Power size={10} />
                  {isGlowEnabled ? 'On' : 'Off'}
                </button>
              </div>
              <input 
                type="range" 
                min="0" 
                max="5" 
                step="0.1" 
                value={glowIntensity}
                onChange={(e) => setGlowIntensity(parseFloat(e.target.value))}
                disabled={!isGlowEnabled}
                className={`w-full accent-zinc-100 ${!isGlowEnabled ? 'opacity-50 cursor-not-allowed' : ''}`}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-12 text-center">
          <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-[0.2em]">
            &copy; 2026 Kinetic Labs // Grid System v1.0
          </p>
        </footer>
      </div>
    </main>
  );
}
