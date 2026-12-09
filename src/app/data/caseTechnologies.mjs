// Case-only verified technology inventory. Home data and its short presentation remain unchanged.
export const technologyGroups = {
 languages:["Linguagens","Languages"], frameworks:["Frameworks","Frameworks"], libraries:["Bibliotecas","Libraries"], databases:["Bancos de dados","Databases"], infrastructure:["Infraestrutura","Infrastructure"], tools:["Ferramentas","Tools"]
};
export const caseTechnologies={
 bevans:{languages:["Java","TypeScript","JavaScript","Python","Kotlin"],frameworks:["Spring Boot","React Native","Expo","Next.js","FastAPI","Streamlit"],libraries:["React","Mapbox","Firebase Authentication","Spring Data JPA","Spring Security","OR-Tools","ChromaDB"],databases:["PostgreSQL","H2"],infrastructure:["Vercel","GitHub Actions"],tools:["Maven","JUnit","ESLint","OpenAPI"],summary:["Java 21","React Native","Spring Boot"]},
 devproof:{languages:["TypeScript","CSS"],frameworks:["Next.js"],libraries:["React","GitHub REST API"],databases:[],infrastructure:["Vercel","GitHub Actions"],tools:["Playwright","ESLint"],summary:["Next.js","TypeScript","GitHub REST API"]},
 "rm-control":{languages:["Python","TypeScript"],frameworks:["React","FastAPI"],libraries:["Firebase Authentication","SQLAlchemy","Alembic","TanStack Query","React Router","Recharts","ExcelJS","openpyxl","Pydantic","psycopg"],databases:["PostgreSQL","SQLite"],infrastructure:["Docker","Docker Compose","Vercel","Render","Neon","GitHub Actions"],tools:["Vite","Vitest","Playwright"],summary:["React","FastAPI","PostgreSQL"]},
 "marketplace-de-servicos":{languages:["TypeScript","JavaScript","CSS","SQL"],frameworks:["Next.js"],libraries:["React","Prisma","Zod"],databases:["PostgreSQL"],infrastructure:["Docker","Docker Compose","GitHub Actions","Vercel"],tools:["ESLint","Playwright"],summary:["Next.js","Prisma","PostgreSQL"]},
 "helpdesk-ti":{languages:["Python","JavaScript"],frameworks:["FastAPI"],libraries:["SQLAlchemy","Pydantic","PyJWT","Uvicorn"],databases:["SQLite"],infrastructure:["Docker","Docker Compose","GitHub Actions"],tools:["pip-audit"],summary:["FastAPI","SQLite","Docker Compose"]},
 "face-recognition":{languages:["Python","JavaScript","SQL"],frameworks:["FastAPI","Next.js"],libraries:["OpenCV","Tkinter","NumPy","Pillow","React","psycopg","Uvicorn"],databases:["SQLite","PostgreSQL"],infrastructure:["Vercel","Render","Neon","GitHub Actions"],tools:[],summary:["Python","OpenCV","FastAPI"]}
};
export const normalizeSearch=value=>String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g," ");
const aliases={
 "java 21":"Java","jdk 21":"Java","spring boot 3.3.0":"Spring Boot","spring boot 3":"Spring Boot","spring":"Spring Boot",
 js:"JavaScript",ts:"TypeScript","node js":"Node.js","reactjs":"React","react.js":"React","react-native":"React Native","rn":"React Native","nextjs":"Next.js","next js":"Next.js","postgres":"PostgreSQL","postgresql 17":"PostgreSQL","fast api":"FastAPI","docker-compose":"Docker Compose","firebase auth":"Firebase Authentication","firebase":"Firebase Authentication","opencv-python":"OpenCV"
};
export function technologiesFor(slug){const data=caseTechnologies[slug];return data?Object.keys(technologyGroups).flatMap(group=>data[group]):[];}
export const allTechnologies=[...new Set(Object.keys(caseTechnologies).flatMap(technologiesFor))].sort((a,b)=>a.localeCompare(b));
export function resolveTechnology(value){const key=normalizeSearch(value);return aliases[key]??allTechnologies.find(t=>normalizeSearch(t)===key);}
export function matchesCase(project,query="",filters=[]){
 const stack=technologiesFor(project.slug);
 if(filters.some(t=>!stack.includes(t)))return false;
 const term=normalizeSearch(query);
 if(!term)return true;
 const known=resolveTechnology(term);
 if(known)return stack.includes(known);
 const words=term.split(" "),text=normalizeSearch([project.name,project.type,project.summary,...stack].join(" "));
 // Token matching avoids Java matching JavaScript even inside combined queries.
 const tokens=text.split(/[^\p{L}\p{N}.+#-]+/u);
 return words.every(word=>{const tech=resolveTechnology(word);return tech?stack.includes(tech):tokens.includes(word)||normalizeSearch(project.name).includes(word)||text.includes(word)&&word.length>3&&!/^[a-z]+$/.test(word);});
}
