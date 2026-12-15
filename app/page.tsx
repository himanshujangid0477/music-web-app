"use client"; 
import Link from "next/link";
import { tracks } from "./data/tracks";
import { useAudioStore } from "./store/audio";
import { Play, Plus } from "lucide-react";

export default function Home() {
  const { addToQueue } = useAudioStore();
  return (
    <main className="p-6 pb-28 space-y-8">
      <h1 className="text-3xl font-bold">Your Library</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tracks.map((t) => (
          <Link key={t.id} href={`/track/${t.id}`} className="group block p-4 rounded-xl border border-white/10 hover:border-blue-500 transition">
            <img src={t.cover} className="w-full h-48 object-cover rounded-lg mb-3" alt="" />
            <h3 className="font-semibold">{t.title}</h3>
            <p className="text-sm text-gray-400">{t.artist}</p>
            <button
              onClick={(e) => { e.stopPropagation(); addToQueue(t); }}
              className="mt-3 flex items-center gap-1 text-xs text-blue-400 hover:underline"
            >
              <Plus size={14} /> Add to queue
            </button>
          </Link>
        ))}
      </div>

      <section>
        <h2 className="text-xl font-bold mb-4">Made for you</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {tracks.map((t) => (
            <Link key={t.id} href={`/track/${t.id}`} className="min-w-[140px] flex-shrink-0">
              <img src={t.cover} className="w-full h-40 object-cover rounded-lg mb-2" alt="" />
              <div className="font-medium truncate">{t.title}</div>
              <div className="text-xs text-gray-400 truncate">{t.artist}</div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-4">Recently played</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {tracks.slice(0, 4).map((t) => (
            <Link key={t.id} href={`/track/${t.id}`} className="p-4 rounded-xl border border-white/10 hover:border-blue-500 transition">
              <img src={t.cover} className="w-full h-40 object-cover rounded-lg mb-3" alt="" />
              <h3 className="font-semibold">{t.title}</h3>
              <p className="text-sm text-gray-400">{t.artist}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}