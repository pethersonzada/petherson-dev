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
 return <><button className={compact?"hero-copy-email":undefined} type="button" disabled={!ready} onClick={copy}>{en?"Copy email":"Copiar e-mail"}</button><small className={compact?"hero-copy-status":undefined} role="status">{status}</small></>;
}
