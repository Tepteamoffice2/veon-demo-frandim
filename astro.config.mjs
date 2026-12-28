// Works at a domain root and in a subfolder: npm run build -- --base /<repo>/
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

// Astro also copies the full-size masters next to the optimised images; no page uses them, so they are not published.
const dropUnusedImages = {
  name: "drop-unused-images",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const root = fileURLToPath(dir);
      const files = fs.readdirSync(root, { recursive: true, withFileTypes: true }).filter((f) => f.isFile());
      const at = (f) => `${f.parentPath}/${f.name}`;
      const text = files.filter((f) => /\.(html|css|js)$/.test(f.name)).map((f) => fs.readFileSync(at(f), "utf8")).join("\n");
      files.filter((f) => /\.(jpe?g|png)$/.test(f.name) && !text.includes(f.name)).forEach((f) => fs.unlinkSync(at(f)));
    },
  },
};

export default defineConfig({
  build: { inlineStylesheets: "always" },
  compressHTML: true,
  integrations: [dropUnusedImages],
});
