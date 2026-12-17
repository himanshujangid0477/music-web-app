"use client";

import { useParams } from "next/navigation";
import { TRACKS } from "../../data/tracks";
import { useAudioStore } from "../../store/audio";
import { Play, Pause, ListPlus } from "lucide-react";
import { SyncedLyrics } from "../../components/SyncedLyrics";
import Link from "next/link";

export default function TrackDetailPage() {
  const { id } = useParams<{ id: string }>();
  const track = TRACKS.find((t) => t.id === id) || TRACKS[0];
  const { currentTrack, isPlaying, playTrack, togglePlay, addToQueue } = useAudioStore();
  const isCurrent = currentTrack?.id === track.id;

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-end">
        <img src={track.cover} alt={track.title} className="w-52 h-52 rounded-2xl object-cover shadow-2xl" />
        <div className="space-y-3 text-center sm:text-left">
          <span className="text-xs uppercase tracking-widest text-zinc-400">{track.type}</span>
          <h1 className="text-3xl sm:text-4xl font-bold">{track.title}</h1>
          <div className="text-sm text-zinc-300 space-x-2">
            <Link href={`/artist/${track.artistId}`} className="hover:underline font-medium">
              {track.artist}
            </Link>
            <span>•</span>
            <Link href={`/album/${track.albumId}`} className="text-zinc-400 hover:underline">
              {track.album}
            </Link>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3 pt-2">
            <button
              onClick={() => (isCurrent ? togglePlay() : playTrack(track))}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-zinc-950"
              style={{ backgroundColor: "var(--theme-accent)" }}
            >
              {isCurrent && isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isCurrent && isPlaying ? "Pause" : "Play"}</span>
            </button>
            <button
              onClick={() => addToQueue(track)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-sm"
            >
              <ListPlus className="w-4 h-4" /> Add to Queue
            </button>
          </div>
        </div>
      </div>

      {track.description && <p className="text-zinc-300 text-sm">{track.description}</p>}

      <div className="space-y-2">
        <h2 className="text-lg font-bold">Lyrics / Transcript</h2>
        {isCurrent ? (
          <SyncedLyrics />
        ) : (
          <div className="p-5 rounded-2xl bg-zinc-900/70 border border-white/10 space-y-2 text-sm text-zinc-300">
            {track.lyrics.map((l, i) => (
              <p key={i}>{l.text}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
