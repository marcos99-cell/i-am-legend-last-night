import * as ex from 'https://cdn.jsdelivr.net/npm/excalibur@0.30.4/build/esm/Excalibur.min.js';

const W=960,H=540, gameHost=document.getElementById('game');
const canvas=document.createElement('canvas');
gameHost.appendChild(canvas);
const engine=new ex.Engine({canvasElement:canvas, width:W,height:H,displayMode:ex.DisplayMode.FitContainer, pixelArt:true, backgroundColor:ex.Color.fromHex('#111a14'), suppressPlayButton:true});
const C={lime:ex.Color.fromHex('#d4e26a'),dark:ex.Color.fromHex('#111a14'),road:ex.Color.fromHex('#1b281f'),line:ex.Color.fromHex('#647153'),white:ex.Color.fromHex('#e9e8dc'),red:ex.Color.fromHex('#d85c4c'),green:ex.Color.fromHex('#718f55'),muted:ex.Color.fromHex('#52614f')};
let player, enemies=[], bullets=[], pickups=[], scenery=[], keys={}, running=false, paused=false, gameOver=false;
let health=100, ammo=36, supplies=0, kills=0, elapsed=0, lastShot=0, spawnTimer=0, pickupTimer=0, dayLength=52, night=1, nightStarted=false, aim={x:1,y:0};
const ui={night:document.getElementById('night'),kills:document.getElementById('kills'),clock:document.getElementById('clock'),health:document.getElementById('health'),ammo:document.getElementById('ammo'),supplies:document.getElementById('supplies'),healthBar:document.getElementById('health-bar'),ammoBar:document.getElementById('ammo-bar'),phase:document.getElementById('phase')};
function actor(x,y,w,h,color,kind){const a=new ex.Actor({pos:ex.vec(x,y),width:w,height:h,anchor:ex.vec(.5,.5)});a.graphics.use(new ex.Rectangle({width:w,height:h,color}));a.kind=kind;engine.add(a);return a}
function circleActor(x,y,r,color,kind){const a=new ex.Actor({pos:ex.vec(x,y),radius:r,anchor:ex.vec(.5,.5)});a.graphics.use(new ex.Circle({radius:r,color}));a.kind=kind;engine.add(a);return a}
function reset(){[...enemies,...bullets,...pickups,...scenery].forEach(a=>a.kill());enemies=[];bullets=[];pickups=[];scenery=[];if(player)player.kill();health=100;ammo=36;supplies=0;kills=0;elapsed=0;spawnTimer=0;pickupTimer=0;night=1;nightStarted=false;paused=false;gameOver=false;aim={x:1,y:0};player=actor(W/2,H/2,20,25,C.lime,'player');player.speed=175;buildCity();updateHud()}
function buildCity(){for(let x=0;x<W;x+=120){for(let y=0;y<H;y+=110){if(Math.abs(x-W/2)<90&&Math.abs(y-H/2)<90)continue;let b=actor(x+22+(y%3)*8,y+18,66,62,ex.Color.fromHex((x+y)%2?'#26372b':'#202f25'),'building');b.graphics.opacity=.95;let roof=actor(x+22+(y%3)*8,y+18,50,45,ex.Color.fromHex('#304333'),'roof');roof.graphics.opacity=.45;scenery.push(b,roof)}}for(let i=0;i<28;i++){let x=Math.random()*W,y=Math.random()*H;if(Math.abs(x-W/2)<100&&Math.abs(y-H/2)<100)continue;let s=circleActor(x,y,3,ex.Color.fromHex('#66784c'),'weed');scenery.push(s)}}
function spawnEnemy(){let edge=Math.floor(Math.random()*4),x=edge===0?0:edge===1?W:Math.random()*W,y=edge===2?0:edge===3?H:Math.random()*H;let e=circleActor(x,y,12,C.red,'enemy');e.hp=night>2?3:2;e.speed=38+night*7+Math.random()*15;enemies.push(e)}
function spawnPickup(){let x=70+Math.random()*(W-140),y=70+Math.random()*(H-140);let p=actor(x,y,17,17,C.green,'pickup');p.type=Math.random()<.55?'ammo':'med';pickups.push(p)}
function shoot(){if(ammo<=0||performance.now()-lastShot<240)return;lastShot=performance.now();ammo--;const b=circleActor(player.pos.x+aim.x*18,player.pos.y+aim.y*18,4,C.lime,'bullet');b.vx=aim.x*470;b.vy=aim.y*470;b.life=1.15;bullets.push(b);updateHud()}
function updateHud(){ui.night.textContent=String(night).padStart(2,'0');ui.kills.textContent=String(kills).padStart(2,'0');ui.clock.textContent=`${String(Math.floor(elapsed/60)).padStart(2,'0')}:${String(Math.floor(elapsed%60)).padStart(2,'0')}`;ui.health.textContent=health;ui.ammo.textContent=ammo;ui.supplies.textContent=supplies;ui.healthBar.style.width=health+'%';ui.ammoBar.style.width=Math.min(100,ammo/60*100)+'%';ui.phase.textContent=nightStarted?'NOITE // ELES ESTÃO VINDO':'DIA // PROCURE RECURSOS'}
function endGame(win=false){gameOver=true;running=false;document.getElementById('end-title').textContent=win?'VOCÊ RESISTIU.':'VOCÊ CAIU.';document.getElementById('end-copy').textContent=win?'O sol rompeu o horizonte. Por enquanto, você venceu.':'A cidade continua em silêncio. Você eliminou '+kills+' criaturas.';document.getElementById('end-screen').classList.remove('hidden')}
function dist(a,b){return Math.hypot(a.pos.x-b.pos.x,a.pos.y-b.pos.y)}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
engine.on('postupdate',()=>{if(!running||paused||gameOver)return;const dt=engine.clock.delta/1000;elapsed+=dt;spawnTimer+=dt;pickupTimer+=dt;
let dx=(keys.d?1:0)-(keys.a?1:0),dy=(keys.s?1:0)-(keys.w?1:0);let len=Math.hypot(dx,dy)||1;let speed=keys.shift?250:player.speed;player.pos.x=clamp(player.pos.x+dx/len*speed*dt,18,W-18);player.pos.y=clamp(player.pos.y+dy/len*speed*dt,18,H-18);
let adx=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),ady=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);if(adx||ady){let l=Math.hypot(adx,ady);aim={x:adx/l,y:ady/l}}if(keys[' '])shoot();
if(elapsed>dayLength&&!nightStarted){nightStarted=true;ui.phase.textContent='NOITE // ELES ESTÃO VINDO'}
if(spawnTimer>(nightStarted?1.05:4.2)){spawnTimer=0;if(nightStarted||Math.random()<.5)spawnEnemy()}
if(pickupTimer>9){pickupTimer=0;spawnPickup()}
for(const e of enemies){let vx=player.pos.x-e.pos.x,vy=player.pos.y-e.pos.y,l=Math.hypot(vx,vy)||1;e.pos.x+=vx/l*e.speed*dt;e.pos.y+=vy/l*e.speed*dt;if(dist(e,player)<22){health-=12*dt;if(health<=0){health=0;updateHud();endGame();break}}}
for(let i=bullets.length-1;i>=0;i--){let b=bullets[i];b.pos.x+=b.vx*dt;b.pos.y+=b.vy*dt;b.life-=dt;let hit=false;for(let j=enemies.length-1;j>=0;j--){let e=enemies[j];if(dist(b,e)<15){e.hp--;hit=true;if(e.hp<=0){e.kill();enemies.splice(j,1);kills++;if(kills%8===0)ammo+=8}break}}if(hit||b.life<=0||b.pos.x<0||b.pos.x>W||b.pos.y<0||b.pos.y>H){b.kill();bullets.splice(i,1)}}
for(let i=pickups.length-1;i>=0;i--){let p=pickups[i];if(dist(p,player)<27&&keys.e){if(p.type==='ammo')ammo+=12;else health=Math.min(100,health+28);supplies++;p.kill();pickups.splice(i,1);keys.e=false}}
if(nightStarted&&elapsed>dayLength+55){endGame(true)}updateHud()});
engine.input.keyboard.on('keydown',e=>{let k=e.key.toLowerCase();keys[k===' '?' ':k]=true;if(k==='p'&&running&&!gameOver)paused=!paused;if(k==='e')keys.e=true});
engine.input.keyboard.on('keyup',e=>{let k=e.key.toLowerCase();keys[k===' '?' ':k]=false});
engine.input.pointer.on('move',e=>{if(!player)return;let p=e.worldPos,dx=p.x-player.pos.x,dy=p.y-player.pos.y,l=Math.hypot(dx,dy)||1;aim={x:dx/l,y:dy/l}});
engine.input.pointer.on('down',()=>{if(running&&!paused)shoot()});
const startBtn=document.getElementById('start');startBtn.addEventListener('click',()=>{reset();running=true;document.getElementById('start-screen').classList.add('hidden')});
document.getElementById('restart').addEventListener('click',()=>{reset();running=true;document.getElementById('end-screen').classList.add('hidden')});
reset();engine.start();