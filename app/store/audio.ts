import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Track } from "../data/tracks";

type AudioState = {
  currentTrack: Track | null;
  queue: Track[];
  isPlaying: boolean;
  volume: number;
  repeat: "all" | "one" | "off";
  shuffle: boolean;
  playlists: Record<string, Track[]>;
  isExpanded: boolean;
  themeColor: string;
  setTrack: (t: Track | null) => void;
  playPause: () => void;
  next: () => void;
  prev: () => void;
  addToQueue: (t: Track) => void;
  removeFromQueue: (id: string) => void;
  createPlaylist: (name: string) => void;
  renamePlaylist: (oldName: string, newName: string) => void;
  deletePlaylist: (name: string) => void;
  toggleExpanded: () => void;
  setThemeColor: (color: string) => void;
};

export const useAudioStore = create<AudioState>()(
  persist(
    (set, get) => ({
      currentTrack: null,
      queue: [],
      isPlaying: false,
      volume: 0.8,
      repeat: "off",
      shuffle: false,
      playlists: {},
      isExpanded: false,
      themeColor: "#3b82f6",
      setTrack: (t) => set({ currentTrack: t, isPlaying: !!t }),
      playPause: () => set((s) => ({ isPlaying: !s.isPlaying })),
      next: () => {
        const { queue, currentTrack } = get();
        if (!currentTrack || queue.length === 0) return;
        const idx = queue.findIndex((t) => t.id === currentTrack.id);
        const nextTrack = queue[idx + 1] ?? queue[0];
        set({ currentTrack: nextTrack, isPlaying: true });
      },
      prev: () => {
        const { queue, currentTrack } = get();
        if (!currentTrack || queue.length === 0) return;
        const idx = queue.findIndex((t) => t.id === currentTrack.id);
        const prevTrack = queue[idx - 1] ?? queue[queue.length - 1];
        set({ currentTrack: prevTrack, isPlaying: true });
      },
      addToQueue: (t) => set((s) => ({ queue: [...s.queue, t] })),
      removeFromQueue: (id) =>
        set((s) => ({ queue: s.queue.filter((t) => t.id !== id) })),
      createPlaylist: (name) =>
        set((s) => ({ playlists: { ...s.playlists, [name]: [] } })),
      renamePlaylist: (oldName, newName) =>
        set((s) => {
          const updated = { ...s.playlists };
          updated[newName] = updated[oldName] || [];
          delete updated[oldName];
          return { playlists: updated };
        }),
      deletePlaylist: (name) =>
        set((s) => {
          const updated = { ...s.playlists };
          delete updated[name];
          return { playlists: updated };
        }),
      toggleExpanded: () => set((s) => ({ isExpanded: !s.isExpanded })),
      setThemeColor: (color) => set({ themeColor: color }),
    }),
    { name: "music-app-storage", storage: createJSONStorage(() => localStorage) }
  )
);