export default function Trajectory({en=false}){
 const entries=en?[
  ["2022–2024","Computer Networks technician","ETE Maria José Vasconcelos"],
  ["2025–present","Systems Analysis and Development","UNINASSAU Caruaru"],
  ["2026–present","Apprentice · receiving department","Novo Atacarejo"],
  ["Sep 9–Oct 9, 2026","IT support coverage · 30 days","Novo Atacarejo, Bezerros"]
 ]:[
  ["2022–2024","Técnico em Redes de Computadores","ETE Maria José Vasconcelos"],
  ["2025–atual","Análise e Desenvolvimento de Sistemas","UNINASSAU Caruaru"],
  ["2026–atual","Jovem Aprendiz · Recebimento de Mercadorias","Novo Atacarejo"],
  ["09/09–09/10/2026","Cobertura em TI · 30 dias","Novo Atacarejo, Bezerros"]
 ];
 return <div id="trajetoria" className="trajectory" aria-labelledby="trajectory-title"><h3 id="trajectory-title">{en?"Timeline":"Trajetória"}</h3><ol className="timeline">{entries.map(([date,title,place])=><li key={title}><span className="timeline-date">{date}</span><span><strong>{title}</strong> · {place}</span></li>)}</ol></div>;
}
