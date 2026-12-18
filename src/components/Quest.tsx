import {useEffect,useRef,useState,useCallback,type CSSProperties,type PointerEvent} from 'react';
import {STATIONS,START,isVaultUnlocked,explore,questXP,sanitizeProgress,type Station} from '../lib/quest.mjs';
import {profile,asset} from '../data/profile';
import Modal from './Modal';
import ResumeButton from './ResumeButton';

const STORAGE='kaushal-portfolio-quest-v1';
type Position={x:number;y:number};
type Direction='up'|'down'|'left'|'right';
const VECTORS:Record<Direction,[number,number]>={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const KEYS:Record<string,Direction>={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'};
function readProgress(){try{return sanitizeProgress(JSON.parse(localStorage.getItem(STORAGE)||'[]'))}catch{return []}}
function terrain(canvas:HTMLCanvasElement){
 const c=canvas.getContext('2d');if(!c)return;const W=600,H=340;let seed=12345;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 const r=(x:number,y:number,w:number,h:number,col:string)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 r(0,0,W,H,'#111a2d');for(let y=0;y<H;y+=12)for(let x=0;x<W;x+=12){const a=rnd();r(x,y,12,12,a>.92?'#1f2b46':a>.6?'#172640':'#142139');if(a<.12)r(x+3,y+5,2,1,'#405272')}
 const road=(x:number,y:number,w:number,h:number)=>{r(x-3,y-3,w+6,h+6,'#0a1222');r(x,y,w,h,'#35425b');for(let j=0;j<h;j+=10)for(let i=0;i<w;i+=10){r(x+i,y+j,1,Math.min(10,h-j),'#24334b');r(x+i,y+j,Math.min(10,w-i),1,'#47546b')}r(x,y,w,2,'#5d7390')};
 road(8,156,584,28);[102,300,498].forEach(x=>road(x-11,64,22,200));road(90,158,418,24);
 function tree(x:number,y:number){r(x-9,y+8,18,3,'#0c1526');r(x-2,y-1,4,12,'#554b52');r(x-8,y-4,16,12,'#1c4f58');r(x-6,y-9,12,14,'#276b70');r(x-2,y-13,4,14,'#408c88');r(x-5,y-6,4,4,'#63aa97')}
 function crystal(x:number,y:number){r(x-8,y+7,16,3,'#0b1426');r(x-4,y-3,8,10,'#7f8ce9');r(x-2,y-7,4,4,'#9ba9ff');r(x+1,y-3,2,8,'#bacbff')}
 for(const [i,p] of [[30,37],[61,104],[35,255],[54,295],[146,27],[171,107],[199,39],[243,113],[257,43],[343,40],[368,103],[402,30],[450,107],[545,35],[566,101],[152,223],[174,306],[225,256],[258,298],[344,230],[364,305],[420,215],[450,284],[544,229],[573,303]].entries()){i%4===2?crystal(p[0],p[1]):tree(p[0],p[1])}
 for(const station of STATIONS){const x=station.x*W/100,y=station.y*H/100;r(x-38,y-24,76,48,'#0a1729');r(x-36,y-22,72,44,'#2d3e5a');r(x-33,y-19,66,38,'#23364f');r(x-39,y-24,6,3,station.color);r(x+33,y+21,6,3,station.color)}
 function pool(x:number,y:number,w:number,h:number){r(x,y,w,h,'#08182a');r(x+3,y+3,w-6,h-6,'#183f58');r(x+6,y+6,w-12,h-12,'#26677e');for(let i=6;i<w-6;i+=12)r(x+i,y+8+(i%3)*3,6,1,'#70bbbf')}
 pool(14,12,58,19);pool(528,306,59,22);pool(217,307,60,19);
 for(let x=18;x<590;x+=39){r(x,146,2,8,'#647f9b');r(x-2,144,6,3,'#bde8fb');r(x,187,2,6,'#647f9b');r(x-2,193,6,3,'#9fb9f9')}
 for(let x=0;x<W;x+=25){r(x,0,10,2,'#506286');r(x,H-2,10,2,'#506286')}
}
function Player({position,direction,walking}:{position:Position;direction:number;walking:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const ctx=ref.current?.getContext('2d');if(!ctx)return;ctx.clearRect(0,0,24,32);ctx.save();if(direction<0){ctx.translate(24,0);ctx.scale(-1,1)}
 const blocks:[number,number,number,number,string][]=[[6,29,13,2,'#080e1d'],[7,4,12,10,'#171823'],[8,2,9,4,'#121622'],[7,6,12,6,'#171923'],[8,8,10,7,'#e4ae85'],[6,6,4,6,'#171823'],[12,9,3,2,'#24212a'],[16,10,2,2,'#24212a'],[12,14,5,1,'#a96759'],[6,16,13,10,'#b3c3d4'],[10,16,7,10,'#273246'],[5,17,3,8,'#8295af'],[18,17,3,8,'#8295af'],[5,24,3,2,'#e2ae85'],[18,24,3,2,'#e2ae85'],[10,16,1,7,'#71eac0'],[15,16,1,6,'#71eac0'],[11,22,5,4,'#98f4d8'],[7,26,5,4,'#283148'],[14,26,5,4,'#283148'],[6,30,6,2,'#151723'],[14,30,6,2,'#151723']];for(const [x,y,w,h,col] of blocks){ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}ctx.restore();
 },[direction]);
 return <div className={'player '+(walking?'walking':'')} style={{left:position.x+'%',top:position.y+'%'}}><canvas ref={ref} width="24" height="32" aria-hidden="true"/><span>YOU</span></div>
}
const getSectionText=(id:string)=>{
 switch(id){case 'about':return profile.about;case 'skills':return profile.skills.map(s=>s.name+': '+s.tools.join(', ')).join(' · ');case 'projects':return profile.projects.map(p=>p.name+' — '+p.category).join(' · ');case 'experience':return profile.role+' at '+profile.company+' · '+profile.experience[0].period;case 'achievements':return profile.achievements.map(a=>a.title+' — '+a.detail).join(' · ');case 'contact':return 'Explore the contact section to find my GitHub and other professional links.';default:return 'All stations explored. You have completed the portfolio quest!'}
};
export default function Quest(){
 const [visited,setVisited]=useState<string[]>(readProgress),[position,setPosition]=useState<Position>(START),[direction,setDirection]=useState(1),[walking,setWalking]=useState(false),[active,setActive]=useState<{station:Station;locked:boolean;first:boolean}|null>(null);
 const map=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null),pos=useRef(START),visitedRef=useRef(visited),activeRef=useRef(false),near=useRef<string|null>(null),keys=useRef(new Set<Direction>());
 const canUnlock=isVaultUnlocked(visited),xp=questXP(visited);
 useEffect(()=>{if(canvas.current)terrain(canvas.current)},[]);
 useEffect(()=>{try{localStorage.setItem(STORAGE,JSON.stringify(visited))}catch{}},[visited]);
 const open=useCallback((station:Station)=>{
   if(activeRef.current)return;activeRef.current=true;keys.current.clear();setWalking(false);
   const locked=station.id==='resume'&&!isVaultUnlocked(visitedRef.current),first=!locked&&!visitedRef.current.includes(station.id);
   const next=explore(visitedRef.current,station.id);visitedRef.current=next;setVisited(next);near.current=station.id;setActive({station,locked,first});
 },[]);
 const close=()=>{activeRef.current=false;setActive(null);keys.current.clear();map.current?.focus({preventScroll:true})};
 const travel=(station:Station)=>{keys.current.clear();pos.current={x:station.x,y:station.y};setPosition(pos.current);open(station)};
 const restart=()=>{keys.current.clear();visitedRef.current=[];setVisited([]);pos.current=START;setPosition(START);near.current=null;setWalking(false);activeRef.current=false;setActive(null);map.current?.focus({preventScroll:true})};
 const step=useCallback((dt:number)=>{
   if(activeRef.current||!map.current||!keys.current.size)return;
   const {clientWidth:w,clientHeight:h}=map.current;let dx=0,dy=0;keys.current.forEach(k=>{dx+=VECTORS[k][0];dy+=VECTORS[k][1]});const len=Math.hypot(dx,dy);if(!len)return;
   const next={x:Math.max(5,Math.min(95,pos.current.x+dx/len*190*dt/w*100)),y:Math.max(10,Math.min(93,pos.current.y+dy/len*190*dt/h*100))};pos.current=next;setPosition(next);if(dx)setDirection(dx<0?-1:1);setWalking(true);
   const nearest=STATIONS.find(st=>Math.hypot((next.x-st.x)*w/100,(next.y-st.y)*h/100)<(w<600?26:38));
   if(nearest&&near.current!==nearest.id)open(nearest);else if(!nearest)near.current=null;
 },[open]);
 useEffect(()=>{let raf=0,last=performance.now();const loop=(t:number)=>{step(Math.min((t-last)/1000,.085));last=t;raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
  const up=(e:KeyboardEvent)=>{const key=KEYS[e.key.toLowerCase()];if(key)keys.current.delete(key);if(!keys.current.size)setWalking(false)};const clear=()=>{keys.current.clear();setWalking(false)};window.addEventListener('keyup',up);window.addEventListener('blur',clear);document.addEventListener('visibilitychange',clear);return()=>{cancelAnimationFrame(raf);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear);document.removeEventListener('visibilitychange',clear)}
 },[step]);
 const touch=(d:Direction,e:PointerEvent<HTMLButtonElement>)=>{if(e.button!==0)return;e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);keys.current.add(d);step(.07)};
 const release=(d:Direction)=>{keys.current.delete(d);if(!keys.current.size)setWalking(false)};
 const task=xp===700?'Quest complete — all 700 XP earned':canUnlock?'The Resume Vault is unlocked. Claim your reward.':`Discover ${6-visited.length} more station${6-visited.length===1?'':'s'} to unlock the vault.`;
 return <section id="play" className="play-section section">
  <div className="section-head game-head"><div><div className="overline"><span/> INTERACTIVE EXPERIENCE</div><h2>Explore my world<span>.</span></h2><p>A little different from the usual scroll. Visit each station and unlock the final reward.</p></div><button className="button secondary small" onClick={restart}>↻ Restart quest</button></div>
  <div className="game-shell">
   <div className="hud"><div className="objective"><img src={asset(profile.portrait)} alt="" /><div><span className="hud-label">CURRENT QUEST</span><strong>{task}</strong></div></div>
   <div className="xp"><div><span className="hud-label">EXPERIENCE</span><strong>{xp} / 700 XP</strong></div><div className="progress" role="progressbar" aria-label="Quest XP" aria-valuemin={0} aria-valuemax={700} aria-valuenow={xp}><i style={{width:xp/7+'%'}}/></div></div>
   <div className="counter"><strong>{visited.length}<span>/7</span></strong><small>EXPLORED</small></div></div>
   <div className="map" ref={map} tabIndex={0} aria-label="Portfolio game map. Use arrow keys or WASD, or click a station." onKeyDown={e=>{const d=KEYS[e.key.toLowerCase()];if(d&&!activeRef.current&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();keys.current.add(d);step(.015)}}}>
    <canvas className="terrain" ref={canvas} width="600" height="340" aria-hidden="true"/><span className="map-name">DEVELOPER DISTRICT</span>
    {STATIONS.map(st=>{const done=visited.includes(st.id),locked=st.id==='resume'&&!canUnlock;return <button key={st.id} className={'station '+(done?'done ':'')+(locked?'locked':'')} style={{left:st.x+'%',top:st.y+'%','--station':st.color} as CSSProperties} onClick={()=>travel(st)} aria-label={st.title+', '+(done?'explored':locked?'locked':'available')}><span className="station-icon">{st.symbol}</span><span><b>{st.title}</b><small>{done?'✓ COMPLETE':locked?'LOCKED':'DISCOVER'}</small></span></button>})}
    <Player position={position} direction={direction} walking={walking}/>
   </div>
   <div className="game-controls"><div className="keyboard-help"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span>or arrow keys</span></div><div className="move-buttons" aria-label="Movement controls">{(['left','up','down','right'] as Direction[]).map((d,i)=><button key={d} className="direction" aria-label={'Move '+d} onPointerDown={e=>touch(d,e)} onPointerUp={()=>release(d)} onPointerCancel={()=>release(d)} onLostPointerCapture={()=>release(d)} onClick={e=>{if(e.detail===0){keys.current.add(d);step(.1);release(d)}}}>{['←','↑','↓','→'][i]}</button>)}</div><span className="fast-help">Click or tap a station to travel</span></div>
  </div>
  <div className="game-note" aria-live="polite"> {xp===700?'Quest complete. You can revisit any station or restart.':'Each new station awards 100 XP. Explore all six before visiting the Resume Vault.'} <span>Your progress is saved on this device.</span></div>
  {active&&<Modal title={active.station.title} label={active.locked?'VAULT LOCKED':active.first?'+100 XP · STATION DISCOVERED':'STATION REVISITED'} onClose={close}>
   {active.locked?<p>This vault opens after discovering all six other stations. You have explored {visited.length} of 6.</p>:<p>{getSectionText(active.station.id)}</p>}
   <div className="modal-actions">{!active.locked&&active.station.id==='resume'?<><ResumeButton/>{!profile.resumeUrl&&<p className="muted">Official résumé PDF pending; this is a clearly labeled profile draft.</p>}</>:!active.locked&&<a className="button secondary" href={'#'+active.station.section} onClick={close}>View full section</a>}<button className="button primary" onClick={close}>Continue quest</button></div>
  </Modal>}
 </section>
}
