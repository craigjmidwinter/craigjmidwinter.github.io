import type {MetadataRoute} from "next";
import {getAllPosts} from "@/service/blog";
import {SITE_URL, canonicalPath} from "./siteMeta";

/**
 * sitemap.xml, written to dist/ at build time.
 *
 * Like feed.xml, this runs once during the static export, so it must be derived
 * only from what is on disk: no Date.now, no request. URLs carry the trailing
 * slash the server actually serves (next.config sets trailingSlash: true), so no
 * entry points at a 301.
 */
export const dynamic = "force-static";

function lastModified(value: string | undefined): Date | undefined {
    if (!value) return undefined;
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
    const posts = getAllPosts();
    // Posts arrive newest-first, so the newest post date stands in for the
    // home and listing pages without reaching for the clock.
    const newest = posts.length > 0 ? lastModified(posts[0].date_updated ?? posts[0].date_published) : undefined;

    return [
        {url: `${SITE_URL}${canonicalPath("/")}`, lastModified: newest},
        {url: `${SITE_URL}${canonicalPath("/blog")}`, lastModified: newest},
        {url: `${SITE_URL}${canonicalPath("/nameplate")}`},
        ...posts.map((post) => ({
            url: `${SITE_URL}${canonicalPath(`/blog/${post.slug}`)}`,
            lastModified: lastModified(post.date_updated ?? post.date_published),
        })),
    ];
}
