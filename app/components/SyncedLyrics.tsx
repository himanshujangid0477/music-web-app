"use client";

import { useEffect, useRef } from "react";
import { useAudioStore } from "../store/audio";

export function SyncedLyrics() {
  const { currentTrack, currentTime, seekTo } = useAudioStore();
  const activeRef = useRef<HTMLButtonElement | null>(null);

  const lyrics = currentTrack?.lyrics || [];
  let activeIndex = 0;
  for (let i = 0; i < lyrics.length; i++) {
    if (currentTime >= lyrics[i].time) {
      activeIndex = i;
    } else {
      break;
    }
  }

  useEffect(() => {
    activeRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [activeIndex]);

  if (!currentTrack) return null;

  return (
    <div className="h-64 overflow-y-auto px-4 py-6 rounded-2xl bg-black/40 border border-white/10 space-y-3">
      {lyrics.map((line, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={idx}
            ref={isActive ? activeRef : null}
            onClick={() => seekTo(line.time)}
            className={`block w-full text-left transition-all duration-300 rounded-lg px-2 py-1 ${
              isActive ? "font-bold text-lg" : "text-zinc-500 hover:text-zinc-300 text-sm"
            }`}
            style={isActive ? { color: "var(--theme-accent)" } : undefined}
          >
            {line.text}
          </button>
        );
      })}
    </div>
  );
}
