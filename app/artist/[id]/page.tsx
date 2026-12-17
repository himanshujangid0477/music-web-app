"use client";

import { useParams } from "next/navigation";
import { ARTISTS, TRACKS, ALBUMS } from "../../data/tracks";
import { TrackCard } from "../../components/TrackCard";
import Link from "next/link";

export default function ArtistPage() {
  const { id } = useParams<{ id: string }>();
  const artist = ARTISTS.find((a) => a.id === id) || ARTISTS[0];
  const artistTracks = TRACKS.filter((t) => t.artistId === artist.id && t.type === "music");
  const artistAlbums = ALBUMS.filter((a) => a.artistId === artist.id);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-end">
        <img src={artist.avatar} alt={artist.name} className="w-40 h-40 rounded-full object-cover shadow-xl" />
        <div className="space-y-2 text-center sm:text-left">
          <span className="text-xs uppercase tracking-widest text-zinc-400">{artist.genre}</span>
          <h1 className="text-3xl sm:text-4xl font-bold">{artist.name}</h1>
          <p className="text-sm text-zinc-400 max-w-xl">{artist.bio}</p>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Popular Tracks</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {artistTracks.map((t) => (
            <TrackCard key={t.id} track={t} queueContext={artistTracks} />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Discography</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {artistAlbums.map((alb) => (
            <Link key={alb.id} href={`/album/${alb.id}`} className="bg-zinc-900/70 p-3.5 rounded-2xl space-y-2">
              <img src={alb.cover} alt={alb.title} className="aspect-square rounded-xl object-cover w-full" />
              <p className="font-semibold text-sm">{alb.title}</p>
              <p className="text-xs text-zinc-400">{alb.year}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
