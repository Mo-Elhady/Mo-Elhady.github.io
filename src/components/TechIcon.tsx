"use client";

import { useState } from "react";

interface TechIconProps {
  name: string;
  iconUrl?: string;
  size?: number;
}

/**
 * Technology icon tile. Loads the icon from the CDN and gracefully falls
 * back to a neon monogram tile if the image fails to load (offline etc.).
 */
export default function TechIcon({ name, iconUrl, size = 40 }: TechIconProps) {
  const [failed, setFailed] = useState(false);
  const showImage = iconUrl && !failed;

  if (!showImage) {
    return (
      <div
        className="flex items-center justify-center rounded-lg border border-neon/40 bg-neon/10 font-head font-bold text-neon shadow-glow-sm"
        style={{ width: size, height: size, fontSize: size * 0.44 }}
        aria-hidden
      >
        {name.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={iconUrl}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      className="object-contain"
      style={{ width: size, height: size }}
      onError={() => setFailed(true)}
    />
  );
}
