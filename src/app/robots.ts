import type {MetadataRoute} from "next";
import {SITE_URL} from "./siteMeta";

/** robots.txt, written to dist/ at build time. Allows everything and names the sitemap. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {userAgent: "*", allow: "/"},
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
