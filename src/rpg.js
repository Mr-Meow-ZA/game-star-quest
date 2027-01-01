
// The Moonbell
const paint={o:'#231631',b:'#66354c',r:'#ba4e45',h:'#f49967',w:'#fff4df',y:'#ffdf69',g:'#f59d22',p:'#ff789e',d:'#9c235b',a:'#85ecfd',t:'#37afad',v:'#8251b6',l:'#dfbbff',s:'#ffc593',i:'#403069',k:'#342440',m:'#c06944'};
const coin=sprite(['...oooo...','..oyywyo..','.oygwwygo.','oygywygygo','oygyyygygo','oygyyygygo','oygyyygygo','.ogyyygo..','..oggggo..','...oooo...'],paint);
const potion=sprite(['...ooooo...','...ommmo...','..owwwww o..'.replace(' ',''),'...oa.ao...','..oa...ao..','.ow...pppo.','owwwpppppdo','owpppppppdo','owppppppddo','oapppppdddo','.odddddddo.','..ooooooo..'],paint);
const cat=sprite([
'.oo.........oo.',
'.oho.......oho.',
'.ohhooooooohho.',
'.ohhhhhhmmhhho.',
'ohhhhmhmhmhhhho',
'ohhhhhhhhhhhhho',
'ohhoohhhhhoohho',
'ohhoohwwwhoohho',
'ohppwwopowwppho',
'.ohwwwbbbwwwho.',
'..oohhwwwhhoo..',
'..ohhwwwwwhho..',
'..omhhwwwhhmo..',
'..owwhooohwwo..',
'..oooo...oooo..'],paint);
const owl=sprite([
'oo.............oo',
'ohhoo.......oohho',
'omhhaoooooooahhmo',
'.omhhyyaaayyhhmo.',
'.obmhhhhhhhhhmbo.',
'ohwwwwwhhhwwwwwho',
'owwooowwhww ooowwo'.replace(' ',''),
'owowookwwwkow oowo'.replace(' ',''),
'owoooowwywwoooowo',
'ohwooowyg ywooowho'.replace(' ',''),
'obhhwwwbg bwwwhhbo'.replace(' ',''),
'ombhhhhhhhhh hhbmo'.replace(' ',''),
'ombtttttatttttbmo',
'ombbaaaayaa aabbmo'.replace(' ',''),
'omhbohwwgwwhob hmo'.replace(' ',''),
'ohhobwwhwhwwbohho',
'.oobhhwwwwwhhboo.',
'...oobhhhhhboo...',
'....oyyooo yyo....'.replace(' ',''),
'....ooo...ooo....'],paint);
const witch=sprite([
'..........oooo.......',
'.........olvvvoo.....',
'........olvvvivo.....',
'.......olvvviio......',
'.......ovvvviiio.....',
'......olvvviiiio.....',
'......oygggygggo.....',
'...ooogggyywyyggooo..',
'.oollvvvvvygyvvvi ioo.'.replace(' ',''),
'ovvvviiiiiiiiiiiiiiio',
'.oooobbwwwwwbbb ooooo.'.replace(' ',''),
'...olllllllwwlll o....'.replace(' ',''),
'...ollwwwwwwwwllo....',
'..olvwwsswswwllvlo...',
'..olvwsssssswslllo...',
'..ollsoossssoosllo...',
'..ovlsoossssooslvo...',
'..ovlsp sssssspslvo...'.replace(' ',''),
'..ollossssssssollo...',
'.olllvooosssoovlllo..',
'.olllovvyygyvv olllo..'.replace(' ',''),
'ovvloavvvyyvvvao lvvo.'.replace(' ',''),
'ovvoavvvvwwvvvvaoivo.',
'ovoasovvvwwvvvosaovo.',
'.oosoovvowwovvoosoo..',
'..ioovvvowwovvvooi...',
'...ovvviowwoivvvo....',
'..olvviiowwoiivvlo...',
'..oyyyyyyyyyyyyyyo...',
'...oooiiooo iioooo....'.replace(' ',''),
'.....oooo.oooo.......'],paint);
const flower=sprite(['....ww....','...waaw...','.wwaa aaww.'.replace(' ',''),'.waayy aaw.'.replace(' ',''),'..wat tt w..'.replaceAll(' ',''),'..awttwa..','....t.....','..at t..aa.'.replace(' ',''),'...ttatt..','....tt....','....t.....'],paint);
const crown=sprite(['.y....w....y.','.yg..yyy..gy.','.yggyypyyggy.','.yygypwpygyy.','.ggyyyyyyygg.','.ywygggggywy.','.ooooooooooo.'],paint);
stamp($('cash'),coin);stamp($('bottle'),potion);
const portrait=$('portrait').getContext('2d');portrait.drawImage(jacket,11,24);portrait.drawImage(pony,0,10);portrait.drawImage(face,6,4);portrait.drawImage(bow,2,3);
function weapon(p,t){
 const sl=p.slash>0,f=1-p.slash/.23;
 c.save();c.translate(9,-11);c.rotate(sl?-.9+f*3.55:1.02+.06*sin(t*4));
 rect(c,-2,-23,5,20,paint.o);rect(c,-1,-23,3,20,gear.blade[G.blade].color);rect(c,-1,-22,1,17,gear.blade[G.blade].edge);
 rect(c,0,-25,1,3,'#fff');rect(c,-5,-5,11,3,paint.o);rect(c,-4,-5,9,2,paint.y);rect(c,-1,-5,3,3,paint.p);rect(c,-1,0,3,3,paint.g);c.restore();
 if(p.cast>.38&&canCast()){rect(c,11,-24,2,11,gear.wand[G.wand].color);glint(12,-25,4,gear.wand[G.wand].edge)}
 if(sl){
 for(let i=0;i<28;i++){
 let a=-1.72+f*3.08-i*.045,rad=34+sin(i*.11)*6;
 rect(c,cos(a)*rad+4,sin(a)*rad-13,3,3,i<10?'#fff8c9':i<19?'#ffcf53':'#fa7da9')
 }
 }
}
let G,hero,platforms,foes,things,bolts,dust=[],messages=[],width,cam,zone,mode='play',jumpBuffer=0,clock=0,shake=0,muted=false,audio,notice=0,age=0,catX,catY,lastUI='',lastHint='',saveOK=true,pressed=new Set(),interact=null,menuActions=[],closeMenu,menuKey;
const held=action=>[...pressed].some(k=>k.startsWith(action)),key='minette.moonbell.v1',areas=['Moonbell Village','Foxfire Woods','Crystal Hollow','Starlit Pass','Crown Keep','Moonlight Arena'];
const maxHP=()=>10+2*(G.lv-1)+gear.armor[G.armor].bonus+2*G.stats.vigor+(G.herbal?3:0),power=()=>gear.blade[G.blade].bonus+floor(G.lv/2)+G.stats.might,spell=()=>canCast()?gear.wand[G.wand].bonus+floor(G.lv/2)+G.stats.focus:0,need=()=>26+G.lv*12;
function fresh(){return {lv:1,xp:0,hp:10,mp:100,gold:16,pots:3,blade:0,armor:0,wand:-1,gearOwned:{blade:[0],armor:[0],wand:[]},stats:{might:0,focus:0,vigor:0},points:0,zone:0,unlocked:1,talk:false,herbal:false,pet:false,done:{},cp:[0,0,0,0,0],won:false,kills:0}}
function save(){
 try{localStorage.setItem(key,JSON.stringify(zone===5?{...G,zone:0,hp:maxHP(),mp:100}:G))}catch{saveOK=false}
}
function init(){
 try{G=JSON.parse(localStorage.getItem(key))}catch{}
 if(!G||!G.done)G=fresh();
 migrateGear();if(G.hp<1)G.hp=maxHP();
 loadArea(G.zone);updateControls();updateSound();save()
}
const count=(type,z='')=>Object.keys(G.done).filter(k=>k.startsWith(type+z+':')).length;
const starCount=()=>[1,2,3].reduce((n,z)=>n+count('star',z),0);
const kittens=()=>count('cat'),plants=()=>count('bloom');
const wonGate=()=>G.done['guard:'+zone]&&count('star',zone)>=3;
function tell(str,time=2.3){notice=time;$('notice').textContent=str;$('notice').hidden=false}
function xp(n){
 if(G.lv>=12)return;
 G.xp+=n;
 while(G.lv<12&&G.xp>=need()){
 G.xp-=need();G.lv++;G.points++;G.hp=maxHP();G.mp=100;burst(hero.x,hero.y-20,28,gold);sfx('win');tell('Level '+G.lv+' · '+(talentsAt[G.lv]||'Stat point available in Character'),4)
 }
}
function float(x,y,text,color='#fff8d2'){messages.push({x,y,text,color,life:.83})}
function objective(){
 if(!zone){
 if(G.won)return starCount()===15?'Moonlight arena unlocked in Journal':'Find the remaining stars • '+starCount()+'/15';
 return !G.talk?'Meet Pip, keeper of the Moonbell':'Travel to '+areas[G.unlocked]+' via Journal'
 }
 if(zone===5)return 'Endless arena  •  Wave '+wave+'  •  Best '+(G.best||0);
 if(zone===4)return G.won?'The Moonbell rings again!':'Defeat the Slime King';
 if(!canCast())return 'Find a star to awaken your Foxfire Wand';
 if(count('star',zone)<3)return 'Gather stars  '+count('star',zone)+'/3'+(G.done['guard:'+zone]?'  •  Guardian defeated':'  •  Defeat the guardian');
 return !wonGate()?'Defeat the guardian at the far right':'Enter the gate to '+areas[zone+1]
}
function hud(){
 const o=objective(),val=[o,G.hp,G.lv,G.xp,G.gold,G.pots,starCount(),zone].join('/');
 if(val!==lastUI){
 lastUI=val;$('level').textContent='LV '+G.lv;$('hp').textContent=G.hp+' / '+maxHP()+' HP';
 $('health').style.width=100*G.hp/maxHP()+'%';$('xp').style.width=(G.lv>=12?100:100*G.xp/need())+'%';
 $('gold').textContent=G.gold;$('pots').textContent=G.pots;$('starnum').textContent=starCount()+'/15';$('place').textContent=areas[zone];$('objective').textContent=o
 }
 $('mana').style.width=canCast()?floor(G.mp)+'%':'0%';
 $('magic').classList.toggle('locked-action',!canCast());$('dash').classList.toggle('locked-action',!canDash());
 let boss=foes.find(e=>e.big&&e.hp>0&&(e.boss||abs(hero.x-e.x)<340));
 $('bossbar').hidden=!boss;
 if(boss){$('life').style.width=boss.hp*100/boss.max+'%';$('bossname').textContent=['','Bramble · Guardian','Opal · Guardian','Nova · Guardian','The Slime King','Arena King'][zone]}
}
function islandAt(x,y,w,dx=0,dy=0,rate=1){
 const ground=y>=204;
 let obj={x,y,w,dx,dy,x0:x,y0:y,rate,ground,art:island(w,ground?64:16,373+zone*51+x,[0,2,1,3,4,1][zone])};platforms.push(obj);return obj
}
function item(type,x,y,id,p=null){
 const k=type+(type==='star'?zone:'')+':'+id;
 if(!G.done[k]||['chest','save'].includes(type))things.push({type,x,y,k,p,ty:y,tx:x,phase:seed()*6,top:y})
}
function monster(type,x,y,range,i,fly=false){
 const big=type==='guard'||type==='king',boss=type==='king',k=big?'guard:'+zone:'foe:'+zone+'-'+i;
 if(zone!==5&&(G.done[k]||boss&&G.won))return;
 let hp=boss?420:big?16+zone*34:3+zone*5+(type==='mage'?2:0);
 foes.push({x,y,home:x,base:y,flying:fly,hp,max:hp,big,type,boss,k,range,phase:seed()*4,cd:boss?1.7:1+seed()*1.2,flash:0,vy:0,vx:0,hit:0,cycle:0,stun:0})
}
const designs=[
 [[112,164,82],[250,109,88],[398,159,94],[511,99,70]],
 [[96,151,91],[239,177,85],[348,103,76],[485,151,98]],
 [[91,175,72],[199,104,78],[334,158,96],[480,91,70]],
 [[94,123,78],[227,168,82],[374,106,77],[500,154,79]],
 [[88,162,93],[196,98,80],[342,119,80],[477,175,90]],
 [[93,165,65],[219,120,73],[354,162,81],[480,98,76]]
];
function loadArea(z){
 hazards=[];zone=G.zone=z;mode='play';age=0;cam=0;shake=0;dust=[];messages=[];bolts=[];platforms=[];things=[];foes=[];lastHint='-';lastUI='';notice=0;$('notice').hidden=true;clearInputs();
 width=z===0||z>=4?480:2350;
 let ground=islandAt(0,z===0?204:222,width);
 if(z===0){
 item('shop',87,204,0);item('pip',268,204,0);item('milo',380,204,0);item('trail',457,204,0)
 }else if(z>=4){
 islandAt(62,151,78);islandAt(345,151,78);if(z===4)monster('king',356,222,125,0);
 if(z===4)item('return',23,222,0)
 }else{
 item('return',26,222,0);
 for(let j=0;j<3;j++){
 let start=620*j,pattern=designs[[[0,1,2],[3,5,4],[4,2,3]][z-1][j]];
 let islands=pattern.map(([x,y,w],i)=>islandAt(start+x,y,w,z>=2&&i===1?24:0,z===3&&i===2?30:0,1.2+j*.23));
 const on=(type,n,id,dy=22)=>{let p=islands[n];item(type,p.x+p.w/2,p.y-dy,id,p)};
 on('star',z===1&&j===0?0:(j+z)%3,j);
 if(j!==1)on('star',3,j+3);
 on(['bloom','cat','chest'][j],((j+z)%3+1)%3,z,j===2?0:12);
 if(j===1)on('chest',3,z+3,0);
 for(let i=0;i<3;i++){
 let x=start+[(z===1&&j===0?224:166),339,520][i];
 monster((j+i+z)%3===0?'mage':'slime',x,222,48,j*4+i)
 }
 monster('fly',start+360,134,75,j*4+3,true);
 for(let i=0;i<5;i++)item('coin',start+201+i*19,202-23*sin(i/4*PI),z+'-'+j+'-'+i);
 item('save',start+606,222,j+3*z)
 }
 monster('guard',2090,222,106,20,z===2);islandAt(1915,151,77);islandAt(2155,151,77);item('gate',2301,222,0)
 }
 let x=z===0?211:z>=4?69:G.cp[z]||66;
 hero={x,y:ground.y,on:ground,dir:1,grace:.1,extra:true,vx:0,vy:0,walk:0,inv:0,dashTime:0,dashCooldown:0,guard:0,slash:0,attack:0,cast:0,combo:0,petCD:0};
 catX=x-22;catY=hero.y-10;cam=clamp(x-175,0,width-480);
 $('veil').hidden=true;app.classList.remove('modal');hud();hints();save()
}


