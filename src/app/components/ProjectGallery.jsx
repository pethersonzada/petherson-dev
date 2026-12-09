import {caseImage} from "../data/caseImages";
import StaticImage from "./StaticImage";
import GalleryInteraction from "./GalleryInteraction";
export default function ProjectGallery({images,mobile=false,en=false}){
 const originals=images.map(([name])=>caseImage(name,mobile).src);
 return <GalleryInteraction images={images} originals={originals} mobile={mobile} en={en}>
 <div className={mobile?"gallery mobile":"gallery"}>{images.map(([name,text],i)=><figure key={name}><button className="gallery-trigger" type="button" data-gallery-index={i} aria-label={(en?"Enlarge image: ":"Ampliar imagem: ")+text}><StaticImage {...caseImage(name,mobile)} sizes={mobile?"(max-width: 520px) 215px, 250px":"(max-width: 520px) calc(100vw - 60px), 540px"} alt={text}/><span className="gallery-zoom" aria-hidden="true">{en?"Enlarge ↗":"Ampliar ↗"}</span></button><noscript><a href={originals[i]}>{en?"Open original image":"Abrir imagem original"}</a></noscript><figcaption>{text}</figcaption></figure>)}</div>
 </GalleryInteraction>;
}
