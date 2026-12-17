"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Track, TRACKS } from "../data/tracks";

export interface Playlist {
  id: string;
  name: string;
  trackIds: string[];
  createdAt: number;
}

interface AudioState {
  currentTrack: Track | null;
  queue: Track[];
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  shuffle: boolean;
  repeat: "off" | "all" | "one";
  recentlyPlayed: string[];
  playlists: Playlist[];

  isExpandedPlayer: boolean;
  isQueueOpen: boolean;
  isLyricsOpen: boolean;
  seekRequest: number | null;

  playTrack: (track: Track, newQueue?: Track[]) => void;
  togglePlay: () => void;
  setIsPlaying: (playing: boolean) => void;
  playNext: () => void;
  playPrev: () => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  seekTo: (time: number) => void;
  clearSeekRequest: () => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;

  addToQueue: (track: Track) => void;
  removeFromQueue: (trackId: string) => void;
  reorderQueue: (newQueue: Track[]) => void;
  clearQueue: () => void;

  createPlaylist: (name: string, initialTrackId?: string) => string;
  renamePlaylist: (id: string, name: string) => void;
  deletePlaylist: (id: string) => void;
  addTrackToPlaylist: (playlistId: string, trackId: string) => void;
  removeTrackFromPlaylist: (playlistId: string, trackId: string) => void;

  setExpandedPlayer: (open: boolean) => void;
  toggleExpandedPlayer: () => void;
  toggleQueue: () => void;
  toggleLyrics: () => void;
}

export const useAudioStore = create<AudioState>()(
  persist(
    (set, get) => ({
      currentTrack: TRACKS[0],
      queue: TRACKS.slice(0, 6),
      isPlaying: false,
      currentTime: 0,
      duration: TRACKS[0].duration,
      volume: 0.8,
      isMuted: false,
      shuffle: false,
      repeat: "off",
      recentlyPlayed: ["t-1", "t-3", "t-5", "ep-1"],
      playlists: [
        { id: "pl-1", name: "Late Night Coding", trackIds: ["t-1", "t-3", "t-5", "t-9"], createdAt: 1730000000000 },
        { id: "pl-2", name: "Morning Acoustic", trackIds: ["t-7", "t-8", "t-10"], createdAt: 1730000100000 },
      ],

      isExpandedPlayer: false,
      isQueueOpen: false,
      isLyricsOpen: false,
      seekRequest: null,

      playTrack: (track, newQueue) => {
        const state = get();
        const updatedRecent = [track.id, ...state.recentlyPlayed.filter((id) => id !== track.id)].slice(0, 12);
        const updatedQueue = newQueue
          ? newQueue
          : state.queue.some((t) => t.id === track.id)
          ? state.queue
          : [track, ...state.queue];

        set({
          currentTrack: track,
          queue: updatedQueue,
          isPlaying: true,
          currentTime: 0,
          duration: track.duration,
          recentlyPlayed: updatedRecent,
        });
      },

      togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
      setIsPlaying: (playing) => set({ isPlaying: playing }),

      playNext: () => {
        const { currentTrack, queue, shuffle, repeat } = get();
        if (!currentTrack || queue.length === 0) return;

        if (repeat === "one") {
          set({ seekRequest: 0, isPlaying: true });
          return;
        }

        if (shuffle && queue.length > 1) {
          const candidates = queue.filter((t) => t.id !== currentTrack.id);
          const randomTrack = candidates[Math.floor(Math.random() * candidates.length)];
          get().playTrack(randomTrack);
          return;
        }

        const idx = queue.findIndex((t) => t.id === currentTrack.id);
        if (idx >= 0 && idx < queue.length - 1) {
          get().playTrack(queue[idx + 1]);
        } else if (repeat === "all") {
          get().playTrack(queue[0]);
        } else {
          set({ isPlaying: false });
        }
      },

      playPrev: () => {
        const { currentTrack, queue, currentTime } = get();
        if (!currentTrack) return;
        if (currentTime > 4) {
          set({ seekRequest: 0 });
          return;
        }
        const idx = queue.findIndex((t) => t.id === currentTrack.id);
        if (idx > 0) {
          get().playTrack(queue[idx - 1]);
        } else {
          set({ seekRequest: 0 });
        }
      },

      setCurrentTime: (time) => set({ currentTime: time }),
      setDuration: (duration) => set({ duration }),
      seekTo: (time) => set({ seekRequest: Math.max(0, time), currentTime: Math.max(0, time) }),
      clearSeekRequest: () => set({ seekRequest: null }),

      setVolume: (vol) => set({ volume: Math.min(1, Math.max(0, vol)), isMuted: vol === 0 }),
      toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),
      toggleShuffle: () => set((s) => ({ shuffle: !s.shuffle })),
      cycleRepeat: () =>
        set((s) => ({
          repeat: s.repeat === "off" ? "all" : s.repeat === "all" ? "one" : "off",
        })),

      addToQueue: (track) =>
        set((s) => ({
          queue: s.queue.some((t) => t.id === track.id) ? s.queue : [...s.queue, track],
        })),

      removeFromQueue: (trackId) =>
        set((s) => ({
          queue: s.queue.filter((t) => t.id !== trackId),
        })),

      reorderQueue: (newQueue) => set({ queue: newQueue }),
      clearQueue: () =>
        set((s) => ({
          queue: s.currentTrack ? [s.currentTrack] : [],
        })),

      createPlaylist: (name, initialTrackId) => {
        const id = `pl-${Date.now()}`;
        const newPl: Playlist = {
          id,
          name: name.trim() || "Untitled Playlist",
          trackIds: initialTrackId ? [initialTrackId] : [],
          createdAt: Date.now(),
        };
        set((s) => ({ playlists: [newPl, ...s.playlists] }));
        return id;
      },

      renamePlaylist: (id, name) =>
        set((s) => ({
          playlists: s.playlists.map((pl) => (pl.id === id ? { ...pl, name: name.trim() || pl.name } : pl)),
        })),

      deletePlaylist: (id) =>
        set((s) => ({
          playlists: s.playlists.filter((pl) => pl.id !== id),
        })),

      addTrackToPlaylist: (playlistId, trackId) =>
        set((s) => ({
          playlists: s.playlists.map((pl) =>
            pl.id === playlistId && !pl.trackIds.includes(trackId)
              ? { ...pl, trackIds: [...pl.trackIds, trackId] }
              : pl
          ),
        })),

      removeTrackFromPlaylist: (playlistId, trackId) =>
        set((s) => ({
          playlists: s.playlists.map((pl) =>
            pl.id === playlistId ? { ...pl, trackIds: pl.trackIds.filter((id) => id !== trackId) } : pl
          ),
        })),

      setExpandedPlayer: (open) => set({ isExpandedPlayer: open }),
      toggleExpandedPlayer: () => set((s) => ({ isExpandedPlayer: !s.isExpandedPlayer })),
      toggleQueue: () => set((s) => ({ isQueueOpen: !s.isQueueOpen })),
      toggleLyrics: () => set((s) => ({ isLyricsOpen: !s.isLyricsOpen })),
    }),
    {
      name: "sonic-stream-storage-v1",
      partialize: (state) => ({
        currentTrack: state.currentTrack,
        queue: state.queue,
        volume: state.volume,
        isMuted: state.isMuted,
        shuffle: state.shuffle,
        repeat: state.repeat,
        recentlyPlayed: state.recentlyPlayed,
        playlists: state.playlists,
      }),
    }
  )
);