function potionUse(){
 if(zone===5)return tell('Potions disabled in the arena');
 if(G.hp>=maxHP())return tell('Health is already full');
 if(!G.pots)return tell('Mira sells potions in the village');
 G.hp=min(maxHP(),G.hp+8);G.pots--;burst(hero.x,hero.y-18,16,['#ff81a8','#fff']);sfx('star');tell('Potion used  •  '+G.hp+' HP');save();hud()
}
function damage(n,x,fall=false){
 const p=hero;if((p.inv>0||p.dashTime>0)&&!fall)return;
 if(path(2)&&!p.guard){p.inv=.55;p.guard=5;burst(p.x,p.y-20,19,spark);float(p.x,p.y-31,'BLOCK',paint.a);return}
 p.inv=.92;G.hp=max(0,G.hp-n);shake=.17;
 burst(p.x,p.y-16,13,['#ff516a','#ff91c6']);float(p.x,p.y-35,'−'+n,'#ff99a2');sfx(G.hp?'hit':'lose');
 p.vy=-167;p.vx=p.x<x?-145:145;p.on=null;p.extra=true;
 if(!G.hp){
 if(zone===5)return arenaEnd();
 dialog('Knocked out','Pip found you!','You keep all your loot and XP. Rest up and try another approach.',[['Retry at checkpoint',()=>{G.hp=maxHP();G.mp=100;loadArea(zone)}],['Return to village',home]],home)
 }else{if(fall){p.x=G.cp[zone]||60;p.y=190}save()}
}
function strike(e,n){
 if(e.hp<=0)return;
 e.hp=max(0,e.hp-n);e.flash=.13;e.stun=e.big?.04:.28;burst(e.x,e.y-15,9,spark,51);float(e.x,e.y-(e.big?52:30),n,'#fff8ac');
 if(!e.hp){
 burst(e.x,e.y-14,24,gold);sfx(e.big?'win':'bounce');
 if(zone===5){if(e.boss)bolts=[];return}
 const drop=e.big?30:4+zone,exp=e.big?42:9+zone;
 G.gold+=drop;G.kills++;G.done[e.k]=true;G.mp=min(100,G.mp+11);
 if(e.big){hazards=[];shake=.23;bolts=[];G.hp=maxHP();G.pots+=1;tell('Guardian defeated!  +30 gold  •  +1 potion')}
 else float(e.x,e.y-15,'+'+drop+' G  +'+exp+' XP','#ffe487');
 xp(exp);
 if(e.boss){G.won=true;save();victory();return}
 save()
 }
}
function shot(x,y,target,speed,n,friend,kind='orb',offset=0){
 const ang=Math.atan2(target.y-(target.big?26:15)-y,target.x-x)+offset;
 bolts.push({x,y,vx:speed*cos(ang),vy:speed*sin(ang),friend,n,kind,life:friend?1.4:3})
}
function nearest(x,y,r){
 let best=null,dist=r;
 for(let e of foes)if(e.hp>0){let d=Math.hypot(e.x-x,e.y-18-y);if(d<dist){best=e;dist=d}}
 return best
}
function attack(){
 let p=hero;if(p.attack>0)return;
 p.combo=(p.combo%3)+1;p.attack=.36;p.slash=.23;sfx('slash');
 let e0=nearest(p.x,p.y-15,52);if(e0&&!held('left')&&!held('right'))p.dir=e0.x>=p.x?1:-1;
 if(p.combo===3&&path(0))shot(p.x,p.y-16,{x:p.x+p.dir*80,y:p.y-1},222,power(),true,'wave');
 for(let e of foes)if(e.hp>0&&abs(p.x-e.x)<(e.big?66:52)&&(e.x-p.x)*p.dir> -17&&abs(p.y-16-(e.y-(e.big?25:11)))<(e.big?50:36)){
 strike(e,power()+(p.combo===3?2:0));G.mp=min(100,G.mp+5)
 }
}
function cast(manual=false){
 if(!canCast()){if(manual&&notice<=0)tell('Find your first star to awaken the Foxfire Wand');return}
 const p=hero;if(p.cast>0)return;
 if(G.mp<(path(1)?14:20)){p.cast=.25;if(manual&&notice<=0)tell('Mana recharging',.6);return}
 let near=nearest(p.x,p.y-16,271);p.cast=.55;G.mp-=path(1)?14:20;
 if(near)p.dir=near.x>=p.x?1:-1;
 sfx('spell');shot(p.x,p.y-16,near||{x:p.x+p.dir*100,y:p.y-1},302,spell(),true)
}
function battle(dt){
 const p=hero;
 for(let k of ['slash','attack','cast','petCD','guard'])p[k]=max(0,p[k]-dt);
 if(held('hit'))attack();
 if(mode==='play'&&held('magic'))cast();
 if(mode!=='play')return;
 G.mp=min(100,G.mp+dt*(path(1)?12:7.5));
 catX+=((p.x-p.dir*24)-catX)*dt*6;catY+=(p.y-12+sin(clock*5)*4-catY)*dt*8;
 if(G.pet&&!p.petCD){let e=nearest(catX,catY,158);if(e){shot(catX,catY,e,221,3,true,'pet');p.petCD=1.8}}
 for(let e of foes)if(e.hp>0){
 let dx=p.x-e.x,dist=abs(dx);
 if(!e.boss&&dist>375&&zone!==5)continue;
 e.flash=max(0,e.flash-dt);e.stun=max(0,e.stun-dt);
 if(!e.stun)e.phase+=dt;
 if(e.flying){
 e.x=e.home+sin(e.phase*1.8)*e.range;e.y=e.base+(e.big?-27:0)+sin(e.phase*3)*18
 }else if(e.big){
 if(e.vy||e.y<e.base){
 e.vy+=485*dt;e.y+=e.vy*dt;e.x=clamp(e.x+e.vx*dt,e.boss?36:e.home-167,e.boss?444:e.home+127);
 if(e.y>=e.base){
 e.y=e.base;e.vy=0;shake=.14;burst(e.x,e.y,13,gold);
 for(let dir of [-1,1])bolts.push({x:e.x,y:e.y-7,vx:dir*106,vy:0,life:2.3,friend:false,n:2,kind:'wave'})
 }
 }
 }else if(!e.stun){
 const pursuit=dist<95&&abs(e.y-p.y)<44&&e.type!=='mage'&&(p.x>87||zone===5);
 if(pursuit)e.x=clamp(e.x+Math.sign(dx)*dt*(36+zone*7),e.home-86,e.home+86);
 else e.x+=clamp(e.home+sin(e.phase*1.3)*e.range-e.x,-40*dt,40*dt)
 }
 if((e.big||e.type==='mage')&&dist<(e.boss?480:e.big?242:184)){
 e.cd-=dt;
 if(e.cd<0&&!e.stun){
 e.cycle++;
 const rage=e.boss&&e.hp<e.max*.5;
 e.cd=e.boss?(rage?1.15:1.58):e.big?2:2.6;
 if(e.boss||e.big&&zone===3)rain(p.x,e.boss?(rage?3:2):1);
 if(e.big&&!e.flying&&e.cycle%2===0){e.vy=-266;e.vx=clamp(dx*.94,-220,220)}
 else{
 let spread=e.boss?(rage?3:2):e.big?1:0;
 for(let j=-spread;j<=spread;j++)shot(e.x,e.y-(e.big?31:13),p,e.boss?133:94,e.boss?4:e.big?3:2,false,'orb',j*.27)
 }
 }
 }
 const h=e.boss?55:e.big?36:18;
 if(abs(e.x-p.x)<(e.boss?36:e.big?26:16)&&p.y>e.y-h&&p.y-31<e.y){
 if(p.vy>0&&!p.on&&p.y<=e.y-h+11){strike(e,power()+1);p.vy=-260;p.extra=true;sfx('bounce')}
 else if(!e.stun)damage(e.boss?5:e.big?3:zone>=3?2:1,e.x)
 }
 if(mode!=='play')return
 }
 for(let b of bolts){
 b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
 if(b.friend){
 for(let e of foes)if(e.hp>0&&abs(e.x-b.x)<(e.big?29:17)&&abs(e.y-(e.big?21:11)-b.y)<(e.big?26:16)){
 b.life=0;strike(e,b.n);break
 }
 }else if(abs(b.x-p.x)<12&&abs(b.y-p.y+16)<19){damage(b.n,b.x);b.life=0}
 if(mode!=='play')return
 }
 bolts=bolts.filter(b=>b.life>0)
}
function collect(s){
 const t=s.type;G.done[s.k]=true;sfx(t==='coin'?'coin':'star');burst(s.x,s.y,t==='coin'?6:16,gold);
 if(t==='star'){
 G.gold+=6;
 const first=!canCast();
 if(first){awardGear('wand',0);G.mp=100}
 tell('Star found  ·  '+count('star',zone)+'/5 in '+areas[zone]);
 xp(first?38:14);
 if(first)tell('Foxfire Wand awakened · '+displayKeys('magic')+' casts Starbolt'+(canDouble()?' · Double jump ready':''),5);
 if(starCount()===15&&awardGear('blade',3))tell('All 15 stars!  ·  Sunblade acquired',4)
 }else if(t==='cat'){tell('Kitten rescued  •  '+kittens()+'/3'+(kittens()===3?'  •  Visit Milo!':''));xp(12)}
 else if(t==='bloom'){tell('Moonflower  •  '+plants()+'/3'+(plants()===3?'  •  Visit Mira!':''));xp(12)}
 else if(t==='chest'){G.gold+=19;G.pots++;tell('Treasure!  +19 gold  •  +1 potion');xp(8);
 if(s.k==='chest:4'&&awardGear('blade',1))tell('Ironleaf Blade found and equipped!',4);
 if(s.k==='chest:2'&&awardGear('armor',1))tell('Trail Vest found and equipped!',4);
 if(s.k==='chest:3'&&awardGear('wand',1))tell('Opal Wand found and equipped!',4)
 }
 else if(t==='coin'){G.gold++;float(s.x,s.y-5,'+1','#ffdb60')}
 else if(t==='save'){G.cp[zone]=s.x;G.hp=maxHP();G.mp=100;tell('Checkpoint  •  Health and mana restored')}
 save()
}
function tick(dt){
 if(mode!=='play')return;
 clock+=dt;age+=dt;shake=max(0,shake-dt);
 if(notice>0){notice-=dt;if(notice<=0)$('notice').hidden=true}
 for(let d of dust){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=235*dt;d.life-=dt}dust=dust.filter(d=>d.life>0);
 for(let d of messages){d.life-=dt;d.y-=30*dt}messages=messages.filter(d=>d.life>0);
 let p=hero;p.inv=max(0,p.inv-dt);p.dashTime=max(0,p.dashTime-dt);p.dashCooldown=max(0,p.dashCooldown-dt);
 for(let a of platforms){
 a.prev=a.y;const old=a.x;a.x=a.x0+sin(age*a.rate)*a.dx;a.y=a.y0+sin(age*a.rate)*a.dy;
 if(p.on===a){p.x+=a.x-old;p.y=a.y}
 }
 /*movement*/
 cam+=(clamp(p.x-207,0,width-480)-cam)*min(1,dt*8);
 for(let s of things){
 if(s.p){s.x=s.tx+s.p.x-s.p.x0;s.y=s.ty+s.p.y-s.p.y0;s.top=s.y}
 if(!G.done[s.k]&&abs(s.x-p.x)<18&&((s.type==='save'&&p.y>153)||(['cat','bloom','star','coin'].includes(s.type)&&abs(s.y-p.y+15)<26)))collect(s)
 }
 battle(dt);if(mode==='play')storms(dt);hud()
}


