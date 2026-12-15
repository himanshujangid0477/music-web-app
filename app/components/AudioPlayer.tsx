"use client";
import { useEffect, useRef, useState } from "react";
import { useAudioStore } from "../store/audio";
import { Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, Volume2, VolumeOff, Maximize2, Minimize2, ListMusic, Trash2 } from "lucide-react";

export default function AudioPlayer() {
  const { currentTrack, queue, isPlaying, volume, repeat, shuffle, isExpanded, playPause, next, prev, toggleExpanded, removeFromQueue } = useAudioStore();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [showQueue, setShowQueue] = useState(false);

  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;
    audioRef.current.src = currentTrack.audio;
    if (isPlaying) {
      const p = audioRef.current.play();
      if (p !== undefined) p.catch(() => {});
    }
  }, [currentTrack, isPlaying]);

  if (!currentTrack) return null;

  return (
    <>
      {/* Expanded Player Overlay */}
      {isExpanded && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-6 text-white animate-in fade-in">
          <button onClick={toggleExpanded} className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10">
            <Minimize2 size={24} />
          </button>
          <img src={currentTrack.cover} className="w-72 h-72 rounded-2xl shadow-2xl mb-6 object-cover" alt="" />
          <h2 className="text-3xl font-bold">{currentTrack.title}</h2>
          <p className="text-gray-400 text-lg mb-8">{currentTrack.artist} • {currentTrack.album}</p>

          <div className="flex items-center gap-6 mb-8">
            <button onClick={prev} className="p-3 hover:bg-white/10 rounded-full"><SkipBack size={28} /></button>
            <button onClick={playPause} className="p-5 bg-blue-600 rounded-full hover:scale-105 transition">
              {isPlaying ? <Pause size={32} /> : <Play size={32} />}
            </button>
            <button onClick={next} className="p-3 hover:bg-white/10 rounded-full"><SkipForward size={28} /></button>
          </div>
        </div>
      )}

      {/* Persistent Sticky Mini Player Bar */}
      <footer className="fixed bottom-0 left-0 right-0 h-20 bg-black/90 backdrop-blur border-t border-white/10 flex items-center justify-between px-4 z-40 text-white">
        <div className="flex items-center gap-3 cursor-pointer" onClick={toggleExpanded}>
          <img src={currentTrack.cover} className="w-12 h-12 rounded object-cover" alt="" />
          <div className="min-w-0">
            <div className="text-sm font-medium truncate">{currentTrack.title}</div>
            <div className="text-xs text-gray-400 truncate">{currentTrack.artist}</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={prev} className="p-2 hover:bg-white/10 rounded"><SkipBack size={18} /></button>
          <button onClick={playPause} className="p-3 bg-white text-black rounded-full hover:scale-105 transition">
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button onClick={next} className="p-2 hover:bg-white/10 rounded"><SkipForward size={18} /></button>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setShowQueue(!showQueue)} className="p-2 hover:bg-white/10 rounded relative">
            <ListMusic size={18} />
            {queue.length > 0 && <span className="absolute -top-1 -right-1 text-[10px] bg-blue-600 px-1.5 py-0.5 rounded-full">{queue.length}</span>}
          </button>
          <button onClick={toggleExpanded} className="p-2 hover:bg-white/10 rounded"><Maximize2 size={18} /></button>
        </div>

        {/* Drawer Queue View */}
        {showQueue && (
          <div className="absolute bottom-24 right-4 w-80 bg-zinc-900 border border-white/10 rounded-xl p-4 shadow-2xl z-50 max-h-96 overflow-y-auto">
            <h4 className="font-bold mb-3 text-sm flex justify-between items-center">
              Up Next Queue <span>({queue.length})</span>
            </h4>
            {queue.length === 0 ? (
              <p className="text-xs text-gray-400">Queue is empty</p>
            ) : (
              queue.map((t, idx) => (
                <div key={t.id + idx} className="flex items-center justify-between py-2 border-b border-white/5 text-xs">
                  <span className="truncate">{t.title} - {t.artist}</span>
                  <button onClick={() => removeFromQueue(t.id)} className="text-red-400 p-1"><Trash2 size={12} /></button>
                </div>
              ))
            )}
          </div>
        )}

        <audio ref={audioRef} />
      </footer>
    </>
  );
}