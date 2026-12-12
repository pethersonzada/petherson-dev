"use client";
import {useRef,useState} from "react";
import StaticImage from "./StaticImage";
import DeferredGalleryImage from "./DeferredGalleryImage";
import GalleryInteraction from "./GalleryInteraction";
import {caseImage} from "../data/caseImages";
import {bevansPreviewSizes,bevansPreviewSrcSet} from "./bevansPreviewImages.mjs";
const names={
 "bevans-painel-atual":["Painel","Dashboard"],"bevans-navegacao-escura":["Navegação · escuro","Navigation · dark"],"bevans-navegacao-clara":["Navegação · claro","Navigation · light"],"bevans-rota-escura":["Percurso · escuro","Route · dark"],"bevans-rota-clara":["Percurso · claro","Route · light"],"bevans-login-claro":["Login · claro","Login · light"],"bevans-login-escuro":["Login · escuro","Login · dark"],"bevans-perfil-atual":["Perfil","Profile"],"bevans-notificacoes":["Notificações","Notifications"],revisao:["Revisar turma","Review group"],turma:["Criar turma","Create group"],rotas:["Rotas públicas","Public routes"],
 "face-recognition-landing":["Web","Web"],"face-recognition-desktop":["Desktop","Desktop"],"face-recognition-pessoas":["Pessoas","People"],
 "devproof-home":["Análise","Analysis"],"devproof-resume":["Currículo","Resume"],"rm-control-overview":["Visão geral","Overview"],"rm-control-import":["Importação","Import"],"rm-control-tickets":["Chamados","Tickets"],
 marketplace:["Início","Home"],"marketplace-categoria":["Categorias","Categories"],"marketplace-catalogo":["Catálogo","Catalog"],"marketplace-perfil":["Prestador","Provider"],"marketplace-dashboard":["Painel","Dashboard"],"marketplace-timeline":["Histórico","Timeline"],
 painel:["Painel","Dashboard"],resolvido:["Resolvido","Resolved"],"marketplace-home":["Início","Home"],"marketplace-categories":["Categorias","Categories"],"marketplace-request":["Solicitação","Request"]
};
function thumbnail(image){
 if(process.env.NODE_ENV!=="production"||!(/\.(?:jpg|webp)$/i.test(image.src)))return image;
 const slash=image.src.lastIndexOf("/");
 return {...image,src:image.src.slice(0,slash+1)+"optimized/thumb-"+image.src.slice(slash+1)+".webp",unoptimized:true};
}
export default function CaseProductPreview({images,slug,en=false}){
 const mobile=slug==="bevans",face=slug==="face-recognition";
 const [index,setIndex]=useState(0);
 const rail=useRef(null),touch=useRef(null);
 const [name,caption]=images[index],image=caseImage(name,mobile);
 const companion=mobile&&images.length>1?images[index===0&&images.length>4?4:(index+1)%images.length]:null;
 const companionImage=companion?caseImage(companion[0],true):null;
 const short=(n,t)=>names[n]?.[en?1:0]??t.split(/[.:]/)[0].slice(0,42);
 function choose(i,focus=false){
  const next=(i+images.length)%images.length;
  setIndex(next);
  const button=rail.current?.querySelector('[data-screen="'+next+'"]');
  if(focus)button?.focus({preventScroll:true});
  const strip=rail.current;
  if(strip&&button){const a=strip.getBoundingClientRect(),b=button.getBoundingClientRect();if(b.left<a.left)strip.scrollLeft+=b.left-a.left-4;else if(b.right>a.right)strip.scrollLeft+=b.right-a.right+4;}
 }
 function keyboard(event,i){
  const keys={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:images.length-1};
  if(!(event.key in keys))return;
  event.preventDefault();choose(keys[event.key],true);
 }
 return <GalleryInteraction images={images} originals={images.map(([n])=>caseImage(n,mobile).src)} mobile={mobile} en={en}>
  <figure id="telas" className={"case-product-preview"+(mobile?" case-product-mobile":"")} aria-label={en?"Product screenshots":"Telas do projeto"}>
   <div className="case-preview-stage" onTouchStart={e=>{if(e.touches.length===1)touch.current=[e.touches[0].clientX,e.touches[0].clientY];}} onTouchCancel={()=>{touch.current=null;}} onTouchEnd={e=>{const start=touch.current;touch.current=null;if(!start||e.changedTouches.length!==1)return;const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1];if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)choose(index+(dx<0?1:-1));}}>
    <StaticImage key={name} {...image} alt={caption} loading="eager" fetchPriority="high" responsiveSrcSet={mobile?bevansPreviewSrcSet(image.src):undefined} sizes={mobile?bevansPreviewSizes(image):"(max-width:759px) calc(100vw - 32px), 1040px"}/>
    {companion&&<div className="case-preview-companion"><StaticImage key={companion[0]} {...companionImage} alt={companion[1]} loading="lazy" responsiveSrcSet={bevansPreviewSrcSet(companionImage.src)} sizes={bevansPreviewSizes(companionImage,true)}/></div>}
   </div>
   <div className="case-gallery-heading">
    <div><span className="case-preview-format">{mobile?"Android":face?(index===0?"Web":"Desktop"):(en?"Web interface":"Interface web")}</span><strong aria-live="polite">{short(name,caption)}</strong></div>
    <button className="gallery-trigger case-zoom-trigger" type="button" data-gallery-index={index} aria-label={(en?"Enlarge image: ":"Ampliar imagem: ")+caption}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>{en?"Enlarge":"Ampliar"}</button>
   </div>
   <div className="case-thumb-rail" ref={rail} role="group" aria-label={en?"Choose screenshot":"Escolher captura"}>
    {images.map(([n,t],i)=><div key={n} className="case-thumb-item">
     <button className="case-thumb" type="button" data-screen={i} aria-pressed={i===index} tabIndex={i===index?0:-1} onKeyDown={e=>keyboard(e,i)} onClick={()=>choose(i)} aria-label={short(n,t)}>
      <span className="case-thumb-image"><DeferredGalleryImage {...thumbnail(caseImage(n,mobile))} alt="" sizes="80px" rootMargin="0px"/></span><span>{short(n,t)}</span>
     </button>
     <noscript><a href={caseImage(n,mobile).src}>{t}</a></noscript>
    </div>)}
   </div>
   <figcaption><details className="case-caption"><summary>{en?"Full caption":"Legenda completa"}</summary><p>{caption}</p></details>{mobile&&<p className="case-capture-note">{en?"Test screenshots with sample personal data.":"Capturas do ambiente de teste, com dados pessoais fictícios."}</p>}</figcaption>
   <noscript><style>{".case-thumb-rail .case-deferred-placeholder{display:none}.project-editorial-case .case-zoom-trigger{display:none}"}</style></noscript>
  </figure>
 </GalleryInteraction>;
}
