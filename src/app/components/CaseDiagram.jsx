import {editorialCase} from "../data/caseEditorial";
export default function CaseDiagram({slug,en=false}){
 const data=editorialCase(slug,en);
 return <figure className="case-diagram">
 <div className="diagram-label">{en?"System architecture":"Arquitetura do sistema"}</div>
 <svg role="img" aria-label={data.flows.map(row=>row.map(n=>n.join(" · ")).join(" → ")).join("; ")} viewBox={"0 0 360 "+(data.flows.length*78)} width="360" height={data.flows.length*78}>
 {data.flows.map((row,i)=><g key={i} transform={"translate(0 "+(i*78)+")"}>
 {row.map(([label,tech],j)=><g key={j} transform={"translate("+(j*124)+" 8)"}>
  <rect width="110" height="58" rx="7" className="diagram-node"/>
  <text x="55" y="24" textAnchor="middle" className="diagram-name">{label}</text>
  <text x="55" y="41" textAnchor="middle" className="diagram-tech">{tech}</text>
  {j<row.length-1&&<path d="M110 29h12m-4-4 4 4-4 4" className="diagram-edge"/>}
 </g>)}</g>)}
 </svg><figcaption>{data.note}</figcaption></figure>;
}
