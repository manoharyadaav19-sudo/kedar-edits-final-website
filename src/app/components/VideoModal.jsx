"use client";

import { useEffect } from "react";
import { getYouTubeEmbedUrl } from "../lib/constants";

export default function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-[1500] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Playing ${video.title}`}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close video"
      />

      <div className="animate-scale-in relative w-full max-w-4xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
          aria-label="Close"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[var(--shadow-xl)]">
          <div className="relative aspect-video w-full max-h-[80vh]">
            <iframe
              src={getYouTubeEmbedUrl(video.videoId)}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          <div className="border-t border-white/10 bg-zinc-900 px-6 py-5">
            <h3 className="text-lg font-bold text-white">{video.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              {video.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
