import {useId} from "react";
const point=([column,row])=>[50+column*100,44+row*88];
function connection(from,to){
 const [x,y]=point(from),[xx,yy]=point(to),dx=xx-x,dy=yy-y;
 const scale=Math.max(Math.abs(dx)/42,Math.abs(dy)/26,1);
 const start=[x+dx/scale,y+dy/scale],end=[xx-dx/scale,yy-dy/scale];
 // Give aligned connections a gentle bend so their visible geometry has area.
 const cx=(start[0]+end[0])/2+(dx===0?4:0),cy=(start[1]+end[1])/2+(dy===0?4:0);
 return "M"+start.join(" ")+" Q"+cx+" "+cy+" "+end.join(" ");
}
export default function SystemBoard({nodes,positions,edges,active=[],blocked=[],onSelect,selected,label}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,""),rows=1+Math.max(...positions.map(p=>p[1]));
 return <div className="system-board architecture-board" style={{"--diagram-height":rows*88+"px"}} role="group" aria-label={label}>
  <svg viewBox={"0 0 300 "+rows*88} preserveAspectRatio="none" className="system-wires" aria-hidden="true" focusable="false">
   <defs><marker id={id} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="currentColor"/></marker></defs>
   {edges.map(([a,b],i)=><path key={i} d={connection(positions[a],positions[b])} className={"system-wire"+(blocked.includes(a)||blocked.includes(b)?" blocked":active.includes(a)&&active.includes(b)?" active":"")} markerEnd={"url(#"+id+")"}/>)}
  </svg>
  <div className={"system-nodes"+(onSelect?" architecture-controls":"")}>{nodes.map((node,i)=>{
   const [x,y]=point(positions[i]),props={className:"system-node"+(active.includes(i)?" active":"")+(blocked.includes(i)?" blocked":""),style:{left:x/3+"%",top:y/(rows*88)*100+"%"}};
   const content=<><strong>{node.label}</strong>{node.status&&<small>{node.status}</small>}</>;
   return onSelect?<button key={i} type="button" {...props} aria-pressed={selected===i} onClick={()=>onSelect(i)}>{content}</button>:<div key={i} {...props}>{content}</div>;
  })}</div>
 </div>;
}
