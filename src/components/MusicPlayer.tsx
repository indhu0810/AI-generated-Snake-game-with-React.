import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GlitchText } from "./GlitchText";

const TRACKS = [
  { id: 1, title: "CYBER_PUNK_2077", artist: "NEON_GHOST", duration: "3:42" },
  { id: 2, title: "SYNTH_WAVE_DREAMS", artist: "VOID_RUNNER", duration: "4:15" },
  { id: 3, title: "GLITCH_IN_THE_MATRIX", artist: "CODE_BREAKER", duration: "2:58" },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = setInterval(() => {
        setProgress((p) => (p >= 100 ? 0 : p + 0.5));
      }, 100);
    } else {
      if (progressInterval.current) clearInterval(progressInterval.current);
    }
    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-[400px] neon-border-pink p-4 bg-black/50 backdrop-blur-md rounded-sm relative overflow-hidden">
      {/* Visualizer bars */}
      <div className="absolute bottom-0 left-0 w-full h-12 flex items-end justify-around px-2 opacity-30 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-1 bg-neon-pink"
            animate={{
              height: isPlaying ? [10, Math.random() * 40 + 10, 10] : 5,
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              delay: i * 0.05,
            }}
          />
        ))}
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 neon-border-pink flex items-center justify-center bg-black group relative">
          <Music className={`w-8 h-8 ${isPlaying ? "text-neon-pink animate-pulse" : "text-gray-700"}`} />
          {isPlaying && (
             <motion.div 
                className="absolute inset-0 border-2 border-neon-pink"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
             />
          )}
        </div>
        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="flex flex-col"
            >
              <GlitchText text={currentTrack.title} className="text-lg font-vt text-neon-pink leading-tight" />
              <div className="text-xs text-neon-cyan font-mono opacity-70">{currentTrack.artist}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-1 bg-gray-900 mb-4 overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full bg-neon-pink shadow-[0_0_10px_#FF00FF]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={handlePrev} className="text-neon-cyan hover:text-white transition-colors">
            <SkipBack className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 rounded-full neon-border-pink flex items-center justify-center text-neon-pink hover:bg-neon-pink hover:text-black transition-all"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
          </button>
          <button onClick={handleNext} className="text-neon-cyan hover:text-white transition-colors">
            <SkipForward className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center gap-2 text-neon-cyan opacity-50">
          <Volume2 className="w-4 h-4" />
          <div className="w-16 h-1 bg-gray-900 relative">
            <div className="absolute top-0 left-0 h-full w-2/3 bg-neon-cyan" />
          </div>
        </div>
      </div>
    </div>
  );
};
