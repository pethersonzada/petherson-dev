import { access, readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const slugs = ["bevans", "helpdesk-ti", "marketplace-de-servicos", "devproof", "rm-control", "face-recognition"];
const routes = ["", "en", "projetos", "en/projetos", "curriculo", "en/curriculo",
  ...slugs.flatMap(slug => ["projetos/" + slug, "en/projetos/" + slug])];
for (const route of routes) {
  const file = join("out", route, "index.html");
  const html = await readFile(file, "utf8");
  if (!html.includes("<html") || html.includes('src="/_next/image?')) {
    throw new Error("Invalid static HTML: " + file);
  }
}
for (const file of ["404.html", "robots.txt", "sitemap.xml", "social.png", "google888734b070c7b564.html",
  "Miguel-Petherson-Curriculo.pdf", "Miguel-Petherson-Resume.pdf"]) {
  await access(join("out", file));
  if (file.endsWith(".pdf") && !(await readFile(join("out", file))).subarray(0, 5).equals(Buffer.from("%PDF-"))) {
    throw new Error("Invalid PDF: " + file);
  }
}
await access("out/_next/static");
if (!(await readdir("out/_next/static")).length) throw new Error("Missing Next assets");

// GitHub Pages has no HTTP redirect configuration. Publish HTML aliases for the
// legacy URLs supported by the development server redirects, without requiring JavaScript.
const aliases = [
  ["projetos/face-capture", "projetos/face-recognition"],
  ["en/projetos/face-capture", "en/projetos/face-recognition"],
  ["en/projects", "en/projetos"],
  ...slugs.map(slug => ["en/projects/" + slug, "en/projetos/" + slug]),
  ["en/projects/face-capture", "en/projetos/face-recognition"],
];
for (const [from, to] of aliases) {
  const dir = join("out", from);
  await mkdir(dir, { recursive: true });
  const target = base + "/" + to + "/";
  await writeFile(join(dir, "index.html"),
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=' + target + '"><title>Redirect</title><a href="' + target + '">Continue</a></html>\n');
}
console.log("Static export verified: " + routes.length + " pages, metadata, PDFs, assets and " + aliases.length + " legacy aliases.");
