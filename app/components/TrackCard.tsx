"use client";

import { Play, Pause } from "lucide-react";
import { Track } from "../data/tracks";
import { useAudioStore } from "../store/audio";
import { TrackContextMenu } from "./TrackContextMenu";
import Link from "next/link";

export function TrackCard({ track, queueContext }: { track: Track; queueContext?: Track[] }) {
  const { currentTrack, isPlaying, playTrack, togglePlay } = useAudioStore();
  const isCurrent = currentTrack?.id === track.id;

  const handlePlay = () => {
    if (isCurrent) togglePlay();
    else playTrack(track, queueContext);
  };

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/track-id", track.id);
      }}
      className="group relative bg-zinc-900/70 hover:bg-zinc-900 border border-white/5 hover:border-white/15 rounded-2xl p-3.5 transition flex flex-col gap-3"
    >
      <div className="relative aspect-square rounded-xl overflow-hidden bg-zinc-800">
        <img
          src={track.cover}
          alt={track.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        <button
          onClick={handlePlay}
          className="absolute bottom-2.5 right-2.5 w-11 h-11 rounded-full flex items-center justify-center text-zinc-950 shadow-xl opacity-95 group-hover:scale-105 transition"
          style={{ backgroundColor: "var(--theme-accent)" }}
          aria-label={`Play ${track.title}`}
        >
          {isCurrent && isPlaying ? (
            <Pause className="w-5 h-5 fill-current" />
          ) : (
            <Play className="w-5 h-5 fill-current ml-0.5" />
          )}
        </button>
      </div>

      <div className="flex items-start justify-between gap-2 min-w-0">
        <div className="min-w-0">
          <Link
            href={`/track/${track.id}`}
            className="font-semibold text-sm hover:underline block truncate"
            style={isCurrent ? { color: "var(--theme-accent)" } : undefined}
          >
            {track.title}
          </Link>
          <Link href={`/artist/${track.artistId}`} className="text-xs text-zinc-400 hover:text-white block truncate">
            {track.artist}
          </Link>
        </div>
        <TrackContextMenu track={track} />
      </div>
    </div>
  );
}
