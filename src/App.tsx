import React from "react";
import { SnakeGame } from "./components/SnakeGame";
import { MusicPlayer } from "./components/MusicPlayer";
import { GlitchText } from "./components/GlitchText";
import { Terminal, Cpu, Zap, Radio } from "lucide-react";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] relative flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 scanlines opacity-20 pointer-events-none" />
      <div className="fixed inset-0 crt-flicker pointer-events-none bg-gradient-to-tr from-neon-pink/5 via-transparent to-neon-cyan/5" />
      
      {/* Animated Grid Background */}
      <div 
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(var(--color-neon-cyan) 1px, transparent 1px), linear-gradient(90deg, var(--color-neon-cyan) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          transform: 'perspective(500px) rotateX(60deg) translateY(100px)',
          transformOrigin: 'center top'
        }}
      />

      {/* Header */}
      <header className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between mb-8 z-10 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 neon-border rounded-sm">
            <Cpu className="w-6 h-6 text-neon-cyan" />
          </div>
          <div>
            <GlitchText text="NEON_GLITCH_SYNTH" className="text-3xl font-vt tracking-tighter" />
            <div className="text-[10px] text-neon-cyan font-mono uppercase tracking-[0.3em] opacity-60">
              Experimental_Neural_Interface_v0.4.2
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs font-mono text-neon-pink/80">
          <div className="flex items-center gap-2">
            <Radio className="w-3 h-3 animate-pulse" />
            <span>SIGNAL: STABLE</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-neon-yellow" />
            <span>POWER: 98%</span>
          </div>
          <div className="hidden md:block">
            {new Date().toLocaleTimeString([], { hour12: false })}
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 z-10 items-start">
        
        {/* Left Sidebar - System Info */}
        <aside className="lg:col-span-3 space-y-6 order-2 lg:order-1">
          <div className="neon-border p-4 bg-black/40 backdrop-blur-sm rounded-sm">
            <div className="flex items-center gap-2 mb-3 text-neon-cyan border-b border-neon-cyan/30 pb-2">
              <Terminal className="w-4 h-4" />
              <span className="text-sm font-vt uppercase tracking-widest">System_Logs</span>
            </div>
            <div className="space-y-2 font-mono text-[10px] text-neon-cyan/70">
              <div className="flex justify-between">
                <span>KERNEL_LOAD:</span>
                <span className="text-neon-cyan">OK</span>
              </div>
              <div className="flex justify-between">
                <span>MEM_USAGE:</span>
                <span className="text-neon-cyan">42.8 GB</span>
              </div>
              <div className="flex justify-between">
                <span>NEURAL_SYNC:</span>
                <span className="text-neon-cyan">ACTIVE</span>
              </div>
              <motion.div 
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="mt-4 text-neon-yellow"
              >
                {">"} WAITING_FOR_INPUT...
              </motion.div>
            </div>
          </div>

          <div className="neon-border-pink p-4 bg-black/40 backdrop-blur-sm rounded-sm">
             <div className="text-xs font-vt text-neon-pink mb-2 uppercase tracking-widest">Neural_Audio_Feed</div>
             <MusicPlayer />
          </div>
        </aside>

        {/* Center - Game Window */}
        <section className="lg:col-span-6 flex flex-col items-center order-1 lg:order-2">
          <div className="relative w-full flex flex-col items-center">
            {/* Decorative corners */}
            <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-neon-cyan" />
            <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-neon-cyan" />
            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-neon-cyan" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-neon-cyan" />
            
            <SnakeGame />
          </div>
        </section>

        {/* Right Sidebar - Stats/Leaderboard */}
        <aside className="lg:col-span-3 space-y-6 order-3">
          <div className="neon-border p-4 bg-black/40 backdrop-blur-sm rounded-sm">
            <div className="text-sm font-vt text-neon-cyan mb-4 border-b border-neon-cyan/30 pb-2 uppercase tracking-widest">Global_Rankings</div>
            <div className="space-y-3">
              {[
                { name: "USER_01", score: "12450" },
                { name: "GHOST_X", score: "11200" },
                { name: "VOID_00", score: "09800" },
                { name: "CYBER_9", score: "08550" },
              ].map((entry, i) => (
                <div key={i} className="flex justify-between items-center font-vt text-lg">
                  <span className="text-gray-500 mr-2">0{i+1}</span>
                  <span className="flex-1 text-neon-cyan">{entry.name}</span>
                  <span className="text-neon-pink">{entry.score}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 border border-dashed border-neon-cyan/30 rounded-sm">
            <div className="text-[10px] text-gray-600 font-mono leading-relaxed">
              WARNING: PROLONGED EXPOSURE TO NEURAL INTERFACE MAY CAUSE TEMPORAL DISPLACEMENT OR SPONTANEOUS DATA CORRUPTION. PROCEED AT YOUR OWN RISK.
            </div>
          </div>
        </aside>

      </main>

      {/* Footer Decoration */}
      <footer className="mt-12 w-full max-w-6xl border-t border-neon-cyan/20 pt-4 flex justify-between items-center text-[10px] font-mono text-neon-cyan/40 z-10">
        <div>© 2026 NEON_GLITCH_SYNTH // ALL_RIGHTS_RESERVED</div>
        <div className="flex gap-4">
          <span className="hover:text-neon-pink cursor-pointer transition-colors">PRIVACY_PROTOCOL</span>
          <span className="hover:text-neon-pink cursor-pointer transition-colors">SOURCE_CODE</span>
        </div>
      </footer>
    </div>
  );
}
