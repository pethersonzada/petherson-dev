"use client";
import {useEffect,useRef,useState,useSyncExternalStore} from "react";
import {sinalizar} from "./Medicao";
import {CONTACT_EMAIL} from "../data/contact.mjs";
const subscribe=()=>()=>{};
const clientReady=()=>true;
const serverReady=()=>false;
export default function CopyEmail({en=false,compact=false}){
 const [status,setStatus]=useState("");
 const timer=useRef(null),mounted=useRef(true);
 const ready=useSyncExternalStore(subscribe,clientReady,serverReady);
 const success=en?"Email copied.":"E-mail copiado.";
 const copied=status===success;
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;clearTimeout(timer.current);};},[]);
 async function copy(){
  clearTimeout(timer.current);
  try{
   await navigator.clipboard.writeText(CONTACT_EMAIL);
   if(!mounted.current)return;
   setStatus(success);sinalizar("email_copy");
   clearTimeout(timer.current);
   timer.current=setTimeout(()=>setStatus(""),2000);
  }catch{
   if(mounted.current)setStatus(en?"Select the address to copy it manually.":"Selecione o endereço para copiar manualmente.");
  }
 }
 const label=en?"Copy email":"Copiar e-mail",done=en?"Copied!":"Copiado!";
 return <span className={"copy-email-control"+(compact?" copy-email-compact":"")}>
 <button className={"copy-email-button"+(compact?" hero-copy-email":"")} type="button" disabled={!ready} onClick={copy} data-copied={copied?"true":"false"} aria-label={copied?done+" "+label:label}>
 <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{copied?<path d="m5 12 4 4L19 6"/>:<><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>}</svg>
 <span className="copy-email-label"><span aria-hidden="true" className="copy-email-reserve">{label}</span><span>{copied?done:label}</span></span></button>
 <small className={"copy-email-feedback"+(compact?" hero-copy-status":"")+(status&&!copied?" copy-email-error":" sr-only")} role="status">{status}</small>
 </span>;
}
