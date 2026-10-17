import { useEffect } from "react";

const SITE_NAME = "SAP Server Access";
const SITE_URL = "https://www.sapserveraccess.site";

export default function SEO({
  title,
  description,
  path = "/",
  image = "/og-image.jpg",
  type = "website",
  noindex = false,
  schema = null,
}) {
  useEffect(() => {
    const cleanPath = `/${path}`.replace(/\/+/g, "/");
    const canonicalUrl =
      `${SITE_URL}${cleanPath === "/" ? "/" : cleanPath}`;

    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} | SAP Practice Systems`;

    const defaultDescription =
      "Explore SAP server access for ABAP development, S/4HANA practice, reports, debugging, CDS views, OData and SAP technical learning.";

    const pageDescription = (
      description || defaultDescription
    ).slice(0, 160);

    document.title = fullTitle;

    function setMeta(attribute, key, content) {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    }

    setMeta("name", "description", pageDescription);
    setMeta(
      "name",
      "robots",
      noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large"
    );

    setMeta("property", "og:type", type);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", pageDescription);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", `${SITE_URL}${image}`);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", pageDescription);
    setMeta("name", "twitter:image", `${SITE_URL}${image}`);

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

    // Remove the previous page's JSON-LD when navigating in the SPA.
    const previousSchema = document.getElementById(
      "page-jsonld"
    );

    if (previousSchema) {
      previousSchema.remove();
    }

    if (schema) {
      const script = document.createElement("script");
      script.id = "page-jsonld";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const currentSchema = document.getElementById(
        "page-jsonld"
      );

      if (currentSchema) {
        currentSchema.remove();
      }
    };
  }, [title, description, path, image, type, noindex, schema]);

  return null;
}