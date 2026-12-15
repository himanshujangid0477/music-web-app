"use client";
import { useEffect } from "react";
import { useAudioStore } from "../store/audio";

export function useMediaSession() {
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    const { playPause, next, prev } = useAudioStore.getState();
    navigator.mediaSession.setActionHandler("play", playPause);
    navigator.mediaSession.setActionHandler("pause", playPause);
    navigator.mediaSession.setActionHandler("previoustrack", prev);
    navigator.mediaSession.setActionHandler("nexttrack", next);
  }, []);
}