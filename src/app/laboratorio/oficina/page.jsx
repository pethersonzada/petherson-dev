import CreativePrototype from "../../components/CreativePrototype";
import {cases} from "../../data/cases";
export const metadata={title:"oficina | Experimento",robots:{index:false,follow:false}};
export default function Page(){return <CreativePrototype projects={cases} variant="oficina" />;}
