import {walkable} from './world.js';
export function validSave(s){return s?.version===1&&s.player&&["Sak","Fer"].includes(s.player.skin)&&Number.isFinite(s.player.x)&&Number.isFinite(s.player.y)&&walkable(s.player.x,s.player.y)&&Number.isFinite(s.elapsed)&&s.elapsed>=0&&s.life&&["health","hunger","water","energy"].every(k=>Number.isFinite(s.life[k])&&s.life[k]>=0&&s.life[k]<=100)}
const prefix='ruta13-world-v1:';
export function saveSlot(slot,state){if(!['auto','1','2','3'].includes(slot)||!validSave(state))return false;try{localStorage.setItem(prefix+slot,JSON.stringify(state));return true}catch{return false}}
export function loadSlot(slot){try{let s=JSON.parse(localStorage.getItem(prefix+slot));return validSave(s)?s:null}catch{return null}}
