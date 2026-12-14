import {productExperience} from "../data/productExperience";
import {ProductScreen} from "./ProductArtwork";
import ProductWalkthrough from "./ProductWalkthrough";
export default function ProductStory({project,en=false}){
 const deferStory=project.slug==="marketplace-de-servicos";
 const {steps}=productExperience(project.slug,en),guided=project.slug==="bevans"||project.slug==="devproof";
 return <div className="product-story studio-story" id="problema">
 {deferStory&&<noscript><style>{".studio-story-visual .case-deferred-placeholder{display:none}"}</style></noscript>}
 {guided&&<ProductWalkthrough project={project} en={en}/>}
 {!guided&&steps.map((step,i)=><section className="studio-story-chapter" key={step.title} data-product={project.slug}><header><p className="experience-label">{String(i+1).padStart(2,"0")} / {en?"Product":"Produto"}</p><h2>{step.title}</h2><p>{step.text}</p></header><div className="studio-story-visual">{step.images.map(name=><figure key={name}><ProductScreen project={project} name={name} defer={deferStory} sizes={deferStory?"(max-width: 760px) calc(100vw - max(32px, 7vw)), (max-width: 1580px) calc((100vw - max(32px, 7vw) - clamp(24px, 5vw, 70px)) * .7059), 995px":"(max-width: 760px) 92vw, 1000px"}/><figcaption>{project.images.find(([file])=>file===name)?.[1]}</figcaption></figure>)}</div></section>)}
 </div>;
}