const scenery=sheet(520,270),sc=scenery.getContext('2d');
let backdrop=-1;
function background(){
 let img=zone===0?$('town'):zone===1||zone===2?$('wild'):$('valley');
 if(backdrop!==zone&&img.naturalWidth){
 const h=img.naturalHeight/(img===$('wild')?2:1);
 sc.filter=zone===3?'hue-rotate(34deg)':zone===4?'hue-rotate(92deg) brightness(.76)':'none';
 sc.drawImage(img,0,zone===2?h:0,img.naturalWidth,h,0,0,520,270);backdrop=zone
 }
 if(zone===0||zone>=4)c.drawImage(scenery,0,0,480,270);
 else c.drawImage(scenery,-round(cam*.021),0);
 if(zone)rect(c,0,0,480,270,'#09052a21')
}
function block(x,y,w,h,col){rect(c,x,y,w,h,col)}
function blit(s,x,y,w=s.width,h=s.height){c.drawImage(s,round(x-w/2),round(y-h),round(w),round(h))}
function chest(x,y,open){
 block(x-13,y-15,26,15,paint.o);block(x-11,y-13,22,11,paint.b);block(x-10,y-12,20,5,paint.m);
 block(x-12,y-8,24,2,paint.y);
 for(let d of [-10,8])block(x+d,y-13,2,11,paint.g);
 if(open){block(x-11,y-15,22,9,paint.k);block(x-12,y-18,24,2,paint.g)}
 else{block(x-11,y-15,22,2,paint.h);block(x-3,y-10,6,6,paint.y);block(x-1,y-8,2,3,paint.o)}
}
function object(s,t){
 const x=round(s.x),y=round(s.y),bob=round(2*sin(t*3+s.phase)),yes=G.done[s.k];
 if(x<cam-45||x>cam+535)return;
 if(yes&&s.type!=='save'&&s.type!=='chest')return;
 switch(s.type){
 case 'star':treasure(s,t);break;
 case 'coin':blit(coin,x,y+bob,round(5+abs(sin(t*3+x))*5),10);break;
 case 'shop':blit(witch,x,y,27,41+round(sin(t*3)));break;
 case 'pip':blit(owl,x,y-6+bob,29,33);break;
 case 'cat':case 'milo':
 const w=s.type==='cat'?20:28;
 block(x+w/2-2,y-7,6,4,paint.o);block(x+w/2+1,y-11+bob,5,7,paint.m);
 blit(cat,x,y,w,w+round(sin(t*3)));if(s.type==='cat')glint(x,y-w-7+bob,3,paint.y);break;
 case 'bloom':blit(flower,x,y+bob,18,20);glint(x+6,y-20+bob,2,paint.w);break;
 case 'chest':chest(x,y,yes);if(!yes)glint(x-7,y-18+bob,2,paint.y);break;
 case 'save':
 block(x-7,y-5,14,5,paint.k);block(x-3,y-30,6,26,paint.i);block(x-5,y-26,10,3,paint.l);
 for(let j=-8;j<=8;j++){let r=6-floor(abs(j)*.7);block(x-r,y-36+j+bob,r*2,1,yes?paint.a:paint.l);block(x-r,y-36+j+bob,r,1,yes?paint.t:paint.v)}
 glint(x+2,y-39+bob,2,paint.w);break;
 case 'gate':
 let ok=wonGate();for(let i=0;i<4;i++){
 c.strokeStyle=ok?['#2e1848','#aa64eb','#80ecff','#fffbca'][i]:['#1f132e','#663c63','#ad71a2','#e583b7'][i];
 c.lineWidth=2;c.beginPath();c.ellipse(x,y-29,22-i*2,32-i*2,0,0,PI*2);c.stroke()
 }
 glint(x,y-28+bob,7,ok?paint.y:paint.p);break;
 case 'return':case 'trail':
 let dir=s.type==='trail'?1:-1;
 block(x-2,y-29,5,29,paint.b);block(x-14,y-36,28,16,paint.o);block(x-13,y-35,26,14,paint.m);block(x-12,y-34,24,1,paint.h);block(x-8,y-29,17,3,paint.y);
 for(let i=0;i<5;i++)block(x+(7-i)*dir,y-28-i,2,2*i+1,paint.y);break
 }
}
const amethyst=sprite(slimeRows,{o:'#221335',l:'#ffdafa',y:'#c38aff',g:'#9054e4',t:'#5539a4',w:'#fff',p:'#ff7391'});
const azure=sprite(slimeRows,{o:'#221335',l:'#e1ffff',y:'#6be4ff',g:'#52acd9',t:'#434da4',w:'#fff',p:'#ff84a3'});
function enemy(e,t){
 let x=round(e.x),y=round(e.y),w=e.boss?73:e.big?46:25,h=round(w*.8+sin(t*4+e.phase)*1.4);
 const casting=(e.type==='mage'||e.big)&&e.cd<.55;
 if(casting){c.drawImage(glow,x-23,y-h-27);glint(x,y-h-8,3+round(2*sin(t*15)),paint.y)}
 if(e.flying&&!e.big){drawSlime(e,t)}
 else{
 if(e.flash>0)c.filter='brightness(2.1)';
 blit(e.boss?amethyst:e.big?[lime,berry,azure,amethyst][zone]:e.type==='mage'?amethyst:zone===2?azure:lime,x,y,w,h);
 if(e.big)blit(crown,x,y-h+4,e.boss?52:30,e.boss?26:17);
 if(e.type==='mage'){block(x-13,y-h+3,26,3,paint.o);for(let j=0;j<8;j++)block(x-8+j,y-h+2-j,17-2*j,1,paint.i);block(x-7,y-h+1,15,2,paint.y);glint(x+1,y-h-6,2,paint.p)}
 c.filter='none'
 }
 if(!e.big&&e.hp<e.max){block(x-12,y-h-7,24,4,paint.o);block(x-11,y-h-6,round(22*e.hp/e.max),2,'#ff6287')}
}
function draw(){
 c.imageSmoothingEnabled=false;c.clearRect(0,0,480,270);const t=clock;
 background();
 c.save();
 if(shake>0)c.translate(round(sin(t*127)*shake*10),round(sin(t*163)*shake*8));
 for(let i=0;i<33;i++){
 const x=(i*74+sin(i+t)*9+t*5)%490,y=(23*i+7*t)%232;
 if(i%3===0)glint(x,y,sin(t*2+i)*1.65,paint.w);
 else{block(x,y,2,1,zone===2?paint.a:'#ff9fd2');block(x+1,y-1,1,1,paint.w)}
 }
 c.translate(-round(cam),0);
 for(let a of platforms)if(a.x+a.w>=cam-4&&a.x<=cam+484)c.drawImage(a.art,round(a.x)-4,round(a.y)-15);
 for(let s of things)object(s,t);lightning();
 for(let e of foes)if(e.hp>0&&abs(e.x-240-cam)<300)enemy(e,t);
 if(G.pet)blit(cat,catX,catY,16,16);
 if(path(2)&&!hero.guard){c.strokeStyle='#90efff';c.lineWidth=1;c.beginPath();c.arc(round(hero.x),round(hero.y)-19,24,0,PI*2);c.stroke()}
 minette(hero,t);
 if(!zone&&!G.talk){let x=round(hero.x),y=round(hero.y-52+sin(t*4)*2);for(let i=0;i<5;i++)block(x-5+i,y+i,11-2*i,2,i?'#ff73b3':'#fff')}
 for(let b of bolts){
 let color=b.friend?b.kind==='pet'?paint.y:paint.a:'#ff4593';
 for(let i=3;i>=0;i--){c.globalAlpha=1-.21*i;block(b.x-4-i*b.vx*.024,b.y-4-i*b.vy*.024,8-i,8-i,color)}
 glint(b.x,b.y,3,'#fff')
 }
 for(let d of dust){
 c.globalAlpha=clamp(d.life*4,0,1);if(d.size===2)glint(d.x,d.y,2,d.col);else block(d.x,d.y,2,2,d.col)
 }
 c.font='700 10px Logo';c.textAlign='center';c.lineWidth=2;
 for(let d of messages){
 c.globalAlpha=min(1,d.life*4);c.strokeStyle=paint.o;c.strokeText(d.text,round(d.x),round(d.y));c.fillStyle=d.color;c.fillText(d.text,round(d.x),round(d.y))
 }
 c.restore();hints()
}
function hints(){
 let dist=Infinity,items=[],labels='';
 interact=null;
 for(let s of things){
 const name={pip:'Pip',shop:'Mira',milo:'Milo',trail:'Woods',return:'Village',gate:'Gate',chest:'Chest'}[s.type];
 if(!name||G.done[s.k]||abs(s.x-240-cam)>260)continue;
 let d=Math.hypot(s.x-hero.x,s.y-hero.y);
 if(d<dist&&d<(s.type==='return'?33:zone?47:61)){dist=d;interact=s}
 items.push([s,name])
 }
 for(let [s,name] of items){
 let active=interact===s;
 if(!active&&s.type==='milo'&&interact?.type==='trail')continue;
 if(!active&&(s.type==='chest'||s.type==='return'&&s.x-cam<0))continue;
 const action={pip:'Talk to Pip',shop:'Mira’s shop',milo:'Talk to Milo',trail:'Enter woods',return:'Village',gate:wonGate()?'Travel':'Locked',chest:'Open chest'}[s.type];
 const xx=clamp(round(s.x-cam),active?42:20,active?438:460),yy=round(s.y-({pip:50,shop:47,milo:36,trail:40,return:41,chest:23,gate:68}[s.type]));
 const quest=s.type==='pip'&&!G.talk||s.type==='milo'&&!G.pet&&kittens()===3||s.type==='shop'&&!G.herbal&&plants()===3;
 labels+='<button data-id="'+s.k+'" style="left:'+xx/4.8+'%;top:'+yy/2.7+'%" class="'+(active?'action':quest?'quest':'')+'">'+(active?'<em>'+displayKeys('use')+'</em>'+action:(quest?'! ':'')+name)+'</button>'
 }
 if(labels!==lastHint){$('labels').innerHTML=labels;lastHint=labels}
}


