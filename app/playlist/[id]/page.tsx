"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useAudioStore } from "../../store/audio";
import { TRACKS } from "../../data/tracks";
import { Play, Trash2, Edit3, Check } from "lucide-react";

export default function PlaylistPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { playlists, renamePlaylist, deletePlaylist, removeTrackFromPlaylist, playTrack } = useAudioStore();

  const playlist = playlists.find((p) => p.id === id);
  const [editing, setEditing] = useState(false);
  const [titleInput, setTitleInput] = useState(playlist?.name || "");

  if (!playlist) {
    return <div className="text-zinc-400">Playlist not found.</div>;
  }

  const playlistTracks = playlist.trackIds
    .map((tid) => TRACKS.find((t) => t.id === tid))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const handleSaveRename = () => {
    renamePlaylist(playlist.id, titleInput);
    setEditing(false);
  };

  const handleDelete = () => {
    deletePlaylist(playlist.id);
    router.push("/library");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest text-zinc-400">Custom Playlist</span>
          {editing ? (
            <div className="flex items-center gap-2">
              <input
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                className="bg-zinc-900 border border-white/20 rounded-xl px-3 py-1.5 text-2xl font-bold"
              />
              <button onClick={handleSaveRename} className="p-2 rounded-xl bg-white/10 hover:bg-white/20">
                <Check className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <h1 className="text-3xl sm:text-4xl font-bold">{playlist.name}</h1>
              <button
                onClick={() => {
                  setTitleInput(playlist.name);
                  setEditing(true);
                }}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10"
                title="Rename playlist"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
          )}
          <p className="text-sm text-zinc-400">{playlistTracks.length} tracks</p>
        </div>

        <div className="flex items-center gap-3">
          {playlistTracks.length > 0 && (
            <button
              onClick={() => playTrack(playlistTracks[0], playlistTracks)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-zinc-950"
              style={{ backgroundColor: "var(--theme-accent)" }}
            >
              <Play className="w-4 h-4 fill-current" /> Play All
            </button>
          )}
          <button
            onClick={handleDelete}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-red-500/15 text-red-400 hover:bg-red-500/25 text-sm"
          >
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      </div>

      {playlistTracks.length === 0 ? (
        <p className="text-zinc-400 text-sm">
          This playlist is empty. Add tracks using the three-dot menu on any track or drag a track card onto this playlist in the sidebar.
        </p>
      ) : (
        <div className="space-y-2">
          {playlistTracks.map((track, idx) => (
            <div
              key={track.id}
              className="flex items-center justify-between gap-4 p-3 rounded-xl bg-zinc-900/60 hover:bg-zinc-900 border border-white/5"
            >
              <button
                onClick={() => playTrack(track, playlistTracks)}
                className="flex items-center gap-3 text-left flex-1 min-w-0"
              >
                <span className="text-xs text-zinc-500 w-5">{idx + 1}</span>
                <img src={track.cover} alt={track.title} className="w-10 h-10 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="font-medium text-sm truncate">{track.title}</p>
                  <p className="text-xs text-zinc-400 truncate">{track.artist}</p>
                </div>
              </button>
              <button
                onClick={() => removeTrackFromPlaylist(playlist.id, track.id)}
                className="p-2 text-zinc-500 hover:text-red-400"
                title="Remove from playlist"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
