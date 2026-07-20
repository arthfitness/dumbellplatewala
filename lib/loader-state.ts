"use client";

// PageLoader covers the full viewport for ~2s on a hard page load. Hero
// animations that fire on mount (whileInView, drop-ins, etc.) would
// otherwise finish invisibly behind that splash. This is a tiny pub/sub
// so those animations can wait for the splash to actually clear on a hard
// load, while starting immediately on client-side navigations where the
// splash never runs (module state resets only on a real page reload).
const EVENT = "app:page-loader-done";
let done = false;

export function markPageLoaderDone() {
  done = true;
  window.dispatchEvent(new Event(EVENT));
}

export function isPageLoaderDone() {
  return done;
}

export function onPageLoaderDone(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}
