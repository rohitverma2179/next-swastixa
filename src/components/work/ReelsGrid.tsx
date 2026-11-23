"use client";

import React, { memo, useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

const ReelItem = memo(({ item, index, activeId, onVisible }: any) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isManualPlaying, setIsManualPlaying] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  // Pre-enable video tag mounting for first 6 reels so top rows are immediately loaded
  const [shouldLoad, setShouldLoad] = useState(() => index < 6);
  const [isMobile, setIsMobile] = useState(false);

  const posterSrc = item.poster || `/posters/${item.id}.webp`;
  const videoSrc = `${item.video}#t=0.001`;

  // Detect mobile & touch devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        window.innerWidth < 768 ||
          ("ontouchstart" in window && window.innerWidth < 1024),
      );
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Progressive loading observer for video elements as user scrolls
  useEffect(() => {
    if (shouldLoad) return undefined;
    const node = containerRef.current;
    if (!node || !("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad]);

  // Mobile viewport visibility observer: automatically marks in-view reel as active
  useEffect(() => {
    if (!isMobile) return undefined;
    const node = containerRef.current;
    if (!node || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onVisible(item.id);
        }
      },
      {
        rootMargin: "-20% 0px -20% 0px",
        threshold: 0.15,
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isMobile, item.id, onVisible]);

  const isActive = activeId === item.id;

  // Ref callback to setup Safari & WebKit inline video properties
  const setVideoRef = useCallback(
    (el: HTMLVideoElement | null) => {
      videoRef.current = el;
      if (el) {
        el.muted = isMobile ? isAudioMuted : !isHovered && !isManualPlaying;
        el.defaultMuted = true;
        el.playsInline = true;
        el.setAttribute("muted", "");
        el.setAttribute("playsinline", "");
        el.setAttribute("webkit-playsinline", "");

        if (!el.src && item.video) {
          el.src = videoSrc;
        }

        try {
          if (el.currentTime === 0) el.currentTime = 0.001;
        } catch (_) {}
      }
    },
    [isMobile, isAudioMuted, isHovered, isManualPlaying, item.video, videoSrc],
  );

  // Playback orchestration
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    if (isMobile) {
      // Mobile / iOS: Active reel in center viewport plays automatically (muted by default)
      if (isActive) {
        video.muted = isAudioMuted;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            if (!video.muted) {
              video.muted = true;
              setIsAudioMuted(true);
              video.play().catch(() => {});
            }
          });
        }
      } else {
        if (!video.paused) {
          video.pause();
        }
      }
    } else {
      // Desktop: play on hover or click
      if (isHovered || isManualPlaying) {
        video.muted = false;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            video.muted = true;
            video.play().catch(() => {});
          });
        }
      } else {
        if (!video.paused) {
          video.pause();
        }
        video.currentTime = 0.001;
      }
    }
  }, [shouldLoad, isMobile, isActive, isHovered, isManualPlaying, isAudioMuted]);

  // Click / tap handler
  const handleCardClick = () => {
    if (isMobile) {
      // Mobile: Tap toggles audio (Instagram style) with user gesture
      const video = videoRef.current;
      if (video) {
        const nextMuted = !isAudioMuted;
        setIsAudioMuted(nextMuted);
        video.muted = nextMuted;
        if (video.paused) {
          video.play().catch(() => {});
        }
      }
    } else {
      // Desktop: Click toggles play/pause state
      setIsManualPlaying((prev) => !prev);
    }
  };

  return (
    <motion.div
      ref={containerRef}
      data-reel-item
      data-reel-id={item.id}
      initial={{ opacity: 0, y: isMobile ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "150px" }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        if (!isMobile) setIsManualPlaying(false);
      }}
      onClick={handleCardClick}
      className="relative aspect-9/16 rounded-2xl overflow-hidden bg-neutral-900 group cursor-pointer border border-white/10"
    >
      {/* 1. Instant Crisp Poster Thumbnail (Visible immediately on 0ms load across all browsers) */}
      <img
        src={posterSrc}
        alt={item.title || "Reel preview"}
        loading={index < 8 ? "eager" : "lazy"}
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 pointer-events-none ${
          isVideoPlaying ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* 2. Video Element with media fragment #t=0.001 and native poster */}
      {shouldLoad && (
        <video
          ref={setVideoRef}
          src={videoSrc}
          poster={posterSrc}
          loop
          muted
          playsInline
          preload="metadata"
          onPlaying={() => setIsVideoPlaying(true)}
          onPause={() => setIsVideoPlaying(false)}
          onEnded={() => setIsVideoPlaying(false)}
          className={`w-full h-full object-cover transition-transform duration-700 md:group-hover:scale-102 ${
            isVideoPlaying ? "opacity-100" : "opacity-95"
          }`}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Gradient Overlay for styling */}
      <div className="absolute inset-0 bg-linear-to-t via-transparent to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 pointer-events-none"></div>

      {/* Play Icon Overlay for Desktop (visible when idle/not playing) */}
      {!isMobile && !isHovered && !isManualPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300">
          <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20">
            <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1" />
          </div>
        </div>
      )}

      {/* Sound Indicator for Mobile (Instagram style: Muted vs Audio On) */}
      {isMobile && (
        <div className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center pointer-events-none z-10 transition-opacity duration-300 border border-white/10">
          {!isAudioMuted ? (
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M5 10v4a2 2 0 002 2h2.586l3.707 3.707A1 1 0 0015 19V5a1 1 0 00-1.707-.707L9.586 10H7a2 2 0 00-2 2z"
              />
            </svg>
          ) : (
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
              />
            </svg>
          )}
        </div>
      )}
    </motion.div>
  );
});

ReelItem.displayName = "ReelItem";

const shuffleArray = (array: any[]) => {
  if (!array) return [];
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const ReelsGrid = ({ reels }: any) => {
  const [shuffledReels, setShuffledReels] = useState(() => shuffleArray(reels));
  const [activeReelId, setActiveReelId] = useState<number | string | null>(
    () => reels[0]?.id || null,
  );
  const containerRef = useRef<HTMLElement | null>(null);
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    setShuffledReels(shuffleArray(reels));
  }, [reels]);

  const handleReelVisible = useCallback((id: number | string) => {
    setActiveReelId(id);
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-black px-4 py-10 md:py-20">
      <div className="max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
          {shuffledReels.map((item: any, index: number) => (
            <ReelItem
              key={item.id}
              item={item}
              index={index}
              activeId={activeReelId}
              onVisible={handleReelVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(ReelsGrid);