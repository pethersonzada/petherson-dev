import { preload } from "react-dom";
import { getImageProps } from "next/image";
import { responsiveCaseImage } from "./homeImageVariants.mjs";
// Keep the existing intrinsic dimensions and lazy loading. The Home's four
// screenshots use prebuilt responsive assets in both production build modes.
export function staticImageProps({responsiveSrcSet,naturalRatio=false,...options}){
 const srcSet=process.env.NODE_ENV==="production"?(responsiveSrcSet??responsiveCaseImage(options.src)):null;
 const {props}=getImageProps({...options,fetchPriority:options.fetchPriority??"low",...(srcSet?{unoptimized:true}:{})});
 return {...props,...(srcSet?{srcSet,sizes:options.sizes??"100vw"}:{}),style:{...props.style,aspectRatio:!naturalRatio&&options.width&&options.height?String(options.width)+" / "+String(options.height):undefined}};
}
export default function StaticImage({preloadImage=false,...options}){
 const props=staticImageProps(options);
 if(preloadImage)preload(props.src,{as:"image",imageSrcSet:props.srcSet,imageSizes:props.sizes,fetchPriority:"high"});
 // eslint-disable-next-line @next/next/no-img-element
 return <img {...props}/>;
}
