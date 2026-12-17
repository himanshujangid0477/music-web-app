"use client";

import { useEffect } from "react";
import { useAudioStore } from "../store/audio";

export function useColorTheme() {
  const cover = useAudioStore((s) => s.currentTrack?.cover);

  useEffect(() => {
    if (!cover) return;

    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = cover;

    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = 32;
        canvas.height = 32;
        ctx.drawImage(img, 0, 0, 32, 32);
        const { data } = ctx.getImageData(0, 0, 32, 32);

        let r = 0, g = 0, b = 0, count = 0;
        for (let i = 0; i < data.length; i += 16) {
          const red = data[i];
          const green = data[i + 1];
          const blue = data[i + 2];
          const brightness = (red + green + blue) / 3;
          if (brightness > 35 && brightness < 225) {
            r += red;
            g += green;
            b += blue;
            count++;
          }
        }

        if (count > 0) {
          r = Math.min(255, Math.round((r / count) * 1.15));
          g = Math.min(255, Math.round((g / count) * 1.15));
          b = Math.min(255, Math.round((b / count) * 1.15));

          document.documentElement.style.setProperty("--theme-accent", `rgb(${r}, ${g}, ${b})`);
          document.documentElement.style.setProperty("--theme-bg-tint", `rgba(${r}, ${g}, ${b}, 0.16)`);
        }
      } catch {
        // Fallback to default theme
      }
    };
  }, [cover]);
}
