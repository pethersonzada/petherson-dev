import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { join } from "node:path";
import { createHash } from "node:crypto";

const output = "audit-layout";
const versions = [
  { name: "antes", directory: "baseline", port: 3192 },
  { name: "depois", directory: ".", port: 3193 },
];
const routes = [
  ["home", "/"],
  ["catalogo", "/projetos"],
  ["bevans", "/projetos/bevans"],
  ["curriculo", "/curriculo"],
  ["home-en", "/en"],
];
const viewports = [[390, 844], [768, 900], [1366, 768], [1440, 900]];
const themes = ["light", "dark"];
await mkdir(output, { recursive: true });

async function cssMetrics(directory) {
  const src = join(directory, "src/app");
  const files = (await readdir(src)).filter(name => name.endsWith(".css"));
  const css = (await Promise.all(files.map(name => readFile(join(src, name), "utf8")))).join("");
  return {
    folhas: files.length,
    linhas: css.split("\n").length - 1,
    important: (css.match(/!important\b/g) || []).length,
    bg: (css.match(/--bg\s*:/g) || []).length,
    htmlHas: [...css.matchAll(/[^{}]+(?=\{)/g)].reduce((total, [selector]) =>
      total + (selector.match(/html(?:\[[^\]]+\])*:has\(/g) || []).length, 0),
  };
}

async function waitForServer(port) {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      if ((await fetch(`http://127.0.0.1:${port}/`)).ok) return;
    } catch {
      // The server may still be starting.
    }
    await delay(500);
  }
  throw new Error(`Servidor indisponível na porta ${port}`);
}

const servers = versions.map(({ directory, port }) =>
  spawn("npm", ["run", "start", "--", "--hostname", "127.0.0.1", "--port", String(port)],
    { cwd: directory, detached: true, stdio: "inherit" }));
