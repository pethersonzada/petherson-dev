import { getImageProps } from "next/image";
// Static images keep Next's optimized srcset and intrinsic dimensions without
// a client image component or hydration work on server-rendered pages.
export default function StaticImage(options){
 const {props}=getImageProps({...options,fetchPriority:options.fetchPriority??"low"});
 // eslint-disable-next-line @next/next/no-img-element
 return <img {...props} style={{...props.style,aspectRatio:options.width&&options.height?String(options.width)+" / "+String(options.height):undefined}}/>;
}