function clearInputs(){
 pressed.clear();jumpBuffer=0;
 document.querySelectorAll('.held').forEach(el=>el.classList.remove('held'))
}
function resume(){
 clearInputs();mode='play';$('veil').hidden=true;app.classList.remove('modal');hud();save()
}
function dialog(title,top,copy,options,back=resume){
 mode='menu';clearInputs();closeMenu=back;menuKey=title;
 document.querySelector('.card').classList.remove('visual');
 $('veil').hidden=false;app.classList.add('modal');$('title').textContent=title;$('eyebrow').textContent=top;$('copy').innerHTML=copy;$('options').replaceChildren();
 menuActions=[];
 for(let [txt,fn,cls=''] of options){
 let button=document.createElement('button');button.textContent=txt;button.className=cls;button.disabled=!fn;
 if(fn){button.onclick=()=>{unlock();fn()};menuActions.push(button)}
 $('options').append(button)
 }
 document.querySelector('.card').scrollTop=0;
 if(menuActions[0])menuActions[0].focus({preventScroll:true});
 hud();save()
}
const row=(k,v)=>'<div class="item"><span>'+k+'</span><b>'+v+'</b></div>';
function home(){G.hp=maxHP();G.mp=100;loadArea(0);tell('Home  •  Health and mana restored')}
function travel(z){if(z===0)return home();G.talk=true;loadArea(z);tell(areas[z])}
function travelMenu(){
 let opts=areas.slice(0,5).map((a,i)=>[i>G.unlocked?'Locked • '+a:a,i>G.unlocked?null:()=>travel(i),i===G.unlocked?'primary':'']);
 dialog('Waypoints','TRAVEL','Return to the village for a free rest. Travel resumes at the latest crystal you touched in each region.',[...opts,['Back',journal]],journal)
}
function journal(){
 dialog('Adventure journal','LEVEL '+G.lv+'   •   '+(G.lv>=12?'MAX':G.xp+' / '+need()+' XP'),
 '<p><strong>'+objective()+'</strong></p>'+
 row('Stars  ·  Woods / Hollow / Pass',[1,2,3].map(z=>count('star',z)+'/5').join('  ·  '))+
 row(G.pet?'Milo fights by your side':'Milo’s kittens  ·  Rescue one per region',G.pet?'Complete':kittens()+'/3')+
 row(G.herbal?'Mira’s charm  ·  +3 health':'Moonflowers  ·  Bring three to Mira',G.herbal?'Complete':plants()+'/3')+
 row('Treasure chests',count('chest')+'/6')+
 row('Foxfire Wand',canCast()?'Awakened':'Find your first star'),
 [['Resume',resume,'primary'],['Fast travel',travelMenu],['Character',character],['Controls',help],...(G.won?[['Moonlight arena',arena,'wide']]:[])])
}

