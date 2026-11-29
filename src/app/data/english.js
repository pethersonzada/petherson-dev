import { cases } from "./cases";
import { projetos } from "./projetos";
const translated={
 bevans:{type:"Academic project under development",summary:"Students confirm outbound and return trips. Drivers see who is waiting for the van and which stops belong to the trip.",sections:[
 ["Real problem","A fixed list of students says little about who is traveling today. Attendance belongs to a date and direction. Drivers organize groups, approve passengers and start a trip with its planned stops."],
 ["My contribution","I was responsible for the technical development of the Android app, Java backend, database, web platform, support assistant and infrastructure. The team presented the project at UNINASSAU in November 2026."],
 ["Architecture and solution","Drivers configure capacity, origin and destination and review the group before saving. Passengers request membership and select outbound, return or both. Separating groups, attendance and trip execution allows another trip on the same day."],
 ["Technical decisions: route ordering","OR-Tools keeps the first and last stops fixed and searches for an intermediate sequence using geographic distance. Traffic and actual travel duration are outside this calculation."],
 ["Technical decisions: identity and location","Clients send Firebase tokens to the API, which validates identity and enforces access rules. During trips, clients query positions and distinguish fresh data from older records."],
 ["Lessons learned and validation","Documented testing with two Android emulators showed that the group persisted after restarting the app and both accounts recognized the same outbound trip. Membership and attendance were prepared through HTTP for that test."],
 ["Current limitations","Emulator evidence covers data exchange. GPS updates, route deviations and arrival at a stop require field testing."]
 ],images:["Driver reviews shift, capacity and route before creating a group.","Confirmation of test group creation on Android.","Public route catalog filters in dark mode."],links:["Open BeVans on the web","App source","API source","Web app source","Support assistant","Test record"]},
 "helpdesk-ti":{type:"Academic software architecture project",summary:"Tickets, users and equipment across three services. An inventory outage affects only operations that depend on it.",sections:[
 ["Real problem","The challenge was to split a monolithic help desk without requiring users to change interfaces. The gateway preserves existing paths and routes requests to Users, Inventory or Tickets."],
 ["My contribution","I configured the gateway and per-service databases, adapted HTTP calls and wrote integration and authorization tests. The repository keeps the monolith for comparison with the Docker Compose version."],
 ["Architecture and solution","Each service writes to its own SQLite database. Tickets store logical references to the requester and equipment. Cross-service requests forward the authenticated user's JWT and limit waiting time."],
 ["Technical decision: inventory outage","Creating a ticket linked to equipment requires Inventory. When it stops, that operation returns HTTP 503. Listing tickets and creating tickets without equipment remain available. The suite includes a test for this failure."],
 ["Lessons learned and limitations","Role changes may take until token expiry to reach consuming services. Notifications remain in the Tickets service; an asynchronous queue is documented as a future improvement."]
 ],images:["Ticket dashboard and creation form in the demonstration environment.","Resolved ticket in the HelpDesk dashboard."],links:["Source and run instructions","Inspect outage test"]},
 "marketplace-de-servicos":{name:"Service Marketplace",type:"Academic interface prototype",summary:"A service-provider catalog and privacy-conscious demo checkout with integer-cent calculations and unit tests.",sections:[
 ["Real problem","The Front-End Frameworks assignment explored how a user finds a household service and reaches an order summary. The repository includes the design file and implemented screens."],
 ["My contribution","I implemented service pages, adapted navigation and coupons to smaller screens and added form confirmations. Categories, profiles, coupons and checkout have separate components."],
 ["Architecture and technical decisions","The App Router organizes the journey. Payment selection stays in React state, with no card fields or collection of financial data. The shared demo.mjs module centralizes sample items, payment methods and categories, computes totals in integer cents, and rejects negative, fractional or unsafe values."],
 ["Lessons learned and limitations","Five Node.js unit tests cover totals, invalid prices, payment methods and draft validation. GitHub Actions runs npm ci, lint, tests and build. The prototype has no persistent backend, real authentication, billing or bookings. Full catalog consolidation and browser tests remain future work."]
 ],images:["Prototype home with categories and services.","Marketplace category screen running locally."],links:["Explore prototype","Source and Figma file"]}
};
export const englishCases=cases.map(p=>{const t=translated[p.slug];return {...p,name:t.name||p.name,type:t.type,summary:t.summary,sections:t.sections,images:p.images.map(([file],i)=>[file,t.images[i]]),links:p.links.map(([,url],i)=>[t.links[i],url])};});
const catalog=[
 ["Credit score model","Data","Python experiment estimating credit-score categories from customer records."],
 ["Customer churn","Data","Notebook and Python script exploring cancellation records."],
 ["Sales dashboard","Data","Power BI dashboard with its source spreadsheet and PDF export."],
 ["Virtual library","Applications","Data modeling using brModelo and draw.io diagrams."],
 ["Vought Connect","Applications","Web interface project available in the projeto-vought directory."],
 ["Face capture","Data","Face recognition experiments using LBPH and face_recognition."],
 ["Automated data entry","Automation","Python script and product file for automating data entry."]
];
export const englishProjects=projetos.map((p,i)=>({...p,nome:catalog[i][0],grupo:catalog[i][1],resumo:catalog[i][2]}));
