export function VanDrawing({className}){
 return <svg className={className} aria-hidden="true" focusable="false" viewBox="0 0 110 54" fill="none"><path d="M6 39V13Q6 6 15 6H70Q82 6 88 16L101 31V40H6Z" fill="currentColor"/><path d="M15 13H36V28H15ZM41 13H63V28H41ZM69 13H79L91 28H69Z" fill="var(--route-paper)"/><path d="M7 35H101" stroke="var(--route-paper)" strokeWidth="2"/>{[24,84].map(x=><g key={x}><circle cx={x} cy="40" r="10" fill="currentColor" stroke="var(--route-paper)" strokeWidth="2"/><circle cx={x} cy="40" r="3" fill="var(--route-paper)"/></g>)}</svg>;
}
// Quiet, original landscape illustration. The route remains a separate animated layer.
export function RoadEngraving(){
 return <svg className="road-landscape" aria-hidden="true" focusable="false" viewBox="0 0 540 300" preserveAspectRatio="xMaxYMax meet">
  <circle cx="427" cy="78" r="32" fill="var(--route-ochre)" opacity=".65"/>
  <path d="M40 211 130 136 201 166 279 93 348 146 432 106 540 168V300H0V252Z" fill="var(--engrave-ridge)" opacity=".4"/>
  <path d="M0 252 98 211 172 226 264 182 344 218 432 169 540 206V300H0Z" fill="var(--engrave-earth)" opacity=".36"/>
  <path d="M0 270 109 253 224 258 340 234 450 247 540 231V300H0Z" fill="var(--route-ochre)" opacity=".18"/>
  <path d="M468 151.5C420 153 381 170 411 185C471 215 377 249 284 262C184 276 75 280 0 280" fill="none" stroke="var(--home-wine)" strokeWidth="8" strokeLinecap="round"/>
  <path data-landscape-road="" d="M468 151.5C420 153 381 170 411 185C471 215 377 249 284 262C184 276 75 280 0 280" fill="none" stroke="var(--route-paper)" strokeWidth="1.5" strokeDasharray="9 9" strokeLinecap="round"/>
 </svg>;
}
export function RouteTicket({en=false}){
 return <figure className="route-ticket"><div className="route-ticket-top"><strong>BeVans</strong><span>{en?"Stop 01":"Parada 01"}</span></div><svg viewBox="0 0 300 125" aria-hidden="true" focusable="false"><path d="M24 92C100 92 77 27 151 27S211 92 276 92" fill="none" stroke="currentColor" strokeWidth="7"/><path d="M24 92C100 92 77 27 151 27S211 92 276 92" fill="none" stroke="var(--route-paper)" strokeWidth="1.5" strokeDasharray="7 7"/>{[[24,92],[151,27],[276,92]].map(([x,y])=><circle key={x} cx={x} cy={y} r="9" fill="var(--route-paper)" stroke="currentColor" strokeWidth="3"/>)}<path d="m146 27 4 4 8-10" stroke="var(--route-brick)" strokeWidth="2.5" fill="none"/></svg><figcaption><span>{en?"Outbound":"Ida"}</span><span>{en?"Boarding":"Embarque"}</span><span>{en?"Return":"Volta"}</span></figcaption><div className="route-ticket-foot">{en?"University transportation · academic project":"Transporte universitário · projeto acadêmico"}</div></figure>;
}
