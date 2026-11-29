"use client";
import {useEffect,useRef} from "react";
import {usePathname} from "next/navigation";
export default function AdvancedDetails({en,children}){
 const ref=useRef(null),path=usePathname();
 useEffect(()=>{
  function reveal(hash){if(!hash)return;let id;try{id=decodeURIComponent(hash.slice(1));}catch{return;}const target=document.getElementById(id);if(target&&ref.current?.contains(target)){ref.current.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));}}
  const onHash=()=>reveal(location.hash);
  const onClick=e=>{const a=e.target.closest?.('a[href^="#"]');if(a)reveal(a.hash);};
  onHash();window.addEventListener("hashchange",onHash);document.addEventListener("click",onClick);
  return()=>{window.removeEventListener("hashchange",onHash);document.removeEventListener("click",onClick);};
 },[path]);
 return <details className="advanced-details" id="detalhes" ref={ref}><summary>{en?"Advanced technical details":"Detalhes técnicos avançados"}</summary><div className="advanced-content">{children}</div></details>;
}
