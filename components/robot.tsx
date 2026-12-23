"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { isLight } from "./light";
import { useMotion } from "./motion";

/** Shows a still picture at once, then swaps to the live 3D robot when movement is on. */
export function Robot() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const motion = useMotion();

  useEffect(() => {
    if (!motion) return;
    let stop: (() => void) | undefined;
    let left = false;
    const load = async () => {
      try {
        window.removeEventListener("scroll", later);
        const { startRobot } = await import("./robot-scene");
        if (!left && canvas.current) stop = startRobot(canvas.current, light, () => setLive(true));
      } catch {
        // No 3D on this device. The still picture stays.
      }
    };
    // Phones build the robot once the opening is over and the page is not being scrolled
    const light = isLight();
    let timer = window.setTimeout(load, light ? 1900 : 200);
    const later = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(load, 700);
    };
    if (light) window.addEventListener("scroll", later, { passive: true });
    return () => {
      left = true;
      window.clearTimeout(timer);
      window.removeEventListener("scroll", later);
      stop?.();
      setLive(false);
    };
  }, [motion]);

  return (
    <div className="robot" data-live={live}>
      <Image
        src="/images/robot-hello.webp"
        alt=""
        width={1560}
        height={1350}
        sizes="(min-width: 800px) 640px, 500px"
        preload
        fetchPriority="high"
      />
      {motion && <canvas ref={canvas} aria-hidden="true" />}
    </div>
  );
}
