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
export function connectRoad(art,rail,baseline,finish,channelWidth){
 const {x,y}=art.end;
 const radius=Math.min(channelWidth/2,Math.max(0,(x-rail)/3));
 const turn=rail+radius,span=Math.max(0,x-turn);
 const transition=span/3,join=x-transition;
 return art.path+" C "+(x-transition/3)+" "+y+" "+(join+transition/3)+" "+baseline+" "+join+" "+baseline+
  " L "+turn+" "+baseline+" Q "+rail+" "+baseline+" "+rail+" "+(baseline+radius)+" L "+rail+" "+finish;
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
