"use client";
import ArchitectureMap from "./ArchitectureMap";
import DemoBevans from "./DemoBevans";
import EngineeringLab from "./EngineeringLab";
import TechnicalDetails from "./TechnicalDetails";
import PlaygroundLauncher from "./PlaygroundLauncher";
export default function CaseEngineering({slug,en,productLab=false}) {
 return <><ArchitectureMap slug={slug} en={en}/>{!productLab&&(slug==="bevans"?<DemoBevans en={en}/>:<EngineeringLab slug={slug} en={en}/>)}<TechnicalDetails slug={slug} en={en}/><PlaygroundLauncher slug={slug} en={en}/></>;
}
