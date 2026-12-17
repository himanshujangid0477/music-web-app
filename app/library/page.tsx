"use client";

import { useState, useMemo } from "react";
import { Search, Plus } from "lucide-react";
import { TRACKS, ALBUMS, ARTISTS, PODCASTS } from "../data/tracks";
import { useAudioStore } from "../store/audio";
import { TrackCard } from "../components/TrackCard";
import Link from "next/link";

type FilterTab = "all" | "music" | "podcast" | "albums" | "artists" | "playlists";

export default function LibraryPage() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<FilterTab>("all");
  const { playlists, createPlaylist } = useAudioStore();

  const q = query.toLowerCase().trim();

  const filteredTracks = useMemo(
    () =>
      TRACKS.filter(
        (t) =>
          (tab === "all" || tab === t.type) &&
          (t.title.toLowerCase().includes(q) ||
            t.artist.toLowerCase().includes(q) ||
            t.tags.some((tag) => tag.includes(q)))
      ),
    [q, tab]
  );

  const filteredAlbums = useMemo(
    () => ALBUMS.filter((a) => a.title.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q)),
    [q]
  );

  const filteredArtists = useMemo(
    () => ARTISTS.filter((a) => a.name.toLowerCase().includes(q) || a.genre.toLowerCase().includes(q)),
    [q]
  );

  const filteredPodcasts = useMemo(
    () => PODCASTS.filter((p) => p.title.toLowerCase().includes(q) || p.host.toLowerCase().includes(q)),
    [q]
  );

  const tabs: { id: FilterTab; label: string }[] = [
    { id: "all", label: "All" },
    { id: "music", label: "Songs" },
    { id: "podcast", label: "Episodes" },
    { id: "albums", label: "Albums" },
    { id: "artists", label: "Artists" },
    { id: "playlists", label: "Playlists" },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Library</h1>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Instant search tracks, artists, tags..."
            className="w-full bg-zinc-900 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-white/30"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
              tab === item.id ? "text-zinc-950" : "bg-white/5 text-zinc-300 hover:bg-white/10"
            }`}
            style={tab === item.id ? { backgroundColor: "var(--theme-accent)" } : undefined}
          >
            {item.label}
          </button>
        ))}
      </div>

      {(tab === "all" || tab === "music" || tab === "podcast") && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold">
            {tab === "podcast" ? "Podcast Episodes" : "Tracks"} ({filteredTracks.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredTracks.map((track) => (
              <TrackCard key={track.id} track={track} queueContext={filteredTracks} />
            ))}
          </div>
        </section>
      )}

      {(tab === "all" || tab === "albums") && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Albums</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {filteredAlbums.map((alb) => (
              <Link
                key={alb.id}
                href={`/album/${alb.id}`}
                className="bg-zinc-900/70 hover:bg-zinc-900 border border-white/5 rounded-2xl p-3.5 transition space-y-2"
              >
                <img src={alb.cover} alt={alb.title} className="aspect-square rounded-xl object-cover w-full" />
                <p className="font-semibold text-sm truncate">{alb.title}</p>
                <p className="text-xs text-zinc-400 truncate">
                  {alb.artist} • {alb.year}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(tab === "all" || tab === "artists") && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Artists</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {filteredArtists.map((art) => (
              <Link
                key={art.id}
                href={`/artist/${art.id}`}
                className="bg-zinc-900/70 hover:bg-zinc-900 border border-white/5 rounded-2xl p-4 text-center transition space-y-2"
              >
                <img src={art.avatar} alt={art.name} className="w-24 h-24 rounded-full object-cover mx-auto" />
                <p className="font-semibold text-sm">{art.name}</p>
                <p className="text-xs text-zinc-400">{art.genre}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(tab === "all" || tab === "podcast") && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Shows & Podcasts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {filteredPodcasts.map((pod) => (
              <Link
                key={pod.id}
                href={`/podcast/${pod.id}`}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-900/70 hover:bg-zinc-900 border border-white/5"
              >
                <img src={pod.cover} alt={pod.title} className="w-16 h-16 rounded-xl object-cover" />
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">{pod.title}</p>
                  <p className="text-xs text-zinc-400 truncate">{pod.host}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(tab === "all" || tab === "playlists") && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Your Playlists ({playlists.length})</h2>
            <button
              onClick={() => createPlaylist(`Playlist #${playlists.length + 1}`)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-zinc-950"
              style={{ backgroundColor: "var(--theme-accent)" }}
            >
              <Plus className="w-3.5 h-3.5" /> New Playlist
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {playlists.map((pl) => (
              <Link
                key={pl.id}
                href={`/playlist/${pl.id}`}
                className="p-4 rounded-2xl bg-zinc-900/70 hover:bg-zinc-900 border border-white/10 space-y-1"
              >
                <p className="font-semibold truncate">{pl.name}</p>
                <p className="text-xs text-zinc-400">{pl.trackIds.length} tracks</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
