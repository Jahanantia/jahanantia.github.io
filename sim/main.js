// Runs the animated character: which scene is showing, where the canvas sits, and when to rest.
import {Sim,load} from './sim.js';
const $=i=>document.getElementById(i),stage=$('top'),pin=$('pin'),scenes=[...document.querySelectorAll('.sc')],skies=[...document.querySelectorAll('.sky')],tabs=[...document.querySelectorAll('.tabs [data-i]')],names=scenes.map(s=>s.dataset.act),N=names.length;
const quiet=matchMedia('(prefers-reduced-motion:reduce)'),stop=$('stop'),still=$('still');let i=-1,sim=null,held=false;
const POSE={hello:1.5,badminton:.84,karate:2.35,travel:2.1,run:.2,dogs:1,business:2};
const span=()=>(stage.offsetHeight-innerHeight)/(N-1);
const show=k=>{if(k===i)return;i=k;scenes.forEach((s,j)=>s.classList.toggle('on',j===k));skies.forEach((s,j)=>s.classList.toggle('on',j===k));tabs.forEach((b,j)=>j===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
 const b=tabs[k],r=b.parentNode;if(r.scrollWidth>r.clientWidth)r.scrollTo({left:b.offsetLeft-r.clientWidth/2+b.offsetWidth/2,behavior:quiet.matches?'auto':'smooth'});
 if(!sim)still.src=`sim/still-${names[k]}.webp`;else draw()};
const go=(k,b)=>scrollTo({top:stage.offsetTop+k*span(),behavior:b||(quiet.matches?'instant':'smooth')});
const onScroll=()=>{if(!stage.offsetHeight)return;show(Math.max(0,Math.min(N-1,Math.round((scrollY-stage.offsetTop)/span()))));place()};
tabs.forEach((b,k)=>b.addEventListener('click',()=>go(k)));
// Tabbing to a link in a hidden scene brings that scene up.
scenes.forEach((s,k)=>s.addEventListener('focusin',()=>{if(k!==i)go(k,'instant')}));
// One canvas serves three places: the stage, the timeline and the closing section.
const spots=[{e:$('slot')},{e:$('walk'),act:'stroll'},{e:$('wave'),act:'hello'}];let pace=.016,at=null,W=0,H=0,run=0,last=0,wx=null,slow=0,dpr=Math.min(devicePixelRatio||1,innerWidth>960?1.75:2);
const range=$('s-r'),look={x:0,y:0};
const place=()=>{if(!sim)return;let best=null,m=0;for(const s of spots){const r=s.e.getBoundingClientRect(),h=Math.min(r.bottom,innerHeight)-Math.max(r.top,0);if(r.width&&h>0){const a=h/Math.min(r.height,innerHeight);if(a>m){m=a;best=s}}}
 if(best&&best!==at){at=best;best.e.append(sim.cv);sim.planet.visible=best.act!=='stroll';sim.floor.visible=best.act==='stroll';sim.cv0=null;sim.yaw=undefined;sim.now='';sim.cur=null;sim.last=null;W=0;wx=null}
 if(best){if(!run){if(quiet.matches||held)draw();else{last=0;run=requestAnimationFrame(tick)}}}else{cancelAnimationFrame(run);run=0}};
let near=null;
const fit=dt=>{const w=at.e.clientWidth,h=at.e.clientHeight;if(w!==W||h!==H){near=null;W=w;H=h;sim.size(w,h,dpr)}
 if(at.act==='stroll'){sim.fit={x:0,y:0,z:.92};return}
 if(at.act){sim.fit={x:0,y:.02,z:w<h?h/w*.95:.96};return}
 // On phones these scenes have more words, so the character stands a little further back in them.
 const far=['hello','run','business'].includes(names[i]),to=innerWidth>960?{x:.20,y:-.028,z:Math.max(1.06,1.5*h/w)}:h<720?(far?{x:0,y:.217,z:2.6}:{x:0,y:.17,z:2}):far?{x:0,y:.18,z:Math.max(2,h/w*.95)}:{x:0,y:.115,z:Math.max(1.5,h/w*.74)};
 const f=near&&!sim.still&&!quiet.matches&&dt?1-Math.exp(-dt*4):1;near=near||{...to};for(const k in to)near[k]+=(to[k]-near[k])*f;sim.fit={...near}};
const frame=dt=>{fit(dt);sim.play(at.act||names[i],quiet.matches);
 if(at.act==='stroll'){const goal=+range.value+.5;if(wx===null)wx=goal;const d=goal-wx,px=W/108,m=H/2.34,v=Math.max(1.5,Math.min(5,Math.abs(d)*px/m*3)),s=Math.sign(d)*Math.min(Math.abs(d),v*m/px*dt);wx=quiet.matches?goal:wx+s;const moving=Math.abs(d)>.25&&!quiet.matches;sim.move=(sim.move||0)+((moving?1:0)-(sim.move||0))*(1-Math.exp(-dt*7));sim.phase=(sim.phase||0)+Math.abs(s)*px/m/.86;sim.face=moving?Math.sign(d)*1.32:.25;sim.fit.x=wx/108-.5}
 sim.frame(dt,look)};
const draw=()=>{if(!sim||!at)return;if(quiet.matches||held){sim.still=true;const n=at.act||names[i];if(sim.now!==n)sim.now='';fit();sim.play(n,true);sim.cur.t=POSE[n]||0;sim.yaw=undefined;frame(0);sim.still=false}};
const tick=n=>{run=requestAnimationFrame(tick);if(document.hidden)return;const raw=last?Math.min(.05,(n-last)/1000):.016;pace+=(raw-pace)*.25;const dt=Math.abs(raw-pace)<.009?pace:raw;if(last&&n-last>23&&n-last<400)slow++;else slow=Math.max(0,slow-.5);last=n;
 if(slow>30&&dpr>1){dpr=Math.max(1,dpr-.35);slow=0;W=0}frame(dt)};
stop.addEventListener('click',()=>{held=!held;stop.textContent=held?'Play':'Pause';if(held){cancelAnimationFrame(run);run=0}else{last=0;place()}});
addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!at)return;const r=at.e.getBoundingClientRect(),c=r.left+r.width*(.5+(sim?.fit?.x||0));look.x=Math.max(-1,Math.min(1,(e.clientX-c)/(innerWidth*.5)));look.y=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height*.35)/(innerHeight*.6)))},{passive:true});
range.addEventListener('input',()=>quiet.matches&&draw());range.addEventListener('pointermove',()=>quiet.matches&&draw());
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>{onScroll();if(held||quiet.matches)draw()});quiet.addEventListener('change',()=>{cancelAnimationFrame(run);run=0;place()});onScroll();
try{const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');const data=await load(p=>$('load').textContent=`Getting ready, ${Math.round(p*100)}%`);sim=new Sim(cv,data);window.sim=sim;cv.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(run);sim=null;pin.classList.remove('live');cv.remove()});
 place();draw();requestAnimationFrame(()=>requestAnimationFrame(()=>pin.classList.add('live')))}
catch(e){console.info('The 3D character could not start, so the page shows pictures instead.',e);$('load').remove();$('walk').classList.add('no');$('wave').innerHTML='<img class="still" style="left:50%" src="sim/still-hello.webp" alt="">';stop.remove()}
