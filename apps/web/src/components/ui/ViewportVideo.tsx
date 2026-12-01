"use client";

import { useEffect, useRef, useState } from "react";

interface ViewportVideoProps {
  src: string;
  poster?: string;
  className?: string;
}

export default function ViewportVideo({ src, poster, className = "" }: ViewportVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (!hasPlayed) {
              video.play().catch(() => {
                // Autoplay may be blocked, that's ok
              });
              setHasPlayed(true);
            } else {
              video.play().catch(() => {});
            }
          } else {
            setIsVisible(false);
            video.pause();
          }
        });
      },
      {
        rootMargin: "50px",
        threshold: 0.25,
      }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [hasPlayed]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      className={`w-full h-full object-cover ${className}`}
      aria-hidden="true"
    />
  );
}