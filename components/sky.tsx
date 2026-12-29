"use client";

import { useEffect, useRef } from "react";
import { playSky, skyWanted } from "@/lib/sky";
import { asset } from "@/lib/site";

/**
 * The desktop background. To use your own video, replace the files in
 * /public/video: sky for wide screens, sky-tall for phones, each with a .jpg
 * still. Keep them short, silent and under about 3 MB.
 */
export function Sky() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element || !skyWanted()) return;
    const tall = matchMedia("(orientation: portrait)");
    const load = () => {
      element.src = asset(tall.matches ? "/video/sky-tall.mp4" : "/video/sky.mp4");
      if (skyWanted()) playSky();
    };
    load();
    tall.addEventListener("change", load);
    return () => tall.removeEventListener("change", load);
  }, []);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 h-lvh bg-sky">
      <picture>
        <source media="(orientation: portrait)" srcSet={asset("/video/sky-tall.jpg")} />
        <img id="sky-still" src={asset("/video/sky.jpg")} alt="" className="absolute inset-0 size-full object-cover" />
      </picture>
      <video ref={video} id="sky" muted loop playsInline preload="none" className="absolute inset-0 size-full object-cover" />
    </div>
  );
}
