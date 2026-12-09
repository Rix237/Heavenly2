import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { resolvePageSeoMeta } from "../../data/seoMeta";

function upsertMetaTag(attr: "name" | "property", key: string, value: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", value);
}

export default function RouteMeta() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const meta = resolvePageSeoMeta(pathname, search);
    const fullUrl = `${window.location.origin}${meta.pathWithQuery}`;

    document.title = meta.title;
    upsertMetaTag("name", "description", meta.description);
    upsertMetaTag("property", "og:url", fullUrl);
    upsertMetaTag("property", "og:title", meta.ogTitle);
    upsertMetaTag("property", "og:description", meta.ogDescription);
    upsertMetaTag("property", "og:image", meta.image);
    upsertMetaTag("property", "og:image:alt", meta.imageAlt);
    upsertMetaTag("name", "twitter:url", fullUrl);
    upsertMetaTag("name", "twitter:title", meta.ogTitle);
    upsertMetaTag("name", "twitter:description", meta.ogDescription);
    upsertMetaTag("name", "twitter:image", meta.image);

    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", fullUrl);
    }
  }, [pathname, search]);

  return null;
}
