"use client";

import { useEffect } from "react";
import { useAudioStore } from "../store/audio";

export function useMediaSession() {
  const currentTrack = useAudioStore((s) => s.currentTrack);

  useEffect(() => {
    if (!("mediaSession" in navigator) || !currentTrack) return;

    navigator.mediaSession.metadata = new MediaMetadata({
      title: currentTrack.title,
      artist: currentTrack.artist,
      album: currentTrack.album,
      artwork: [{ src: currentTrack.cover, sizes: "512x512", type: "image/jpeg" }],
    });

    const { togglePlay, playPrev, playNext } = useAudioStore.getState();
    navigator.mediaSession.setActionHandler("play", () => togglePlay());
    navigator.mediaSession.setActionHandler("pause", () => togglePlay());
    navigator.mediaSession.setActionHandler("previoustrack", () => playPrev());
    navigator.mediaSession.setActionHandler("nexttrack", () => playNext());
  }, [currentTrack]);
}
