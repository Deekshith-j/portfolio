"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

let preference: MediaQueryList | undefined;

function getPreference() {
  return (preference ??= window.matchMedia(query));
}

function subscribe(callback: () => void) {
  const preference = getPreference();
  preference.addEventListener("change", callback);
  return () => preference.removeEventListener("change", callback);
}

function getSnapshot() {
  return getPreference().matches;
}

function getServerSnapshot() {
  return false;
}

export function useReducedPreference() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
