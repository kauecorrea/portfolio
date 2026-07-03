"use client";

import { useEffect } from "react";

export default function ScrollToTop() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Se a URL não tiver um hash explícito, forçamos o topo
      if (!window.location.hash) {
        window.history.scrollRestoration = "manual";
        window.scrollTo(0, 0);
      }
    }
  }, []);

  return null;
}
