"use client";

import { useParams } from "next/navigation";
import { PODCASTS, TRACKS } from "../../data/tracks";
import { useAudioStore } from "../../store/audio";
import { TrackContextMenu } from "../../components/TrackContextMenu";
import { Play, Pause } from "lucide-react";

export default function PodcastPage() {
  const { id } = useParams<{ id: string }>();
  const podcast = PODCASTS.find((p) => p.id === id) || PODCASTS[0];
  const episodes = TRACKS.filter((t) => t.podcastId === podcast.id);
  const { currentTrack, isPlaying, playTrack, togglePlay } = useAudioStore();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-end">
        <img src={podcast.cover} alt={podcast.title} className="w-48 h-48 rounded-2xl object-cover shadow-xl" />
        <div className="space-y-2 text-center sm:text-left">
          <span className="text-xs uppercase tracking-widest text-zinc-400">Podcast • {podcast.category}</span>
          <h1 className="text-3xl font-bold">{podcast.title}</h1>
          <p className="text-sm font-medium text-zinc-300">Hosted by {podcast.host}</p>
          <p className="text-sm text-zinc-400 max-w-2xl">{podcast.description}</p>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Episodes ({episodes.length})</h2>
        <div className="space-y-3">
          {episodes.map((ep) => {
            const isCurrent = currentTrack?.id === ep.id;
            return (
              <div
                key={ep.id}
                className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-900/70 border border-white/10"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <button
                    onClick={() => (isCurrent ? togglePlay() : playTrack(ep, episodes))}
                    className="w-11 h-11 rounded-full flex items-center justify-center text-zinc-950 shrink-0"
                    style={{ backgroundColor: "var(--theme-accent)" }}
                  >
                    {isCurrent && isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                  </button>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-base truncate">{ep.title}</h3>
                    <p className="text-xs text-zinc-400 line-clamp-2 mt-0.5">{ep.description}</p>
                  </div>
                </div>
                <TrackContextMenu track={ep} />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
