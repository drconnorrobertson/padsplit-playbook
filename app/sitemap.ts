import type { MetadataRoute } from "next";
import { insights } from "@/lib/insights";

const legacyRoutes = [
  "/blog", "/chapters", "/contact", "/resources", "/author",
  "/blog/what-is-padsplit", "/blog/room-by-room-rental-math",
  "/blog/convert-single-family-to-padsplit", "/blog/affordable-housing-co-living-solution",
  "/blog/padsplit-vs-traditional-rental", "/blog/section-8-padsplit-workforce-housing",
  "/blog/scaling-padsplit-portfolio", "/blog/padsplit-room-pricing-strategy",
  "/blog/financing-padsplit-property", "/blog/reducing-padsplit-vacancy",
  "/blog/padsplit-utilities-management", "/blog/padsplit-market-neighborhood-selection",
  "/blog/padsplit-member-management", "/blog/padsplit-property-insurance",
  "/blog/padsplit-tax-strategy-depreciation", "/blog/padsplit-maintenance-systems",
  "/blog/zoning-occupancy-laws-coliving-rentals",
  "/blog/padsplit-member-screening-approval-process", "/blog/furnishing-padsplit-rooms",
];

export default function sitemap():MetadataRoute.Sitemap {
  const base = "https://www.padsplitplaybookbook.com";
  const insightRoutes = insights.map(({ slug }) => `/insights/${slug}`);
  const routes = ["", "/padsplit-guide", "/underwriting", "/operations", "/guides/shared-kitchen-setup", "/guides/maintenance-request-brief", "/insights", "/about", ...insightRoutes, ...legacyRoutes];
  return routes.map((route) => ({
    url: `${base}${route}`,
    // All current insights changed on this date: original guides were developed
    // earlier today; the remaining templates received provenance/navigation fixes.
    ...(insightRoutes.includes(route) || route === "/insights" ? { lastModified: "2026-11-21" } : {}),
    ...(route === "/blog/room-by-room-rental-math" ? { lastModified: "2026-11-21" } : {}),
    ...(["/blog/padsplit-tax-strategy-depreciation", "/blog/padsplit-vs-traditional-rental"].includes(route) ? { lastModified: "2026-11-22" } : {}),
    ...(["/padsplit-guide", "/blog"].includes(route) ? { lastModified: "2026-11-28" } : {}),
    ...(route === "/blog/padsplit-property-insurance" ? { lastModified: "2026-11-21" } : {}),
    ...(route === "/blog/zoning-occupancy-laws-coliving-rentals" ? { lastModified: "2026-11-21" } : {}),
    ...(route === "/guides/shared-kitchen-setup" ? { lastModified: "2026-11-21" } : {}),
    ...(route === "/guides/maintenance-request-brief" ? { lastModified: "2026-10-26" } : {}),
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/blog/") ? 0.75 : 0.85,
  }));
}
