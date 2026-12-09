import {useId} from "react";
const point=([column,row])=>[50+column*100,44+row*88];
function connection(from,to,halfWidth){
 const [x,y]=point(from),[xx,yy]=point(to),dx=xx-x,dy=yy-y;
 const scale=Math.max(Math.abs(dx)/halfWidth,Math.abs(dy)/26,1);
 return "M"+(x+dx/scale)+" "+(y+dy/scale)+" L"+(xx-dx/scale)+" "+(yy-dy/scale);
}
export default function SystemBoard({nodes,positions,edges,active=[],blocked=[],onSelect,selected,label,layout}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,""),rows=1+Math.max(...positions.map(p=>p[1]));
 const arrangement=layout??(positions.every(p=>p[0]===1)?"linear":"network"),halfWidth=arrangement==="paired"?63:arrangement==="linear"?82:42;
 return <div className="system-board architecture-board" data-layout={arrangement} style={{"--diagram-height":rows*88+"px"}} role="group" aria-label={label}>
  <svg viewBox={"0 0 300 "+rows*88} preserveAspectRatio="none" className="system-wires" aria-hidden="true" focusable="false">
   <defs><marker id={id} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="currentColor"/></marker></defs>
   {edges.map(([a,b],i)=><path key={i} d={connection(positions[a],positions[b],halfWidth)} className={"system-wire"+(blocked.includes(a)||blocked.includes(b)?" blocked":active.includes(a)&&active.includes(b)?" active":"")} markerEnd={"url(#"+id+")"}/>)}
  </svg>
  <div className={"system-nodes"+(onSelect?" architecture-controls":"")}>{nodes.map((node,i)=>{
   const [x,y]=point(positions[i]),props={className:"system-node"+(active.includes(i)?" active":"")+(blocked.includes(i)?" blocked":""),style:{left:x/3+"%",top:y/(rows*88)*100+"%"}};
   const content=<><strong>{node.label}</strong>{node.status&&<small>{node.status}</small>}</>;
   return onSelect?<button key={i} type="button" {...props} aria-pressed={selected===i} onClick={()=>onSelect(i)}>{content}</button>:<div key={i} {...props}>{content}</div>;
  })}</div>
 </div>;
}
