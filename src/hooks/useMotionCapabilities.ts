import { useCallback, useEffect, useState } from "react";

export interface MotionCapabilities {
  reducedMotion: boolean;
  motionPaused: boolean;
  isTouch: boolean;
  lowSpec: boolean;
  allowInteractiveMotion: boolean;
  toggleMotion: () => void;
  setMotionPaused: (paused: boolean) => void;
}

const STORAGE_KEY = "portfolio_motion_override_v1";

type MotionOverride = "paused" | "active" | null;

let sharedOverride: MotionOverride = readStoredOverride();
const listeners = new Set<() => void>();

function readStoredOverride(): MotionOverride {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw === "paused" || raw === "active") return raw;
  } catch {
    // Ignore storage access errors
  }
  return null;
}

function writeStoredOverride(next: MotionOverride) {
  sharedOverride = next;
  if (typeof window !== "undefined") {
    try {
      if (next === null) {
        window.sessionStorage.removeItem(STORAGE_KEY);
      } else {
        window.sessionStorage.setItem(STORAGE_KEY, next);
      }
    } catch {
      // Ignore storage access errors
    }
  }
  listeners.forEach((listener) => listener());
}

function syncRootMotionAttribute(paused: boolean) {
  if (typeof document === "undefined") return;
  if (paused) {
    document.documentElement.setAttribute("data-motion", "paused");
  } else {
    document.documentElement.removeAttribute("data-motion");
  }
}

function detectLowSpec(): boolean {
  if (typeof navigator === "undefined") return false;
  const cores = navigator.hardwareConcurrency;
  const conn = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  return (
    (typeof cores === "number" && cores > 0 && cores <= 2) ||
    Boolean(conn?.saveData)
  );
}

function getSystemReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getIsTouchDevice(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
    navigator.maxTouchPoints > 0
  );
}

export function useMotionCapabilities(): MotionCapabilities {
  const [state, setState] = useState<{
    systemReducedMotion: boolean;
    override: MotionOverride;
    isTouch: boolean;
    lowSpec: boolean;
  }>(() => ({
    systemReducedMotion: getSystemReducedMotion(),
    override: sharedOverride,
    isTouch: getIsTouchDevice(),
    lowSpec: detectLowSpec(),
  }));

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchMq = window.matchMedia("(hover: none) and (pointer: coarse)");

    const update = () => {
      setState({
        systemReducedMotion: motionMq.matches,
        override: sharedOverride,
        isTouch: touchMq.matches || navigator.maxTouchPoints > 0,
        lowSpec: detectLowSpec(),
      });
    };

    update();
    listeners.add(update);
    motionMq.addEventListener("change", update);
    touchMq.addEventListener("change", update);

    return () => {
      listeners.delete(update);
      motionMq.removeEventListener("change", update);
      touchMq.removeEventListener("change", update);
    };
  }, []);

  const motionPaused =
    state.override === "paused"
      ? true
      : state.override === "active"
        ? false
        : state.systemReducedMotion;

  useEffect(() => {
    syncRootMotionAttribute(motionPaused);
  }, [motionPaused]);

  const setMotionPaused = useCallback((paused: boolean) => {
    writeStoredOverride(paused ? "paused" : "active");
    syncRootMotionAttribute(paused);
  }, []);

  const toggleMotion = useCallback(() => {
    const nextPaused = !motionPaused;
    writeStoredOverride(nextPaused ? "paused" : "active");
    syncRootMotionAttribute(nextPaused);
  }, [motionPaused]);

  return {
    reducedMotion: motionPaused,
    motionPaused,
    isTouch: state.isTouch,
    lowSpec: state.lowSpec,
    allowInteractiveMotion: !motionPaused && !state.isTouch && !state.lowSpec,
    toggleMotion,
    setMotionPaused,
  };
}
