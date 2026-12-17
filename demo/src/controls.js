// RUTA 13 — portable 2D controls. No renderer or game-state dependencies.
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function movement(x,y,dead=.12,mode='analog'){let n=Math.hypot(x,y);if(n<=dead)return{x:0,y:0,magnitude:0};let m=clamp((n-dead)/(1-dead),0,1);let a=Math.atan2(y,x);if(mode==='dpad'){a=Math.round(a/(Math.PI/4))*Math.PI/4;m=1}return{x:Math.cos(a)*m,y:Math.sin(a)*m,magnitude:m}}
export function nearestVisible(origin,targets,range,visible=()=>true){let best=null,d=range;for(const t of targets){if(t.dead||t.active===false)continue;let n=Math.hypot(t.x-origin.x,t.y-origin.y);if(n<=d&&visible(origin,t)){best=t;d=n}}return best}
export function contextAction(interaction,enemy){return interaction?{kind:'interact',target:interaction}:enemy?{kind:'attack',target:enemy}:{kind:'attack',target:null}}
export function createControls(root,{mode='analog',deadzone=.12,autoAim=true,onAction=()=>{}}={}){
 const state={mode,deadzone,autoAim,move:{x:0,y:0,magnitude:0},aim:null,held:new Set(),keys:new Set(),padButtons:[],active:true};let stick=root.querySelector('[data-stick]'),knob=stick.querySelector('[data-knob]'),zone=root.querySelector('[data-move-zone]')||stick,owner=null,center=null;const pointers=new Map(),dispose=[];
 const listen=(target,type,fn,opts)=>{target.addEventListener(type,fn,opts);dispose.push(()=>target.removeEventListener(type,fn,opts))};
 const pulse=a=>{if(state.active)onAction(a)};
 function visual(x,y){knob.style.transform='translate(calc(-50% + '+x+'px),calc(-50% + '+y+'px))'}
 function calc(e){let radius=stick.getBoundingClientRect().width*.34||40,dx=(e.clientX-center.x)/radius,dy=(e.clientY-center.y)/radius,n=Math.hypot(dx,dy),k=Math.max(1,n);visual(dx/k*radius,dy/k*radius);state.move=movement(dx,dy,state.deadzone,state.mode==='dpad'?'dpad':'analog')}
 listen(zone,'pointerdown',e=>{if(owner!==null||!state.active||e.button>0)return;e.preventDefault();owner=e.pointerId;zone.setPointerCapture(owner);let b=stick.getBoundingClientRect();center=state.mode==='floating'?{x:e.clientX,y:e.clientY}:{x:b.left+b.width/2,y:b.top+b.height/2};if(state.mode==='floating'){let z=zone.getBoundingClientRect();stick.style.left=(center.x-z.left)+'px';stick.style.top=(center.y-z.top)+'px';stick.style.bottom='auto';stick.style.transform='translate(-50%,-50%)'}calc(e)});
 listen(zone,'pointermove',e=>{if(e.pointerId===owner)calc(e)});
 function release(e){if(e.pointerId===owner){owner=null;center=null;state.move={x:0,y:0,magnitude:0};visual(0,0);if(state.mode==='floating'){stick.style.left='';stick.style.top='';stick.style.bottom='';stick.style.transform=''}}}
 for(let t of ['pointerup','pointercancel','lostpointercapture'])listen(zone,t,release);
 for(let el of root.querySelectorAll('[data-control]')){let a=el.dataset.control;
  listen(el,'pointerdown',e=>{if(!state.active||e.button>0)return;e.preventDefault();el.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{a,el});state.held.add(a);el.classList.add('pressed');pulse(a)});
  const up=e=>{let o=pointers.get(e.pointerId);if(!o)return;pointers.delete(e.pointerId);if(![...pointers.values()].some(x=>x.a===o.a))state.held.delete(o.a);el.classList.remove('pressed')};
  for(let t of ['pointerup','pointercancel','lostpointercapture'])listen(el,t,up);
 }
 const bindings={Space:'attack',KeyE:'interact',KeyR:'reload',KeyQ:'swap',ShiftLeft:'sprint',ShiftRight:'sprint',KeyF:'skill',KeyI:'bag',Escape:'pause'};
 listen(window,'keydown',e=>{if(!state.active||/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target?.tagName||''))return;if(bindings[e.code]||['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();state.keys.add(e.code);if(bindings[e.code]&&!e.repeat)pulse(bindings[e.code])});
 listen(window,'keyup',e=>state.keys.delete(e.code));
 function clear(){owner=null;center=null;state.move={x:0,y:0,magnitude:0};state.keys.clear();state.held.clear();state.padButtons=[];pointers.clear();visual(0,0);stick.style.left='';stick.style.top='';stick.style.bottom='';stick.style.transform='';root.querySelectorAll('.pressed').forEach(el=>el.classList.remove('pressed'))}
 listen(window,'blur',clear);listen(document,'visibilitychange',()=>{if(document.hidden)clear()});
 const kb=()=>{let k=state.keys,has=(...a)=>a.some(x=>k.has(x));return movement(Number(has('KeyD','ArrowRight'))-Number(has('KeyA','ArrowLeft')),Number(has('KeyS','ArrowDown'))-Number(has('KeyW','ArrowUp')),0)};
 function poll(){let k=kb(),pad=navigator.getGamepads?.()?.find(p=>p?.connected),pv=pad?movement(pad.axes[0]||0,pad.axes[1]||0,.18):{x:0,y:0,magnitude:0};let pa=pad?movement(pad.axes[2]||0,pad.axes[3]||0,.22):null;state.aim=pa?.magnitude?pa:null;const map={0:'interact',1:'swap',2:'reload',3:'skill',4:'sprint',5:'attack',7:'attack',8:'bag',9:'pause'};let pressed=pad?pad.buttons.map(b=>b.pressed):[];if(state.active)for(let i=0;i<pressed.length;i++)if(pressed[i]&&!state.padButtons[i]&&map[i])pulse(map[i]);state.padButtons=pressed;const held=new Set([...state.held,...[...state.keys].map(k=>bindings[k]).filter(Boolean),...pressed.flatMap((b,i)=>b&&map[i]?[map[i]]:[])]);return {move:state.active?(state.move.magnitude?state.move:k.magnitude?k:pv):{x:0,y:0,magnitude:0},aim:state.aim,held:state.active?held:new Set(),autoAim:state.autoAim}}
 return {poll,clear,setMode(m){if(['analog','floating','dpad'].includes(m)){clear();state.mode=m;root.dataset.mode=m}},setAutoAim(v){state.autoAim=!!v},setActive(v){clear();state.active=!!v},destroy(){clear();dispose.forEach(f=>f())},state};
}
