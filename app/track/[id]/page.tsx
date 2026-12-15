"use client";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState, Suspense } from "react";
import { useAudioStore } from "../../store/audio";
import { tracks } from "../../data/tracks";
import { Pause, Play, Volume2, VolumeOff, Palette } from "lucide-react";

function TrackContent() {
  const { id } = useParams();
  const track = tracks.find((t) => t.id === id);
  const { isPlaying, volume, playPause, setTrack, setThemeColor } = useAudioStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [lyricIndex, setLyricIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!track) return;
    setTrack(track);

    const audio = new Audio(track.audio);
    audioRef.current = audio;
    audio.volume = volume;

    // Safely attempt play and handle promise rejection [3]
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Audio play error:", err);
        }
      });
    }

    // Audio Visualizer
    let animationFrameId: number;
    let ctx: AudioContext | null = null;
    try {
      ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const src = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      src.connect(analyser);
      analyser.connect(ctx.destination);
      const canvas = canvasRef.current;

      if (canvas) {
        const c = canvas.getContext("2d")!;
        const data = new Uint8Array(analyser.frequencyBinCount);
        const draw = () => {
          animationFrameId = requestAnimationFrame(draw);
          analyser.getByteFrequencyData(data);
          c.clearRect(0, 0, canvas.width, canvas.height);
          const barW = (canvas.width / data.length) * 2.5;
          let x = 0;
          for (let i = 0; i < data.length; i++) {
            const h = data[i];
            c.fillStyle = `rgb(${h},100,200)`;
            c.fillRect(x, canvas.height - h / 2, barW, h);
            x += barW + 1;
          }
        };
        draw();
      }
    } catch (e) {
      // Ignore audio context re-binding errors
    }

    // Time-synced lyrics interval
    const interval = setInterval(() => {
      if (!audioRef.current) return;
      const time = audioRef.current.currentTime;
      const idx = track.lyrics.findLastIndex((l) => l.time <= time);
      if (idx !== -1 && idx !== lyricIndex) setLyricIndex(idx);
      setThemeColor("#3b82f6");
    }, 500);

    return () => {
      clearInterval(interval);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (ctx && ctx.state !== "closed") {
        ctx.close();
      }
    };
  }, [track, setTrack, setThemeColor]);

  // Sync play/pause state from global store safely
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      const p = audioRef.current.play();
      if (p !== undefined) p.catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  if (!track) return <div className="p-10 text-white">Track not found</div>;

  return (
    <div className="p-6 pb-28 min-h-screen flex flex-col items-center justify-center gap-6 text-white">
      <img src={track.cover} className="w-64 h-64 rounded-2xl shadow-2xl" alt="" />
      <h1 className="text-4xl font-bold">{track.title}</h1>
      <p className="text-xl text-gray-300">{track.artist} • {track.album}</p>

      <canvas ref={canvasRef} className="w-full max-w-md h-32 bg-black/50 rounded-lg border border-white/10" />

      <div className="bg-white/10 p-4 rounded-xl w-full max-w-md">
        <h3 className="font-semibold mb-2">Lyrics</h3>
        <div className="space-y-2">
          {track.lyrics.map((l, i) => (
            <div
              key={i}
              className={`text-sm transition-colors ${i === lyricIndex ? "text-blue-400 font-medium" : "text-gray-300"}`}
            >
              {l.text}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={playPause} className="p-4 bg-white text-black rounded-full hover:scale-105 transition">
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button className="p-2 hover:bg-white/10 rounded-full">
          {volume > 0 ? <Volume2 size={20} /> : <VolumeOff size={20} />}
        </button>
        <button className="p-2 hover:bg-white/10 rounded-full">
          <Palette size={20} />
        </button>
      </div>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="p-10 text-white">Loading track...</div>}>
      <TrackContent />
    </Suspense>
  );
}