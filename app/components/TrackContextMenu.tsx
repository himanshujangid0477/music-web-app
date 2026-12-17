"use client";

import { useState } from "react";
import { MoreVertical, ListPlus, Plus, Check } from "lucide-react";
import { Track } from "../data/tracks";
import { useAudioStore } from "../store/audio";
import Link from "next/link";

export function TrackContextMenu({ track }: { track: Track }) {
  const [open, setOpen] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const { playlists, addToQueue, addTrackToPlaylist, createPlaylist } = useAudioStore();

  const handleCreateAndAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;
    createPlaylist(newPlaylistName, track.id);
    setNewPlaylistName("");
    setOpen(false);
  };

  return (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition"
        aria-label="Track options"
      >
        <MoreVertical className="w-4 h-4" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-1 w-56 rounded-xl bg-zinc-900 border border-white/15 shadow-2xl p-1.5 z-50 text-sm">
            <button
              onClick={() => {
                addToQueue(track);
                setOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 text-left"
            >
              <ListPlus className="w-4 h-4" />
              <span>Add to Queue</span>
            </button>

            <Link
              href={`/track/${track.id}`}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-white/10 text-zinc-300"
            >
              View Track & Lyrics
            </Link>

            <div className="my-1 border-t border-white/10" />
            <p className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Add to Playlist
            </p>

            <div className="max-h-32 overflow-y-auto space-y-0.5">
              {playlists.map((pl) => {
                const alreadyAdded = pl.trackIds.includes(track.id);
                return (
                  <button
                    key={pl.id}
                    onClick={() => {
                      addTrackToPlaylist(pl.id, track.id);
                      setOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg hover:bg-white/10 text-left text-xs"
                  >
                    <span className="truncate">{pl.name}</span>
                    {alreadyAdded && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleCreateAndAdd} className="mt-1.5 pt-1.5 border-t border-white/10 flex gap-1">
              <input
                type="text"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                placeholder="New playlist..."
                className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-white/30"
              />
              <button
                type="submit"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
                title="Create playlist"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
