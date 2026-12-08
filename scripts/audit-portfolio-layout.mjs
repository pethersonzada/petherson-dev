import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
const output = "audit-layout";
await mkdir(output, { recursive: true });
const base = "http://127.0.0.1:3192";
const server = spawn("npm", ["run", "start", "--", "--hostname", "127.0.0.1", "--port", "3192"], { stdio: "inherit", detached: true });
let browser;
try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(base)).ok) break; } catch {}
    if (i >= 60) throw new Error("Production server not ready");
    await delay(500);
  }
  browser = await chromium.launch({args:["--no-sandbox"]});
  const metrics = [];
  for (const width of [360, 393, 768, 1440, 1366]) {
    for (const locale of ["pt", "en"]) {
      const context = await browser.newContext({ viewport: { width, height: width === 1366 ? 768 : 900 }, colorScheme: "light", reducedMotion: "reduce" });
      try {
        for (const [name, suffix] of [["home", ""], ["case", "/projetos/bevans"], ["resume", "/curriculo"]]) {
          const page = await context.newPage();
          await page.addInitScript(lang => localStorage.setItem("portfolio:language", lang), locale === "en" ? "en" : "pt-BR");
          await page.goto(base + (locale === "en" ? "/en" : "") + suffix, { waitUntil: "load" });
          await page.evaluate(() => document.fonts.ready);
          if(name==="home"){await page.locator(".road-landscape").waitFor({state:"visible"});if(await page.locator(".route-progress,.route-channel,.route-van").count())throw Error("Obsolete road present");}
          const result = await page.evaluate(() => ({
            url: location.pathname, width: innerWidth, height: innerHeight, scrollWidth: document.documentElement.scrollWidth, documentHeight: document.documentElement.scrollHeight,
            title: document.querySelector("h1")?.textContent,
            flagshipTop: document.querySelector("#flagship-title")?.getBoundingClientRect().top ?? null,
            hero: document.querySelector(".career-hero")?.getBoundingClientRect().toJSON() ?? null,
            socialGap: document.querySelector(".route-profile-links") ? document.querySelector(".route-index").getBoundingClientRect().top-document.querySelector(".route-profile-links").getBoundingClientRect().bottom : null,
            artworkGap: document.querySelector(".road-landscape") ? document.querySelector(".route-index").getBoundingClientRect().top-document.querySelector(".road-landscape").getBoundingClientRect().bottom : null,
            primaryRadius: document.querySelector(".career-hero .button.primary,.case header .button.primary") ? getComputedStyle(document.querySelector(".career-hero .button.primary,.case header .button.primary")).borderRadius : null,
            links: [...document.querySelectorAll("a")].filter(a => /mailto:|linkedin.com|github.com|\.pdf$/.test(a.href)).map(a => ({text:a.textContent,href:a.href,top:a.getBoundingClientRect().top})).filter(a => a.top >= 0 && a.top < innerHeight),
            fonts: [...document.fonts].filter(f => f.status === "loaded").map(f => ({family:f.family,weight:f.weight})),
          }));
          metrics.push({name, locale, ...result});
          await page.screenshot({ path: output + "/" + locale + "-" + name + "-" + width + ".png", animations: "disabled" });
          if(name==="home"){
            await page.emulateMedia({colorScheme:"dark",reducedMotion:"reduce"});
            await page.locator("html[data-theme=dark]").waitFor({state:"attached"});
            await page.screenshot({path:output+"/"+locale+"-home-"+width+"-dark.png",animations:"disabled"});
            await page.emulateMedia({colorScheme:"light",reducedMotion:"reduce"});
            await page.locator("html[data-theme=light]").waitFor({state:"attached"});
          }
          if (width !== 1366) await page.screenshot({ path: output + "/" + locale + "-" + name + "-" + width + "-full.png", fullPage: true, animations: "disabled" });
          await page.close();
        }
      } finally { await context.close(); }
    }
  }
  await writeFile(output + "/metrics.json", JSON.stringify(metrics, null, 2));
  console.log(JSON.stringify(metrics.filter(x=>x.name==="home"), null, 2));
} finally {
  await browser?.close();
  try { process.kill(-server.pid, "SIGTERM"); } catch {}
}