function guide(){
 G.talk=true;
 dialog('The silent bell','PIP  •  VILLAGE KEEPER',G.won?'“Hear that? First bell of the morning. I thought I’d never get to sleep again!”':
 '“The Slime King swallowed our Moonbell! Take this dormant wand. Your first star will wake it.”<p>“Gather <strong>3 stars</strong> in each land and beat its guardian to open the next gate. Five stars hide in each land. Find all 15 for the <strong>Sunblade</strong>.”</p>',
 [[G.won?'Explore again':'Set out for '+areas[G.unlocked],()=>travel(G.won?1:G.unlocked),'primary wide'],['Stay in town',resume],['Journal',journal]])
}
function milo(){
 if(!G.pet&&kittens()===3){G.pet=true;sfx('win');return dialog('Milo joins you!','MILO  •  QUEST COMPLETE','“Three kittens home, time for a little adventure of my own!”<p><strong>Milo shoots golden sparks at nearby enemies.</strong></p>',[['Let’s go!',resume,'primary']])}
 dialog('Milo','VILLAGE  •  CAT CAPTAIN',G.pet?'“I’ll take the flying ones. You handle the bouncy ones.”':'“Three of my kittens followed the Slime King. Find one in each region, then come back. I’ll join you in battle!”<p><strong>'+kittens()+'/3 kittens rescued</strong></p>',[['Got it',resume,'primary']])
}
function use(){
 hints();if(!interact)return tell('Move closer to someone or something to interact',1.5);
 const s=interact;
 if(s.type==='pip')guide();
 else if(s.type==='shop')shop();
 else if(s.type==='milo')milo();
 else if(s.type==='chest')collect(s);
 else if(s.type==='return')home();
 else if(s.type==='trail'){G.talk=true;travel(1)}
 else if(s.type==='gate'){
 if(!wonGate())return tell('Gate locked  •  '+objective());
 G.unlocked=max(G.unlocked,zone+1);G.hp=maxHP();G.mp=100;
 dialog('Gate restored','REGION CLEAR  •  '+count('star',zone)+'/5 STARS','You can revisit this region from your journal to find anything you missed.<p>Health and mana restored.</p>',[['Enter '+areas[zone+1],()=>travel(zone+1),'primary wide'],['Restock in town',home],['Stay here',resume]])
 }
}
function victory(){
 sfx('win');G.hp=maxHP();G.mp=100;
 dialog('The Moonbell rings!','VICTORY   •   '+starCount()+'/15 STARS',
 'The King hiccups. A tiny gold bell rolls out, rings once, and wakes every cat in the valley.<p><strong>“Finally,” says Pip. “Bedtime.”</strong></p>'+row('Slimes defeated',G.kills)+row('Kittens rescued',kittens()+'/3')+row('Treasure chests',count('chest')+'/6'),
 [['Explore after the ending',home,'primary wide'],['Moonlight arena',arena],['Journal',journal]],home)
}

function pauseGame(){
 dialog('Paused','THE MOONBELL',saveOK?'Progress saves automatically in this browser. You’ll return to your latest checkpoint.':'Browser storage is unavailable. Progress lasts for this session.',[['Resume',resume,'primary'],['Journal',journal],['Controls',help],['New game',confirmReset]])
}
function confirmReset(){
 dialog('Start over?','NEW ADVENTURE','This replaces your saved hero, items and quest progress in this browser.',[['Keep playing',resume,'primary'],['Start over',()=>{G=fresh();loadArea(0)}]],pauseGame)
}
$('labels').onclick=e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(interact&&interact.k===btn.dataset.id)use();else tell('Walk closer to interact')
};
$('pause').onclick=()=>mode==='play'?pauseGame():closeMenu();
$('audio').onclick=audioSettings;$('expand').onclick=expand;
$('drink').onclick=()=>{if(mode==='play')potionUse()};
$('book').onclick=$('task').onclick=()=>mode==='play'?journal():closeMenu();
$('region').onclick=travelMenu;
 $('char').onclick=character;$('player').onclick=character;
$('help').onclick=()=>{if(mode==='play')help()};
function inactive(){soundtrack.pause();clearInputs();if(mode==='play'){save();if(zone)pauseGame()}}
window.addEventListener('blur',inactive);document.addEventListener('visibilitychange',()=>{if(document.hidden)inactive()});
window.addEventListener('pagehide',save);



