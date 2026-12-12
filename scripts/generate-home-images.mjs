import {createRequire} from "node:module";
import {mkdir,stat,readdir} from "node:fs/promises";
import {join} from "node:path";
import {productImageVariants} from "../src/app/components/homeImageVariants.mjs";
import {bevansPreviewExtraWidths} from "../src/app/components/bevansPreviewImages.mjs";

// Reuse the image processor already installed by Next. No additional runtime
// service or dependency is required by either deployment mode.
const require=createRequire(import.meta.url);
const sharp=createRequire(require.resolve("next/package.json"))("sharp");
const directory=join(process.cwd(),"public","cases");
const target=join(directory,"optimized");
await mkdir(target,{recursive:true});
// The extra case-only width does not change the Home srcsets or existing derivatives.
const imageVariants=Object.fromEntries(Object.entries(productImageVariants).map(([file,widths])=>[file,[...new Set([...widths,...(bevansPreviewExtraWidths[file]??[])])]]));
for(const [file,widths] of Object.entries(imageVariants)){
 const source=join(directory,file),metadata=await sharp(source).metadata();
 for(const width of widths){
  if(width>metadata.width)throw Error("Invalid derivative width for "+file+": "+width);
  const destination=join(target,file+"-"+width+".webp");
  const height=Math.round(metadata.height*width/metadata.width);
  const result=await sharp(source).resize({width,height,fit:"fill",withoutEnlargement:true}).webp({quality:78}).toFile(destination);
  if(result.width!==width||result.height!==Math.round(metadata.height*width/metadata.width))throw Error("Invalid derivative dimensions: "+destination);
  const {size}=await stat(destination);
  console.log(file+" "+result.width+"x"+result.height+" "+size+" bytes");
 }
}

// Small case-only thumbnail assets; do not change existing Home derivatives.
for(const file of await readdir(directory)){
 if(!/\.(jpg|webp)$/i.test(file))continue;
 const source=join(directory,file),metadata=await sharp(source).metadata();
 if(!metadata.width)continue;
 await sharp(source).resize({width:Math.min(160,metadata.width),withoutEnlargement:true}).webp({quality:78}).toFile(join(target,"thumb-"+file+".webp"));
}
