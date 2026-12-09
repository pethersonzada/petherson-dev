"use client";
import EngineeringLab from "./EngineeringLab";
export default function DemoBevans({en=false}){
 return <section id="demonstracao" className="editorial-demo"><EngineeringLab slug="bevans" en={en}/><div className="demo-reference-links"><a className="textlink" href="#telas">{en?"Inspect the 12 real Android screens":"Consultar as 12 telas reais do Android"}</a><a className="textlink" data-evento="demo_click" href="https://bevans-webapp.vercel.app/">{en?"Explore the web platform ↗":"Conhecer a plataforma web ↗"}</a></div></section>;
}
