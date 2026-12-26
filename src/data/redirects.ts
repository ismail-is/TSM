export interface RedirectEntry {
  source: string;
  destination: string;
  permanent: boolean;
}

/**
 * 301 Redirect map from legacy taxiservicesmangalore.in URLs to new routes.
 *
 * TODO(owner): Export your old indexed URLs from Google Search Console or your old
 * sitemap and add each legacy slug here so existing rankings transfer cleanly.
 *
 * Example:
 * {
 *   source: "/about-us.html",
 *   destination: "/about",
 *   permanent: true,
 * },
 */
export const LEGACY_REDIRECTS: RedirectEntry[] = [
  // Add verified legacy URLs here once exported from the previous site.
];
