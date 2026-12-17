"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Library, Plus, Disc3, ListMusic } from "lucide-react";
import { useState } from "react";
import { useAudioStore } from "../store/audio";

export function Sidebar() {
  const pathname = usePathname();
  const { playlists, createPlaylist, addTrackToPlaylist } = useAudioStore();
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [dragOverPlaylistId, setDragOverPlaylistId] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createPlaylist(name);
    setName("");
    setCreating(false);
  };

  return (
    <>
      <aside className="hidden md:flex flex-col w-64 shrink-0 sticky top-0 h-screen bg-zinc-950 border-r border-white/10 p-4 pb-28 select-none"
>
        <Link href="/" className="flex items-center gap-2.5 px-2 py-3 mb-4">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-950 font-bold"
            style={{ backgroundColor: "var(--theme-accent)" }}
          >
            <Disc3 className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight">SonicStream</span>
        </Link>

        <nav className="space-y-1">
          <Link
            href="/"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
              pathname === "/" ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <Link
            href="/library"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
              pathname === "/library" ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Library className="w-4 h-4" />
            <span>Library & Search</span>
          </Link>
        </nav>

        <div className="mt-6 pt-6 border-t border-white/10 flex-1 flex flex-col min-h-0">
          <div className="flex items-center justify-between px-2 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Playlists</span>
            <button
              onClick={() => setCreating((c) => !c)}
              className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white"
              title="Create Playlist"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {creating && (
            <form onSubmit={handleCreate} className="mb-3 px-1">
              <input
                autoFocus
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Playlist name..."
                className="w-full bg-zinc-900 border border-white/15 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none"
              />
            </form>
          )}

          <div className="flex-1 overflow-y-auto space-y-1">
            {playlists.map((pl) => {
              const active = pathname === `/playlist/${pl.id}`;
              const isDragTarget = dragOverPlaylistId === pl.id;
              return (
                <Link
                  key={pl.id}
                  href={`/playlist/${pl.id}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverPlaylistId(pl.id);
                  }}
                  onDragLeave={() => setDragOverPlaylistId(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOverPlaylistId(null);
                    const trackId = e.dataTransfer.getData("text/track-id");
                    if (trackId) addTrackToPlaylist(pl.id, trackId);
                  }}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm transition border ${
                    isDragTarget
                      ? "border-emerald-400 bg-emerald-500/15 text-white"
                      : active
                      ? "border-transparent bg-white/10 text-white"
                      : "border-transparent text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ListMusic className="w-4 h-4 shrink-0" />
                    <span className="truncate">{pl.name}</span>
                  </div>
                  <span className="text-xs text-zinc-500">{pl.trackIds.length}</span>
                </Link>
              );
            })}
          </div>
          <p className="text-[11px] text-zinc-600 px-2 pt-2">
            Tip: Drag any track card onto a playlist to add it.
          </p>
        </div>
      </aside>

      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-zinc-950 border-b border-white/10 sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Disc3 className="w-5 h-5" style={{ color: "var(--theme-accent)" }} />
          <span>SonicStream</span>
        </Link>
        <div className="flex items-center gap-3 text-xs font-medium">
          <Link href="/" className={pathname === "/" ? "text-white" : "text-zinc-400"}>
            Home
          </Link>
          <Link href="/library" className={pathname === "/library" ? "text-white" : "text-zinc-400"}>
            Library
          </Link>
        </div>
      </header>
    </>
  );
}