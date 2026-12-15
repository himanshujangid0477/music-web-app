"use client";
import { useMediaSession } from "../hooks/useMediaSession";
import AudioPlayer from "./AudioPlayer";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  useMediaSession();
  return (
    <>
      {children}
      <AudioPlayer />
    </>
  );
}