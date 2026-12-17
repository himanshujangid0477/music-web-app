"use client";

import { Suspense } from "react";
import { useAudioEngine } from "../hooks/useAudioEngine";
import { useColorTheme } from "../hooks/useColorTheme";
import { useKeyboardShortcuts } from "../hooks/useKeyboardShortcuts";
import { useMediaSession } from "../hooks/useMediaSession";
import { Sidebar } from "./Sidebar";
import { AudioPlayer } from "./AudioPlayer";
import { QueueDrawer } from "./QueueDrawer";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const { analyserNode } = useAudioEngine();
  useColorTheme();
  useKeyboardShortcuts();
  useMediaSession();

  return (
    <div
      className="min-h-screen flex flex-col md:flex-row transition-colors duration-700"
      style={{
        backgroundImage: `radial-gradient(ellipse at top left, var(--theme-bg-tint), transparent 50%)`,
      }}
    >
      <Suspense fallback={<div className="hidden md:block w-64 shrink-0 bg-zinc-950 border-r border-white/10" />}>
        <Sidebar />
      </Suspense>
      <main className="flex-1 min-w-0 p-4 sm:p-8 pb-40">
        <Suspense fallback={<div className="animate-pulse text-zinc-500">Loading...</div>}>
          {children}
        </Suspense>
      </main>
      <QueueDrawer />
      <AudioPlayer analyserNode={analyserNode} />
    </div>
  );
}
