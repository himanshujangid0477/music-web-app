"use client";

import { useEffect, useRef, useState } from "react";
import { useAudioStore } from "../store/audio";

export function useAudioEngine() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const [analyserNode, setAnalyserNode] = useState<AnalyserNode | null>(null);

  const {
    currentTrack,
    isPlaying,
    volume,
    isMuted,
    seekRequest,
    setCurrentTime,
    clearSeekRequest,
    playNext,
  } = useAudioStore();

  // Initialize Web Audio Context + AnalyserNode
  const ensureAudioGraph = () => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.82;

      const masterGain = ctx.createGain();
      masterGain.gain.value = isMuted ? 0 : volume * 0.25;
      masterGain.connect(analyser);
      analyser.connect(ctx.destination);

      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      gainRef.current = masterGain;
      setAnalyserNode(analyser);
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
  };

  // Sync volume & mute
  useEffect(() => {
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setTargetAtTime(isMuted ? 0 : volume * 0.25, audioCtxRef.current.currentTime, 0.05);
    }
  }, [volume, isMuted]);

  // Handle seek
  useEffect(() => {
    if (seekRequest !== null) {
      setCurrentTime(seekRequest);
      clearSeekRequest();
    }
  }, [seekRequest, setCurrentTime, clearSeekRequest]);

  // Playback timer + melodic Web Audio synth engine
  useEffect(() => {
    if (!isPlaying || !currentTrack) return;
    ensureAudioGraph();

    const baseFreqs = [220, 261.63, 293.66, 329.63, 392.0, 440, 493.88, 523.25];
    const seed = currentTrack.id.charCodeAt(currentTrack.id.length - 1) % 4;
    let step = 0;

    const playNote = () => {
      const ctx = audioCtxRef.current;
      const dest = gainRef.current;
      if (!ctx || !dest || ctx.state !== "running") return;

      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const freq = baseFreqs[(step + seed) % baseFreqs.length] * (step % 4 === 0 ? 0.5 : 1);

      osc.type = currentTrack.type === "podcast" ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      noteGain.gain.setValueAtTime(0.001, ctx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.4, ctx.currentTime + 0.05);
      noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);

      osc.connect(noteGain);
      noteGain.connect(dest);
      osc.start();
      osc.stop(ctx.currentTime + 0.46);
      step++;
    };

    playNote();
    const noteInterval = setInterval(playNote, 500);

    const clockInterval = setInterval(() => {
      const state = useAudioStore.getState();
      if (state.currentTime + 0.25 >= state.duration) {
        playNext();
      } else {
        setCurrentTime(state.currentTime + 0.25);
      }
    }, 250);

    return () => {
      clearInterval(noteInterval);
      clearInterval(clockInterval);
    };
  }, [isPlaying, currentTrack, playNext, setCurrentTime]);

  return { analyserNode };
}
