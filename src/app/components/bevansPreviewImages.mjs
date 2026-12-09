import {homeImageVariants} from "./homeImageVariants.mjs";

// Only the BeVans case header uses this intermediate candidate. The home keeps
// its original srcset, asset files and layout.
export const bevansPreviewExtraWidths=Object.freeze({
 "bevans-painel-atual-demo.jpg":[448],
 "bevans-rota-clara-demo.jpg":[448]
});
export function bevansPreviewSrcSet(src){
 const match=src.match(/^(.*\/cases\/)([^/]+)$/);
 if(!match||!Object.hasOwn(bevansPreviewExtraWidths,match[2]))return undefined;
 const widths=[...homeImageVariants[match[2]],...bevansPreviewExtraWidths[match[2]]].sort((a,b)=>a-b);
 return widths.map(width=>match[1]+"optimized/"+match[2]+"-"+width+".webp "+width+"w").join(", ");
}
export function bevansPreviewSizes({width,height},companion=false){
 const ratio=width/height,n=value=>Number(value.toFixed(3));
 // At <760px the stage is 4:5, with 32px outer gutters and 10px
 // border/padding. At tablet it is 16:9; desktop uses 60% of a capped
 // two-column header and a 4:3 stage. Images fit its inner height.
 const desktop="min("+n(489.2*ratio)+"px, calc("+n(45*ratio)+"vw - "+n(50.8*ratio)+"px))";
 return companion?"(max-width:899px) 1px, "+desktop:"(max-width:759px) calc("+n(125*ratio)+"vw - "+n(50*ratio)+"px), (max-width:899px) calc("+n(56.25*ratio)+"vw - "+n(40*ratio)+"px), "+desktop;
}
