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
