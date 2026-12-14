import CreativePrototype from "../../components/CreativePrototype";
import {cases} from "../../data/cases";
export const metadata={title:"contraponto | Experimento",robots:{index:false,follow:false}};
export default function Page(){return <CreativePrototype projects={cases} variant="contraponto" />;}
