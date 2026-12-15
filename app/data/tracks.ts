export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  cover: string;
  audio: string;
  duration: number;
  lyrics: { time: number; text: string }[];
};

export const tracks: Track[] = [
  {
    id: "1",
    title: "Sunset Drive",
    artist: "Luna Waves",
    album: "Coastal",
    cover: "https://via.placeholder.com/400",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: 210,
    lyrics: [
      { time: 0, text: "Driving down the coast" },
      { time: 5, text: "Sunset in the rearview" },
    ],
  },
  {
    id: "2",
    title: "Neon Nights",
    artist: "Synth City",
    album: "Midnight",
    cover:"https://via.placeholder.com/400",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: 180,
    lyrics: [
      { time: 0, text: "City lights awake" },
      { time: 4, text: "Electric in the air" },
    ],
  },
];