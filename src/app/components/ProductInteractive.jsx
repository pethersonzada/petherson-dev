"use client";
import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
export default function ProductInteractive({slug,en=false}){
 const ref=useRef(null),path=usePathname(),[Lab,setLab]=useState(null),[failed,setFailed]=useState(false);
 const mobile=slug==="bevans";
 useEffect(()=>{
  let active=true,loading=false;
  const node=ref.current;
  function load(){
   if(!node?.open||loading)return;
   loading=true;
   import("./EngineeringLab").then(mod=>{if(active)setLab(()=>mod.default);}).catch(()=>{loading=false;if(active)setFailed(true);});
  }
  function reveal(){if(["#demonstracao","#laboratorio"].includes(location.hash)){node.open=true;load();requestAnimationFrame(()=>node.scrollIntoView({block:"start"}));}}
  node.addEventListener("toggle",load);window.addEventListener("hashchange",reveal);reveal();
  return()=>{active=false;node.removeEventListener("toggle",load);window.removeEventListener("hashchange",reveal);};
 },[path]);
 return <section className="product-interactive" id={mobile?"demonstracao":undefined}><details ref={ref} id={!Lab?"laboratorio":undefined}><summary>{mobile?(en?"Try the interactive trip simulation":"Experimente a simulação interativa da viagem"):(en?"Explore the service failure simulation":"Explore a simulação de falha entre serviços")}</summary><div>{Lab?<Lab slug={slug} en={en}/>:failed?<p role="status">{en?"The simulation could not load. Reopen to retry.":"Não foi possível carregar a simulação. Reabra para tentar novamente."}</p>:<p>{en?"Conceptual simulation using no live services or real data.":"Simulação conceitual, sem serviços ativos ou dados reais."}</p>}</div></details></section>;
}
