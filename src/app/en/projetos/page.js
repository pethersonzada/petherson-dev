import {englishCases,englishProjects} from "../../data/english";
import {pageMeta} from "../../data/site";
import ProductCatalog from "../../components/ProductCatalog";
export const metadata=pageMeta("Projects | Miguel Petherson","Full-stack case studies, data projects, interfaces and automation.","/en/projetos");
export default function EnglishProjects(){return <ProductCatalog projects={englishCases} others={englishProjects} en/>;}
