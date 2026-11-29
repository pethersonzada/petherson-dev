import PortfolioHome from "./components/PortfolioHome";
import {cases} from "./data/cases";
import {pageMeta} from "./data/site";
export const revalidate=3600;
export const metadata=pageMeta("Desenvolvedor Full Stack Júnior","Miguel Petherson: Java, Spring Boot, React Native e Next.js. Estudante de ADS buscando estágio ou vaga júnior. Conheça o BeVans e outros projetos.","/");
export default function Home(){return <PortfolioHome projects={cases}/>;}
