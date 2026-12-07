"use client";
import {useRef,useState} from "react";
export default function GalleryInteraction({images,originals,mobile,en,children}){
 const opener=useRef(null),loading=useRef(false);
 const [Dialog,setDialog]=useState(null),[index,setIndex]=useState(0),[error,setError]=useState(false);
 async function open(event){
  const button=event.target.closest?.("button[data-gallery-index]");
  if(!button||loading.current)return;
  const i=Number(button.dataset.galleryIndex);
  if(!Number.isInteger(i)||i<0||i>=images.length)return;
  loading.current=true;opener.current=button;setIndex(i);setError(false);
  try{const mod=await import("./GalleryDialog");setDialog(()=>mod.default);}catch{setError(true);}finally{loading.current=false;}
 }
 function close(){setDialog(null);opener.current?.focus();}
 return <><div onClick={open}>{children}</div>
 {Dialog&&<Dialog images={images} mobile={mobile} en={en} initialIndex={index} onClose={close}/>}
 {error&&<p role="alert">{en?"Gallery could not load.":"Não foi possível carregar a galeria."} <a href={originals[index]}>{en?"Open original image":"Abrir imagem original"}</a></p>}</>;
}
