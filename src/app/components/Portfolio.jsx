"use client";

import { useState } from "react";
import Image from "next/image";
import { realEstateVideos, talkingHeadVideos } from "../data/portfolio";
import { BRAND, getYouTubeThumbnail } from "../lib/constants";
import VideoModal from "./VideoModal";

const CATEGORIES = [
  {
    id: "real-estate-editing",
    label: "Real Estate Editing",
    subtitle:
      "Cinematic property showcases and walkthrough edits designed to captivate buyers and elevate your listings.",
    videos: realEstateVideos,
  },
  {
    id: "talking-head-editing",
    label: "Talking Head Editing",
    subtitle:
      "High-retention personal branding, podcast highlights, and talking head reels built for social growth.",
    videos: talkingHeadVideos,
  },
];

function PlayIcon({ className = "h-10 w-10" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function VideoCard({ video, onOpenVideo }) {
  const [thumbSrc, setThumbSrc] = useState(getYouTubeThumbnail(video.videoId));

  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <button
        type="button"
        onClick={() => onOpenVideo(video)}
        className="relative aspect-video w-full shrink-0 overflow-hidden bg-surface text-left"
        aria-label={`Play ${video.title}`}
      >
        <Image
          src={thumbSrc}
          alt={video.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          onError={() => {
            if (!thumbSrc.includes("mqdefault")) {
              setThumbSrc(getYouTubeThumbnail(video.videoId, "mqdefault"));
            }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10 transition-colors duration-300 group-hover:from-black/80" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-brand shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-all duration-300 group-hover:scale-110 group-hover:bg-white sm:h-24 sm:w-24">
            <span className="absolute inset-0 animate-[pulse-ring_2s_ease-out_infinite] rounded-full bg-white/50" />
            <PlayIcon className="relative ml-1.5 h-10 w-10 sm:h-12 sm:w-12" />
          </span>
        </div>
      </button>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-lg font-bold leading-snug tracking-tight sm:text-xl">
          {video.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {video.description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Starting at
            </p>
            <p className="mt-1 text-2xl font-extrabold text-brand">{video.price}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onOpenVideo(video)}
            className="btn-outline w-full py-3"
          >
            Watch Video
          </button>
          <a
            href={BRAND.whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full py-3"
          >
            Book On WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [activeVideo, setActiveVideo] = useState(null);

  const scrollToCategory = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <section
        id="video-editing"
        className="pt-4 pb-12 scroll-mt-28 bg-surface/40"
      >
        <div className="section-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-eyebrow">Portfolio</p>
            <h2 className="section-heading mt-2">Video Editing</h2>
            <p className="section-subheading mx-auto">
              Explore my premium editing work across real estate and talking
              head content — each project crafted for maximum impact.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => scrollToCategory(category.id)}
                className="bg-green-100 border border-green-300 text-green-700 rounded-xl px-6 py-3.5 sm:px-8 font-medium hover:bg-green-200 transition"
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="mt-20 space-y-24">
            {CATEGORIES.map((category) => (
              <div
                key={category.id}
                id={category.id}
                className="scroll-mt-32"
              >
                <div className="mx-auto max-w-3xl text-center">
                  <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {category.label}
                  </h3>
                </div>

                <div className="mt-3 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {category.videos.map((video) => (
                    <VideoCard
                      key={video.videoId}
                      video={video}
                      onOpenVideo={setActiveVideo}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
