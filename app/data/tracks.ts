export interface LyricLine { time: number; text: string; }
export interface Track {
  id: string; type: "music" | "podcast"; title: string; artist: string; artistId: string;
  album: string; albumId: string; podcastId?: string; cover: string; audioUrl: string;
  duration: number; tags: string[]; description?: string; lyrics: LyricLine[];
}
export interface Album { id: string; title: string; artist: string; artistId: string; year: number; cover: string; }
export interface Artist { id: string; name: string; genre: string; bio: string; avatar: string; }
export interface Podcast { id: string; title: string; host: string; category: string; description: string; cover: string; }

const makeCover = (c1: string, c2: string, label: string) => {
    const ns = "http" + "://www.w" + "3.org/2000/svg";

  const svg = `<svg xmlns="${ns}" width="400" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><text x="200" y="205" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="30" font-weight="bold">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const makeLyrics = (lines: string[], duration: number): LyricLine[] =>
  lines.map((text, idx) => ({ time: idx * Math.max(4, Math.floor(duration / lines.length)), text }));

const C1 = makeCover("#06b6d4", "#3b82f6", "LUNA WAVES");
const C2 = makeCover("#f59e0b", "#ef4444", "KAIRO BEATS");
const C3 = makeCover("#8b5cf6", "#ec4899", "NOVA PULSE");
const C4 = makeCover("#10b981", "#047857", "ECHO CANYON");
const P1 = makeCover("#2563eb", "#1e3a8a", "FUTURE STACK");
const P2 = makeCover("#db2777", "#831843", "DESIGN & SOUND");
const P3 = makeCover("#059669", "#064e3b", "MINDFUL");

export const ARTISTS: Artist[] = [
  { id: "art-1", name: "Luna Waves", genre: "Synthwave / Chill", bio: "Atmospheric electronic producer crafting late-night coastal soundscapes.", avatar: C1 },
  { id: "art-2", name: "Kairo Beats", genre: "Lo-Fi / Hip-Hop", bio: "Tokyo-based beatmaker blending warm vinyl textures with jazzy chords.", avatar: C2 },
  { id: "art-3", name: "Nova Pulse", genre: "Electronic / Ambient", bio: "Modular synth explorer inspired by deep space and kinetic rhythms.", avatar: C3 },
  { id: "art-4", name: "Echo Canyon", genre: "Indie / Acoustic", bio: "Desert folk duo recording organic acoustic harmonies under open skies.", avatar: C4 },
];

export const ALBUMS: Album[] = [
  { id: "alb-1", title: "Midnight Horizon", artist: "Luna Waves", artistId: "art-1", year: 2025, cover: C1 },
  { id: "alb-2", title: "Rainy Shibuya", artist: "Kairo Beats", artistId: "art-2", year: 2024, cover: C2 },
  { id: "alb-3", title: "Orbital Drift", artist: "Nova Pulse", artistId: "art-3", year: 2026, cover: C3 },
  { id: "alb-4", title: "Red Rock Sessions", artist: "Echo Canyon", artistId: "art-4", year: 2025, cover: C4 },
];

export const PODCASTS: Podcast[] = [
  { id: "pod-1", title: "Future Stack Radio", host: "Aarav Mehta", category: "Technology", description: "Weekly deep dives into web architecture and AI engineering.", cover: P1 },
  { id: "pod-2", title: "Design & Sound", host: "Clara Vance", category: "Culture", description: "How audio engineering and cinema scores shape human emotion.", cover: P2 },
  { id: "pod-3", title: "Mindful Momentum", host: "Dr. Samira Rao", category: "Wellness", description: "Science-backed habits for deep focus and creative longevity.", cover: P3 },
];

const MP3 = (n: number) => `synth://track-${n}`;
const L = ["City lights reflect across the harbor glass", "Chasing silver shadows as the hours pass", "Turn the radio up into the midnight air", "Static fades away without a single care", "Every neon wave is pulling us along", "Dancing on the edge of an unfinished song", "Hold the horizon steady in your eyes", "We are wide awake beneath electric skies"];

export const TRACKS: Track[] = [
  { id: "t-1", type: "music", title: "Neon Tide", artist: "Luna Waves", artistId: "art-1", album: "Midnight Horizon", albumId: "alb-1", cover: C1, audioUrl: MP3(1), duration: 180, tags: ["synthwave", "chill"], lyrics: makeLyrics(L, 180) },
  { id: "t-2", type: "music", title: "Velvet Skyline", artist: "Luna Waves", artistId: "art-1", album: "Midnight Horizon", albumId: "alb-1", cover: C1, audioUrl: MP3(2), duration: 195, tags: ["synthwave", "night"], lyrics: makeLyrics(L, 195) },
  { id: "t-3", type: "music", title: "Coffee at 2AM", artist: "Kairo Beats", artistId: "art-2", album: "Rainy Shibuya", albumId: "alb-2", cover: C2, audioUrl: MP3(3), duration: 150, tags: ["lofi", "focus"], lyrics: makeLyrics(L, 150) },
  { id: "t-4", type: "music", title: "Paper Lanterns", artist: "Kairo Beats", artistId: "art-2", album: "Rainy Shibuya", albumId: "alb-2", cover: C2, audioUrl: MP3(4), duration: 165, tags: ["lofi", "study"], lyrics: makeLyrics(L, 165) },
  { id: "t-5", type: "music", title: "Zero Gravity", artist: "Nova Pulse", artistId: "art-3", album: "Orbital Drift", albumId: "alb-3", cover: C3, audioUrl: MP3(5), duration: 210, tags: ["electronic", "ambient"], lyrics: makeLyrics(L, 210) },
  { id: "t-6", type: "music", title: "Solar Wind", artist: "Nova Pulse", artistId: "art-3", album: "Orbital Drift", albumId: "alb-3", cover: C3, audioUrl: MP3(6), duration: 190, tags: ["electronic", "energy"], lyrics: makeLyrics(L, 190) },
  { id: "t-7", type: "music", title: "Canyon Dust", artist: "Echo Canyon", artistId: "art-4", album: "Red Rock Sessions", albumId: "alb-4", cover: C4, audioUrl: MP3(7), duration: 175, tags: ["indie", "acoustic"], lyrics: makeLyrics(L, 175) },
  { id: "t-8", type: "music", title: "Silver Creek", artist: "Echo Canyon", artistId: "art-4", album: "Red Rock Sessions", albumId: "alb-4", cover: C4, audioUrl: MP3(8), duration: 160, tags: ["indie", "folk"], lyrics: makeLyrics(L, 160) },
  { id: "t-9", type: "music", title: "Glass Harbor", artist: "Luna Waves", artistId: "art-1", album: "Midnight Horizon", albumId: "alb-1", cover: C1, audioUrl: MP3(9), duration: 185, tags: ["synthwave", "night"], lyrics: makeLyrics(L, 185) },
  { id: "t-10", type: "music", title: "Kyoto Morning", artist: "Kairo Beats", artistId: "art-2", album: "Rainy Shibuya", albumId: "alb-2", cover: C2, audioUrl: MP3(10), duration: 170, tags: ["lofi", "focus"], lyrics: makeLyrics(L, 170) },
  { id: "ep-1", type: "podcast", title: "Ep 42: Web Audio & Browser Graphics", artist: "Aarav Mehta", artistId: "art-1", album: "Future Stack Radio", albumId: "alb-1", podcastId: "pod-1", cover: P1, audioUrl: MP3(11), duration: 240, tags: ["tech", "podcast"], description: "How Web Audio API AnalyserNode and HTML5 Canvas power 60fps audio visualizers.", lyrics: makeLyrics(["Welcome to Future Stack Radio.", "Today we unpack Web Audio AnalyserNode.", "FFT frequency bins drive Canvas bars.", "Always resume AudioContext on click."], 240) },
  { id: "ep-2", type: "podcast", title: "Ep 43: State Persistence Without a Backend", artist: "Aarav Mehta", artistId: "art-1", album: "Future Stack Radio", albumId: "alb-1", podcastId: "pod-1", cover: P1, audioUrl: MP3(12), duration: 220, tags: ["tech", "podcast"], description: "Using Zustand persist and localStorage for instant queues and playlists.", lyrics: makeLyrics(["Welcome back to Future Stack Radio.", "Users expect queues to survive reloads.", "Zustand persist hydrates state cleanly."], 220) },
  { id: "ep-3", type: "podcast", title: "Ep 18: Why Color Shapes How We Hear", artist: "Clara Vance", artistId: "art-2", album: "Design & Sound", albumId: "alb-2", podcastId: "pod-2", cover: P2, audioUrl: MP3(13), duration: 205, tags: ["design", "podcast"], description: "How album artwork and dynamic UI theming transform digital listening.", lyrics: makeLyrics(["Welcome to Design and Sound.", "Album colors set the emotional mood.", "Canvas sampling extracts vibrant accents."], 205) },
  { id: "ep-4", type: "podcast", title: "Ep 09: Deep Work & Acoustic Anchors", artist: "Dr. Samira Rao", artistId: "art-3", album: "Mindful Momentum", albumId: "alb-3", podcastId: "pod-3", cover: P3, audioUrl: MP3(14), duration: 195, tags: ["wellness", "podcast"], description: "Using instrumental playlists as cognitive triggers for deep flow.", lyrics: makeLyrics(["Hello, I am Dr. Samira Rao.", "Consistent soundscapes trigger deep focus.", "Build a dedicated 45-minute work playlist."], 195) },
];
