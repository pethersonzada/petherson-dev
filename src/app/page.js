import PortfolioHome from "./components/PortfolioHome";
import {cases} from "./data/cases";
import {pageMeta} from "./data/site";
export const metadata=pageMeta("Miguel Petherson | Desenvolvedor Full Stack Júnior","Miguel Petherson: Java, Spring Boot, React Native, cloud Linux e automação MCP. Estudante de ADS buscando estágio ou vaga júnior.","/");
export default function Home(){return <PortfolioHome projects={cases}/>;}
