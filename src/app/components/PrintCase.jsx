"use client";
export default function PrintCase({en=false}){return <button type="button" className="case-print-button" onClick={()=>window.print()}>{en?"Print / save case study":"Imprimir / salvar estudo de caso"}</button>;}
