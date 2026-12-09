import {caseImage} from "../data/caseImages";
import StaticImage from "./StaticImage";
import GalleryInteraction from "./GalleryInteraction";
import DeferredGalleryImage from "./DeferredGalleryImage";
export default function ProjectGallery({images,mobile=false,en=false}){
 const originals=images.map(([name])=>caseImage(name,mobile).src);
 const defer=mobile;
 const sizes=mobile?"(max-width: 520px) 215px, 250px":"(max-width: 520px) calc(100vw - 60px), 540px";
 return <GalleryInteraction images={images} originals={originals} mobile={mobile} en={en}>
 {defer&&<noscript><style>{".gallery .case-deferred-placeholder{display:none!important}"}</style></noscript>}
 <div className={mobile?"gallery mobile":"gallery"}>{images.map(([name,text],i)=><figure key={name}><button className="gallery-trigger" type="button" data-gallery-index={i} aria-label={(en?"Enlarge image: ":"Ampliar imagem: ")+text}>{defer?<DeferredGalleryImage {...caseImage(name,mobile)} sizes={sizes} alt={text}/>:<StaticImage {...caseImage(name,mobile)} sizes={sizes} alt={text}/>}<span className="gallery-zoom" aria-hidden="true">{en?"Enlarge ↗":"Ampliar ↗"}</span></button><noscript><a href={originals[i]}>{en?"Open original image":"Abrir imagem original"}</a></noscript><figcaption>{text}</figcaption></figure>)}</div>
 </GalleryInteraction>;
}
