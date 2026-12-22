import {test,expect} from "@playwright/test";
const origin="https://petherson.dev";
// Next serializes an origin-only root URL without its optional trailing slash.
const canonicalUrl=value=>value?new URL(value).href:null;
const routes=["/","/projetos","/curriculo",...["bevans","devproof","marketplace-de-servicos","rm-control","face-recognition","helpdesk-ti","mercavilo","guardsent","foreword"].map(s=>"/projetos/"+s)];
test("All localized routes share the canonical production origin and unique metadata",async({page,request})=>{
 const sitemap=await (await request.get("/sitemap.xml")).text();
 const titles=new Map(), descriptions=new Map();
 for(const pt of routes){const en=pt==="/" ? "/en" : "/en"+pt;
  for(const route of [pt,en]){
   await page.goto(route);
   await expect.poll(async()=>canonicalUrl(await page.locator('link[rel="canonical"]').getAttribute("href"))).toBe(new URL(route,origin).href);
   await expect.poll(async()=>canonicalUrl(await page.locator('meta[property="og:url"]').getAttribute("content"))).toBe(new URL(route,origin).href);
   await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content",origin+"/social.png");
   for(const [lang,target] of [["pt-BR",pt],["en",en],["x-default",pt]])await expect.poll(async()=>canonicalUrl(await page.locator('link[hreflang="'+lang+'"]').getAttribute("href"))).toBe(new URL(target,origin).href);
   expect(sitemap).toContain(origin+route);
   const title=await page.title(),description=await page.locator('meta[name="description"]').getAttribute("content");
   expect(title,`Título ausente em ${route}`).toBeTruthy();expect(description,`Descrição ausente em ${route}`).toBeTruthy();expect(titles.has(title),`Título repetido em ${route} e ${titles.get(title)}: ${title}`).toBe(false);expect(descriptions.has(description),`Descrição repetida em ${route} e ${descriptions.get(description)}: ${description}`).toBe(false);titles.set(title,route);descriptions.set(description,route);
   const json=await page.locator('script[type="application/ld+json"]').allTextContents();
   for(const item of json){const data=JSON.parse(item);if(data.url)expect(data.url).toMatch(/^https:\/\/petherson\.dev(?:\/|$)/);}
  }
 }
 for(const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g))expect(new URL(match[1]).origin).toBe(origin);
 await page.goto("/");await expect(page).toHaveURL(/\/$/);await expect(page).toHaveTitle("Miguel Petherson | Desenvolvedor Full Stack Júnior");
 await page.goto("/en");await expect(page).toHaveTitle("Miguel Petherson | Junior Full-Stack Developer");
});
