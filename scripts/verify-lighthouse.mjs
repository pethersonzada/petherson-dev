// Política de aceite: três auditorias independentes por rota, sem descarte de amostras.
import { readdir, readFile, writeFile } from "node:fs/promises";
import config from "../lighthouserc.cjs";

const dir = process.argv[2] ?? ".lighthouseci";
const expected = config.ci.collect.url;
const runs = config.ci.collect.numberOfRuns;
const errors = [];
const groups = new Map(expected.map(url => [url, []]));
if (expected.length !== 18 || groups.size !== 18 || runs !== 3) errors.push("Esperadas 18 rotas distintas e três medições por rota.");
const files = (await readdir(dir)).filter(name => /^lhr-.*\.json$/.test(name)).sort();
if (files.length !== 54) errors.push(`Esperadas 54 medições, encontradas ${files.length}.`);
const individual = [];
for (const file of files) {
  let report;
  try { report = JSON.parse(await readFile(`${dir}/${file}`, "utf8")); }
  catch (error) { errors.push(`${file}: ${error.message}`); continue; }
  const row = {
    file, url: report.requestedUrl, fetchTime: report.fetchTime,
    performance: report.categories?.performance?.score ?? null,
    accessibility: report.categories?.accessibility?.score ?? null,
    bestPractices: report.categories?.["best-practices"]?.score ?? null,
    seo: report.categories?.seo?.score ?? null,
    cls: report.audits?.["cumulative-layout-shift"]?.numericValue ?? null
  };
  individual.push(row);
  const label = `${row.url} (${file})`;
  if (!groups.has(row.url)) errors.push(`${label}: rota inesperada.`);
  else groups.get(row.url).push(row);
  if (report.runtimeError) errors.push(`${label}: erro de execução Lighthouse.`);
  for (const [key, minimum] of Object.entries({performance: .85, accessibility: .95, bestPractices: .95, seo: .95})) {
    if (!Number.isFinite(row[key]) || row[key] < minimum || row[key] > 1) errors.push(`${label}: ${key}=${row[key]}, mínimo ${minimum}.`);
  }
  if (row.cls !== 0) errors.push(`${label}: CLS=${row.cls}, esperado zero.`);
}
const routes = [...groups].map(([url, rows]) => {
  const scores = rows.map(row => row.performance);
  const median = scores.length === 3 && scores.every(Number.isFinite) ? [...scores].sort((a,b) => a-b)[1] : null;
  if (rows.length !== 3) errors.push(`${url}: ${rows.length} medições, esperadas 3.`);
  if (median === null || median < .95) errors.push(`${url}: mediana Performance=${median}, mínimo 0.95.`);
  return {url, scores, median};
});
const result = {policy: {routes:18, runsPerRoute:3, performanceMedianMin:.95, performanceIndividualMin:.85, accessibilityMin:.95, bestPracticesMin:.95, seoMin:.95, clsMax:0}, individual, routes, errors, passed:errors.length===0};
await writeFile(`${dir}/acceptance-results.json`, JSON.stringify(result,null,2)+"\n");
for (const route of routes) console.log(JSON.stringify(route));
for (const row of individual) console.log(JSON.stringify(row));
if (errors.length) { console.error(errors.join("\n")); process.exitCode=1; }
else console.log("Política Lighthouse aprovada: 18 rotas, 54 medições.");
