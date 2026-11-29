"use client";
import Image from "next/image";
import {useEffect,useRef,useState} from "react";
export default function GalleryDialog({images,mobile,en,initialIndex,onClose}){
 const dialog=useRef(null);
 const [index,setIndex]=useState(initialIndex);
 const [file,caption]=images[index];
 function move(delta){setIndex(i=>(i+delta+images.length)%images.length);}
 useEffect(()=>{if(!dialog.current.open)dialog.current.showModal();},[]);
 return <dialog ref={dialog} className="gallery-dialog" aria-labelledby="gallery-title" onClose={onClose} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}}}>
 <div className="gallery-dialog-header"><h2 id="gallery-title">{en?"Project screenshots":"Telas do projeto"}</h2><button type="button" onClick={()=>dialog.current.close()}>{en?"Close ×":"Fechar ×"}</button></div>
 <div className="gallery-full-image"><Image src={"/cases/"+file+".webp"} width={mobile?355:1280} height={mobile?770:850} sizes="90vw" alt={caption}/></div>
 <p role="status" className="gallery-caption">{index+1} {en?"of":"de"} {images.length} · {caption}</p>
 <div className="gallery-dialog-actions"><button type="button" onClick={()=>move(-1)}>{en?"← Previous":"← Anterior"}</button><a className="textlink" href={"/cases/"+file+".webp"} target="_blank" rel="noreferrer">{en?"Open original image ↗":"Abrir imagem original ↗"}</a><button type="button" onClick={()=>move(1)}>{en?"Next →":"Próxima →"}</button></div></dialog>;
}
