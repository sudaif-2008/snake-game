/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { TRACKS, Track } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2, Disc } from 'lucide-react';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentTrackIndex, isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
      setProgress(val);
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-between text-white font-sans">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />

      {/* Controls */}
      <div className="flex items-center gap-6 min-w-[200px]">
        <button 
          onClick={skipBackward}
          className="text-[#888891] hover:text-[#00f3ff] transition-colors p-2 border border-[#1a1a24] rounded-full"
        >
          <SkipBack size={20} />
        </button>
        
        <button
          onClick={togglePlay}
          className="w-14 h-14 flex items-center justify-center bg-[#00f3ff] text-[#050507] rounded-full hover:scale-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,243,255,0.3)]"
        >
          {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
        </button>

        <button 
          onClick={skipForward}
          className="text-[#888891] hover:text-[#00f3ff] transition-colors p-2 border border-[#1a1a24] rounded-full"
        >
          <SkipForward size={20} />
        </button>
      </div>

      {/* Progress & Info */}
      <div className="flex-1 max-w-2xl px-12 flex flex-col gap-2">
        <div className="flex justify-between items-center px-1">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00f3ff]">{currentTrack.title}</span>
            <span className="text-[10px] text-[#888891] uppercase tracking-tighter">— {currentTrack.artist}</span>
          </div>
          <div className="flex gap-4 font-mono text-[10px] text-[#888891]">
            <span>{audioRef.current ? Math.floor(audioRef.current.currentTime / 60) : 0}:{audioRef.current ? String(Math.floor(audioRef.current.currentTime % 60)).padStart(2, '0') : '00'}</span>
            <span className="opacity-30">/</span>
            <span>{audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60) : 0}:{audioRef.current && !isNaN(audioRef.current.duration) ? String(Math.floor(audioRef.current.duration % 60)).padStart(2, '0') : '00'}</span>
          </div>
        </div>
        <div className="relative group/progress h-1 bg-[#1a1a24] rounded-full overflow-hidden">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div 
            className="absolute left-0 top-0 h-full bg-[#00f3ff] shadow-[0_0_10px_rgba(0,243,255,0.5)] transition-all pointer-events-none"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Volume & Mixer */}
      <div className="flex items-center gap-4 min-w-[200px] justify-end">
        <div className="flex flex-col items-end gap-1">
          <span className="text-[8px] font-bold text-[#888891] uppercase tracking-widest">Master Volume</span>
          <div className="flex items-center gap-3">
            <Volume2 size={14} className="text-[#888891]" />
            <div className="relative w-24 h-1 bg-[#1a1a24] rounded-full overflow-hidden">
               <input
                 type="range"
                 min="0"
                 max="1"
                 step="0.01"
                 value={volume}
                 onChange={(e) => setVolume(parseFloat(e.target.value))}
                 className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
               />
               <div 
                 className="absolute left-0 top-0 h-full bg-[#ff00ff] shadow-[0_0_8px_rgba(255,0,255,0.5)] transition-all pointer-events-none"
                 style={{ width: `${volume * 100}%` }}
               />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
