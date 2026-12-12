import StaticImage from "./StaticImage";
import {caseImage} from "../data/caseImages";
import {productExperience} from "../data/productExperience";
export function ProductScreen({project,name,eager=false,priority=eager,sizes="(max-width: 760px) 90vw, 850px"}){
 const caption=project.images.find(([file])=>file===name)?.[1]??project.name;
 return <StaticImage preloadImage={priority} naturalRatio {...caseImage(name,project.slug==="bevans")} alt={caption} sizes={sizes} loading={eager?"eager":"lazy"} fetchPriority={priority?"high":"low"}/>;
}
export default function ProductArtwork({project,en=false,eager=false,shared=false,hero=false}){
 const {cover}=productExperience(project.slug,en);
 const mobile=project.slug==="bevans";
 // No catálogo, as três telas do primeiro cartão estão acima da dobra;
 // a última foi identificada como LCP nas medições PT/EN.
 const firstMontage=eager&&!hero&&mobile;
 const priorityIndex=firstMontage?cover.length-1:0;
 const sizes=(i)=>mobile
  ? hero?"(max-width: 600px) 29vw, (max-width: 900px) 26vw, 210px":"(max-width: 600px) 27vw, (max-width: 900px) 14vw, 205px"
  : hero?"(max-width: 600px) 80vw, (max-width: 900px) 55vw, 800px":`(max-width: 600px) ${i===0?80:65}vw, (max-width: 900px) 42vw, 600px`;
 return <div className={"product-art"+(hero?" product-art-hero":"")} data-product={project.slug} style={shared?{viewTransitionName:"product-"+project.slug}:undefined}>
  <div className="art-grid" aria-hidden="true"/><div className="art-screens">
   {cover.map((name,i)=><div className={"product-screen screen-"+(i+1)} key={name}><ProductScreen project={project} name={name} eager={eager&&(firstMontage||i===0)} priority={eager&&i===priorityIndex} sizes={sizes(i)}/></div>)}
  </div>
 </div>;
}