const paths=[
 ['Duelist','Every third sword strike sends a shockwave forward.'],
 ['Star mage','Spells cost 14 mana and mana regenerates faster.'],
 ['Moon guard','Block the next hit every five seconds.']
];
function talents(){
 const n=G.path??0;
 dialog('Choose a talent','LEVEL '+G.lv+'  •  CHANGE ANYTIME',
 paths.map(([a,b],i)=>row((n===i?'★ ':'')+a,i===0?'Level 2':i===1?'Level 4':'Level 6')+'<p>'+b+'</p>').join(''),
 [...paths.map(([a,b],i)=>[a,G.lv>=2+i*2?()=>{G.path=i;save();talents()}:null,n===i&&G.lv>=2?'primary':'']),['Back',journal]],journal)
}
function path(n){return G.lv>=2+2*n&&(G.path??0)===n}
let hazards=[],wave=0,spawnTimer=0;
function arenaRound(){
 wave++;age=0;bolts=[];foes=[];spawnTimer=0;hazards=[];
 G.hp=min(maxHP(),G.hp+4);G.mp=100;
 tell('Wave '+wave+'  •  '+(wave%3===0?'Royal challenge':'Survive!'));
 let number=wave%3===0?2:min(7,2+wave);
 if(wave%3===0)monster('king',hero.x<240?386:94,222,140,10);
 for(let i=0;i<number;i++){
 let fly=i%3===1,x=hero.x<240?265+i*24:215-i*24;
 monster(fly?'fly':i%3===0?'mage':'slime',x,fly?148:222,36,i,fly);
 let e=foes.at(-1);
 e.max=e.hp=12+wave*4;e.cd=1+i*.4
 }
 for(let e of foes){if(e.boss)e.max=e.hp=120+wave*24;e.cd+=.15}
}
function arena(){
 dialog('Moonlight arena','ENDLESS  •  BEST '+(G.best||0)+' WAVES',
 'How many waves can you clear? A Slime King joins every third wave. Recover 4 HP after each wave.<p>Bring your equipment and talents. Potions are disabled here. Your story save stays safe.</p>',
 [['Fight!',()=>{wave=0;loadArea(5);arenaRound()},'primary'],['Back',journal]],journal)
}
function arenaEnd(){
 G.best=max(G.best||0,wave-1);G.hp=maxHP();
 dialog('Arena complete','BEST   •   '+G.best+' WAVES','Waves cleared &nbsp; <strong>'+max(0,wave-1)+'</strong>',
 [['Try again',()=>{wave=0;loadArea(5);arenaRound()},'primary'],['Return to town',home]],home)
}
function rain(x,n){
 for(let i=0;i<n;i++)hazards.push({x:clamp(x+(i-floor(n/2))*64,15,width-15),life:1.15+.11*abs(i-floor(n/2))})
}
function lightning(){
 for(let m of hazards){
 if(m.life>0){
 block(m.x-16,219,32,3,'#ff4565');block(m.x-16,219,round(32*(1-m.life/1.5)),2,'#ffeb9d');
 c.globalAlpha=.15+.08*sin(clock*22);block(m.x-15,36,30,181,'#ff488e');c.globalAlpha=1;
 glint(m.x,54,5,'#ff3489');glint(m.x,54,2,paint.w)
 }else{
 block(m.x-12,35,24,185,'#ff429588');block(m.x-5,34,10,187,'#ffbbd8');block(m.x-2,35,4,188,'white')
 }
 }
}
function storms(dt){
 for(let m of hazards){m.life-=dt;if(m.life<0&&abs(hero.x-m.x)<16&&hero.y>36)damage(4,m.x)}
 hazards=hazards.filter(m=>m.life>-.19);
 if(zone===5&&foes.every(e=>!e.hp)&&mode==='play'){
 if(!spawnTimer){G.best=max(wave,G.best||0);save();tell('Wave '+wave+' cleared!');spawnTimer=2.1}
 else if((spawnTimer-=dt)<=0)arenaRound()
 }
}



