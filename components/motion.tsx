"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "./icons";

/**
 * Runs before the page is shown, so nothing jumps. Movement is on unless the visitor turned it off here.
 * If the site's scripts never arrive, it turns movement off so no text stays hidden.
 * It also remembers a tap on the menu button that comes before the scripts, and the menu opens when they arrive.
 */
export const motionScript = `(function(d){var m;try{m=localStorage.getItem("movement")}catch(e){}d.motion=m||"on";setTimeout(function(){if(!d.ready)d.motion="off"},6000);addEventListener("click",function(e){if(!d.nav&&e.target.closest&&e.target.closest(".menu-button"))d.early="1"},true)})(document.documentElement.dataset)`;

const EVENT = "motionchange";
const subscribe = (tell: () => void) => {
  window.addEventListener(EVENT, tell);
  return () => window.removeEventListener(EVENT, tell);
};

/** True when movement is allowed on the page */
export const useMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.motion === "on",
    () => true,
  );

export function MotionButton() {
  const on = useMotion();
  const flip = () => {
    const next = on ? "off" : "on";
    document.documentElement.dataset.motion = next;
    try {
      localStorage.setItem("movement", next);
    } catch {
      // Private windows may block storage. The button still works for this visit.
    }
    window.dispatchEvent(new Event(EVENT));
  };
  return (
    <button type="button" className="motion" onClick={flip}>
      <i>
        <Icon name={on ? "pause" : "play"} />
      </i>
      <span>{on ? "Pause movement" : "Play movement"}</span>
    </button>
  );
}
