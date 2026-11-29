"use client";
export default function PrintResume({en=false}){return <button type="button" onClick={()=>window.print()}>{en?"Print or save as PDF":"Imprimir ou salvar em PDF"}</button>;}
