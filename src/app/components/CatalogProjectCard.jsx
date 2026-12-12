import {assetPath} from "../data/assetPath";
import {productExperience,productOrder} from "../data/productExperience";
import ProductArtwork from "./ProductArtwork";
export default function CatalogProjectCard({project:p,en=false,eager=false,heading="h3"}){
 const Heading=heading;
 const info=productExperience(p.slug,en),href=assetPath((en?"/en":"")+"/projetos/"+p.slug+"/");
 return <article className="showcase-card" data-product={p.slug}>
  <a className="showcase-link" href={href} aria-label={(en?"View case ":"Ver projeto ")+p.name+": "+String(productOrder.indexOf(p.slug)+1).padStart(2,"0")+" / "+info.kind+" "+p.name+" "+info.summary}>
   <ProductArtwork project={p} en={en} eager={eager} shared/>
   <div className="showcase-card-meta"><div><span className="showcase-index">{String(productOrder.indexOf(p.slug)+1).padStart(2,"0")} / {info.kind}</span><Heading>{p.name}</Heading><p>{info.summary}</p></div><span className="showcase-arrow" aria-hidden="true">↗</span></div>
  </a>
 </article>;
}
