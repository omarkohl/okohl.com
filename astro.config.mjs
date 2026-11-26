import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import tailwindcss from "@tailwindcss/vite";
import { math, noteTitle, sidenotes, wikiLinks } from "./src/lib/markdown";

export default defineConfig({
  site: "https://okohl.com",
  trailingSlash: "always",
  markdown: {
    processor: satteri({
      // A single `$` stays literal text, since notes use it for money.
      features: { wikilinks: true, math: { singleDollarTextMath: false } },
      mdastPlugins: [wikiLinks(noteTitle)],
      hastPlugins: [math, sidenotes],
    }),
  },
  vite: { plugins: [tailwindcss()] },
});
