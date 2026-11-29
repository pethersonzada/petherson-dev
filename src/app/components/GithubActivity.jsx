import { Suspense } from "react";
const repositories=["bevans-backend","bevans-frontend","helpdesk-ti"];
async function repository(name) {
 try {
  const response=await fetch("https://api.github.com/repos/pethersonzada/"+name,{next:{revalidate:3600},headers:{Accept:"application/vnd.github+json","User-Agent":"petherson-portfolio"},signal:AbortSignal.timeout(3500)});
  if(!response.ok)return null;
  const data=await response.json();
  if(data.full_name!=="pethersonzada/"+name || !data.pushed_at || !Number.isFinite(Date.parse(data.pushed_at)))return null;
  return {name,language:data.language,pushed:data.pushed_at};
 }catch{return null;}
}
async function Activity({en}) {
 const result=await Promise.all(repositories.map(repository));
 return <div className="github-grid">{repositories.map((name,i)=>{
  const row=result[i];
  return <article key={name} className="github-card"><p className="kicker">{row?.language || (en?"Public repository":"Repositório público")}</p><h3>{name}</h3>{row?<p>{en?"Last push: ":"Último push: "}<time dateTime={row.pushed}>{new Intl.DateTimeFormat(en?"en-US":"pt-BR",{dateStyle:"medium",timeZone:"UTC"}).format(new Date(row.pushed))}</time></p>:<p>{en?"Activity temporarily unavailable.":"Atividade temporariamente indisponível."}</p>}<a data-evento="github_click" href={"https://github.com/pethersonzada/"+name}>{en?"Browse source ↗":"Ver código ↗"}</a></article>
 })}</div>;
}
export default function GithubActivity({en=false}){
 return <section className="github-activity" aria-labelledby="github-title"><p className="kicker">GitHub / API</p><h2 id="github-title">{en?"Public code and activity":"Código público e atividade"}</h2><p>{en?"Repository metadata from the public GitHub API, cached for one hour.":"Metadados dos repositórios obtidos pela API pública do GitHub, com cache de uma hora."}</p><Suspense fallback={<div className="github-grid" aria-busy="true">{repositories.map(name=><article className="github-card" key={name}><p className="kicker">GitHub</p><h3>{name}</h3><p>{en?"Loading activity…":"Carregando atividade…"}</p><a href={"https://github.com/pethersonzada/"+name} data-evento="github_click">{en?"Browse source ↗":"Ver código ↗"}</a></article>)}</div>}><Activity en={en}/></Suspense></section>;
}
