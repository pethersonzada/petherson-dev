"use client";
import {useState} from "react";
export default function ProjectShare({url,en=false}){
 const [status,setStatus]=useState(""),[manual,setManual]=useState(false);
 async function copy(){try{await navigator.clipboard.writeText(url);setStatus(en?"Link copied.":"Link copiado.");setManual(false);}catch{setManual(true);setStatus(en?"Select the link to copy it manually.":"Selecione o link para copiar manualmente.");}}
 return <div className="project-share"><button type="button" onClick={copy}>{en?"Copy project link":"Copiar link do projeto"}</button>{manual&&<input aria-label={en?"Project link":"Link do projeto"} readOnly value={url} onFocus={e=>e.target.select()}/>}<small aria-live="polite">{status}</small></div>;
}
