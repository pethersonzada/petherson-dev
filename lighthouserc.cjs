module.exports={ci:{
 collect:{startServerCommand:"npm run start -- --hostname 127.0.0.1 --port 3191",startServerReadyPattern:"Ready",url:["http://127.0.0.1:3191/","http://127.0.0.1:3191/en","http://127.0.0.1:3191/projetos/bevans","http://127.0.0.1:3191/projetos/marketplace-de-servicos","http://127.0.0.1:3191/en/projetos/marketplace-de-servicos","http://127.0.0.1:3191/projetos/face-recognition","http://127.0.0.1:3191/en/projetos/face-recognition"],numberOfRuns:3,settings:{chromeFlags:"--no-sandbox --disable-dev-shm-usage"}},
 assert:{assertions:{"categories:performance":["error",{minScore:0.95,aggregationMethod:"pessimistic"}],"categories:accessibility":["error",{minScore:0.95}],"categories:best-practices":["error",{minScore:0.90}],"categories:seo":["error",{minScore:0.95}]}},
 upload:{target:"filesystem",outputDir:".lighthouseci/reports"}
}};
