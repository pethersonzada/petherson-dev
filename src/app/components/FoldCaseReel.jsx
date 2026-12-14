import {productExperience} from "../data/productExperience";
import {ProductScreen} from "./ProductArtwork";
export default function FoldCaseReel({project,en=false}){
 const {steps}=productExperience(project.slug,en);
 return <section className="fold-case-reel" data-product={project.slug} aria-label={en?"Product sequence":"Sequência do produto"}>
 <div className="fold-reel-stage">{steps.map((step,i)=><figure className="fold-reel-shot" key={step.title} style={{"--shot":i}}>
 <div className="fold-reel-images">{step.images.map(name=><ProductScreen key={name} project={project} name={name} sizes="(max-width: 760px) 80vw, 780px"/>)}</div><figcaption>{step.title}</figcaption>
 </figure>)}</div>
 </section>;
}
