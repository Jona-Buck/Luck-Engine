import {createSimulation} from "./simulation.js";
import {loadSave,saveGame,clearSave} from "./storage.js";
const W=9,H=7,CORE=3*W,COLLECTOR=3*W+8,prices={belt:1,elbow:2,splitter:3,amplifier:4},glyph={belt:"→",elbow:"↱",splitter:"⑂",amplifier:"×2"};
const $=id=>document.getElementById(id),board=$("board"),sim=createSimulation({width:W,height:H});
let tiles=Array(W*H).fill(null),selected="belt",rotation=0,erase=false,running=false,timer=null,packets=[],packetId=1,tick=0,alloy=14,flux=0,collected=0,lost=0,best=0;
function init(){tiles=Array(W*H).fill(null);tiles[CORE]={type:"core",fixed:true};tiles[COLLECTOR]={type:"collector",fixed:true}}
function message(s){$("message").textContent=s}
function log(s){$("log").textContent=s}
function persist(){saveGame({tiles:tiles.map(t=>t&&!t.fixed?{type:t.type,rotation:t.rotation}:null),alloy,flux,collected,lost,best})}
function restore(){const s=loadSave();init();if(!s)return;tiles=s.tiles?.length===W*H?s.tiles.map((t,i)=>i===CORE?{type:"core",fixed:true}:i===COLLECTOR?{type:"collector",fixed:true}:t):tiles;alloy=Number.isFinite(s.alloy)?s.alloy:14;flux=s.flux||0;collected=s.collected||0;lost=s.lost||0;best=s.best||0;log("Saved experiment restored.")}
function render(){
 board.innerHTML="";
 for(let i=0;i<W*H;i++){const t=tiles[i],cell=document.createElement("button");cell.type="button";cell.className="cell";cell.setAttribute("role","gridcell");
  if(t){cell.textContent=t.type==="core"?"◆":t.type==="collector"?"◇":glyph[t.type];cell.classList.add(t.type);if(t.fixed)cell.disabled=true;else cell.title=t.type+" — click to rotate";}
  const p=packets.find(p=>p.x===i%W&&p.y===Math.floor(i/W));if(p)cell.classList.add("pulse");
  cell.addEventListener("click",()=>act(i));cell.addEventListener("contextmenu",e=>{e.preventDefault();remove(i)});board.append(cell);
 }
 $("alloy").textContent=alloy;$("flux").textContent=flux;$("status").textContent=running?"RUNNING":"PAUSED";$("collected").textContent=collected;$("lost").textContent=lost;$("active").textContent=packets.length;$("best").textContent=best;
 $("progress").style.width=Math.min(100,flux*10)+"%";$("mission").textContent=flux>=10?"First circuit complete!":"Connect the Core to the Collector";$("missioncopy").textContent=flux>=10?"You delivered 10 Flux. Keep improving your machine.":"Build a continuous route from the Core on the left to the Collector on the right.";
 $("run").textContent=running?"Ⅱ Pause machine":"▶ Run machine";
}
function act(i){if(tiles[i]?.fixed)return;if(erase){remove(i);return}if(tiles[i]){tiles[i].rotation=(tiles[i].rotation+1)%2;message("Module orientation changed.");persist();render();return}
 const cost=prices[selected];if(alloy<cost){message("Not enough Alloy for this module.");return}
 tiles[i]={type:selected,rotation};alloy-=cost;message(selected+" placed.");persist();render()}
function remove(i){if(!tiles[i]||tiles[i].fixed)return;alloy+=Math.floor(prices[tiles[i].type]*.5);tiles[i]=null;persist();render();message("Module removed; part of its cost was recovered.")}
function select(type){selected=type;erase=false;$("erase").classList.remove("selected");document.querySelectorAll(".part").forEach(b=>b.classList.toggle("selected",b.dataset.part===type));$("selected").textContent=type[0].toUpperCase()+type.slice(1)+" selected. Click an empty grid cell to place it."}
function stop(){running=false;if(timer!==null)clearInterval(timer);timer=null;render()}
function step(){tick++;if(tick%3===1&&packets.length<24)packets.push({id:packetId++,x:0,y:3,direction:0,power:1,age:0});const out=sim.step(packets,tiles,W);packets=out.packets;if(out.collected){collected+=out.collected;flux+=out.flux;best=Math.max(best,flux);alloy+=Math.floor(flux/5)*2-Math.floor((flux-out.flux)/5)*2;log("Collector output +"+out.flux+" Flux.");persist()}if(out.lost){lost+=out.lost;log("Pulse lost — adjust your route.")}render()}
function toggle(){running=!running;if(running){timer=setInterval(step,430);message("Machine running.")}else{if(timer!==null)clearInterval(timer);timer=null;message("Machine paused.")}render()}
function reset(){stop();init();packets=[];packetId=1;tick=0;alloy=14;flux=0;collected=0;lost=0;best=0;clearSave();log("New experiment initialized.");message("Board reset. Build a new route.");render()}
document.querySelectorAll(".part").forEach(b=>b.addEventListener("click",()=>select(b.dataset.part)));
$("run").addEventListener("click",toggle);$("reset").addEventListener("click",reset);$("rotate").addEventListener("click",()=>{rotation=(rotation+1)%2;message("Next turn module orientation: "+(rotation===0?"clockwise":"counter-clockwise"))});
$("erase").addEventListener("click",()=>{erase=!erase;$("erase").classList.toggle("selected",erase);message(erase?"Eraser selected. Click a module to remove it.":"Eraser disabled.")});
document.addEventListener("keydown",e=>{if(e.key.toLowerCase()==="r"){rotation=(rotation+1)%2;message("Rotation changed.")}if(e.code==="Space"&&!["BUTTON","INPUT"].includes(document.activeElement.tagName)){e.preventDefault();toggle()}if(e.key==="Escape"&&erase){erase=false;$("erase").classList.remove("selected")}});
window.addEventListener("beforeunload",persist);document.addEventListener("visibilitychange",()=>{if(document.hidden&&running)toggle()});
restore();render();select("belt");