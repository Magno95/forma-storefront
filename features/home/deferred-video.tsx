"use client";

import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";

type Props = Omit<ComponentProps<"video">, "src" | "onPlay" | "onPause"> & {
  src: string;
  control?: { className: string; cta: string; icon: ReactNode };
};

export function DeferredVideo({ src, control, ...props }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === "undefined") return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        video.pause();
        return;
      }
      if (!motion.matches && !manuallyPaused.current) play(video, src);
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  function togglePlayback() {
    const video = ref.current;
    if (!video) return;
    manuallyPaused.current = !video.paused;
    if (video.paused) play(video, src);
    else video.pause();
  }

  return (
    <>
      <video
        {...props}
        ref={ref}
        onPlay={control ? () => setPlaying(true) : undefined}
        onPause={control ? () => setPlaying(false) : undefined}
        onEnded={control ? () => setPlaying(false) : undefined}
      />
      {control && (
        <button
          type="button"
          aria-label={playing ? "Pausa" : "Riproduci"}
          className={control.className}
          data-cta={control.cta}
          onClick={togglePlayback}
        >
          {control.icon}
        </button>
      )}
    </>
  );
}

function play(video: HTMLVideoElement, source: string) {
  if (!video.hasAttribute("src")) video.src = source;
  void video.play().catch(() => {
    // Playback can be blocked by browser policy or interrupted by scrolling.
  });
}
