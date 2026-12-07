import { origin } from "./data/site";
// Metadata route must be materialized at build time for static export.
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: origin + "/sitemap.xml",
  };
}
