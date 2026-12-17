"use client";

import { useParams } from "next/navigation";
import { ALBUMS, TRACKS } from "../../data/tracks";
import { useAudioStore } from "../../store/audio";
import { TrackCard } from "../../components/TrackCard";
import { Play } from "lucide-react";
import Link from "next/link";

export default function AlbumPage() {
  const { id } = useParams<{ id: string }>();
  const album = ALBUMS.find((a) => a.id === id) || ALBUMS[0];
  const albumTracks = TRACKS.filter((t) => t.albumId === album.id && t.type === "music");
  const { playTrack } = useAudioStore();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-end">
        <img src={album.cover} alt={album.title} className="w-48 h-48 rounded-2xl object-cover shadow-xl" />
        <div className="space-y-2 text-center sm:text-left">
          <span className="text-xs uppercase tracking-widest text-zinc-400">Album • {album.year}</span>
          <h1 className="text-3xl font-bold">{album.title}</h1>
          <Link href={`/artist/${album.artistId}`} className="text-sm text-zinc-300 hover:underline block">
            {album.artist}
          </Link>
          {albumTracks.length > 0 && (
            <button
              onClick={() => playTrack(albumTracks[0], albumTracks)}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-zinc-950"
              style={{ backgroundColor: "var(--theme-accent)" }}
            >
              <Play className="w-4 h-4 fill-current" /> Play Album
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {albumTracks.map((t) => (
          <TrackCard key={t.id} track={t} queueContext={albumTracks} />
        ))}
      </div>
    </div>
  );
}
