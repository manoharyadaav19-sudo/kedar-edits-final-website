"use client";

import { useState } from "react";
import Image from "next/image";
import { HERO_IMAGE, HERO_IMAGE_FALLBACK } from "../lib/constants";

export default function HeroEditorImage() {
  const [src, setSrc] = useState(HERO_IMAGE);
  const isFallback = src === HERO_IMAGE_FALLBACK;

  return (
    <Image
      src={src}
      alt="Kedar Edits professional video editing workstation"
      fill
      sizes="(max-width: 1024px) 100vw, 50vw"
      className={`object-cover transition-transform duration-700 hover:scale-[1.02] ${
        isFallback ? "object-center" : "object-cover"
      }`}
      priority
      onError={() => {
        if (src !== HERO_IMAGE_FALLBACK) {
          setSrc(HERO_IMAGE_FALLBACK);
        }
      }}
    />
  );
}
