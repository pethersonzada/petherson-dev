import PortfolioHome from "../components/PortfolioHome";
import {englishCases} from "../data/english";
import {pageMeta} from "../data/site";
export const metadata=pageMeta("Miguel Petherson | Junior Full-Stack Developer","Miguel Petherson: Java, Spring Boot, React Native, Linux cloud and MCP automation. Seeking an internship or junior role.","/en");
export default function EnglishHome(){return <PortfolioHome projects={englishCases} en/>;}
