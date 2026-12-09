import { getImageProps } from "next/image";
import { responsiveCaseImage } from "./homeImageVariants.mjs";
// Keep the existing intrinsic dimensions and lazy loading. The Home's four
// screenshots use prebuilt responsive assets in both production build modes.
export default function StaticImage({responsiveSrcSet,...options}){
 const srcSet=process.env.NODE_ENV==="production"?(responsiveSrcSet??responsiveCaseImage(options.src)):null;
 const {props}=getImageProps({...options,fetchPriority:options.fetchPriority??"low",...(srcSet?{unoptimized:true}:{})});
 // eslint-disable-next-line @next/next/no-img-element
 return <img {...props} {...(srcSet?{srcSet,sizes:options.sizes??"100vw"}:{})} style={{...props.style,aspectRatio:options.width&&options.height?String(options.width)+" / "+String(options.height):undefined}}/>;
}
