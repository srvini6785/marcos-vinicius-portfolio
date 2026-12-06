import assert from 'node:assert/strict';
import {onRequestGet,onRequestPost} from '../functions/api/discord/profile.js';
import {safeAvatar} from '../src/js/profile.js';
const id='1391275957121192037';
const payload={userId:id,username:'nlyny',status:'online',connection:'live',activity:'Coding',avatar:'https://cdn.discordapp.com/embed/avatars/1.png'};
let saved;
const env={PROFILE_KV:{async get(){return saved},async put(key,value,options){assert.equal(key,'discord-profile');assert(options.expirationTtl);saved=JSON.parse(value)}},PROFILE_INGEST_SECRET:'unit-test'};
const post=(body,auth='Bearer unit-test',type='application/json')=>onRequestPost({env,request:new Request('https://example.test/api/discord/profile',{method:'POST',headers:{Authorization:auth,'Content-Type':type},body:JSON.stringify(body)})});
const get=async()=> (await onRequestGet({env})).json();
assert.equal((await get()).connection,'waiting');
assert.equal((await post(payload,'')).status,401);
assert.equal((await post(payload,'Bearer unit-test','text/plain')).status,415);
assert.equal((await post({...payload,userId:'42'})).status,400);
assert.equal((await post({...payload,activity:'ç'.repeat(2500)})).status,413);
assert.equal((await post(payload)).status,202);
assert.equal((await get()).status,'online');
assert.equal((await get()).avatar,payload.avatar+'?size=128');
for(const url of ['javascript:alert(1)','https://cdn.discordapp.com.bad.test/embed/avatars/1.png','https://cdn.discordapp.com/avatars/12/f.png','https://a@cdn.discordapp.com/embed/avatars/1.png'])assert.equal(safeAvatar(url),'');
for(const date of ['invalid',new Date(Date.now()-9*60*1000).toISOString()]){
  saved.updatedAt=date;
  const result=await get();
  assert.equal(result.connection,'stale');
  assert.equal(result.status,null);
  assert.equal(result.activity,null);
}
assert.equal((await (await onRequestGet({env:{}})).json()).connection,'unavailable');
console.log('Discord API validation, avatar allowlist and stale fallback OK');
