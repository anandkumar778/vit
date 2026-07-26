"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

const gallery: GalleryItem[] = [
  {
    id: "communication",
    title: "Enhancing Communication",
    subtitle: "Encouraging Innovation",
    image: "/gallery.png",
  },
  {
    id: "sports",
    title: "Sports & Athletics",
    subtitle: "Building Character",
    image: "/sport.png",
  },
  {
    id: "music",
    title: "Music & Arts",
    subtitle: "Fostering Creativity",
    image: "/gallery-music.jpg",
  },
  {
    id: "literature",
    title: "Literature",
    subtitle: "Enhancing Expression",
    image: "/gallery-literature.jpg",
  },
  {
    id: "science",
    title: "Science & Innovation",
    subtitle: "Sparking Curiosity",
    image: "/gallery-science.jpg",
  },
  {
    id: "leadership",
    title: "Leadership",
    subtitle: "Shaping Tomorrow",
    image: "/gallery-leadership.jpg",
  },
];

export default function PhotoGallerySection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState({ widthPct: 25, leftPct: 0 });

  const updateThumb = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const widthPct = Math.max((clientWidth / scrollWidth) * 100, 8);
    const maxLeftPct = 100 - widthPct;
    const scrollableMax = scrollWidth - clientWidth;
    const leftPct =
      scrollableMax > 0 ? (scrollLeft / scrollableMax) * maxLeftPct : 0;
    setThumb({ widthPct, leftPct });
  }, []);

  // Let people drag the track itself to scroll, not just the cards.
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const scrollFromClientX = (clientX: number) => {
    const track = trackRef.current;
    const el = scrollerRef.current;
    if (!track || !el) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    el.scrollLeft = ratio * (el.scrollWidth - el.clientWidth);
  };

  const onTrackPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    scrollFromClientX(e.clientX);
  };
  const onTrackPointerMove = (e: React.PointerEvent) => {
    if (draggingRef.current) scrollFromClientX(e.clientX);
  };
  const stopDragging = () => {
    draggingRef.current = false;
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-cyan-500 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-3">
            Life At Pavna
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-indigo-950 tracking-tight">
            Photo Gallery
          </h2>
        </div>
      </div>

      {/* ── Scrollable row ─────────────────────── */}
      <div
        ref={scrollerRef}
        onScroll={updateThumb}
        className="
          flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory
          pl-4 sm:pl-6 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+2rem))]
          pr-4 sm:pr-6 pb-2 scroll-smooth cursor-grab active:cursor-grabbing
          [-ms-overflow-style:none] [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {gallery.map((item) => (
          <div
            key={item.id}
            className="
              group relative shrink-0 snap-start
              w-[78%] xs:w-[65%] sm:w-[46%] lg:w-[23%]
              aspect-[3/4] rounded-2xl overflow-hidden shadow-lg
            "
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 78vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/95 via-indigo-950/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
              <h3 className="text-white font-extrabold text-base sm:text-lg leading-snug">
                {item.title}
              </h3>
              <p className="mt-1 text-indigo-400 text-xs sm:text-sm font-semibold uppercase tracking-wide">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Custom visible scrollbar */}
        <div
          ref={trackRef}
          onPointerDown={onTrackPointerDown}
          onPointerMove={onTrackPointerMove}
          onPointerUp={stopDragging}
          onPointerLeave={stopDragging}
          className="relative mt-6 sm:mt-8 h-1.5 rounded-full bg-indigo-100 cursor-pointer select-none"
        >
          <div
            className="absolute top-0 h-1.5 rounded-full bg-indigo-600 transition-[left] duration-150"
            style={{ width: `${thumb.widthPct}%`, left: `${thumb.leftPct}%` }}
          />
        </div>

        {/* View Gallery CTA */}
        <div className="flex justify-center mt-8 sm:mt-10">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-orange-600 text-white font-semibold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full shadow-lg shadow-orange-500/30 transition-all hover:scale-105 active:scale-95"
          >
            View Gallery
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
