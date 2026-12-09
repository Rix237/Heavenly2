import { useState } from "react";
import { Building2 } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  accent?: "blue" | "amber";
  loading?: "eager" | "lazy";
}

export default function SafeImage({
  src,
  alt,
  className = "",
  fallbackTitle,
  accent = "amber",
  loading = "lazy",
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    const gradientClass =
      accent === "amber"
        ? "from-amber-950/80 via-stone-900 to-neutral-950 text-amber-400"
        : "from-slate-900 via-blue-950/70 to-neutral-950 text-electric-cyan";

    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br ${gradientClass} ${className}`}
      >
        <Building2 className="w-10 h-10 mb-3 opacity-80" aria-hidden="true" />
        <span className="font-display font-semibold text-base text-[#ffffff] max-w-xs leading-snug">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
