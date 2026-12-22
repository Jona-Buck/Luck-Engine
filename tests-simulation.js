import assert from "node:assert/strict";
import {createSimulation} from "./src/simulation.js";
const width=9,height=7,sim=createSimulation({width,height,maxPackets:24});
function board(){const a=Array(width*height).fill(null);a[27]={type:"core",fixed:true};a[35]={type:"collector",fixed:true};return a}
function deliver(tiles,packet={id:1,x:0,y:3,direction:0,power:1,age:0}){let packets=[packet],out;for(let i=0;i<width*height;i++){out=sim.step(packets,tiles,width);packets=out.packets;if(out.collected||out.lost)break}return out}
const straight=board();for(let x=1;x<8;x++)straight[27+x]={type:"belt"};let out=deliver(straight);assert.equal(out.collected,1);assert.equal(out.flux,1);
const boosted=board();boosted[28]={type:"amplifier"};for(let x=2;x<8;x++)boosted[27+x]={type:"belt"};out=deliver(boosted);assert.equal(out.flux,2);
const elbow=board();elbow[28]={type:"elbow",rotation:0};out=sim.step([{id:2,x:0,y:3,direction:0,power:1,age:0}],elbow,width);assert.equal(out.packets[0].direction,1);
const split=board();split[28]={type:"splitter",rotation:0};out=sim.step([{id:3,x:0,y:3,direction:0,power:1,age:0}],split,width);assert.equal(out.packets.length,2);
const empty=board();out=deliver(empty);assert.equal(out.lost,1);
console.log("Simulation tests passed: conveyor, amplifier, elbow, splitter, open path.");