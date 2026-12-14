import CreativePrototype from "../../../components/CreativePrototype";
import {englishCases} from "../../../data/english";
export const metadata={title:"contraponto | Experimento",robots:{index:false,follow:false}};
export default function Page(){return <CreativePrototype projects={englishCases} variant="contraponto" en/>;}
