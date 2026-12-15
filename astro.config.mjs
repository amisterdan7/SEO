import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const profilesDirectory = path.resolve("src/content/profiles");

function findNonCanonicalProfilePaths(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return findNonCanonicalProfilePaths(entryPath);
    if (!entry.isFile() || !entry.name.endsWith(".json")) return [];

    const profile = JSON.parse(readFileSync(entryPath, "utf8"));
    const profilePath = `/p/${profile.slug}`;
    return profile.canonicalPath && profile.canonicalPath !== profilePath ? [profilePath] : [];
  });
}

const nonCanonicalProfilePaths = new Set(findNonCanonicalProfilePaths(profilesDirectory));

export default defineConfig({
  site: 'https://amisterdan-dev.pages.dev',
  output: "static",
  integrations: [
    sitemap({
      filter: (page) => !nonCanonicalProfilePaths.has(new URL(page).pathname.replace(/\/+$/, "") || "/"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
