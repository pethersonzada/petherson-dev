"use client";
import {useEffect,useRef,useState} from "react";

// Keep the source-backed static summary in the initial HTML. Only fetch the
// interactive modules after the native details element is opened.
export default function LazyEngineering({slug,en,children,architectureOnly=false,productLab=false}){
 const ref=useRef(null);
 const [Engineering,setEngineering]=useState(null);
 const [failed,setFailed]=useState(false);
 useEffect(()=>{
  const details=ref.current?.closest("details");
  if(!details)return;
  let mounted=true,loading=false;
  function load(){
   if(!details.open||loading)return;
   loading=true;
   const pendingImport=architectureOnly?import("./ArchitectureMap"):import("./CaseEngineering");
   pendingImport.then(mod=>{
    if(mounted)setEngineering(()=>mod.default);
   }).catch(()=>{if(mounted)setFailed(true);loading=false;});
  }
  details.addEventListener("toggle",load);
  load();
  return()=>{mounted=false;details.removeEventListener("toggle",load);};
 },[architectureOnly]);
 useEffect(()=>{
  if(!Engineering||!location.hash)return;
  let target;
  try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch{return;}
  if(target&&ref.current?.contains(target))target.scrollIntoView({block:"start"});
 },[Engineering]);
 return <div ref={ref}>{Engineering?<Engineering slug={slug} en={en} productLab={productLab}/>:children}{failed&&<p role="status">{en?"Interactive controls could not load. Reopen the technical details to retry.":"Os controles interativos não carregaram. Reabra os detalhes técnicos para tentar novamente."}</p>}</div>;
}
