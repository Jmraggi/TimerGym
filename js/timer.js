"use strict";
function buildPlan(mode,c){
 const phase=(name,seconds,round,kind)=>({name,seconds,round,kind});
 const p=[];if(c.prep>0)p.push(phase("Preparación",c.prep,0,"prep"));
 if(mode==="amrap")p.push(phase("AMRAP",c.work,1,"work"));
 else if(mode==="fortime")p.push(phase("For Time",0,1,"up"));
 else for(let i=1;i<=c.rounds;i++){
 if(mode==="custom"){for(const s of c.steps)p.push(phase(s.name,s.seconds,i,s.kind));}
 else {p.push(phase(mode==="emom"?"EMOM":"Trabajo",c.work,i,"work"));if(mode==="tabata"&&c.rest>0&&(i<c.rounds||c.lastRest))p.push(phase("Descanso",c.rest,i,"rest"));}
 }return p;
}
