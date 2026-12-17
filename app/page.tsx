"use client";

import { useMemo } from "react";
import { TRACKS, PODCASTS } from "./data/tracks";
import { useAudioStore } from "./store/audio";
import { TrackCard } from "./components/TrackCard";
import Link from "next/link";
import { Sparkles, History } from "lucide-react";

export default function HomePage() {
  const recentlyPlayedIds = useAudioStore((s) => s.recentlyPlayed);

  const recentTracks = useMemo(() => {
    const mapped = recentlyPlayedIds
      .map((id) => TRACKS.find((t) => t.id === id))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
    return mapped.length > 0 ? mapped : TRACKS.slice(0, 4);
  }, [recentlyPlayedIds]);

  const madeForYou = useMemo(() => {
    const tagCounts: Record<string, number> = {};
    recentTracks.forEach((t) =>
      t.tags.forEach((tag) => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      })
    );
    const topTag = Object.entries(tagCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "chill";
    const recommended = TRACKS.filter((t) => t.type === "music" && t.tags.includes(topTag));
    return recommended.length >= 4
      ? recommended.slice(0, 4)
      : TRACKS.filter((t) => t.type === "music").slice(0, 4);
  }, [recentTracks]);

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <section>
        <h1 className="text-3xl font-bold tracking-tight">Good Listening</h1>
        <p className="text-zinc-400 text-sm mt-1">
          Audio keeps playing seamlessly across all pages. Shortcuts: Space, Arrows, M, S, R, L, Q.
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5" style={{ color: "var(--theme-accent)" }} />
          <h2 className="text-xl font-bold">Recently Played</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {recentTracks.slice(0, 4).map((track) => (
            <TrackCard key={track.id} track={track} queueContext={recentTracks} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5" style={{ color: "var(--theme-accent)" }} />
          <h2 className="text-xl font-bold">Made For You</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {madeForYou.map((track) => (
            <TrackCard key={track.id} track={track} queueContext={madeForYou} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Featured Podcasts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PODCASTS.map((pod) => (
            <Link
              key={pod.id}
              href={`/podcast/${pod.id}`}
              className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/70 hover:bg-zinc-900 border border-white/5 hover:border-white/15 transition"
            >
              <img src={pod.cover} alt={pod.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-zinc-400">{pod.category}</span>
                <h3 className="font-semibold truncate">{pod.title}</h3>
                <p className="text-xs text-zinc-400 truncate">{pod.host}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
