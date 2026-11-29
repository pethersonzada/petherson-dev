import { origin } from "./data/site";
import { cases } from "./data/cases";
export default function sitemap() {
  return ["/", "/projetos", "/curriculo", ...cases.map((p) => "/projetos/" + p.slug)].flatMap(path => {
    const en=path==="/" ? "/en" : "/en"+path;
    const alternates={languages:{"pt-BR":origin+path,en:origin+en}};
    return [{url:origin+path,alternates},{url:origin+en,alternates}];
  });
}
