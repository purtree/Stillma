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

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => {
    const languages = {
      en: origin.en + page.path,
      "cs-CZ": origin.cs + page.path,
      "de-DE": origin.de + page.path,
      "x-default": origin.en + page.path,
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
