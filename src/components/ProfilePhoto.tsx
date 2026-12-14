"use client";

import { useState } from "react";
import { Code2 } from "lucide-react";

// A profilkép helye (public mappa). Ha nem tölthető be, a kód ikon jelenik meg helyette.
const PROFILE_PHOTO = "/images/arnold.jpg";

export function ProfilePhoto({ alt }: { alt: string }) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return photoFailed ? (
    <div className="h-full flex items-center justify-center">
      <div className="w-32 h-32 border-4 border-primary rounded-full flex items-center justify-center cyber-border animate-pulse-glow">
        <Code2 className="w-16 h-16 text-primary" aria-hidden="true" />
      </div>
    </div>
  ) : (
    <img
      src={PROFILE_PHOTO}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setPhotoFailed(true)}
      className="h-full w-full object-cover"
    />
  );
}
