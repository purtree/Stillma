import type { MetadataRoute } from "next";

const origin = {
  en: "https://www.stillma.com",
  cs: "https://www.stillma.cz",
  de: "https://www.stillma.de",
};

const pages = [
  { path: "/", priority: 1, changeFrequency: "yearly" as const },
  { path: "/kanso-suites", priority: 0.8, changeFrequency: "yearly" as const },
  { path: "/kanso-suites/Kyselova", priority: 0.9, changeFrequency: "monthly" as const },
];

function pageUrl(host: string, path: string) {
  return host + (path === "/" ? "" : path);
}

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => {
    const languages = {
      en: pageUrl(origin.en, page.path),
      "cs-CZ": pageUrl(origin.cs, page.path),
      "de-DE": pageUrl(origin.de, page.path),
      "x-default": pageUrl(origin.en, page.path),
    };
    return {
      url: languages.en,
      lastModified: new Date("2026-12-11T00:00:00.000Z"),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages },
    };
  });
}