const gear = {
 blade: [
  {name:'Wooden Sword', bonus:3, color:'#c27a47', edge:'#ffce88', desc:'A practice blade. It still makes a satisfying thwack.'},
  {name:'Ironleaf Blade', bonus:5, color:'#81abc5', edge:'#e2fbff', desc:'A light, steel-edged sword. Found in Foxfire Woods or sold by Mira.', cost:26},
  {name:'Moonsteel Saber', bonus:7, color:'#ae79f8', edge:'#efe1ff', desc:'The blade hums beneath a full moon.', cost:76, region:2},
  {name:'Sunblade', bonus:9, color:'#ffb42e', edge:'#fff9af', desc:'Forged from the light of all 15 stars.'}
 ],
 wand: [
  {name:'Foxfire Wand', bonus:5, color:'#79f4ad', edge:'#e9ffbb', desc:'Awakened by your first star. Casts a bolt at the nearest enemy.'},
  {name:'Opal Wand', bonus:8, color:'#52bdf6', edge:'#d2fbff', desc:'A crystal focus for stronger Starbolts.', cost:48, region:2},
  {name:'Nova Staff', bonus:11, color:'#ff88cd', edge:'#fff0fb', desc:'A bright staff charged with starlight.', cost:92, region:3}
 ],
 armor: [
  {name:'Arcade Jacket', bonus:0, color:'#cd427f', edge:'#ffabcf', desc:'Minette’s favorite jacket.'},
  {name:'Trail Vest', bonus:3, color:'#39ac8e', edge:'#a8f6c5', desc:'A lined vest stitched for the woods.', cost:22},
  {name:'Moonweave Coat', bonus:6, color:'#7774dc', edge:'#ccc3ff', desc:'A warm coat woven from moonlit silk.', cost:67, region:2}
 ],
 potion: [{name:'Healing Potion', bonus:8, color:'#f35c9c', edge:'#ffb6df', desc:'Restores up to 8 HP. Carry as many as you like.', cost:9}]
};
const itemTypes = {blade:'Weapons', armor:'Armor', wand:'Wands', potion:'Potions'};
const talentsAt = {2:'Double jump',4:'Dash',6:'Moon guard talent'};
const canDouble = () => G.lv >= 2;
const canCast = () => G.wand >= 0;
const canDash = () => G.lv >= 4;
function migrateGear(){
 if(G.gearOwned)return;
 G.gearOwned={blade:[],armor:[],wand:[]};
 for(const type of ['blade','armor','wand']){
  G.gearOwned[type]=gear[type].map((_,i)=>i).filter(i=>i<=G[type]);
 }
 if(!G.talk && !G.kills && !Object.keys(G.done).length && G.wand===0){
  G.wand=-1;G.gearOwned.wand=[];
 }
 G.stats={might:0,focus:0,vigor:0};
 G.points=max(0,G.lv-1);
}
function isOwned(type,index){return !!G.gearOwned[type]?.includes(index)}
function equipItem(type,index){
 if(!isOwned(type,index))return;
 const hp=maxHP();
 G[type]=index;
 G.hp=clamp(G.hp+maxHP()-hp,1,maxHP());
 lastUI='';
 save();
}
function awardGear(type,index){
 if(isOwned(type,index))return false;
 G.gearOwned[type].push(index);
 if(G[type]<index)equipItem(type,index);
 return true;
}
const icons = new Map();
function gearArt(type,index){
 const key=type+index;
 if(icons.has(key))return icons.get(key);
 const item=gear[type][index], icon=sheet(48,48), g=icon.getContext('2d');
 const line=(x1,y1,x2,y2,w,col)=>{
  const n=max(abs(x2-x1),abs(y2-y1));
  for(let i=0;i<=n;i++)rect(g,x1+(x2-x1)*i/n-w/2,y1+(y2-y1)*i/n-w/2,w,w,col);
 };
 const box=(x,y,w,h,col)=>rect(g,x,y,w,h,col);
 if(type==='potion'){
  g.imageSmoothingEnabled=false;g.drawImage(potion,13,10,22,24);
 }else if(type==='blade'){
  const w=index>0?8:6;
  line(12,37,33,14,w+4,paint.o);line(18,31,34,13,w,item.color);
  line(20,26,34,11,2,item.edge);line(13,35,8,40,5,'#885046');
  box(7,39,4,4,item.edge);line(11,27,20,36,6,paint.o);line(11,27,20,36,3,index>0?'#fcc469':'#df9b5a');
  if(index>1){box(15,30,4,4,item.edge);box(36,9,2,5,item.edge);box(34,11,6,1,item.edge)}
 }else if(type==='wand'){
  line(12,39,31,16,7,paint.o);line(12,39,31,16,4,'#af735a');
  line(15,33,12,29,2,'#fbd18e');line(22,26,19,22,3,'#e2aa64');
  for(let y=-9;y<=9;y++){const w=10-abs(y);box(32-w,13+y,w*2+1,1,paint.o);if(w>2){box(34-w,13+y,w*2-3,1,item.color);box(34-w,13+y,w-2,1,item.edge)}}
  box(39,19,6,2,item.color);box(41,17,2,6,item.edge);
 }else{
  box(13,9,22,31,paint.o);box(7,11,34,18,paint.o);
  box(15,11,18,27,item.color);box(9,13,8,13,item.color);box(31,13,8,13,item.color);
  for(let i=0;i<9;i++){box(14+i,11+i,3,2,item.edge);box(32-i,11+i,3,2,item.edge)}
  box(23,20,2,17,'#342449');box(26,24,2,2,'#fff0b3');box(26,30,2,2,'#fff0b3');box(16,35,16,2,item.edge);
  if(index>0){box(8,14,8,4,item.edge);box(32,14,8,4,item.edge)}
 }
 const url=icon.toDataURL();icons.set(key,url);return url
}
function gearCard(type,index,tag,action,active=false){
 const item=gear[type][index];
 return '<button type="button" data-gear="'+action+'" class="gear-card'+(active?' selected':'')+'" style="--accent:'+item.color+'"><span class="item-art"><img alt="" src="'+gearArt(type,index)+'"></span><b>'+item.name+'</b><small>'+tag+'</small></button>';
}
function bonusLabel(type,amount){
 return type==='blade'?amount+' base attack':type==='wand'?amount+' base magic':type==='armor'?'+'+amount+' max HP':amount+' HP restored';
}
function panel(title,sub,html,options,back,onSelect){
 dialog(title,sub,html,options,back);
 document.querySelector('.card').classList.add('visual');
 if(onSelect){
  const buttons=[...$('copy').querySelectorAll('[data-gear]:not(:disabled)')];
  for(const button of buttons)button.onclick=()=>{
   const fromKeyboard=document.activeElement===button && keyboardMenu;
   const id=button.dataset.gear;
   onSelect(id);
   if(fromKeyboard){
    const replacement=[...$('copy').querySelectorAll('[data-gear]:not(:disabled)')].find(el=>el.dataset.gear===id);
    replacement?.focus({preventScroll:true});
   }
  };
  menuActions=[...buttons,...menuActions];
 }
}
let shopType='blade',shopIndex=1, equipType='blade',equipIndex=0;
function tabRow(active,types){
 return '<div class="tab-row">'+types.map(type=>'<button data-gear="tab:'+type+'" class="'+(type===active?'selected':'')+'">'+itemTypes[type]+'</button>').join('')+'</div>';
}
function itemShowcase(type,index,entries,tag){
 const entry=gear[type][index];
 return '<div class="gear-layout"><div class="gear-grid">'+entries+'</div><div class="item-detail"><img alt="" src="'+gearArt(type,index)+'"><strong>'+entry.name+'</strong><b>'+bonusLabel(type,entry.bonus)+'</b><p>'+entry.desc+'</p><small>'+tag+'</small></div></div>';
}
function shop(offerCharm=true){
 if(offerCharm && !G.herbal && plants()===3){
  G.herbal=true;G.hp=maxHP();sfx('win');
  return dialog('Moonflower charm','MIRA  •  QUEST COMPLETE','“Three flowers that only open under starlight. Hold still, I’m sewing them into your jacket!”<p><strong>+3 maximum HP</strong></p>',[['Browse shop',()=>shop(false),'primary'],['Thanks!',resume]]);
 }
 const type=shopType,i=shopIndex,item=gear[type][i];
 const owned=type!=='potion'&&isOwned(type,i), locked=G.unlocked<(item.region||0)||(type==='wand'&&!canCast());
 const state=owned?'Owned':locked?(type==='wand'&&!canCast()?'Find your first star':'Reach '+areas[item.region]):item.cost+' gold';
 const cards=gear[type].map((entry,n)=>entry.cost?gearCard(type,n,isOwned(type,n)?'Owned':entry.cost+' G',n,n===i):'').join('');
 panel('Mira’s shop',G.gold+' GOLD  ·  '+plants()+'/3 MOONFLOWERS',tabRow(type,Object.keys(itemTypes))+itemShowcase(type,i,cards,state),
 [[owned?'Already owned':locked?'Locked':'Buy for '+item.cost+' gold',!owned&&!locked&&G.gold>=item.cost?()=>{
  G.gold-=item.cost;
  if(type==='potion')G.pots++;
  else G.gearOwned[type].push(i);
  sfx('coin');shop(false);
 }:null,'primary'],['Equipment',()=>equipment('blade',null,()=>shop(false))],['Leave',resume]],resume,action=>{
  if(action.startsWith('tab:')){shopType=action.slice(4);shopIndex=gear[shopType].findIndex(item=>item.cost)}
  else shopIndex=Number(action);
  shop(false);
 });
}
function equipment(type=equipType,index=null,back=character){
 equipType=type;equipIndex=index??max(0,G[type]);
 const i=equipIndex;
 const cards=gear[type].map((entry,n)=>gearCard(type,n,G[type]===n?'Equipped':isOwned(type,n)?'In bag':'Undiscovered',n,n===i)).join('');
 panel('Equipment','MINETTE  ·  LEVEL '+G.lv,tabRow(type,['blade','wand','armor'])+itemShowcase(type,i,cards,G[type]===i?'Currently equipped':isOwned(type,i)?'Ready to equip':'Find it in the world or at Mira’s shop'),[
  [G[type]===i?'Equipped':'Equip',isOwned(type,i)&&G[type]!==i?()=>{equipItem(type,i);equipment(type,i,back)}:null,'primary'],['Back',back],['Resume',resume]
 ],back,action=>{
  if(action.startsWith('tab:'))equipment(action.slice(4),null,back);
  else equipment(type,Number(action),back);
 });
}
const armorSprites=new Map();
function wornJacket(){
 const tier=G.armor;
 if(!tier)return jacket;
 if(armorSprites.has(tier))return armorSprites.get(tier);
 const image=sheet(jacket.width,jacket.height),p=image.getContext('2d');
 p.drawImage(jacket,0,0);
 const data=p.getImageData(0,0,image.width,image.height);
 const primary=gear.armor[tier].color;
 const highlight=gear.armor[tier].edge;
 const rgb=hex=>hex.slice(1).match(/../g).map(n=>parseInt(n,16));
 const source=rgb(girl.p), light=rgb(girl.h), dark=rgb(girl.r);
 for(let i=0;i<data.data.length;i+=4){
  if(!data.data[i+3])continue;
  const match=target=>target.every((v,j)=>v===data.data[i+j]);
  const replace=match(source)?rgb(primary):match(light)?rgb(highlight):match(dark)?rgb(primary).map(n=>round(n*.64)):null;
  if(replace)data.data.set(replace,i);
 }
 p.putImageData(data,0,0);armorSprites.set(tier,image);return image;
}
function renderDoll(){
 const p=$('doll').getContext('2d');
 p.imageSmoothingEnabled=false;
 p.drawImage(pony,12,32);p.drawImage(boot,25,67);p.drawImage(boot,36,67);
 p.drawImage(wornJacket(),24,56,21,18);p.drawImage(arm,42,59);p.drawImage(arm,20,58);
 p.drawImage(face,22,33);p.drawImage(bow,19,31);
}
function character(){
 const stats=[['might','Might','+1 sword damage'],['focus','Focus','+1 spell damage'],['vigor','Vigor','+2 max HP']];
 const statCards=stats.map(([key,label,text])=>'<div class="stat"><span>'+label+'</span><b>'+G.stats[key]+'</b><small>'+text+'</small><button data-gear="point:'+key+'"'+(G.points?'':' disabled')+' aria-label="Increase '+label+'">+</button></div>').join('');
 const ability=(name,info,enabled)=>'<div class="ability '+(enabled?'ready':'')+'"><b>'+name+'</b><small>'+info+'</small></div>';
 const slots=['blade','wand','armor'].map(type=>gearCard(type,max(0,G[type]),G[type]<0?'Locked':'Equipped','slot:'+type)).join('');
 const markup='<div class="hero-sheet"><div class="hero-art"><canvas id="doll" width="65" height="80"></canvas><b>Level '+G.lv+'</b><small>'+(G.lv>=12?'Max level':G.xp+' / '+need()+' XP')+'</small><progress max="'+need()+'" value="'+(G.lv>=12?need():G.xp)+'"></progress></div><div class="character-info"><div class="summary-stats"><span>'+maxHP()+' HP</span><span>'+power()+' ATK</span><span>'+(canCast()?spell()+' MAG':'Magic locked')+'</span></div><div class="slots">'+slots+'</div><div class="stat-caption">'+G.points+' stat '+(G.points===1?'point':'points')+' available</div><div class="stats-grid">'+statCards+'</div><div class="abilities">'+ability('Double jump',canDouble()?'Ready':'Level 2',canDouble())+ability('Starbolt',canCast()?'Ready':'Find a star',canCast())+ability('Dash',canDash()?'Ready':'Level 4',canDash())+'</div></div></div>';
 panel('Minette','CHARACTER',markup,[['Resume',resume,'primary'],['Talents',talents],['Journal',journal]],resume,action=>{
  const [kind,value]=action.split(':');
  if(kind==='slot'){equipment(value);return}
  if(!G.points||!Object.hasOwn(G.stats,value))return;
  G.points--;G.stats[value]++;
  if(value==='vigor')G.hp=min(G.hp+2,maxHP());
  lastUI='';sfx('coin');character();
 });
 renderDoll();
}



