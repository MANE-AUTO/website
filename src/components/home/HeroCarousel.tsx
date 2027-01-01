"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { HERO_SLIDES } from "@/data/hero-slides";

const SLIDE_MS = 6000;
const SWIPE_PX = 40;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = HERO_SLIDES.length;

  useEffect(() => {
    if (!playing || held || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Restarts on every slide change, so a manual move gets its full time
    const timer = setTimeout(() => setIndex((index + 1) % count), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index, playing, held, count]);

  const handleTouchEnd = (endX: number) => {
    if (touchStartX.current === null) return;
    const moved = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(moved) < SWIPE_PX) return;
    setIndex((index + (moved < 0 ? 1 : -1) + count) % count);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Workshop photos"
      className="relative aspect-[16/10] touch-pan-y overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl sm:aspect-[4/3]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => handleTouchEnd(e.changedTouches[0].clientX)}
    >
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            preload={i === 0}
            fetchPriority={i === 0 ? "high" : "low"}
            className="object-cover"
            style={{ objectPosition: slide.position }}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3.5 pt-12 pr-32 sm:p-4 sm:pt-14 sm:pr-32">
            <p className="text-xs font-semibold text-white">{slide.title}</p>
            <p className="text-[11px] text-gray-200">{slide.caption}</p>
          </div>
        </div>
      ))}

      {count > 1 && (
        <div className="absolute right-2 bottom-2 flex items-center">
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show photo ${i + 1} of ${count}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
              className="flex h-8 w-6 cursor-pointer items-center justify-center"
            >
              <span
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-4 bg-white" : "w-2 bg-white/60"
                }`}
              />
            </button>
          ))}
          <button
            type="button"
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying(!playing)}
            className="flex h-8 w-8 cursor-pointer items-center justify-center text-white motion-reduce:hidden"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>
      )}
    </div>
  );
}
