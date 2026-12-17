// RUTA PIXEL v2 — reference-derived sprites. Missing resources keep the previous renderer.
const sheets={};
const defs={scene:['scene-v2.png',192,120,38],motion:['motion-v2.png',192,48,16],gear:['gear-v2.png',192,72,24]};
await Promise.all(Object.entries(defs).map(async ([key,[file,w,h,count]])=>{
 try{const img=new Image();img.src=new URL('./assets/'+file,import.meta.url).href;await img.decode();if(img.naturalWidth!==w||img.naturalHeight!==h)return;
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(img,0,0);const bounds=[];
 for(let i=0;i<count;i++){const sx=i%8*24,sy=Math.floor(i/8)*24,d=c.getImageData(sx,sy,24,24).data;let a=24,b=24,z=-1,q=-1;for(let y=0;y<24;y++)for(let x=0;x<24;x++)if(d[(y*24+x)*4+3]>96){a=Math.min(a,x);b=Math.min(b,y);z=Math.max(z,x);q=Math.max(q,y)}bounds.push(z<0?null:[sx+a,sy+b,z-a+1,q-b+1])}
 sheets[key]={img,bounds};
 }catch(e){console.warn('Atlas unavailable:',key,e.message)}
}));
export function drawTile(c,group,i,x,y,w,h,opts={}){
 const sh=sheets[group],b=sh?.bounds[i];if(!b)return false;const [sx,sy,sw,hh]=b,scale=Math.min(w/sw,h/hh),dw=opts.stretch?w:sw*scale,dh=opts.stretch?h:hh*scale,dx=x+(w-dw)/2,dy=opts.bottom?y+h-dh:y+(h-dh)/2;
 c.save();c.imageSmoothingEnabled=false;if(opts.flip){c.translate(dx+dw,dy);c.scale(-1,1);c.drawImage(sh.img,sx,sy,sw,hh,0,0,dw,dh)}else c.drawImage(sh.img,sx,sy,sw,hh,dx,dy,dw,dh);c.restore();return true;
}
export const sceneActors={npc:[0,1,2,3,4,5,6,7,8,9,10,11],infected:{Errante:12,Corredor:13,Acechador:14,Coloso:15},pets:{Perro:18,Gato:19,Guanaco:20}};
const buildings={Casa:21,Cabaña:21,Residencia:21,Hostal:30,Supermercado:23,Farmacia:24,Clínica:25,Hospital:25,Consultorio:24,Comisaría:26,Bomberos:26,Taller:27,Vulcanización:27,Automotora:27,Servicentro:28,'Estación Ruta 13':28,Bodega:29,'Bodega minera':29,'Centro logístico':29,Terminal:29};
const generic={shop:23,med:24,garage:29,police:26,home:21,food:30,bank:22};
export function drawBuilding(c,s){
 if(!sheets.scene)return false;const i=buildings[s.name]??generic[s.kind]??22;c.save();c.fillStyle='#53423538';c.fillRect(s.x-5,s.y+s.h-13,s.w+10,21);c.fillStyle='#c0ac89';c.fillRect(s.x-6,s.y+s.h-6,s.w+12,13);
 const ok=drawTile(c,'scene',i,s.x,s.y,s.w,s.h-6,{stretch:true,bottom:true});if(ok){c.fillStyle='#211d2ae8';c.fillRect(s.x+12,s.y+s.h-31,s.w-24,21);c.fillStyle='#ffe7b0';c.font='bold 13px system-ui';c.textAlign='center';c.fillText(s.name.toUpperCase(),s.x+s.w/2,s.y+s.h-16,s.w-32);c.fillStyle='#edc574';c.fillRect(s.door.x+4,s.door.y+7,s.door.w-8,3)}c.restore();return ok;
}
export function drawActorAtlas(c,o,kind,presets,t,size){
 const dir=o.dir||0,side=[1,2,6,7].includes(dir),flip=dir>=5;let i,group='scene';
 if(kind==='infected'){i=sceneActors.infected[o.kind]??12;if(o.kind==='Errante'&&o.walk)i=Math.floor(t/145)%2?16:12;if(o.kind==='Corredor'&&o.walk)i=Math.floor(t/90)%2?17:13}
 else if(kind==='npc')i=sceneActors.npc[o.id]??10;
 else if(kind==='player'&&o.walk&&side){const fields=['skin','hair','cloth','accent','style','eyes'],name=['Fer','Sak'].find(n=>fields.every(k=>o.ap[k]===presets[n][k]));if(!name)return false;i=(name==='Sak'?8:0)+(o.running?4:0)+Math.floor(t/(o.running?75:125))%4;group='motion'}else return false;
 if(!sheets[group]?.bounds[i])return false;c.save();c.fillStyle='#29203255';c.beginPath();c.ellipse(o.x,o.y+3,size*.21,size*.075,0,0,Math.PI*2);c.fill();const ok=drawTile(c,group,i,o.x-size/2,o.y-size*.80,size,size*.86,{flip,bottom:true});c.restore();return ok;
}
const carIndex=[35,32,35,33,33,36,32,35,33,31];
export function drawVehicle(c,v){if(!sheets.scene)return false;c.save();c.translate(v.x,v.y);c.rotate(v.a+Math.PI);if(v.lights){c.fillStyle='#fff3ad55';c.beginPath();c.moveTo(-19,25);c.lineTo(-37,100);c.lineTo(37,100);c.lineTo(19,25);c.closePath();c.fill()}const ok=drawTile(c,'scene',carIndex[v.id]??33,-28,-41,56,82);if(ok&&v.hp<55){c.fillStyle='#4b454b90';c.beginPath();c.arc(0,15,5+(55-v.hp)/10,0,Math.PI*2);c.fill()}c.restore();return ok}
const weapons={pistol:0,smg:1,shotgun:2,rifle:3,knife:4,bat:5};
export function drawWeapon(c,x,y,a,k){const i=weapons[k];if(i===undefined||!sheets.gear)return false;const melee=k==='knife'||k==='bat',size=k==='rifle'||k==='shotgun'?42:k==='smg'?32:melee?34:25;c.save();c.translate(x,y);c.rotate(a+(melee?Math.PI/4:0));const ok=drawTile(c,'gear',i,-4,-size*.48,size,size*.96);c.restore();return ok}
const items={medicina:6,venda:7,gasa:7,ferula:7,agua:8,bebida:8,comida:9,empanada:9,comida_preparada:9,municion:10,combustible:11,mochila:12,cafe:13,conserva:14,licor:15,crate:16,kit:17,metal:18,linterna:19,tela:20,bateria:21,semilla:23,papa:23};
export function itemIcon(k){let i=items[k]??weapons[k];if(!sheets.gear||i===undefined)return null;let c=document.createElement('canvas');c.width=c.height=32;c.className='item-icon';drawTile(c.getContext('2d'),'gear',i,2,2,28,28);return c}
export function drawItem(c,k,x,y,w,h){return items[k]!==undefined&&drawTile(c,'gear',items[k],x,y,w,h)}
