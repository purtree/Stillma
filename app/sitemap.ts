import type { MetadataRoute } from "next";
const routes = [
  "", "/cs", "/de",
  "/kanso-suites", "/cs/kanso-suites", "/de/kanso-suites",
  "/kanso-suites/kyselova-5", "/cs/kanso-suites/kyselova-5", "/de/kanso-suites/kyselova-5",
];
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: "https://www.stillma.com" + route,
    lastModified: new Date("2026-12-11"),
    changeFrequency: route.includes("kyselova") ? "monthly" : "quarterly",
    priority: route === "" || route === "/cs" || route === "/de" ? 1 : route.includes("kyselova") ? 0.9 : 0.8,
  }));
}
