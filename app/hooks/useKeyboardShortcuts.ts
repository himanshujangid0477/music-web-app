"use client";

import { useEffect } from "react";
import { useAudioStore } from "../store/audio";

export function useKeyboardShortcuts() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }

      const state = useAudioStore.getState();

      switch (e.code) {
        case "Space":
          e.preventDefault();
          state.togglePlay();
          break;
        case "ArrowRight":
          e.preventDefault();
          state.seekTo(Math.min(state.duration, state.currentTime + 5));
          break;
        case "ArrowLeft":
          e.preventDefault();
          state.seekTo(Math.max(0, state.currentTime - 5));
          break;
        case "ArrowUp":
          e.preventDefault();
          state.setVolume(state.volume + 0.1);
          break;
        case "ArrowDown":
          e.preventDefault();
          state.setVolume(state.volume - 0.1);
          break;
        case "KeyM":
          state.toggleMute();
          break;
        case "KeyS":
          state.toggleShuffle();
          break;
        case "KeyR":
          state.cycleRepeat();
          break;
        case "KeyL":
          state.toggleLyrics();
          break;
        case "KeyQ":
          state.toggleQueue();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
}
