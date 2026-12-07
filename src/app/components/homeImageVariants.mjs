// Responsive derivatives of the four Home screenshots. Original files remain
// unchanged and are still available to the full-size galleries.
export const homeImageVariants=Object.freeze({
 "bevans-painel-atual-demo.jpg":[160,256,384,560,640],
 "bevans-rota-clara-demo.jpg":[160,256,384,560,640],
 "devproof-resume.jpg":[256,384,560,768,960,1280],
 "marketplace.webp":[256,384,560,768,960,1280]
});
export function responsiveCaseImage(src){
 if(typeof src!=="string")return null;
 const match=src.match(/^(.*\/cases\/)([^/]+)$/);
 if(!match||!Object.hasOwn(homeImageVariants,match[2]))return null;
 return homeImageVariants[match[2]].map(width=>match[1]+"optimized/"+match[2]+"-"+width+".webp "+width+"w").join(", ");
}
