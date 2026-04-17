/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="h-screen w-screen flex flex-col bg-[#050507] text-[#ffffff] font-sans selection:bg-[#00f3ff]/30">
      {/* App Shell Grid */}
      <div className="grid grid-cols-[280px_1fr_280px] grid-rows-[80px_1fr_100px] h-full w-full bg-[#1a1a24] gap-[2px]">
        
        {/* Header */}
        <header className="bg-[#0d0d12] col-span-3 flex items-center justify-between px-8 border-b border-[#00f3ff] shadow-[0_0_20px_rgba(0,243,255,0.1)] z-20">
          <div className="text-2xl font-black tracking-[4px] uppercase text-[#00f3ff]">
            NEON<span className="text-[#ff00ff]">SYNC</span>
          </div>
          <div className="text-[10px] tracking-[2px] text-[#888891] font-mono">
            SYSTEM STATUS: <span className="text-[#00f3ff]">OPTIMAL</span>
          </div>
        </header>

        {/* Left Side: Queue / Info */}
        <aside className="bg-[#0d0d12] p-6 flex flex-col gap-6 overflow-hidden border-r border-[#1a1a24]">
          <div className="text-[10px] uppercase tracking-[2px] text-[#888891] font-bold">Queue (Live Feed)</div>
          <div className="flex flex-col gap-2 overflow-y-auto pr-2 custom-scrollbar">
             {/* We'll simulate the queue here to match the design, while player handles audio */}
             {[
               { name: "Neon Nights", artist: "AI Synthwave", active: true },
               { name: "Cyber Pulse", artist: "Digital Echo", active: false },
               { name: "Glitch Horizon", artist: "Neural Network", active: false }
             ].map((track, i) => (
               <div key={i} className={`p-3 rounded border transition-all cursor-pointer ${track.active ? 'bg-[#00f3ff]/5 border-[#00f3ff]' : 'border-transparent hover:bg-white/5'}`}>
                 <div className="text-sm font-semibold">{track.name}</div>
                 <div className="text-[10px] text-[#888891] uppercase">{track.artist}</div>
               </div>
             ))}
          </div>
          
          <div className="mt-auto pt-4 border-t border-white/5 flex flex-col gap-2">
            <div className="text-[10px] text-[#888891] uppercase tracking-widest">Network_Stability</div>
            <div className="h-1 bg-[#1a1a24] rounded-full overflow-hidden">
               <motion.div animate={{ width: ['80%', '95%', '85%'] }} transition={{ duration: 4, repeat: Infinity }} className="h-full bg-[#00f3ff]" />
            </div>
          </div>
        </aside>

        {/* Main Content: Snake Game */}
        <main className="relative flex items-center justify-center bg-[radial-gradient(circle_at_center,#15151e_0%,#050507_100%)] overflow-hidden">
          <SnakeGame />
        </main>

        {/* Right Side: Stats Panel */}
        <aside className="bg-[#0d0d12] p-8 border-l border-[#1a1a24] flex flex-col gap-8">
          <div className="flex flex-col gap-1">
            <div className="text-[10px] uppercase tracking-[2px] text-[#888891]">Session Multiplier</div>
            <div className="text-3xl font-bold font-mono text-[#00f3ff]">x2.5</div>
          </div>
          
          <div className="flex flex-col gap-1">
            <div className="text-[10px] uppercase tracking-[2px] text-[#888891]">System Uptime</div>
            <div className="text-xl font-mono text-[#ffffff]">04:12:33</div>
          </div>

          <div className="mt-auto space-y-4">
             <div className="p-4 border border-[#ff00ff]/20 bg-[#ff00ff]/5 rounded-xl">
                <div className="text-[10px] text-[#ff00ff] uppercase tracking-widest mb-1">Alert Notice</div>
                <p className="text-[10px] text-[#888891]">High fidelity audio stream detected. Neural interface calibrated.</p>
             </div>
          </div>
        </aside>

        {/* Footer: Music Player Controls */}
        <footer className="col-span-3 bg-[#050507] border-t border-[#ff00ff] flex items-center px-10 z-20">
          <MusicPlayer />
        </footer>
      </div>
    </div>
  );
}
