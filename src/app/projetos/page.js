import {cases} from "../data/cases";
import {projetos} from "../data/projetos";
import {pageMeta} from "../data/site";
import ProductCatalog from "../components/ProductCatalog";
export const metadata=pageMeta("Projetos | Miguel Petherson","Estudos de caso, projetos de dados, interfaces e automação.","/projetos");
export default function Projetos(){return <ProductCatalog projects={cases} others={projetos}/>;}
