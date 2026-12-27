"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import s from "./help.module.css";

const never = () => () => {};

/** A short silent film. It starts only when the visitor starts it; without scripts the browser's own controls are there. */
export function HelpFilm({ src, title }: { src: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const scripts = useSyncExternalStore(never, () => true, () => false);

  function toggle() {
    const film = video.current;
    if (!film) return;
    if (film.paused) void film.play();
    else film.pause();
  }

  return (
    <div className={s.film}>
      <video
        ref={video}
        src={`${src}.mp4`}
        poster={`${src}.webp`}
        width={680}
        height={464}
        preload="none"
        controls={!scripts}
        muted
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        aria-label={title}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {scripts && (
        <button type="button" onClick={toggle} aria-label={title} aria-pressed={playing}>
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" data-playing={playing}>
            <path d="M8 5.2v13.6a.9.9 0 0 0 1.4.75l10.2-6.8a.9.9 0 0 0 0-1.5L9.4 4.45A.9.9 0 0 0 8 5.2Z" fill="currentColor" />
          </svg>
        </button>
      )}
    </div>
  );
}
