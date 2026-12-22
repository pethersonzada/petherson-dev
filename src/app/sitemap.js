import { origin } from "./data/site";
import { cases } from "./data/cases";
import { projectBriefs } from "./data/projectBriefs";
// Metadata route must be materialized at build time for static export.
export const dynamic = "force-static";
export default function sitemap() {
  return ["/", "/projetos", "/curriculo", ...cases.map((p) => "/projetos/" + p.slug), ...Object.keys(projectBriefs).map((slug) => "/projetos/" + slug)].flatMap(path => {
    const en=path==="/" ? "/en" : "/en"+path;
    const alternates={languages:{"pt-BR":origin+path,en:origin+en}};
    return [{url:origin+path,alternates},{url:origin+en,alternates}];
  });
}
