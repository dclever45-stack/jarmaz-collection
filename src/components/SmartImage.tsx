"use client";

import { useState } from "react";

const FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><rect width="600" height="800" fill="#14503c"/><g fill="none" stroke="#c8a45c" stroke-opacity=".45"><circle cx="300" cy="380" r="150"/><circle cx="300" cy="380" r="190"/></g><text x="300" y="400" font-family="Georgia,serif" font-size="54" fill="#e8d3a3" text-anchor="middle">JARMAZ</text></svg>`,
  );

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export default function SmartImage({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  priority = false,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const [current, setCurrent] = useState(src);

  if (src !== current && !errored) setCurrent(src);

  return (
    <span className={`relative block overflow-hidden bg-ink/5 ${wrapperClassName}`}>
      {!loaded && (
        <span className="absolute inset-0 animate-pulse bg-gradient-to-br from-sand/70 to-ivory" />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={errored ? FALLBACK : current}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!errored) {
            setErrored(true);
            setLoaded(true);
          }
        }}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
      />
    </span>
  );
}
