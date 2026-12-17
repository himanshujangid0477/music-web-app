"use client";

import { useEffect, useRef } from "react";
import { useAudioStore } from "../store/audio";

export function CanvasVisualizer({ analyserNode }: { analyserNode: AnalyserNode | null }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isPlaying = useAudioStore((s) => s.isPlaying);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const bufferLength = analyserNode ? analyserNode.frequencyBinCount : 64;
    const dataArray = new Uint8Array(bufferLength);
    let phase = 0;

    const render = () => {
      animationId = requestAnimationFrame(render);
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      let hasLiveSignal = false;
      if (analyserNode && isPlaying) {
        analyserNode.getByteFrequencyData(dataArray);
        for (let i = 0; i < dataArray.length; i++) {
          if (dataArray[i] > 0) {
            hasLiveSignal = true;
            break;
          }
        }
      }

      const accent =
        getComputedStyle(document.documentElement).getPropertyValue("--theme-accent").trim() || "#10b981";
      const barCount = 42;
      const gap = 4;
      const barWidth = (width - gap * (barCount - 1)) / barCount;
      phase += 0.08;

      for (let i = 0; i < barCount; i++) {
        let value = 6;
        if (isPlaying) {
          if (hasLiveSignal) {
            value = dataArray[i] || 10;
          } else {
            const wave = Math.sin(phase + i * 0.35) * 0.5 + 0.5;
            const pulse = Math.cos(phase * 1.4 - i * 0.2) * 0.5 + 0.5;
            value = 30 + (wave * 0.6 + pulse * 0.4) * 180;
          }
        }

        const barHeight = Math.max(4, (value / 255) * height * 0.9);
        const x = i * (barWidth + gap);
        const y = height - barHeight;

        ctx.fillStyle = accent;
        ctx.globalAlpha = isPlaying ? 0.85 : 0.25;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 4);
        ctx.fill();
      }
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, [analyserNode, isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      width={520}
      height={110}
      className="w-full h-24 rounded-xl bg-black/30 border border-white/10 p-2"
    />
  );
}
