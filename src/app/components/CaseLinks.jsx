import {caseTechnologies,technologyGroups} from "../data/caseTechnologies.mjs";
const components={
 "bevans-frontend":["Android","React Native · Expo · TypeScript"],
 "bevans-backend":["Backend","Java 21 · Spring Boot 3.3.0"],
 "bevans-webapp":["Web","Next.js · JavaScript"],
 "bevans-agente":["Agente de suporte / Support agent","Python · FastAPI · Streamlit"],
 devproof:["DevProof","Next.js · TypeScript"],
 "rm-control-frontend":["Frontend","React · TypeScript"],
 "rm-control-backend":["Backend","Python · FastAPI"],
 "marketplace-services":["Marketplace","Next.js · TypeScript · Prisma"],
 "helpdesk-ti":["HelpDesk TI","Python · FastAPI · Docker Compose"],
 "face-recognition-desktop":["Desktop","Python · Tkinter · OpenCV"],
 "face-recognition-frontend":["Web","Next.js · JavaScript"],
 "face-recognition-backend":["Backend","Python · FastAPI"]
};
const labelFor=(repo,en)=>{const label=components[repo]?.[0]??repo;return label.includes(" / ")?label.split(" / ")[en?1:0]:label;};
const classify=([label,url])=>{const u=new URL(url),parts=u.pathname.split("/").filter(Boolean),github=u.hostname==="github.com";return {label,url,repo:github?parts[1]:null,kind:!github?"app":parts.length===2?"source":parts[2]==="actions"?/build|apk/i.test(label)?"build":"evidence":"docs"};};
const anchor=(item,extra={})=><a href={item.url} data-evento={item.kind==="app"?"demo_click":"github_click"} {...extra}>{item.label}</a>;
export default function CaseLinks({project,en=false}){
 const links=project.links.map(classify),apps=links.filter(l=>l.kind==="app"),sources=links.filter(l=>l.kind==="source"),records=links.filter(l=>l.kind!=="app"&&l.kind!=="source"),repos=[...new Set(records.map(l=>l.repo))];
 return <section id="codigo"><h2>{en?"Source and demonstration":"Código e demonstração"}</h2>
  {apps.length>0&&<div className="case-application"><p className="kicker">{en?"Application":"Aplicação"}</p>{apps.map((item,i)=><div key={item.url}>{anchor(item,{className:i===0?"case-primary-action":"textlink"})}<small>{new URL(item.url).hostname}</small></div>)}</div>}
  <div className="case-source-list"><h3>{en?"Source code":"Código-fonte"}</h3>{sources.map(item=><div className="case-source-row" key={item.url}><div><strong>{labelFor(item.repo,en)}</strong><small>{components[item.repo]?.[1]??caseTechnologies[project.slug]?.summary.join(" · ")}</small></div><div>{anchor(item,{className:"textlink"})}<small>{item.repo}</small></div></div>)}</div>
  {records.length>0&&<details className="case-evidence"><summary>{en?"Evidence, builds and documentation":"Evidências, builds e documentação"} <span>{records.length}</span></summary>{repos.map(repo=><div className="evidence-component" key={repo}><h4>{labelFor(repo,en)}</h4>{["evidence","build","docs"].map(kind=>{const items=records.filter(l=>l.repo===repo&&l.kind===kind);return items.length>0&&<div key={kind}><p className="kicker">{kind==="build"?"Builds":kind==="docs"?(en?"Documentation":"Documentação"):(en?"Tests and verification":"Testes e verificações")}</p>{items.map(item=><div key={item.url}>{anchor(item,{className:"textlink"})}</div>)}</div>;})}</div>)}</details>}
 </section>;
}
export function FullTechnologyStack({slug,en=false}){
 const data=caseTechnologies[slug];if(!data)return null;
 const primary={
  bevans:["React Native","Java","Spring Boot","PostgreSQL","Next.js"],
  devproof:["Next.js","TypeScript","GitHub REST API"],
  "rm-control":["React","TypeScript","Python","FastAPI","PostgreSQL"],
  "marketplace-de-servicos":["Next.js","TypeScript","Prisma","PostgreSQL"],
  "helpdesk-ti":["Python","FastAPI","SQLite","Docker Compose"],
  "face-recognition":["Python","OpenCV","SQLite","Next.js","FastAPI","PostgreSQL"]
 }[slug]??data.summary;
 return <ul className="case-technology-inventory"><li><strong>{en?"Main stack":"Stack principal"}: </strong>{primary.join(" · ")}</li><li><strong>{en?"Complementary technologies":"Tecnologias complementares"}</strong><ul>{Object.keys(technologyGroups).map(group=>({group,items:data[group].filter(t=>!primary.includes(t))})).filter(x=>x.items.length).map(({group,items})=><li key={group}><strong>{technologyGroups[group][en?1:0]}: </strong>{items.join(" · ")}</li>)}</ul></li></ul>;
}
