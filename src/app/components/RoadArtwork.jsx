export function VanDrawing({className,mirrored=false}){
 return <svg className={className} aria-hidden="true" focusable="false" viewBox="0 0 110 54" fill="none"><g data-van-body="" transform={mirrored?"translate(110 0) scale(-1 1)":undefined}><path d="M6 39V13Q6 6 15 6H70Q82 6 88 16L101 31V40H6Z" fill="currentColor"/><path d="M15 13H36V28H15ZM41 13H63V28H41ZM69 13H79L91 28H69Z" fill="var(--route-paper)"/><path d="M7 35H101" stroke="var(--route-paper)" strokeWidth="2"/>{[24,84].map(x=><g key={x}><circle cx={x} cy="40" r="10" fill="currentColor" stroke="var(--route-paper)" strokeWidth="2"/><circle cx={x} cy="40" r="3" fill="var(--route-paper)"/></g>)}</g></svg>;
}
// Original vector engraving: all paths, cuts, patterns and the internal road are preserved.
// The groups provide independent movement without changing the drawing.
export function RoadEngraving(){
 return <svg className="road-landscape" aria-hidden="true" focusable="false" viewBox="0 0 540 300" preserveAspectRatio="xMidYMid slice">
  <defs>
   <pattern id="rota-sky-cuts" width="96" height="27" patternUnits="userSpaceOnUse"><path d="M5 5h26m12 0h37M0 14h15m10 0h53m9 0h9M18 23h45m11 0h15" stroke="var(--engrave-cut, var(--route-paper))" strokeWidth="1.5" opacity=".56"/></pattern>
   <pattern id="rota-earth-cuts" width="17" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M4 1v15m8-7v14" stroke="var(--engrave-cut, var(--route-paper))" strokeWidth="1.8" opacity=".7"/></pattern>
   <clipPath id="rota-engraving-edge"><path d="M0 213 19 205 8 195 37 185 20 176 46 163 29 148 54 128 30 113 52 92 25 78 54 58 36 44 66 23 113 28 174 18 235 23 280 15 332 21 388 16 440 23 488 16 525 20 536 28 521 35 539 47 528 59 537 72 518 83 534 94 524 105 540 118 530 130 536 142 520 154 538 169 526 182 540 193 528 207 535 218 522 231 539 244 527 255 536 266 518 278 531 288 524 288 514 298 487 289 473 294 441 285 421 296 395 285 363 289 341 281 314 291 284 282 254 289 224 279 202 285 175 277 144 282 115 275 84 280 55 275 20 280 0 276 17 265 0 255 21 247 0 238 14 230 3 223 18 217Z"/></clipPath><clipPath id="rota-sky-shape"><path d="M57 29 93 24 130 28 178 19 236 23 279 15 331 21 385 16 439 23 487 16 540 20V151H57L38 132 75 120 36 105 74 92 28 78 70 60 40 49Z"/></clipPath>
   {/* Keep the original ink silhouette; trim the exposed road end with irregular gouge cuts. */}
   <clipPath id="rota-road-cut"><path d="M0 0H540V300H32L22 293 12 296 17 287 3 290 12 280 0 276 15 268 4 261 18 253 0 245Z"/></clipPath>
   <clipPath id="rota-sky-mobile"><path d="M0 29 57 29 93 24 130 28 178 19 236 23 279 15 331 21 385 16 439 23 487 16 540 20V245H0Z"/></clipPath>
  </defs>
  <g clipPath="url(#rota-engraving-edge)">
  {/* Sky: an ink block with the cuts left by the gouge. */}
  <g className="engraving-sky-window" clipPath="url(#rota-sky-shape)">
   <rect x="0" y="12" width="540" height="245" fill="var(--engrave-wine)"/>
   <g className="engraving-sky" data-engraving-layer="sky">
   <rect x="0" y="-20" width="540" height="277" fill="url(#rota-sky-cuts)"/>
   <g data-engraving-layer="sun" className="engraving-sun">
   <circle cx="425" cy="79" r="49" fill="var(--route-ochre)" stroke="var(--engrave-cut, var(--route-paper))" strokeWidth="3"/>
   </g>
   <g data-engraving-layer="clouds" className="engraving-clouds">
   <path d="M86 57q14-14 34-7 14-22 40-10 13 6 20 15 18-4 36 6l-13 5-120 2-20-5ZM289 101q21-13 42-7 15-16 37-4l23 9 21-2 23 9-124 7-39-5Z" fill="var(--engrave-cut, var(--route-paper))"/>
   <path d="M65 75h95m91-26h53m-54 6h31m201-7h47M90 95h48m306 25h85" stroke="var(--engrave-cut, var(--route-paper))" strokeWidth="2.5"/>
   </g>
   </g>
  </g>
  {/* Serra: interlocking solid silhouettes and deliberately irregular cuts. */}
  <g className="engraving-ridge" data-engraving-layer="ridge">
  <path d="M0 212 48 183 95 169 126 147 167 156 217 113 246 86 278 89 317 124 352 139 390 120 430 91 455 98 493 130 540 123V245H0Z" fill="var(--engrave-ridge)"/>
  <path d="m0 212 53-27 48-15 28-16 36 13 53-41 29-29 28 3 39 34 39 15 39-17 40-30 22 7 40 32 46-12v17l-52 4-36-25-23-8-49 34-30 8-50-18-26-23-25-11-37 31-45 29-42-10-27 13-49 13Z" fill="var(--engrave-cut, var(--route-paper))"/>
  <path d="M0 232 67 211 121 196 163 185 203 177 244 147 275 134 301 145 335 172 373 163 414 140 450 127 481 143 540 156V325H0Z" fill="var(--engrave-earth)"/>
  <g stroke="var(--engrave-cut, var(--route-paper))" strokeWidth="3.4" strokeLinecap="round" fill="none">
   <path d="m69 205 29-18m15 13 25-19m15 13 27-19m44 1 24-22m-11 34 35-35m-12 35 28-26m9 26 14-13m65 0 37-24m-22 37 38-37m-19 43 34-32m11 20 19-16"/>
   <path d="m8 232 57-17m-36 27 51-16m24-10 40-14m142-13 38-11m113 13 46-17m-27 26 51-16" strokeWidth="2"/>
  </g>
  </g>
  {/* Road plane and foreground. The original path ends inside the illustration. */}
  <g className="engraving-ground" data-engraving-layer="ground">
  <path d="M0 250Q103 215 183 225L237 250Q337 219 374 206L430 216 540 191V325H0Z" fill="var(--route-ochre)"/>
  <path d="M0 250Q103 215 183 225L237 250Q337 219 374 206L430 216 540 191V325H0Z" fill="url(#rota-earth-cuts)"/>
  <path d="M0 269 67 252 133 243 186 249 136 270 70 284 0 291ZM382 282l58-28 39-8 61-26v80H383Z" fill="var(--engrave-earth)"/>
  <g data-engraving-layer="plants" fill="var(--engrave-earth)" stroke="var(--engrave-earth)" strokeWidth="2" strokeLinecap="round">
   <path d="M482 268q-20-20-22-42 18 9 24 27-5-27 2-46 10 18 4 45 14-26 29-33-4 24-27 46l-1 10h-7Z"/>
   <path d="M531 290q-23-11-27-27 16 4 23 16-5-20 1-34 8 15 5 32l7-11v34h-10ZM119 249q-12-9-14-20 9 4 14 11-3-15 2-23 5 10 1 24 9-12 18-15-4 11-17 23Z"/>
   <path d="m325 281 5-12 4 8 5-16 4 14 10-7-6 16ZM62 244l6-10 5 8 7-13 5 11 8-3-5 9Z"/>
  </g>
  </g>
  </g>
  {/* Dry-cut fragments dissolve the left, lower and right edges into the paper. */}
  <g className="engraving-ground" fill="none" strokeLinecap="round">
   <path d="m11 192 27-11m-26 28 39-13m-33 37 33-8m-44 15 27-6m41 42 46-4m23 10 33-5m44 11 47-5m41 8 27-4m45 5 39-4m31 4 41-6m17 7 30-7" stroke="var(--engrave-earth)" strokeWidth="2.4"/>
   <path d="m2 224 17-5m13 23 25-6m20 49 28-3m64 11 30-5m77 5 36-4m52 4 27-3m84 6 34-4" stroke="var(--route-ochre)" strokeWidth="2"/>
   <path d="m531 38 6 2m-3 40 4 1m-6 63 6 2m-4 42 5 2m-8 38 6 2m-4 43 5 1" stroke="var(--engrave-earth)" strokeWidth="1.8"/>
  </g>
  {/* A tapered ribbon, narrow at the horizon and broad in the foreground. */}
  <g clipPath="url(#rota-road-cut)">
  <g data-landscape-ribbon="" className="engraving-ground">
  <path data-landscape-edge="" d="M468 149C419 150 377 168 407 184C467 211 371 241 279 254C179 270 71 264 0 263L0 297C83 295 185 284 288 270C385 257 485 220 415 187C377 170 422 156 468 154Z" fill="var(--engrave-earth)"/>
  <path data-landscape-fill="" d="M468 150C419 151 381 169 409 184C465 211 369 243 280 256C178 270 72 269 0 268L0 292C81 290 185 281 287 268C382 255 478 219 413 186C382 170 423 155 468 153Z" fill="var(--route-road)"/>
  <path data-landscape-road="" d="M468 151.5C420 153 381 170 411 185C471 215 377 249 284 262C184 276 75 280 0 280" fill="none" stroke="var(--route-road-mark)" strokeWidth="2.2" strokeDasharray="12 10" strokeLinecap="round"/>
  </g>
  </g>
 </svg>;
}
export function RouteTicket({en=false}){
 return <figure className="route-ticket"><div className="route-ticket-top"><strong>BeVans</strong><span>{en?"Stop 01":"Parada 01"}</span></div><svg viewBox="0 0 300 125" aria-hidden="true" focusable="false"><path d="M24 92C100 92 77 27 151 27S211 92 276 92" fill="none" stroke="currentColor" strokeWidth="7"/><path d="M24 92C100 92 77 27 151 27S211 92 276 92" fill="none" stroke="var(--route-paper)" strokeWidth="1.5" strokeDasharray="7 7"/>{[[24,92],[151,27],[276,92]].map(([x,y])=><circle key={x} cx={x} cy={y} r="9" fill="var(--route-paper)" stroke="currentColor" strokeWidth="3"/>)}<path d="m146 27 4 4 8-10" stroke="var(--route-brick)" strokeWidth="2.5" fill="none"/></svg><figcaption><span>{en?"Outbound":"Ida"}</span><span>{en?"Boarding":"Embarque"}</span><span>{en?"Return":"Volta"}</span></figcaption><div className="route-ticket-foot">{en?"University transportation · academic project":"Transporte universitário · projeto acadêmico"}</div></figure>;
}
