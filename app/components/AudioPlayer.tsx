"use client";

import {
  Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Repeat1,
  Volume2, VolumeX, Maximize2, Minimize2, ListMusic, Mic2,
} from "lucide-react";
import { useAudioStore } from "../store/audio";
import { CanvasVisualizer } from "./CanvasVisualizer";
import { SyncedLyrics } from "./SyncedLyrics";
import Link from "next/link";

function formatTime(sec: number) {
  if (!sec || isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export function AudioPlayer({ analyserNode }: { analyserNode: AnalyserNode | null }) {
  const {
    currentTrack, isPlaying, currentTime, duration, volume, isMuted, shuffle, repeat,
    isExpandedPlayer, isQueueOpen, isLyricsOpen, togglePlay, playNext, playPrev,
    seekTo, setVolume, toggleMute, toggleShuffle, cycleRepeat, toggleExpandedPlayer,
    toggleQueue, toggleLyrics,
  } = useAudioStore();

  if (!currentTrack) return null;

  return (
    <>
      {isExpandedPlayer && (
        <div
          className="fixed inset-0 z-50 bg-zinc-950/95 backdrop-blur-2xl flex flex-col p-6 md:p-10 overflow-y-auto"
          style={{ backgroundImage: "radial-gradient(circle at top, var(--theme-bg-tint), transparent 65%)" }}
        >
          <div className="flex items-center justify-between max-w-6xl w-full mx-auto mb-6">
            <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">
              Now Playing • {currentTrack.type}
            </span>
            <button onClick={toggleExpandedPlayer} className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
              <Minimize2 className="w-5 h-5" />
            </button>
          </div>

          <div className="max-w-6xl w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col items-center lg:items-start gap-6">
              <img src={currentTrack.cover} alt={currentTrack.title} className="w-60 h-60 sm:w-72 sm:h-72 rounded-2xl object-cover shadow-2xl border border-white/10" />
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold">{currentTrack.title}</h2>
                <Link href={`/artist/${currentTrack.artistId}`} onClick={toggleExpandedPlayer} className="text-zinc-400 hover:text-white text-base">
                  {currentTrack.artist}
                </Link>
              </div>
              <CanvasVisualizer analyserNode={analyserNode} />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
                <Mic2 className="w-4 h-4" style={{ color: "var(--theme-accent)" }} />
                <span>Time-Synced Lyrics (Click any line to seek)</span>
              </div>
              <SyncedLyrics />
            </div>
          </div>

          <div className="max-w-3xl w-full mx-auto mt-8 space-y-3">
            <div className="flex items-center gap-3 text-xs text-zinc-400">
              <span className="w-10 text-right">{formatTime(currentTime)}</span>
              <input type="range" min={0} max={duration || 100} value={currentTime} onChange={(e) => seekTo(Number(e.target.value))} className="flex-1 cursor-pointer" style={{ accentColor: "var(--theme-accent)" }} />
              <span className="w-10">{formatTime(duration)}</span>
            </div>

            <div className="flex items-center justify-center gap-6">
              <button onClick={toggleShuffle} className="p-2" style={{ color: shuffle ? "var(--theme-accent)" : "#71717a" }}><Shuffle className="w-5 h-5" /></button>
              <button onClick={playPrev} className="p-2 text-zinc-200 hover:text-white"><SkipBack className="w-6 h-6" /></button>
              <button onClick={togglePlay} className="w-14 h-14 rounded-full flex items-center justify-center text-zinc-950 shadow-lg" style={{ backgroundColor: "var(--theme-accent)" }}>
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
              </button>
              <button onClick={playNext} className="p-2 text-zinc-200 hover:text-white"><SkipForward className="w-6 h-6" /></button>
              <button onClick={cycleRepeat} className="p-2" style={{ color: repeat !== "off" ? "var(--theme-accent)" : "#71717a" }}>
                {repeat === "one" ? <Repeat1 className="w-5 h-5" /> : <Repeat className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="fixed bottom-0 left-0 right-0 h-24 bg-zinc-950/95 backdrop-blur-xl border-t border-white/10 px-4 z-40 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0 w-1/4">
          <button onClick={toggleExpandedPlayer} className="relative group shrink-0">
            <img src={currentTrack.cover} alt={currentTrack.title} className="w-14 h-14 rounded-xl object-cover border border-white/10" />
          </button>
          <div className="min-w-0">
            <Link href={`/track/${currentTrack.id}`} className="font-semibold text-sm hover:underline block truncate">{currentTrack.title}</Link>
            <Link href={`/artist/${currentTrack.artistId}`} className="text-xs text-zinc-400 hover:text-white block truncate">{currentTrack.artist}</Link>
          </div>
        </div>

        <div className="flex flex-col items-center max-w-xl w-2/4 gap-1.5">
          <div className="flex items-center gap-4">
            <button onClick={toggleShuffle} className="hidden sm:block" style={{ color: shuffle ? "var(--theme-accent)" : "#71717a" }}><Shuffle className="w-4 h-4" /></button>
            <button onClick={playPrev} className="text-zinc-300 hover:text-white"><SkipBack className="w-5 h-5" /></button>
            <button onClick={togglePlay} className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-950" style={{ backgroundColor: "var(--theme-accent)" }}>
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </button>
            <button onClick={playNext} className="text-zinc-300 hover:text-white"><SkipForward className="w-5 h-5" /></button>
            <button onClick={cycleRepeat} className="hidden sm:block" style={{ color: repeat !== "off" ? "var(--theme-accent)" : "#71717a" }}>
              {repeat === "one" ? <Repeat1 className="w-4 h-4" /> : <Repeat className="w-4 h-4" />}
            </button>
          </div>

          <div className="w-full flex items-center gap-2 text-[11px] text-zinc-400">
            <span className="w-8 text-right">{formatTime(currentTime)}</span>
            <input type="range" min={0} max={duration || 100} value={currentTime} onChange={(e) => seekTo(Number(e.target.value))} className="flex-1 h-1 cursor-pointer" style={{ accentColor: "var(--theme-accent)" }} />
            <span className="w-8">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 sm:gap-3 w-1/4">
          <button onClick={() => (!isExpandedPlayer ? toggleExpandedPlayer() : toggleLyrics())} className={`hidden md:block p-1.5 rounded-lg ${isLyricsOpen ? "bg-white/10" : "text-zinc-400 hover:text-white"}`} title="Lyrics & Visualizer (L)">
            <Mic2 className="w-4 h-4" />
          </button>
          <button onClick={toggleQueue} className="p-1.5 rounded-lg" style={{ color: isQueueOpen ? "var(--theme-accent)" : "#a1a1aa" }} title="Queue (Q)">
            <ListMusic className="w-4 h-4" />
          </button>
          <div className="hidden sm:flex items-center gap-1.5">
            <button onClick={toggleMute} className="p-1.5 text-zinc-400 hover:text-white" title="Mute (M)">
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input type="range" min={0} max={1} step={0.02} value={isMuted ? 0 : volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-20 h-1 cursor-pointer" style={{ accentColor: "var(--theme-accent)" }} />
          </div>
          <button onClick={toggleExpandedPlayer} className="p-1.5 rounded-lg text-zinc-400 hover:text-white" title="Expand Player">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </>
  );
}
