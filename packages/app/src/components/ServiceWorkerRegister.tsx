"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    // Unregister ALL existing service workers first to clear stale caches,
    // then register the fresh one. This fixes stale JS chunk serving.
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      const unregisterAll = registrations.map((r) => r.unregister());
      return Promise.all(unregisterAll);
    }).then(() => {
      // Clear all caches
      return caches.keys().then((keys) =>
        Promise.all(keys.map((key) => caches.delete(key)))
      );
    }).then(() => {
      // Re-register fresh
      return navigator.serviceWorker.register("/sw.js");
    }).catch((error) => {
      console.error("[ServiceWorkerRegister] error:", error);
    });
  }, []);

  return null;
}
