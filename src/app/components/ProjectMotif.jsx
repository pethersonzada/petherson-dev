// Original, decorative SVG motifs. No data, simulated result or external artwork.
const labels={devproof:["Dossiê de evidências","Evidence dossier"],"marketplace-de-servicos":["Agenda de serviços","Service schedule"],"rm-control":["Conferência de notas","Record reconciliation"],"face-recognition":["Caderneta de presença","Attendance ledger"],"helpdesk-ti":["Fila de atendimento","Support queue"],bevans:["Rota e embarque","Route and boarding"]};
export function MotifDrawing({slug}){
 const lines={devproof:<><path d="M36 13h73l25 25v92H36zM109 13v26h25M49 53h65M49 65h49M49 77h42"/><g transform="rotate(-12 114 99)"><rect x="82" y="84" width="63" height="31" rx="2"/><rect x="87" y="89" width="53" height="21"/><path d="m97 98 7 6 13-13"/></g></>,
 "marketplace-de-servicos":<><path d="m23 36 57-23 57 23"/><rect x="19" y="36" width="122" height="49"/><path d="M26 44h108M26 77h108M42 56h76M51 65h58"/><rect x="47" y="79" width="85" height="49"/><path d="M47 94h85M76 94v34M47 111h85m-75-10 5 5 7-9m-12 22 5 5 7-9"/></>,
 "rm-control":<><path d="M32 12h96v117l-12-6-12 6-12-6-12 6-12-6-12 6-12-6-12 6zM44 30h72M44 41h43M44 57h72M44 71h72M44 85h72"/><path d="M44 100v15m5-15v15m7-15v15m4-15v15m8-15v15m4-15v15m7-15v15m6-15v15m8-15v15m4-15v15m8-15v15m7-15v15"/><path d="m92 61 6 6 12-13"/></>,
 "face-recognition":<><rect x="34" y="13" width="97" height="115" rx="3"/><path d="M55 13v115M27 30h15M27 54h15M27 78h15M27 102h15M65 43h54M65 68h54M65 93h54M65 116h54m3-82 5 5 9-12m-14 32 5 5 9-12"/></>,
 "helpdesk-ti":<><path d="M20 34h120v78H20V34zM20 58h120M49 58v54M26 47h37M58 72h66M58 86h66M58 100h66M29 73h12M29 87h12M29 101h12"/><path d="M34 34V22h92v12"/></>,
 bevans:<><path d="M20 108C56 108 43 32 80 32s25 76 60 76" strokeWidth="9"/><path d="M20 108C56 108 43 32 80 32s25 76 60 76" stroke="var(--project-surface)" strokeDasharray="4 6" strokeWidth="2"/>{[[20,108],[80,32],[140,108]].map(([x,y])=><circle key={x} cx={x} cy={y} r="8" fill="var(--project-surface)"/>)}</>};
 return <svg viewBox="0 0 160 142" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{lines[slug]}</svg>;
}
export default function ProjectMotif({slug,name,en=false}){return <figure className="project-motif"><MotifDrawing slug={slug}/><figcaption>{name}<span>{labels[slug]?.[en?1:0]}</span></figcaption></figure>;}
