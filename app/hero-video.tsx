"use client";

import { useEffect, useRef, useState } from "react";

const MOBILE_SRC = "/videos/mobile.mp4";
const DESKTOP_SRC = "/videos/desktop.mp4";

function pickSource() {
  const width = window.innerWidth;
  const portrait = window.innerHeight >= window.innerWidth;

  if (width < 768) return MOBILE_SRC;
  if (width < 1024) return portrait ? MOBILE_SRC : DESKTOP_SRC;
  return DESKTOP_SRC;
}

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState(MOBILE_SRC);

  useEffect(() => {
    const update = () => setSrc(pickSource());
    update();
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    void video.play().catch(() => undefined);
  }, [src]);

  return (
    <main className="fixed inset-0 h-dvh w-screen overflow-hidden bg-navy">
      <video
        ref={videoRef}
        key={src}
        className="h-full w-full object-cover"
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Video de Be You Agency"
      />
    </main>
  );
}