const controlKey='minette.controls.v2';
const controlDefaults={layout:'arrows',music:true,volume:50,sfx:true};
let preferences={...controlDefaults},keyboardMenu=false;
window.addEventListener('pointerdown',()=>{keyboardMenu=false},true);
try{Object.assign(preferences,JSON.parse(localStorage.getItem(controlKey)))}catch{}
const soundtrack=$('score');
function saveControls(){ try{localStorage.setItem(controlKey,JSON.stringify(preferences))}catch{} }
function updateSound(){
 muted=!preferences.sfx;
 soundtrack.volume=clamp(Number(preferences.volume)||0,0,100)/100*.72;
 soundtrack.loop=true;
 if(!preferences.music)soundtrack.pause();
 $('audio').ariaLabel='Audio settings';$('audio').title='Audio settings (M)';
}
function startMusic(){
 if(preferences.music&&soundtrack.paused&&soundtrack.getAttribute('src').length>40)soundtrack.play().catch(()=>{});
}
window.addEventListener('pointerdown',startMusic);
window.addEventListener('keydown',startMusic);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)startMusic()});
function audioSettings(){
 const volume='<label class="volume"><span>Music volume</span><input id="volume" type="range" min="0" max="100" value="'+preferences.volume+'"><output id="volumeValue">'+preferences.volume+'%</output></label>';
 panel('Audio','THE MOONBELL',volume,[
  ['Music '+(preferences.music?'on':'off'),()=>{preferences.music=!preferences.music;updateSound();startMusic();saveControls();audioSettings()}],
  ['Effects '+(preferences.sfx?'on':'off'),()=>{preferences.sfx=!preferences.sfx;updateSound();unlock();sfx('coin');saveControls();audioSettings()}],
  ['Done',resume,'primary']
 ],resume);
 $('volume').oninput=e=>{
  preferences.volume=Number(e.target.value);$('volumeValue').textContent=preferences.volume+'%';updateSound();startMusic();saveControls();
 };
}
const layouts={
 arrows:{move:'← →',jump:'Z',hit:'X',magic:'C',use:'E',potion:'H',dash:'V',drop:'↓'},
 wasd:{move:'A D',jump:'Space',hit:'LMB / J',magic:'RMB / K',use:'E',potion:'H',dash:'Shift',drop:'S'}
};
function displayKeys(action){return layouts[preferences.layout]?.[action]||layouts.arrows[action]}
function updateControls(){
 const controls=document.querySelector('.controls');
 controls.innerHTML=['move','jump','hit','magic','use','dash'].map((action,i)=>'<div class="hint"><kbd>'+displayKeys(action)+'</kbd><span>'+['Move','Jump','Attack','Magic','Interact','Dash'][i]+'</span></div>').join('');
}
function help(){
 const labels={move:'Move',jump:'Jump',hit:'Attack',magic:'Cast spell',dash:'Dash',drop:'Drop',use:'Interact',potion:'Potion'};
 const html='<div class="control-grid">'+Object.entries(labels).map(([key,label])=>'<div><kbd>'+displayKeys(key)+'</kbd><span>'+label+'</span></div>').join('')+'</div><p><strong>I</strong> Character &nbsp; <strong>Q</strong> Journal &nbsp; <strong>Esc</strong> Pause</p>';
 panel('Controls','BOTH LAYOUTS ARE ACTIVE',html,[
  ['Arrows + Z X C',()=>{preferences.layout='arrows';saveControls();updateControls();help()},preferences.layout==='arrows'?'primary':''],
  ['WASD + mouse',()=>{preferences.layout='wasd';saveControls();updateControls();help()},preferences.layout==='wasd'?'primary':''],
  ['Done',resume]
 ],resume);
}
function dash(){
 if(mode!=='play')return;
 if(!canDash()){if(notice<=0)tell('Dash unlocks at level 4');return}
 if(hero.dashCooldown>0)return;
 hero.dashTime=.215;hero.dashCooldown=.86;
 if(held('left'))hero.dir=-1;
 if(held('right'))hero.dir=1;
 burst(hero.x,hero.y-17,19,spark,90);sfx('double');
}
function press(action,id){
 if(mode!=='play')return;
 unlock();pressed.add(action+id);
 if(action==='jump')jumpBuffer=.15;
 if(action==='drop'&&hero.on&&!hero.on.ground){hero.drop=hero.on;hero.on=null;hero.y++;hero.vy=75;hero.grace=0;hero.extra=true}
 if(action==='hit')attack();
 if(action==='magic')cast(true);
 if(action==='use')use();
 if(action==='dash')dash();
}
const bind={
 ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',
 KeyZ:'jump',Space:'jump',ArrowUp:'jump',KeyW:'jump',ArrowDown:'drop',KeyS:'drop',
 KeyX:'hit',KeyJ:'hit',KeyC:'magic',KeyK:'magic',KeyE:'use',
 KeyV:'dash',ShiftLeft:'dash',ShiftRight:'dash'
};
const shortcuts={
 KeyM:audioSettings,KeyF:expand,KeyP:pauseGame,Escape:pauseGame,KeyQ:journal,KeyI:character,KeyH:potionUse
};
window.addEventListener('keydown',event=>{
 const key=event.code;
 if(event.altKey||event.metaKey||event.ctrlKey)return;
 keyboardMenu=true;
 if(mode==='menu'&&key==='Tab'){
  const items=[...$('veil').querySelectorAll('button:not(:disabled),input')];
  if(!items.length)return;
  const index=items.indexOf(document.activeElement);
  if(index===-1||event.shiftKey&&index===0||!event.shiftKey&&index===items.length-1){
   event.preventDefault();
   items[event.shiftKey?items.length-1:0].focus();
  }
  return;
 }
 if(event.target.tagName==='INPUT'&&key!=='Escape')return;
 if(!bind[key]&&!shortcuts[key]&&key!=='Enter')return;
 if(key==='Enter'&&event.target.tagName==='BUTTON'&&mode==='menu')return;
 event.preventDefault();
 if(event.repeat)return;
 unlock();
 if(key==='KeyF'||(key==='Escape'&&app.classList.contains('full'))){expand();return}
 if(mode==='play'){
  if(shortcuts[key])shortcuts[key]();
  else if(bind[key])press(bind[key],key);
  return;
 }
 if(key==='KeyM'){audioSettings();return}
 if(['Escape','KeyP','KeyQ','KeyI'].includes(key)){closeMenu();return}
 const focused=document.activeElement, options=menuActions.filter(b=>!b.disabled);
 if(['KeyZ','Space','KeyE','Enter'].includes(key)){(options.includes(focused)?focused:options[0])?.click();return}
 if(['ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(key)){
  const at=options.indexOf(focused), step=key==='ArrowDown'||key==='ArrowRight'?1:-1;
  options[(at+step+options.length)%options.length]?.focus();
 }
});
window.addEventListener('keyup',event=>{
 const action=bind[event.code];
 if(action)pressed.delete(action+event.code);
});
for(const action of ['left','right','drop','jump','hit','magic','use','dash']){
 const button=$(action);
 button.onpointerdown=event=>{
  event.preventDefault();button.setPointerCapture(event.pointerId);button.classList.add('held');press(action,event.pointerId);
 };
 button.onpointerup=button.onpointercancel=button.onlostpointercapture=event=>{
  pressed.delete(action+event.pointerId);button.classList.remove('held');
 };
 button.oncontextmenu=event=>event.preventDefault();
}
const screen=$('screen');
screen.addEventListener('mousedown',event=>{
 if(mode!=='play'||(event.button!==0&&event.button!==2)||event.target.closest('button,#player'))return;
 event.preventDefault();
 press(event.button===0?'hit':'magic','mouse');
});
window.addEventListener('mouseup',event=>{
 if(event.button===0)pressed.delete('hitmouse');
 if(event.button===2)pressed.delete('magicmouse');
});
screen.addEventListener('contextmenu',event=>event.preventDefault());
