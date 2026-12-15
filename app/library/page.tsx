"use client";
import { useState } from "react";
import { useAudioStore } from "../store/audio";
import { tracks } from "../data/tracks";
import { Trash2, Edit2, Search, Plus } from "lucide-react";

export default function Library() {
  const { playlists, createPlaylist, renamePlaylist, deletePlaylist, setTrack, addToQueue } = useAudioStore();
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");
  const [editName, setEditName] = useState<string | null>(null);
  const [newNameVal, setNewNameVal] = useState("");

  const filteredTracks = tracks.filter(
    (t) => t.title.toLowerCase().includes(search.toLowerCase()) || t.artist.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 pb-28 space-y-8 text-white min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-3xl font-bold">Library & Search</h1>
        <div className="relative w-full md:w-72">
          <Search size={16} className="absolute left-3 top-3 text-gray-400" />
          <input
            suppressHydrationWarning
            autoComplete="off"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search titles, artists..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-zinc-900 border border-white/10 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Playlist Creation */}
      <section className="bg-zinc-900/50 p-4 rounded-xl border border-white/10 space-y-4">
        <h2 className="font-semibold text-lg">Create New Playlist</h2>
        <div className="flex gap-2">
          <input
            suppressHydrationWarning
            autoComplete="off"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Playlist name..."
            className="px-3 py-2 rounded-lg bg-black border border-white/10 text-sm flex-1"
          />
          <button
            onClick={() => { if (name) { createPlaylist(name); setName(""); } }}
            className="px-4 py-2 bg-blue-600 rounded-lg text-sm font-medium hover:bg-blue-500 flex items-center gap-1"
          >
            <Plus size={16} /> Create
          </button>
        </div>
      </section>

      {/* Search Results / Tracks */}
      <section className="space-y-4">
        <h2 className="font-semibold text-lg">Tracks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredTracks.map((t) => (
            <div key={t.id} className="p-3 bg-zinc-900 rounded-lg border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => setTrack(t)}>
                <img src={t.cover} className="w-10 h-10 rounded object-cover" alt="" />
                <div>
                  <div className="font-medium text-sm">{t.title}</div>
                  <div className="text-xs text-gray-400">{t.artist}</div>
                </div>
              </div>
              <button onClick={() => addToQueue(t)} className="text-xs bg-white/10 px-2.5 py-1.5 rounded hover:bg-white/20">
                + Queue
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* User Playlists with Rename/Delete */}
      <section className="space-y-4">
        <h2 className="font-semibold text-lg">Your Playlists</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(playlists).map(([pName, pTracks]) => (
            <div key={pName} className="p-4 bg-zinc-900 rounded-xl border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-2">
                  {editName === pName ? (
                    <input
                      suppressHydrationWarning
                      autoComplete="off"
                      value={newNameVal}
                      onChange={(e) => setNewNameVal(e.target.value)}
                      onBlur={() => { renamePlaylist(pName, newNameVal); setEditName(null); }}
                      className="bg-black text-sm px-2 py-1 rounded border border-blue-500"
                      autoFocus
                    />
                  ) : (
                    <h3 className="font-bold text-base">{pName}</h3>
                  )}
                  <div className="flex items-center gap-1">
                    <button onClick={() => { setEditName(pName); setNewNameVal(pName); }} className="p-1 text-gray-400 hover:text-white">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => deletePlaylist(pName)} className="p-1 text-red-400 hover:text-red-300">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mb-3">{pTracks.length} tracks</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}