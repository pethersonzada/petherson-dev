"use client";
import {useState,useSyncExternalStore} from "react";
import {sinalizar} from "./Medicao";
import {CONTACT_EMAIL} from "../data/contact.mjs";
const subscribe=()=>()=>{};
const clientReady=()=>true;
const serverReady=()=>false;
export default function CopyEmail({en=false,compact=false}){
 const [status,setStatus]=useState("");
 const ready=useSyncExternalStore(subscribe,clientReady,serverReady);
 async function copy(){
  try{await navigator.clipboard.writeText(CONTACT_EMAIL);setStatus(en?"Email copied.":"E-mail copiado.");sinalizar("email_copy");}
  catch{setStatus(en?"Select the address to copy it manually.":"Selecione o endereço para copiar manualmente.");}
 }
 return <><button className={compact?"hero-copy-email":undefined} type="button" disabled={!ready} onClick={copy} aria-label={compact&&status===(en?"Email copied.":"E-mail copiado.")?(en?"Copied. Copy email":"Copiado. Copiar e-mail"):(en?"Copy email":"Copiar e-mail")}>{compact&&<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>}{compact&&status===(en?"Email copied.":"E-mail copiado.")?(en?"Copied":"Copiado"):(en?"Copy email":"Copiar e-mail")}</button><small className={compact?"hero-copy-status":undefined} role="status">{status}</small></>;
}
