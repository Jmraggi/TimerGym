"use strict";
function toneBytes(freq,duration){
 const rate=22050,n=Math.round(rate*duration),bytes=new Uint8Array(44+n*2),v=new DataView(bytes.buffer);
 const str=(offset,s)=>{for(let i=0;i<s.length;i++)bytes[offset+i]=s.charCodeAt(i)};
 str(0,"RIFF");v.setUint32(4,36+n*2,true);str(8,"WAVE");str(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,"data");v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++){const t=i/rate,env=Math.max(0,Math.min(1,t/.008,(duration-t)/.035));v.setInt16(44+2*i,Math.round(18000*env*(.85*Math.sin(2*Math.PI*freq*t)+.15*Math.sin(4*Math.PI*freq*t))),true)}
 return bytes;
}
const gymSound=(()=>{
 let ctx,media,serial=0,mode="media",resumePending=null;
 const urls=new Map();
 function source(freq,duration){const k=freq+":"+duration;if(!urls.has(k)){const bytes=toneBytes(freq,duration);urls.set(k,URL.createObjectURL(new Blob([bytes],{type:"audio/wav"})))}return urls.get(k)}
 function status(message){const el=document.getElementById("audioStatus");if(el)el.textContent=message}
 function init(){if(!media){media=document.getElementById("gymAudio");media.preload="auto";media.volume=1;media.muted=false}try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch{}}
 function resume(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return Promise.resolve(false);if(!ctx||ctx.state==="closed")ctx=new C();if(ctx.state==="running")return Promise.resolve(true);if(!resumePending){const current=ctx;const p=current.resume().then(()=>current.state==="running",()=>false);resumePending=p;p.then(()=>{if(resumePending===p)resumePending=null})}return resumePending}catch{return Promise.resolve(false)}}
 function unlock(){init();resume()}
 function synth(freq,duration){if(!ctx||ctx.state!=="running")return false;try{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.frequency.value=freq;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.5,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g).connect(ctx.destination);o.onended=()=>{o.disconnect();g.disconnect()};o.start(t);o.stop(t+duration);return true}catch{return false}}
 async function fallback(freq,duration,id){if(id!==serial)return false;if(!ctx||ctx.state!=="running"){const ok=await Promise.race([resume(),new Promise(r=>setTimeout(()=>r(false),900))]);if(!ok||id!==serial)return false}return id===serial&&synth(freq,duration)}
 function play(freq=880,duration=.25,test=false){
  init();const id=++serial;
  const success=()=>{if(id===serial&&test)status("Prueba reproducida. Si no escuchás nada, subí el volumen multimedia y revisá el modo silencio y Bluetooth.");return true};
  const failure=async()=>{const ok=await fallback(freq,duration,id);if(ok){mode="synth";return success()}if(id===serial)status("El navegador bloqueó el sonido. Tocá Probar sonido para reactivarlo.");return false};
  if(mode==="synth"&&synth(freq,duration))return Promise.resolve(success());
  try{media.pause();const url=source(freq,duration);if(media.src!==url)media.src=url;else media.currentTime=0;const p=media.play();return Promise.resolve(p).then(()=>{mode="media";return success()},failure)}catch{return failure()}
 }
 function test(){mode="media";unlock();status("Probando sonido…");return play(880,.55,true)}
 function recover(){if(ctx&&ctx.state!=="running")resume()}
 return {unlock,play,test,recover,status};
})();
