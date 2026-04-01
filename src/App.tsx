import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen w-full relative flex flex-col items-center justify-center p-4 md:p-8 bg-bg crt-flicker">
      {/* Static Noise Overlay */}
      <div className="static-noise" />
      
      {/* Scanline Overlay */}
      <div className="scanline" />

      {/* Header */}
      <motion.header 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative z-10 mb-12 text-center"
      >
        <h1 
          className="text-4xl md:text-6xl font-mono font-bold tracking-tighter text-cyan glitch-tear"
          data-text="SYSTEM_VOID"
        >
          SYSTEM_VOID
        </h1>
        <p className="text-[10px] uppercase tracking-[0.3em] text-magenta mt-4 font-mono">
          TERMINAL_LINK :: PROTOCOL_798952 :: ACTIVE
        </p>
      </motion.header>

      {/* Main Content Grid */}
      <main className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Sidebar - Cryptic Stats */}
        <div className="hidden lg:flex lg:col-span-3 flex-col space-y-8 font-mono text-[10px]">
          <div className="p-4 cyan-border bg-cyan/5">
            <h4 className="text-magenta mb-2 underline">CORE_METRICS</h4>
            <div className="space-y-1 text-cyan/80">
              <p>CPU_LOAD: [|||||.....] 42%</p>
              <p>MEM_SYNC: STABLE</p>
              <p>NET_LATENCY: 14ms</p>
              <p>VOID_DEPTH: 0.00032</p>
            </div>
          </div>
          <div className="p-4 magenta-border bg-magenta/5">
            <h4 className="text-cyan mb-2 underline">USER_ID</h4>
            <p className="text-magenta/80">HARSHA_798952</p>
            <p className="text-magenta/40 mt-2 italic">"THE_GHOST_IN_THE_SHELL"</p>
          </div>
        </div>

        {/* Center - Snake Game (The "Void Crawler") */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-6 flex flex-col items-center"
        >
          <div className="mb-4 text-magenta font-mono text-xs uppercase tracking-widest">
            {">"} EXECUTE: VOID_CRAWLER.EXE
          </div>
          <SnakeGame />
        </motion.div>

        {/* Right - Music Player (The "Signal Decoder") */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-3 flex flex-col items-center"
        >
          <div className="mb-4 text-cyan font-mono text-xs uppercase tracking-widest">
            {">"} DECODE: SIGNAL_STREAM.WAV
          </div>
          <MusicPlayer />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="mt-16 text-[8px] font-mono text-cyan/30 uppercase tracking-[0.5em] text-center">
        NO_SIGNAL_FOUND // CONNECTION_TERMINATED // 01010111 01001111 01010010 01001100 01000100
      </footer>

      {/* Decorative Glitch Accents */}
      <div className="fixed top-0 left-0 w-16 h-1 bg-magenta/50 m-2 animate-pulse" />
      <div className="fixed bottom-0 right-0 w-1 h-16 bg-cyan/50 m-2 animate-pulse" />
    </div>
  );
}
