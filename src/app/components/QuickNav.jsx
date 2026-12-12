"use client";
import {useEffect,useRef,useState,useCallback} from "react";
export default function QuickNav(props){
 const {en}=props,trigger=useRef(null),previous=useRef(null),loading=useRef(false),mounted=useRef(true);
 const [Dialog,setDialog]=useState(null),[error,setError]=useState(false);
 const close=useCallback(()=>{setDialog(null);(previous.current?.isConnected?previous.current:trigger.current)?.focus();},[]);
 const open=useCallback(async()=>{if(loading.current||document.querySelector(".quick-dialog[open]"))return;previous.current=document.activeElement;loading.current=true;setError(false);try{const mod=await import("./QuickNavDialog");if(mounted.current)setDialog(()=>mod.default);}catch{if(mounted.current)setError(true);}finally{loading.current=false;}},[]);
 useEffect(()=>{mounted.current=true;function shortcut(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();const dialog=document.querySelector(".quick-dialog[open]");if(dialog)dialog.close();else void open();}}window.addEventListener("keydown",shortcut);return()=>{mounted.current=false;window.removeEventListener("keydown",shortcut);};},[open]);
 return <><button ref={trigger} type="button" className="quick-trigger" onClick={open} aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" title={en?"Menu and search (Ctrl+K / Cmd+K)":"Menu e busca (Ctrl+K / Cmd+K)"} aria-label={en?"Menu and search (Ctrl K)":"Menu e busca (Ctrl K)"}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round"/></svg><span>Menu</span></button>{Dialog&&<Dialog {...props} onClose={close}/>}{error&&<span role="alert">{en?"Navigation could not load. Try again.":"Não foi possível carregar a navegação. Tente novamente."}</span>}</>;
}
