import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "Cyber City Drift",
    artist: "SynthWave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "var(--color-neon-blue)"
  },
  {
    id: 2,
    title: "Neon Pulse",
    artist: "Digital Dreams",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "var(--color-neon-pink)"
  },
  {
    id: 3,
    title: "Glitch in the Matrix",
    artist: "Binary Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "var(--color-neon-purple)"
  }
];

export const MusicPlayer = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full max-w-[400px] p-6 bg-bg/80 backdrop-blur-md magenta-border relative overflow-hidden font-mono">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
      
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-12 h-12 bg-cyan flex items-center justify-center shadow-[4px_4px_0_#ff00ff]">
          <Music className="text-bg w-6 h-6" />
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-[10px] truncate text-cyan glitch-tear" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-magenta/60 text-[8px] truncate uppercase tracking-widest mt-1">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative w-full h-2 bg-cyan/10 mb-6 overflow-hidden border border-cyan/30">
        <motion.div 
          className="absolute top-0 left-0 h-full bg-magenta"
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button 
          onClick={prevTrack} 
          className="p-2 text-cyan hover:text-magenta transition-colors"
        >
          <SkipBack size={20} fill="currentColor" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-12 h-12 bg-cyan text-bg flex items-center justify-center hover:scale-105 transition-transform shadow-[4px_4px_0_#ff00ff]"
        >
          {isPlaying ? <Pause fill="currentColor" size={20} /> : <Play fill="currentColor" size={20} className="ml-1" />}
        </button>

        <button 
          onClick={nextTrack} 
          className="p-2 text-cyan hover:text-magenta transition-colors"
        >
          <SkipForward size={20} fill="currentColor" />
        </button>

        <div className="flex items-center space-x-2 text-cyan/40">
          <Volume2 size={12} />
          <div className="w-10 h-1 bg-cyan/10">
            <div className="w-2/3 h-full bg-magenta/50" />
          </div>
        </div>
      </div>

      {/* Visualizer Mock */}
      <div className="mt-8 flex items-end justify-center space-x-1 h-6">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              height: isPlaying ? [4, Math.random() * 20 + 4, 4] : 2 
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 0.3 + Math.random() * 0.3,
              ease: "linear"
            }}
            className="w-1 bg-cyan"
          />
        ))}
      </div>
    </div>
  );
};
