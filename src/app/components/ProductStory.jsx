import {productExperience} from "../data/productExperience";
import {ProductScreen} from "./ProductArtwork";
import ProductWalkthrough from "./ProductWalkthrough";
export default function ProductStory({project,en=false}){
 const {steps}=productExperience(project.slug,en),guided=project.slug==="bevans"||project.slug==="devproof";
 return <div className="product-story" id="problema">
  {guided&&<ProductWalkthrough project={project} en={en}/>}
  {!guided&&steps.map((step,i)=><section className={"story-panel story-panel-"+(i+1)} key={step.title} data-product={project.slug}><div className="story-copy"><span className="experience-label">{String(i+1).padStart(2,"0")} / {en?"Product":"Produto"}</span><h2>{step.title}</h2><p>{step.text}</p></div><div className="story-images">{step.images.map(name=><figure key={name} className="story-screen"><ProductScreen project={project} name={name} sizes={project.slug==="rm-control"?"(max-width: 760px) 88vw, 1060px":step.images.length>1?"(max-width: 900px) 85vw, 380px":"(max-width: 900px) 85vw, 850px"}/><figcaption>{project.images.find(([file])=>file===name)?.[1]}</figcaption></figure>)}</div></section>)}
 </div>;
}
