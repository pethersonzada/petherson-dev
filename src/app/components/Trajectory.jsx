export default function Trajectory({en=false}){
 const entries=en?[
  ["2022–2024","Computer Networks technician","ETE Maria José Vasconcelos"],
  ["2025–present","Systems Analysis and Development","UNINASSAU Caruaru"],
  ["2026–present","Apprentice · receiving department","Novo Atacarejo"],
  ["2026","IT support coverage","Novo Atacarejo, Bezerros"]
 ]:[
  ["2022–2024","Técnico em Redes de Computadores","ETE Maria José Vasconcelos"],
  ["2025–atual","Análise e Desenvolvimento de Sistemas","UNINASSAU Caruaru"],
  ["2026–atual","Jovem Aprendiz · Recebimento de Mercadorias","Novo Atacarejo"],
  ["2026","Cobertura em TI","Novo Atacarejo, Bezerros"]
 ];
 return <div id="trajetoria" className="trajectory"><ol className="timeline" aria-label={en?"Education and work timeline":"Trajetória acadêmica e profissional"}>{entries.map(([date,title,place])=><li key={title}><span className="timeline-date">{date}</span><span><strong>{title}</strong> · {place}</span></li>)}</ol></div>;
}
