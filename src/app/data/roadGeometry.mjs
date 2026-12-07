// Transform every absolute control point of the original engraving.
export function projectEngravingPath(path,matrix,origin){
 let end;
 const projected=path.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g,(_,x,y)=>{
  x=Number(x);y=Number(y);
  end={x:matrix.a*x+matrix.c*y+matrix.e-origin.x,y:matrix.b*x+matrix.d*y+matrix.f-origin.y};
  return " "+end.x+" "+end.y+" ";
 });
 return {path:projected,end};
}
export function turnRadius(art,rail,channelWidth){return Math.min(channelWidth*.7,Math.max(0,(art.end.x-rail)/3));}
export function connectRoad(art,rail,baseline,finish,channelWidth){
 const {x,y}=art.end;
 const radius=turnRadius(art,rail,channelWidth),k=.5522847498307936;
 const turn=rail+radius,span=Math.max(0,x-turn);
 const transition=span/3,join=x-transition;
 return art.path+" C "+(x-transition/3)+" "+y+" "+(join+transition/3)+" "+baseline+" "+join+" "+baseline+
  " L "+turn+" "+baseline+" C "+(turn-k*radius)+" "+baseline+" "+rail+" "+(baseline+radius*(1-k))+" "+rail+" "+(baseline+radius)+" L "+rail+" "+finish;
}

// Sample the shared centreline once. The final straight needs only its endpoint.
export function ribbonSamples(track,artStart,artLength,length,verticalLength){
 const approach=Math.max(artLength,length-verticalLength);
 const steps=Math.max(1,Math.ceil((approach-artLength)/2));
 const samples=[{d:0,x:artStart.x,y:artStart.y,nx:0,ny:-1}];
 for(let i=1;i<=steps;i++){
  const d=artLength+(approach-artLength)*i/steps,p=track.getPointAtLength(d);
  const a=track.getPointAtLength(Math.max(0,d-.25)),b=track.getPointAtLength(Math.min(length,d+.25));
  const norm=Math.hypot(b.x-a.x,b.y-a.y)||1;
  samples.push({d:d-artLength,x:p.x,y:p.y,nx:-(b.y-a.y)/norm,ny:(b.x-a.x)/norm});
 }
 if(length>approach){const p=track.getPointAtLength(length);samples.push({d:length-artLength,x:p.x,y:p.y,nx:-1,ny:0});}
 return samples;
}

// Join the actual filled contour, not an approximation of its edge. The original
// upper and lower cubics are kept verbatim in page space. Each colour is painted
// once, so there is no vertical antialias boundary or overlapping stroke cap.
export function joinRibbon(projected,center,samples,targetWidth,transition){
 const [originalUpper,originalLower]=projected.split("L");
 const lowerCurve=originalLower.indexOf("C");
 const numbers=s=>(s.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi)||[]).map(Number);
 const u=numbers(originalUpper),l=numbers(originalLower);
 const ux=u.at(-2),uy=u.at(-1),lx=l[0],ly=l[1];
 const upperSlope=(u.at(-3)-uy)/(u.at(-4)-ux);
 const lowerSlope=(ly-l[3])/(l[2]-lx);
 const radius=targetWidth/2;
 const width=(initial,slope,d)=>{
  const t=Math.min(1,Math.max(0,d/transition)),t2=t*t,t3=t2*t;
  return initial*(2*t3-3*t2+1)+radius*(-2*t3+3*t2)+slope*transition*(t3-2*t2+t);
 };
 const top=samples.map(p=>{const w=width(center.y-uy,upperSlope,p.d);return [p.x+p.nx*w,p.y+p.ny*w];});
 const bottom=samples.map(p=>{const w=width(ly-center.y,lowerSlope,p.d);return [p.x-p.nx*w,p.y-p.ny*w];});
 // Force the seam endpoints to the original contours; the Hermite slopes are
 // their measured end tangents. The terminal is a single semicircle per band.
 top[0]=[ux,uy];bottom[0]=[lx,ly];
 const coord=p=>p.join(" ");
 return originalUpper+" L "+top.slice(1).map(coord).join(" L ")+" A "+radius+" "+radius+" 0 0 0 "+coord(bottom.at(-1))+
  " L "+bottom.slice(0,-1).reverse().map(coord).join(" L ")+" "+originalLower.slice(lowerCurve);
}

// Two continuous arc-length segments. The first consumes the visible scroll
// budget of the engraving and horizontal road; the second is the vertical
// straightaway. Sampling is bounded and occurs only on geometry changes.
export function createScrollMapping({length,verticalLength,maxScroll,viewportHeight,originY,vehicleRadius,pointAt}){
 const turnDistance=Math.max(0,length-verticalLength);
 if(!(length>0&&maxScroll>0&&turnDistance>0&&verticalLength>0))return {length,turnDistance,turnScroll:0,maxScroll};
 const startY=originY+pointAt(0).y,turnY=originY+pointAt(turnDistance).y;
 let lower=0,upper=maxScroll;
 // For d = t * turnDistance and scroll = t * turnScroll, the
 // visible interval is radius <= originY + y(d) - scroll <= H-radius.
 // Sample at no more than 1/32 of the approach, with a 2px guard.
 for(let i=1;i<=32;i++){
  const t=i/32,y=originY+pointAt(turnDistance*t).y;
  lower=Math.max(lower,(y-viewportHeight+vehicleRadius)/t);
  upper=Math.min(upper,(y-vehicleRadius)/t);
 }
 const preferred=turnY-startY/2;
 const safeLower=Math.max(1,lower),safeUpper=Math.min(maxScroll-1,upper);
 const turnScroll=safeUpper>=safeLower
  ? Math.max(safeLower,Math.min(safeUpper,preferred))
  : Math.max(1,Math.min(maxScroll-1,preferred));
 return {length,turnDistance,turnScroll,maxScroll};
}
export function distanceAtScroll(map,scroll){
 const {length,turnDistance,turnScroll,maxScroll}=map;
 if(!(maxScroll>0)||scroll<=0)return 0;
 if(scroll>=maxScroll)return length;
 if(!(turnScroll>0&&turnScroll<maxScroll))return length*scroll/maxScroll;
 return scroll<=turnScroll
  ? turnDistance*scroll/turnScroll
  : turnDistance+(length-turnDistance)*(scroll-turnScroll)/(maxScroll-turnScroll);
}
