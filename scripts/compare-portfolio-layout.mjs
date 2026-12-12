import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { join } from "node:path";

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
  const metrics = Object.fromEntries(await Promise.all(versions.map(async ({ name, directory }) => [name, await cssMetrics(directory)])));
  await writeFile(join(output, "metrics.json"), JSON.stringify({ metrics, captures }, null, 2));
  const panels = captures.map(({ name, width, height, colorScheme, antes, depois }) => `
  <section><h2>${name} · ${width}×${height} · ${colorScheme}</h2>
  <div><figure><figcaption>Antes</figcaption><img src="${antes.file}" alt="${name} antes" loading="lazy"></figure>
  <figure><figcaption>Depois</figcaption><img src="${depois.file}" alt="${name} depois" loading="lazy"></figure></div>
  </section>`).join("\n");
  await writeFile(join(output, "index.html"), `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Portfólio · antes e depois</title>
  <style>body{font:1rem/1.5 system-ui;max-width:90rem;margin:2rem auto;padding:0 1rem;background:#faf7f0;color:#292827}section{border-top:1px solid #cec5b7;padding:1rem 0}section>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}figure{margin:0}img{display:block;width:100%;height:auto}figcaption{font-weight:650}</style>
  <h1>Portfólio · antes e depois</h1><p>Base c5f3ffc. <a href="metrics.json">Métricas e geometria</a></p>${panels}</html>`);
} finally {
  await browser?.close();
  for (const server of servers) {
    try { process.kill(-server.pid, "SIGTERM"); } catch {}
  }
}
