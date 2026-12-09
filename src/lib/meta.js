// Page titles, descriptions and link-preview tags for each route, plus a
// best guess at a visitor's currency before they have a profile.

import { useEffect } from "react";

export const SITE_URL = "https://www.finfluent.tech";
const DEFAULT_TITLE = "Finfluent: learn how money works";

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Set the document title, description, canonical URL and preview tags. */
export function usePageMeta({ title, description, path } = {}) {
  useEffect(() => {
    const full = title ? `${title} | Finfluent` : DEFAULT_TITLE;
    document.title = full;
    setMeta("name", "description", description);
    setMeta("property", "og:title", full);
    setMeta("property", "og:description", description);
    if (path !== undefined) {
      const url = `${SITE_URL}${path}`;
      setMeta("property", "og:url", url);
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = url;
    }
  }, [title, description, path]);
}

/** Rupees for visitors in India, dollars elsewhere. */
export function guessCurrency() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (/Kolkata|Calcutta/.test(zone)) return "INR";
    const langs = navigator.languages || [navigator.language];
    if (langs.some((l) => /-IN$/i.test(l) || /^(hi|ta|te|bn|mr|gu|kn|ml|pa|or)\b/i.test(l))) return "INR";
  } catch {
    // Fall through.
  }
  return "USD";
}
