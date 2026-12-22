/** Deterministic energy-pulse simulation. No random outcomes or wagering. */
export function createSimulation({width,height,maxPackets=24}) {
 const dirs=[{x:1,y:0},{x:0,y:1},{x:-1,y:0},{x:0,y:-1}];
 const turn=(d,r)=>(d+(r===0?1:3))%4;
 function step(input,tiles,gridWidth){
  const packets=[];let collected=0,flux=0,lost=0;
  for(const p of input){
   if(packets.length>=maxPackets){lost++;continue}
   const v=dirs[p.direction],m={...p,x:p.x+v.x,y:p.y+v.y,age:p.age+1};
   if(m.x<0||m.x>=width||m.y<0||m.y>=height||m.age>width*height*2){lost++;continue}
   const tile=tiles[m.y*gridWidth+m.x];
   if(!tile){lost++;continue}
   if(tile.type==="collector"){collected++;flux+=m.power;continue}
   if(tile.type==="core"){lost++;continue}
   if(tile.type==="elbow")m.direction=turn(m.direction,tile.rotation||0);
   if(tile.type==="amplifier")m.power=Math.min(8,m.power*2);
   if(tile.type==="splitter"&&packets.length<maxPackets)packets.push({...m,id:m.id+0.001,direction:turn(m.direction,tile.rotation||0)});
   if(["belt","elbow","amplifier","splitter"].includes(tile.type))packets.push(m);else lost++;
  }
  return {packets,collected,flux,lost};
 }
 return {step};
}