const captures = [];
const pdfPairs = [];
let browser;
try {
  await Promise.all(versions.map(({ port }) => waitForServer(port)));
  browser = await chromium.launch();
  for (const [width, height] of viewports) {
    for (const colorScheme of themes) {
      const selectedRoutes = width === 1366 ? routes.filter(([name]) => name.startsWith("home")) : routes;
      for (const [name, route] of selectedRoutes) {
        const comparison = { name, route, width, height, colorScheme };
        for (const { name: version, port } of versions) {
          const context = await browser.newContext({ viewport: { width, height }, colorScheme, reducedMotion: "reduce" });
          try {
            const page = await context.newPage();
            const response = await page.goto(`http://127.0.0.1:${port}${route}`);
            if (!response?.ok()) throw new Error(`Falha ao abrir ${route} (${version})`);
            await page.locator(`html[data-theme=${colorScheme}]`).waitFor({ state: "attached" });
            await page.evaluate(() => document.fonts.ready);
            if (name === "bevans") {
              await page.waitForFunction(() => {
                const rail = document.querySelector(".case-thumb-rail");
                if (!rail) return true;
                const rect = rail.getBoundingClientRect();
                return [...rail.querySelectorAll(".case-thumb-image")].every(thumb => {
                  const box = thumb.getBoundingClientRect();
                  if (box.top >= innerHeight || box.left >= rect.right || box.right <= rect.left) return true;
                  const image = thumb.querySelector("img");
                  return image?.complete && !image.classList.contains("case-deferred-placeholder") && image.naturalWidth > 0;
                });
              });
            }
            const details = await page.evaluate(() => {
              const area = selector => {
                const node = document.querySelector(selector);
                if (!node) return null;
                const { top, bottom, width } = node.getBoundingClientRect();
                return { top, bottom, inViewport: width > 0 && top >= 0 && bottom <= innerHeight };
              };
              return {
                lang: document.documentElement.lang,
                title: document.querySelector("h1").textContent,
                scrollWidth: document.documentElement.scrollWidth,
                heroTitle: area(".career-hero h1"),
                heroRole: area(".career-hero .hero-eyebrow"),
                heroStack: area(".career-hero .hero-stack-line"),
                primary: area(".career-hero .primary"),
                resume: area(".career-hero a[download]"),
                email: area(".career-hero a[href^='mailto:']"),
                copy: area(".career-hero .copy-email-button"),
                ci: area(".career-hero .hero-ci-line"),
                artwork: area(".road-landscape"),
                projects: area(".route-index"),
              };
            });
            const file = `${version}-${name}-${width}-${colorScheme}.png`;
            await page.screenshot({ path: join(output, file), animations: "disabled" });
            comparison[version] = { file, ...details };
          } finally {
            await context.close();
          }
        }
        captures.push(comparison);
      }
    }
  }
  // Compare the actual downloadable resumes and browser-generated print documents.
  // No renderer is installed here: the original PDFs are retained for raster comparison.
  for (const [language, prefix, filename] of [
    ["pt", "", "Miguel-Petherson-Curriculo.pdf"],
    ["en", "/en", "Miguel-Petherson-Resume.pdf"],
  ]) {
    const download = { name: "curriculo-download-" + language };
    for (const { name: version, directory } of versions) {
      const bytes = await readFile(join(directory, "public", filename));
      const file = version + "-" + download.name + ".pdf";
      await writeFile(join(output, file), bytes);
      download[version] = { file, bytes: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex") };
    }
    pdfPairs.push(download);
    for (const route of ["/curriculo", ...["bevans", "devproof", "marketplace-de-servicos", "rm-control", "helpdesk-ti", "face-recognition"].map(slug => "/projetos/" + slug)]) {
      const printThemes = route === "/curriculo" || route === "/projetos/bevans" ? themes : ["light"];
      for (const colorScheme of printThemes) {
        const pair = { name: "impressao-" + language + "-" + route.split("/").at(-1) + "-" + colorScheme, route: prefix + route, colorScheme };
        for (const { name: version, port } of versions) {
          const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme, reducedMotion: "reduce" });
          try {
            const page = await context.newPage();
            const response = await page.goto(`http://127.0.0.1:${port}${pair.route}`);
            if (!response?.ok()) throw new Error("Falha ao abrir para impressão: " + pair.route + " " + version);
            await page.locator(`html[data-theme=${colorScheme}]`).waitFor({ state: "attached" });
            await page.evaluate(() => document.fonts.ready);
            await page.emulateMedia({ media: "print" });
            await page.evaluate(() => document.fonts.ready);
            const print = await page.evaluate(() => ({
              colorScheme: getComputedStyle(document.documentElement).colorScheme,
              background: getComputedStyle(document.body).backgroundColor,
              footerHidden: getComputedStyle(document.querySelector("footer.bar")).display === "none",
              headerHidden: getComputedStyle(document.querySelector("header.bar")).display === "none",
            }));
            if (version === "depois" && (print.colorScheme !== "light" || print.background !== "rgb(255, 255, 255)" || !print.footerHidden || !print.headerHidden)) {
              throw new Error("Regressão de impressão: " + pair.name + " " + JSON.stringify(print));
            }
            const file = version + "-" + pair.name + ".pdf";
            const bytes = await page.pdf({ path: join(output, file), format: "A4", preferCSSPageSize: true, printBackground: true, tagged: true });
            pair[version] = { file, bytes: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex"), print };
          } finally {
            await context.close();
          }
        }
        pdfPairs.push(pair);
      }
    }
  }
  const metrics = Object.fromEntries(await Promise.all(versions.map(async ({ name, directory }) => [name, await cssMetrics(directory)])));
  await writeFile(join(output, "metrics.json"), JSON.stringify({ metrics, captures, pdfPairs }, null, 2));
  const panels = captures.map(({ name, width, height, colorScheme, antes, depois }) => `
  <section><h2>${name} · ${width}×${height} · ${colorScheme}</h2>
  <div><figure><figcaption>Antes</figcaption><img src="${antes.file}" alt="${name} antes" loading="lazy"></figure>
  <figure><figcaption>Depois</figcaption><img src="${depois.file}" alt="${name} depois" loading="lazy"></figure></div>
  </section>`).join("\n");
  const pdfLinks = pdfPairs.map(({ name, antes, depois }) =>
    `<li>${name}: <a href="${antes.file}">Antes (PDF)</a> · <a href="${depois.file}">Depois (PDF)</a></li>`).join("\n");
  await writeFile(join(output, "index.html"), `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Portfólio · antes e depois</title>
  <style>body{font:1rem/1.5 system-ui;max-width:90rem;margin:2rem auto;padding:0 1rem;background:#faf7f0;color:#292827}section{border-top:1px solid #cec5b7;padding:1rem 0}section>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}figure{margin:0}img{display:block;width:100%;height:auto}figcaption{font-weight:650}</style>
  <h1>Portfólio · antes e depois</h1><p>Base c5f3ffc. <a href="metrics.json">Métricas e geometria</a></p>${panels}<h2>Documentos impressos</h2><ul>${pdfLinks}</ul></html>`);
  const firstFoldKeys = ["heroTitle", "heroRole", "heroStack", "primary", "resume", "email", "copy", "ci", "artwork", "projects"];
  const regressions = captures.filter(({ name, width, depois }) =>
    name.startsWith("home") && [390, 768, 1366].includes(width) &&
    (depois.scrollWidth > width || firstFoldKeys.some(key => !depois[key]?.inViewport)));
  if (regressions.length) throw new Error("Regressões na primeira dobra: " + JSON.stringify(regressions.map(({ name, width, colorScheme }) => ({ name, width, colorScheme }))));
} finally {
  await browser?.close();
  for (const server of servers) {
    try { process.kill(-server.pid, "SIGTERM"); } catch {}
  }
}
