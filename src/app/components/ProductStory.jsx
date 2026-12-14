import {productExperience} from "../data/productExperience";
import {ProductScreen} from "./ProductArtwork";
import ProductWalkthrough from "./ProductWalkthrough";
import CaseCinema from "./CaseCinema";
export default function ProductStory({project,en=false}){
 const {steps}=productExperience(project.slug,en),guided=project.slug==="bevans"||project.slug==="devproof";
 return <div className="product-story cinema-story" id="problema" data-cinema={project.slug}>
 {guided?<ProductWalkthrough project={project} en={en}/>:<CaseCinema project={project} en={en} steps={steps}/>}
 </div>;
}
