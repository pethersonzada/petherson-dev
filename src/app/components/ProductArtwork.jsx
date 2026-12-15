import StaticImage from "./StaticImage";
import DeferredGalleryImage from "./DeferredGalleryImage";
import {caseImage} from "../data/caseImages";
import {productExperience} from "../data/productExperience";
export function ProductScreen({project,name,eager=false,priority=eager,secondaryPriority="low",defer=false,sizes="(max-width: 760px) 90vw, 850px"}){
 const caption=project.images.find(([file])=>file===name)?.[1]??project.name;
 if(defer)return <DeferredGalleryImage {...caseImage(name,project.slug==="bevans")} alt={caption} sizes={sizes} rootMargin="400px 0px" fetchPriority="low" decoding="async"/>;
 return <StaticImage preloadImage={priority} naturalRatio {...caseImage(name,project.slug==="bevans")} alt={caption} sizes={sizes} loading={eager?"eager":"lazy"} fetchPriority={priority?"high":secondaryPriority} decoding={priority&&project.slug!=="marketplace-de-servicos"?"sync":"async"}/>;
}
export default function ProductArtwork({project,en=false,eager=false,shared=false,hero=false}){
 const {cover}=productExperience(project.slug,en);
 const mobile=project.slug==="bevans";
 // No catálogo, as três telas do primeiro cartão estão acima da dobra;
 // a última foi identificada como LCP nas medições PT/EN.
 const firstMontage=eager&&!hero&&mobile;
 const priorityIndex=firstMontage?cover.length-1:0;
 const cardWidth=project.slug==="bevans"||project.slug==="marketplace-de-servicos"||project.slug==="helpdesk-ti"?7:5;
 const cardFraction=(i)=>project.slug==="marketplace-de-servicos"?(i===0?.75:.62):project.slug==="devproof"?.92:project.slug==="rm-control"?(i===0?.89:.85):project.slug==="helpdesk-ti"?(i===0?.88:.76):(i===0?.86:.82);
 const sizes=(i)=>mobile
  ? hero?"(max-width: 600px) 29vw, (max-width: 900px) 26vw, 210px":"(max-width: 600px) calc(29vw - 18px), (max-width: 900px) calc(14.5vw - 18px), 205px"
  : hero&&project.slug==="marketplace-de-servicos"?"(max-width: 760px) calc((100vw - max(32px, 7vw) - 40px) * .46), (max-width: 1480px) calc((100vw - max(32px, 7vw) - clamp(40px, 8vw, 120px)) * .46), 480px":hero?"(max-width: 760px) 42vw, (max-width: 900px) 45vw, 480px":`(max-width: 600px) calc(${Math.round(cardFraction(i)*100)}vw - 36px), (max-width: 900px) calc(${Math.round(cardFraction(i)*50)}vw - 30px), ${Math.round(cardFraction(i)*cardWidth/12*1200)}px`;
 return <div className={"product-art fold-product-art studio-case-art"+(hero?" product-art-hero":"")} data-product={project.slug} style={shared?{viewTransitionName:"product-"+project.slug}:undefined}>
  <div className="art-grid" aria-hidden="true"/><div className="art-screens">
   {cover.map((name,i)=><div className={"product-screen screen-"+(i+1)} key={name}><ProductScreen project={project} name={name} eager={eager&&(firstMontage||i===0)} priority={eager&&i===priorityIndex} secondaryPriority={firstMontage?"auto":"low"} sizes={sizes(i)}/></div>)}
  </div>
 </div>;
}
