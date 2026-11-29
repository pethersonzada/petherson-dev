module.exports={ci:{
 collect:{startServerCommand:"npm run start -- --hostname 127.0.0.1 --port 3191",startServerReadyPattern:"Ready",url:["http://127.0.0.1:3191/","http://127.0.0.1:3191/en","http://127.0.0.1:3191/projetos/bevans"],numberOfRuns:2,settings:{chromeFlags:"--no-sandbox --disable-dev-shm-usage"}},
 assert:{assertions:{"categories:performance":["warn",{minScore:0.95}],"categories:accessibility":["error",{minScore:0.95}],"categories:best-practices":["error",{minScore:0.90}],"categories:seo":["error",{minScore:0.95}]}},
 upload:{target:"filesystem",outputDir:".lighthouseci/reports"}
}};
