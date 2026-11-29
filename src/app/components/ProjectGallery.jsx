"use client";
import StaticImage from "./StaticImage";
import {useRef,useState} from "react";
export default function ProjectGallery({images,mobile=false,en=false}){
 const opener=useRef(null),loading=useRef(false);
 const [Dialog,setDialog]=useState(null),[index,setIndex]=useState(0),[error,setError]=useState(false);
 async function open(i,event){
  if(loading.current)return;loading.current=true;opener.current=event.currentTarget;setIndex(i);setError(false);
  try{const mod=await import("./GalleryDialog");setDialog(()=>mod.default);}catch{setError(true);}finally{loading.current=false;}
 }
 function close(){setDialog(null);opener.current?.focus();}
 return <><div className={mobile?"gallery mobile":"gallery"}>{images.map(([name,text],i)=><figure key={name}><button className="gallery-trigger" type="button" aria-label={(en?"Enlarge image: ":"Ampliar imagem: ")+text} onClick={e=>open(i,e)}><StaticImage src={"/cases/"+name+".webp"} width={mobile?355:1280} height={mobile?770:850} sizes={mobile?"(max-width: 520px) 215px, 250px":"(max-width: 520px) 90vw, 540px"} alt=""/><span className="gallery-zoom" aria-hidden="true">{en?"Enlarge ↗":"Ampliar ↗"}</span></button><figcaption>{text}</figcaption></figure>)}</div>
 {Dialog&&<Dialog images={images} mobile={mobile} en={en} initialIndex={index} onClose={close}/>}
 {error&&<p role="alert">{en?"Gallery could not load.":"Não foi possível carregar a galeria."} <a href={"/cases/"+images[index][0]+".webp"}>{en?"Open original image":"Abrir imagem original"}</a></p>}</>;
}
