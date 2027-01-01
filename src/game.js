'use strict';
const $=id=>document.getElementById(id), canvas=$('game'), c=canvas.getContext('2d');
const {sin,cos,PI,abs,min,max,floor,round}=Math;
const clamp=(n,a,b)=>min(max(n,a),b);
const random=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function sheet(w,h){let el=document.createElement('canvas');el.width=w;el.height=h;return el}
function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(round(x),round(y),w,h)}
function sprite(rows,pal){
 const el=sheet(max(...rows.map(s=>s.length)),rows.length),g=el.getContext('2d');
 rows.forEach((s,y)=>[...s].forEach((p,x)=>{if(pal[p])rect(g,x,y,1,1,pal[p])}));return el
}
function stamp(el,s){el.width=s.width;el.height=s.height;el.getContext('2d').drawImage(s,0,0)}
let seed=random(847);
for(let i=0;i<240;i++){
 let d=document.createElement('i');d.className=seed()<.105?'big':'';
 d.style.cssText='left:'+seed()*100+'%;top:'+seed()*100+'%;--sz:'+(seed()<.61?2:3)+'px;color:'+['#9571fa','#ff8ccd','#5a5dc7','#e4c7ff'][i%4]+';opacity:'+(seed()*.62+.17);
 $('sky').appendChild(d)
}
const heartRows=[
'..oooo...oooo..',
'.owwwwo.owwwwo.',
'owhhhhhwhhhhhwo',
'owhwwhhhhhhhhwo',
'owhwhhpppppppwo',
'owhhpppppppppwo',
'owhppppppppprwo',
'.owpppppppprwo.',
'..owpppppprwo..',
'...owpppprwo...',
'....owpprwo....',
'.....owrwo.....',
'......owo......',
'.......o.......'
];
const heart=sprite(heartRows,{o:'#42133e',w:'#fff8e4',h:'#ff74ac',p:'#ff286f',r:'#cb155e'}),empty=sprite(heartRows,{o:'#24113b',w:'#ad92df',h:'#513262',p:'#392052',r:'#322047'});
const star=sprite([
'.........oo.........',
'........owwo........',
'........owyo........',
'.......owyyyo.......',
'.......owyyyo.......',
'......owyyyyyo......',
'.ooooowyyyyyyyooooo.',
'owwwwwyywwyyyyyyyywo',
'owyyyyywwyyyyyyyyygo',
'.owyyyywyyyyyyyyygo.',
'..owyyyyyyyyyyyygo..',
'...owyyyyyyyyyygo...',
'....oyyyyyyyyyyo....',
'....oyyyyyyyyygo....',
'...owyyyyyyyyyggo...',
'...owyyyggggyyggo...',
'...oyyggooooggggo...',
'..owggoo....ooggoo..',
'..oooo........oooo..'
],{o:'#aa443b',g:'#ffad16',w:'#ffffcf',y:'#ffe642'});
const flag=sprite([
'.yy............',
'ywwy...........',
'.yyooppp...oop.',
'.lowwrpppppppp.',
'.lowhhrrpppppp.',
'.lowhhhhrrhhrr.',
'.lowhhhhhrrhhp.',
'.lowrprhhhrrrp.',
'.lopp.opppprp..',
'.lo.....ooo....',
'.lo............',
'.lo............',
'.lo............',
'.lo............',
'.lo............'
],{y:'#ffdd50',w:'#fff9f1',l:'#e7e4ff',o:'#482660',r:'#ff4791',p:'#d11a73',h:'#ff8ec9'});
stamp($('flag'),flag);stamp($('coin'),star);
const logo=$('logo').getContext('2d');
for(let i=0;i<3;i++)for(let j=0;j<8;j++)rect(logo,8-i*3+j*2,12+i*6-j,4,3,['#ff8ac9','#fc4ba7','#a377ff'][i]);
logo.drawImage(star,15,1);
for(const [x,y,size,color] of [[6,5,2,'#fff5d0'],[32,22,2,'#ff9ddd'],[12,20,1,'#fff']]){
 rect(logo,x-size,y,size*3,size,color);rect(logo,x,y-size,size,3*size,color)
}
const girl={o:'#231331',d:'#4a1b35',b:'#773039',c:'#a54532',a:'#d26137',l:'#ff9c4b',m:'#ffcc82',p:'#fe357b',h:'#ff85ad',r:'#b01759',w:'#fff9ee',s:'#ffddb5',t:'#f59d80',f:'#ea746b',e:'#391d2d',u:'#323069',v:'#49449b',j:'#6891f5',k:'#16132c',y:'#ffd443'};
const faceRows=[
'.........ooooooo.......',
'......ooocaaaaacoo.....',
'....oocaaalllaaacboo...',
'...oacaallaaaaaaacbbo..',
'..oacllaaaccccaacccbo..',
'.oacaaccccbccbcaccccbo.',
'.ocalcccbbcccbcaacccbo.',
'obalcccbccaaccbclaacbbo',
'obaccccaallaacbccaccbbo',
'obcccaaalaacbctobcccbbo',
'odbcaaacccbbtsstobccdbo',
'odbcccbbbttssssssobbdbo',
'odbbboottsssssssssoodbo',
'oddbootssseeesssseeeobo',
'.odboftssowwesssowweoo.',
'.ottttsssoeeesssoeeeo..',
'.otsftsssoeeesssoeeeo..',
'..ottsssscbbcssscbbco..',
'..oyotsshhsssssssssho..',
'..odoottssssseeressso..',
'...oo.ootsssssrsssoo...',
'........ootsssssoo.....',
'..........oooooo.......'
];
const face=sprite(faceRows,girl);
const blink=sprite(faceRows.map((s,i)=>i>=13&&i<=17?s.slice(0,9)+(i===16?'oeeessssoeee':'ssssssssssss')+s.slice(21):s),girl);
const pony=sprite([
'......oooooo..',
'....oocaaaaco.',
'...ocllacccbo.',
'..ocalaccccbbo',
'..oacccbbbbdbo',
'.obcccbbdoddo.',
'.obacbbdo.oo..',
'.obcccbbo.....',
'.odbcccbbo....',
'..odbcacbo....',
'..odbccbo.....',
'.odbbbo.......',
'odbbbo........',
'odbo..........',
'.oo...........'
],girl);
const bow=sprite([
'.ooo....oo.',
'ohhpo..ohpo',
'owhhpoohppo',
'ohhppppppro',
'orphhyyppro',
'.orpywypro.',
'..orpyrro..',
'..opo.oro..',
'.ohro..opo.',
'.ooo...ooo.'
],girl);
const jacket=sprite([
'....ooooooo....',
'...oppwwwppo...',
'..ohprowwrppo..',
'..opprowwrppo..',
'..orpprwwrpro..',
'..orpprwwrpro..',
'..opprowwrppo..',
'.ohppowwworppo.',
'.orrroooooorro.',
'..ouujjjjjjuo..',
'..ovvvvouuvvo..',
'...oooo.oooo...'
],girl);
const arm=sprite(['.ooo.','ohhpo','oppro','oppro','owwwo','orrro','ossto','ossto','.ooo.'],girl);
const boot=sprite(['.oooo..','.ojvo..','.ovuo..','.ouuo..','ohppoo.','opppppo','owwwwwo','.ooooo.'],girl);
function part(s,x,y,angle){c.save();c.translate(x,y);c.rotate(angle);c.drawImage(s,-floor(s.width/2),0);c.restore()}
function minette(p,t){
 if(p.inv>0&&floor(p.inv*14)%2===1)c.globalAlpha=.55;
 const walking=p.on&&abs(p.vx)>10,air=!p.on,step=walking?sin(p.walk):0,bob=air?0:walking?round(abs(step)*2):round((sin(t*3)+1)*.55);
 c.save();c.translate(round(p.x),round(p.y));c.scale(p.dir,1);
 if(p.on){rect(c,-11,-1,22,2,'#2723476e');rect(c,-8,-2,16,2,'#24123959')}
 c.translate(0,-bob);
 const lean=walking?2:0;
 part(pony,-11+lean,-35+round(sin(t*5)),.15+(air?.65:walking?.55:sin(t*3)*.15));
 part(boot,-4,-8+(step>0?0:bob)-(air?4:0),air?.96:step*.94);
 part(boot,4,-8+(step<0?0:bob)-(air?2:0),air?-.54:-step*.94);
 part(arm,6,-15,air?-2.15:-.63+step*.98);
 c.drawImage(jacket,-8,-17);
 part(arm,-6,-15,air?.95:.48-step*.98);
 c.drawImage((t+1.8)%3.7<.105?blink:face,-12+lean,-39);
 c.drawImage(bow,-16+lean,-38);
 c.restore();c.globalAlpha=1;
}
const slimeRows=[
'.........ooooooo.........',
'.......oollllllloo.......',
'.....oollllllyyyyyoo.....',
'....olllyyyyyyyyyyyyo....',
'...ollyywwwyyyyyyyyyyo...',
'...olyywwyyyyyyyyyyyyo...',
'..olyywwyyyyyyyyyyyyyyo..',
'..olyyyyyyyyyyyyyyyyyyo..',
'.olyyyyyyyyyyyyyyyyyyyyo.',
'.olyyyooyyyyyyyyyooyyyyo.',
'.olyyyowyyyyyyyyyowyyyyo.',
'olyyyyooyyyyyyyyyooyyyyyo',
'olyyyyooyyyyyyyyyooyyyyyo',
'olypppyyyyyyyyyyyyyypppyo',
'ogypppyyyoyyyyyoyyyypppgo',
'oggyyyyyyyoooooyyyyyyyggo',
'otgggyyyyyyyyyyyyyyygggto',
'.ottgggggggggggggggggtto.',
'..ootttttttttttttttttoo..',
'....ooooooooooooooooo....'
];
const lime=sprite(slimeRows,{o:'#272043',l:'#eeff9b',y:'#a3f753',g:'#44d981',t:'#15ac87',w:'#fff',p:'#ff8794'});
const berry=sprite(slimeRows,{o:'#331341',l:'#ffdbf9',y:'#ff8ecb',g:'#f445a5',t:'#ab3691',w:'#fff',p:'#ff6155'});
function drawSlime(s,t){
 let bob=round(1.4*sin(t*5+s.x/22)),h=s.dead?round(19*s.squash/.22):20+bob,w=25-bob+(s.dead?5:0);
 if(h<1)return;
 const x=round(s.x),y=round(s.y);
 if(!s.flying)rect(c,x-12,y-1,24,2,'#2b19566e');
 if(s.flying)for(let dir of [-1,1]){
 c.save();c.translate(x+dir*10,y-8);c.scale(dir,1);
 for(let j=0;j<3;j++)rect(c,0,j*2-4+round(sin(t*20)*3),10-j*2,3,j===0?'#fff5fc':'#f7b6fb');c.restore()
 }
 c.drawImage(s.flying?berry:lime,x-floor(w/2),y-h,w,h)
}

// Each island gets its own cached patch of stone, grass, flowers and hanging vines.
function island(w,h,seed,theme){
 const el=sheet(w+8,h+48),g=el.getContext('2d'),rnd=random(seed),int=n=>floor(n*rnd()),pick=a=>a[int(a.length)];
 g.translate(4,15);
 const box=(...args)=>rect(g,...args);
 const [light,top,mid,shade,deep]=[
 ['#f4ff9b','#a2f854','#50d557','#1b9b76','#146174'],
 ['#ddfff8','#8bfcdf','#37d4c3','#218bb3','#28517f'],
 ['#fff6a7','#ffbb66','#ff8369','#cb527d','#833f75'],
 ['#fff4fe','#ffbaf4','#ef7ede','#ad50b7','#70449a'],
 ['#fffca8','#caff6f','#67df82','#21aa99','#1d5f7e']
 ][theme];
 const dark='#241435',rock=['#583052','#723751','#834052','#64305a','#492650','#87465b'];
 box(0,1,w,h-3,dark);box(2,0,w-4,h,dark);
 let y=6;
 while(y<h-2){
 let x=1,ht=6+int(4);
 while(x<w-1){
 let ww=min(w-1-x,6+int(10)),hh=min(h-y-1,ht);
 if(ww>2&&hh>2){
 box(x,y,ww-1,hh-1,pick(rock));box(x+1,y,ww-3,1,'#b05b62');
 box(x,y+1,1,hh-2,'#99465c');box(x+ww-2,y+2,1,hh-3,'#412044');
 box(x+2,y+hh-2,ww-3,1,'#3a2045');
 for(let n=0;n<2;n++)box(x+1+int(ww-3),y+1+int(hh-2),1+int(2),1,pick(['#3b1d43','#532950','#a34e5e']))
 }
 x+=ww
 }
 y+=ht;
 }
 box(1,h-4,w-2,3,'#2517436e');
 for(let x=2;x<w-1;x+=5+int(9)){
 let z=1+int(5);box(x,h-2,min(5,w-x),z,dark);box(x+1,h-2,min(2,w-x-1),z-1,'#512752')
 }
 for(let k=0;k<w/24;k++){
 let x=3+int(w-7),len=10+int(h+8);
 for(let i=6;i<len;i++){
 if(i%4===0)x+=int(3)-1;
 box(x,i,2,2,'#20324a');box(x,i,1,1,shade);
 if(i%3===0){let l=i%2===0?x-2:x+1;box(l,i,2,2,deep);box(l,i,2,1,i%2?mid:shade)}
 }
 }
 box(-1,1,w+2,5,dark);box(0,0,w,6,shade);
 for(let x=0;x<w;){
 let ww=min(2+int(5),w-x),ht=4+int(6);
 box(x,3,ww,ht,'#211c43');box(x,3,ww,ht-2,deep);
 box(x,2,ww,ht-2,shade);box(x,1,ww,ht-3,mid);
 if(rnd()<.4)box(x,ht-3,1,4,shade);
 x+=ww
 }
 box(0,0,w,2,top);
 for(let x=0;x<w-1;x++){
 if(rnd()<.48)box(x,1+int(3),1+int(2),1,pick([top,mid,light]));
 if(rnd()<.35){let a=int(4);box(x,-a,1,1+a,top);box(x+1,-a-1,1,2,pick([mid,top,light]))}
 if(rnd()<.72)box(x,0,2,1,light)
 }
 for(let i=0;i<w/43;i++){
 let x=i%2? w-6-int(9):5+int(9);
 if(i>1)x=int(w-11)+5;
 for(let j=0;j<3;j++){
 let a=x-4+j*4,y=-3-int(6);
 box(a,y,1,-y,shade);box(a-1,y+2,1,2,mid);box(a+1,y+3,2,1,top);
 if(j===1||rnd()<.57){
 let col=pick(['#ff81ce','#fffdef','#ff557f','#ffe158','#ff99e2']);
 box(a-2,y,5,2,'#572354');box(a-1,y-1,3,4,col);box(a-2,y,5,1,col);box(a,y,1,1,'#ffdf48');box(a-1,y-1,1,1,'#fff') }
 }
 }
 return el
}
const glow=sheet(46,46),gl=glow.getContext('2d'),halo=gl.createRadialGradient(23,23,1,23,23,23);
halo.addColorStop(0,'#fffdaaeb');halo.addColorStop(.4,'#ffd33064');halo.addColorStop(.72,'#ff8e2718');halo.addColorStop(1,'#ff962100');gl.fillStyle=halo;gl.fillRect(0,0,56,56);
function glint(x,y,a,color){
 a=round(a);if(a<1)return;
 rect(c,x-a,y,a*2+1,1,color);rect(c,x,y-a,1,a*2+1,color);
 if(a>2)rect(c,x-1,y-1,3,3,color)
}
function treasure(s,t){
 const x=round(s.x),y=round(s.top+2*sin(t*3+s.phase));
 c.drawImage(glow,x-23,y-23);
 c.drawImage(star,x-10,y-10);
 for(let i=0;i<3;i++){
 let a=t*2+i*2.094+s.phase;
 glint(x+cos(a)*14,y+sin(a)*11,1.4+1.3*sin(a*3+i),'#fff6ad')
 }
}
// [left, surface, width, horizontal travel, vertical travel, speed]
const stages=[
 {name:'Blossom Valley',spawn:[0,57],plats:[[0,192,101],[122,150,76],[51,91,71],[215,96,77],[263,185,88],[396,205,84],[0,246,480]],
 stars:[[1,38],[2,36],[3,39],[4,43],[5,44]],foes:[[6,174,30,90,246],[6,379,-36,292,462]]},
 {name:'Crystal Crossing',spawn:[0,44],plats:[[0,227,101],[114,177,66,23,0,1.1],[8,110,70],[173,87,65],[253,139,68,0,24,1.3],[386,89,82],[371,219,109],[151,246,167]],
 stars:[[1,33],[2,35],[3,32],[5,41],[6,51]],foes:[[7,186,42],[6,390,37]]},
 {name:'Amber Heights',spawn:[0,44],plats:[[0,214,89],[126,213,84],[235,165,57,34,0,1.2],[356,221,124],[396,124,68],[263,76,61],[99,112,67,0,30,1.35]],
 stars:[[1,42],[3,89],[4,34],[5,30],[6,34]],foes:[[1,157,35],[3,409,-37]],flies:[[228,120,65,1.9]]},
 {name:'Petal Drift',spawn:[0,52],plats:[[0,221,98],[112,157,57,25,0,1.55],[21,90,64],[180,80,74],[288,126,60,0,37,1.4],[384,71,79],[392,204,88],[199,236,67,47,0,1.13]],
 stars:[[2,34],[3,37],[5,41],[6,45],[7,33]],foes:[[6,429,-48],[3,206,29]],flies:[[302,181,83,1.55]]},
 {name:'Starlight Summit',spawn:[0,45],plats:[[0,236,91],[99,171,60,13,0,1.15],[5,97,58],[157,86,57,35,0,1.3],[224,170,68,0,42,1.38],[277,79,52],[401,142,67,0,32,1.5],[340,235,140]],
 stars:[[2,29],[3,29],[5,26],[6,33],[7,53]],foes:[[7,392,48]],flies:[[130,130,75,1.8],[333,184,62,1.65]]}
];
let mode='ready',beforeHelp,level=0,hearts=3,collected=0,total=0,stageTime=0,clock=0,hero,platforms,stars,enemies,dust=[],jumpBuffer=0,freeze=0,shake=0,pressed=new Set(),muted=false,audio;
const held=action=>[...pressed].some(k=>k.startsWith(action));
const palettes=['none','hue-rotate(-38deg) saturate(.89)','hue-rotate(72deg) saturate(.86)','hue-rotate(33deg)','hue-rotate(-14deg) saturate(1.16)'];
function hud(){
 $('stars').textContent=collected+'/5';$('stage').textContent='STAGE 0'+(level+1);
 document.querySelectorAll('.hearts canvas').forEach((el,i)=>stamp(el,i<hearts?heart:empty));
 document.querySelector('.hearts').ariaLabel=hearts+' hearts';
}
function spawn(){
 const [i,x]=stages[level].spawn,a=platforms[i];
 hero={x,y:a.y,dir:1,vx:0,vy:0,on:a,grace:.1,extra:true,walk:0,inv:0};
 jumpBuffer=0;
}
function start(n){
 level=n;mode='ready';hearts=3;collected=0;stageTime=0;freeze=0;shake=0;dust=[];clearInputs();
 if(!n)total=0;
 $('back').style.filter=palettes[n];const stage=stages[n];
 platforms=stage.plats.map(([x,y,w,dx=0,dy=0,speed=1],i)=>({x,y,w,dx,dy,speed,x0:x,y0:y,art:island(w,w===480?36:19+((i*7+3)%5),i*501+365+n*941,n)}));
 stars=stage.stars.map(([i,offset],j)=>({plat:platforms[i],offset,phase:j*3.4}));
 enemies=stage.foes.map(([i,x,v,lo,hi])=>({p:platforms[i],x,v,y:platforms[i].y,lo:lo??platforms[i].x+14,hi:hi??platforms[i].x+platforms[i].w-14}));
 for(const [x,y,r,v] of stage.flies||[])enemies.push({x,y,x0:x,y0:y,r,v,flying:true});
 locateStars();spawn();hud();hideDialog()
}
function locateStars(){for(let s of stars){s.x=s.plat.x+s.offset;s.top=s.plat.y-(enemies.some(e=>e.p===s.plat)?33:25)}}
function unlock(){
 if(muted)return;
 try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume()}catch{}
}
function sfx(type){
 if(!audio||muted)return;
 const sounds={jump:[315,760,.115,'square'],double:[530,1170,.13,'square'],star:[1250,2010,.18,'sine'],hit:[273,67,.28,'sawtooth'],bounce:[155,565,.15,'triangle'],win:[700,2800,.47,'sine'],lose:[392,51,.56,'triangle']};
 const [f,e,d,w]=sounds[type],o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;
 o.type=w;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(e,t+d);
 g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(w==='square'||w==='sawtooth'?.035:.105,t+.008);g.gain.exponentialRampToValueAtTime(.00001,t+d);
 o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d+.01)
}
function burst(x,y,n,colors,power=80){
 for(let i=0;i<n;i++){
 let a=Math.random()*PI*2,s=power*(.3+Math.random()*.8);
 dust.push({x,y,vx:cos(a)*s,vy:sin(a)*s-22,life:.25+Math.random()*.35,col:colors[i%colors.length],size:i%3===0?2:1})
 }
}
const gold=['#fffbd8','#fff','#ffca32','#ffdd57'],spark=['#ff8fcc','#fff','#8befff'];
function hurt(fall){
 const p=hero;
 if(p.inv>0&&!fall)return;
 hearts--;hud();sfx(hearts?'hit':'lose');shake=.18;
 burst(p.x,min(252,p.y-17),18,spark);
 if(!hearts){show('lost');return}
 if(fall){spawn();hero.inv=1.35}
 else{p.inv=1.6;p.vy=-168;p.vx=-p.dir*93;p.on=null;p.extra=true;p.grace=0}
}
function tick(dt){
 if(mode==='pause'||mode==='help'||mode==='lost')return;
 clock+=dt;shake=max(0,shake-dt);
 for(let d of dust){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=235*dt;d.life-=dt}
 dust=dust.filter(d=>d.life>0);
 if(mode==='celebrate'){
 freeze-=dt;if(freeze<=0)show(level===stages.length-1?'won':'clear');return
 }
 if(mode!=='play')return;
 stageTime+=dt;
 const p=hero;
 p.inv=max(0,p.inv-dt);
 for(let a of platforms){
 a.prev=a.y;const x=a.x;
 a.x=a.x0+sin(stageTime*a.speed)*a.dx;a.y=a.y0+sin(stageTime*a.speed)*a.dy;
 if(p.on===a){p.x+=a.x-x;p.y=a.y}
 }
 locateStars();
 const move=+held('right')-held('left');
 if(move)p.dir=move;
 const accel=move?1340:1480;
 p.vx+=clamp(move*157-p.vx,-accel*dt,accel*dt);
 p.x=clamp(p.x+p.vx*dt,11,469);p.walk+=abs(p.vx)*dt*.125;
 if(p.on&&(p.x<p.on.x-4||p.x>p.on.x+p.on.w+4)){p.on=null;p.grace=.1}
 if(jumpBuffer>0&&(p.on||p.grace>0||p.extra)){
 const second=!p.on&&p.grace<=0;
 if(second)p.extra=false;
 p.vy=second?-293:-312;p.on=null;p.grace=0;jumpBuffer=0;
 burst(p.x,p.y-1,second?14:7,second?spark:['#e9ffbd','#fff'],55);
 sfx(second?'double':'jump')
 }
 jumpBuffer=max(0,jumpBuffer-dt);p.grace=max(0,p.grace-dt);
 if(!p.on){
 let prev=p.y;if(p.drop&&p.y>p.drop.y+12)p.drop=null;
 p.vy=min(375,p.vy+705*dt);p.y+=p.vy*dt;
 for(let a of platforms)if(p.drop!==a&&p.x>=a.x-4&&p.x<=a.x+a.w+4&&prev<=a.prev+.005&&p.y>=a.y&&p.vy>=0){
 p.y=a.y;p.on=a;p.drop=null;p.vy=0;p.extra=true;p.grace=.1;break
 }
 if(p.y<24){p.y=24;p.vy=max(0,p.vy)}
 if(p.y>305){hurt(true);return}
 }
 for(let s of stars)if(!s.got&&abs(p.x-s.x)<17&&abs(p.y-19-s.top)<26){
 s.got=true;collected++;hud();burst(s.x,s.top,22,gold,95);
 if(collected===5){
 mode='celebrate';freeze=.68;clearInputs();sfx('win');
 for(let j=0;j<5;j++)burst(55+j*92,90+25*sin(j),28,[...gold,...spark],134);
 return
 }else sfx('star')
 }
 for(let s of enemies){
 if(s.dead){s.squash=max(0,s.squash-dt);continue}
 if(s.flying){s.x=s.x0+sin(stageTime*s.v)*s.r;s.y=s.y0+sin(stageTime*3)*9}
 else{
 s.x+=s.v*dt;if(s.x>=s.hi||s.x<=s.lo){s.v*=-1;s.x=clamp(s.x,s.lo,s.hi)}
 }
 if(abs(p.x-s.x)<18&&p.y>s.y-20&&p.y-31<s.y){
 if(p.vy>0&&!p.on&&p.y<=s.y-7){
 s.dead=true;s.squash=.22;p.vy=-244;p.extra=true;sfx('bounce');burst(s.x,s.y-9,14,s.flying?spark:['#caff70','#53ffb0','#fff']);
 }else if(!p.inv){hurt(false);if(mode==='lost')return}
 }
 }
}


const sparkles=Array.from({length:42},()=>[seed()*480,seed()*147,seed()*9]);
function draw(){
 c.clearRect(0,0,480,270);c.imageSmoothingEnabled=false;
 const t=clock;
 c.save();
 if(shake>0)c.translate(round(sin(clock*127)*shake*10),round(sin(clock*163)*shake*8));
 for(let [x,y,phase] of sparkles){
 if(y<27&&(x<135||x>372))continue;
 c.globalAlpha=.75;glint(x,y,1.7*sin(t*1.5+phase)-.15,'#ffedff')
 }
 c.globalAlpha=1;
 for(let i=0;i<18;i++){
 let x=(47*i+sin(i+t)*9+t*6)%489,y=(i*31+9*t)%286-8;
 if(x>135&&x<430&&y<130)continue;
 rect(c,x,y,2,1,'#ff93c9');rect(c,x+1,y-1,1,1,'#ffe1fc')
 }
 for(let a of platforms)c.drawImage(a.art,round(a.x)-4,round(a.y)-15);
 for(let s of stars)if(!s.got)treasure(s,t);
 for(let s of enemies)drawSlime(s,t);
 minette(hero,t);
 if(mode==='ready'){
 const y=hero.y-56+round(sin(t*4)*1.6);
 for(let j=0;j<5;j++){
 rect(c,hero.x-6+j,y+j,13-j*2,3,'#501245');
 rect(c,hero.x-5+j,y+j,11-j*2,2,j===0?'#fff':'#ff69b6')
 }
 }
 for(let d of dust){
 c.globalAlpha=clamp(d.life*4,0,1);
 if(d.size===2)glint(d.x,d.y,2,d.col);else rect(c,d.x,d.y,2,2,d.col)
 }
 c.restore()
}
let record=0;
try{record=Number(localStorage.getItem('minette_starquest_v1'))||0}catch{}
function duration(t){return Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0')+'.'+Math.floor(t*10)%10}
const veil=$('veil'),go=$('go'),again=$('again'),pause=$('pause');
function clearInputs(){pressed.clear();jumpBuffer=0;document.querySelectorAll('.held').forEach(el=>el.classList.remove('held'))}
function hideDialog(){
 veil.hidden=true;$('app').classList.remove('modal');$('bars').setAttribute('d','M5 4h5v16H5zm9 0h5v16h-5z');pause.ariaLabel='Pause';pause.title='Pause (P)';pause.disabled=false
}
let prior='ready';
function show(which){
 if(which==='pause')prior=mode;
 if(which==='help')beforeHelp=mode;
 mode=which;clearInputs();let label='STAGE 0'+(level+1)+' / 05',title='',copy='',ok='Resume';
 again.hidden=which!=='pause';pause.disabled=which!=='pause';
 if(which==='pause'){
 title='Paused';copy=stages[level].name+' &nbsp;·&nbsp; '+collected+'/5 stars';
 $('bars').setAttribute('d','M6 3v18h3v-2h3v-2h3v-2h3v-2h3v-2h-3V9h-3V7h-3V5H9V3z');pause.ariaLabel='Resume';pause.title='Resume (P)'
 }else if(which==='help'){
 title='How to play';label='MINETTE’S STAR QUEST';
 copy='Collect <strong>all 5 stars</strong> to clear each stage.<br>Jump on slimes to bounce. Touching their sides or falling costs a heart.<br><br><span class="desktop"><strong>← →</strong> or <strong>A D</strong> to move. <strong>↓</strong> or <strong>S</strong> to drop.<br>Tap <strong>Space</strong> twice to double jump.<br><strong>P</strong> Pause &nbsp; <strong>R</strong> Restart &nbsp; <strong>M</strong> Sound &nbsp; <strong>F</strong> Full screen</span><span class="touch">Use ← → to move and ↓ to drop. Tap Jump twice to double jump.</span>';
 ok='Got it'
 }else if(which==='lost'){
 title='Out of hearts';copy='You collected <strong>'+collected+'/5 stars</strong> in '+stages[level].name+'.';ok='Retry stage'
 }else if(which==='clear'){
 title='Stage clear!';copy='<strong>5/5 stars</strong> &nbsp;·&nbsp; '+duration(stageTime)+'<br>Next up &nbsp;·&nbsp; '+stages[level+1].name;ok='Next stage'
 }else if(which==='won'){
 const time=total+stageTime,isBest=!record||time<record;
 if(isBest){record=time;try{localStorage.setItem('minette_starquest_v1',String(record))}catch{}}
 title='You did it!';label='QUEST COMPLETE';
 copy='Minette found <strong>all 25 stars!</strong><br>Clear time &nbsp;'+duration(time)+'<br><strong>'+(isBest?'New best time!':'Best &nbsp;'+duration(record))+'</strong>';ok='Play again'
 }
 $('eyebrow').textContent=label;$('title').textContent=title;$('copy').innerHTML=copy;go.textContent=ok;
 veil.hidden=false;$('app').classList.add('modal');go.focus({preventScroll:true})
}
function accept(){
 unlock();
 switch(mode){
 case 'pause':mode=prior;hideDialog();break;
 case 'help':mode=beforeHelp;if(['ready','play'].includes(mode))hideDialog();else show(mode);break;
 case 'lost':start(level);break;
 case 'clear':total+=stageTime;start(level+1);break;
 case 'won':start(0);break
 }
}
function togglePause(){if(mode==='pause'||mode==='help')accept();else if(mode==='ready'||mode==='play')show('pause')}
function toggleSound(){
 muted=!muted;
 $('audio').title=(muted?'Enable sound':'Mute sound')+' (M)';$('audio').ariaLabel=muted?'Enable sound':'Mute sound';
 $('waves').setAttribute('d',muted?'M15 8h2v2h2V8h2v2h-2v4h2v2h-2v-2h-2v2h-2v-2h2v-4h-2z':'M15 8h2v2h2v4h-2v2h-2v-3h2v-2h-2zM17 4h2v2h2v2h2v8h-2v2h-2v2h-2v-2h2v-2h2V8h-2V6h-2z');
 if(!muted){unlock();sfx('star')}
}
const app=$('app'),full=()=>!!document.fullscreenElement||app.classList.contains('full');
function fullIcon(){
 $('expand').ariaLabel=full()?'Exit full screen':'Full screen';$('expand').title=$('expand').ariaLabel+' (F)';
 $('corners').setAttribute('d',full()?'M7 2h3v8H2V7h5zm7 0h3v5h5v3h-8zM2 14h8v8H7v-5H2zm12 0h8v3h-5v5h-3z':'M2 2h8v3H5v5H2zm12 0h8v8h-3V5h-5zM2 14h3v5h5v3H2zm17 0h3v8h-8v-3h5z')
}
async function expand(){
 try{
 if(document.fullscreenElement)await document.exitFullscreen();
 else if(!full()&&app.requestFullscreen)await app.requestFullscreen();
 else app.classList.toggle('full')
 }catch{app.classList.toggle('full')}
 fullIcon()
}
document.addEventListener('fullscreenchange',fullIcon);
go.onclick=accept;again.onclick=()=>start(level);
pause.onclick=togglePause;$('help').onclick=()=>{if(['ready','play'].includes(mode))show('help')};
$('audio').onclick=toggleSound;$('expand').onclick=expand;
for(let el of document.querySelectorAll('button'))el.addEventListener('click',()=>el.blur());
function press(action,id){
 if(mode==='ready')mode='play';
 if(mode!=='play')return;
 unlock();pressed.add(action+id);
 if(action==='jump')jumpBuffer=.12;
 if(action==='drop'&&hero.on&&hero.on.w<480){hero.drop=hero.on;hero.on=null;hero.y+=1;hero.vy=72;hero.grace=0;hero.extra=true}
}
const bindings={ArrowDown:'drop',KeyS:'drop',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump'};
window.addEventListener('keydown',e=>{
 const k=e.code;
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(k==='Enter'&&e.target.tagName==='BUTTON')return;
 if(!bindings[k]&&!['KeyM','KeyP','KeyF','KeyR','Escape','Enter'].includes(k))return;
 e.preventDefault();if(e.repeat)return;
 if(k==='KeyM')toggleSound();
 else if(k==='KeyF'||(k==='Escape'&&app.classList.contains('full')))expand();
 else if(k==='KeyP'||k==='Escape')togglePause();
 else if(k==='KeyR'&&['ready','play','pause','lost'].includes(mode))start(level);
 else if((k==='Space'||k==='Enter')&&!veil.hidden)accept();
 else if(bindings[k])press(bindings[k],k)
});
window.addEventListener('keyup',e=>pressed.delete(bindings[e.code]+e.code));
for(let key of ['left','right','drop','jump']){
 const b=$(key);
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('held');press(key,e.pointerId)};
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>{pressed.delete(key+e.pointerId);b.classList.remove('held')};
 b.oncontextmenu=e=>e.preventDefault()
}
function inactive(){clearInputs();if(mode==='play')show('pause')}
window.addEventListener('blur',inactive);document.addEventListener('visibilitychange',()=>{if(document.hidden)inactive()});
let last=0,accum=0;
function animate(now){
 accum+=min((now-last)/1000,.075);last=now;
 while(accum>=1/120){tick(1/120);accum-=1/120}
 draw();requestAnimationFrame(animate)
}
start(0);requestAnimationFrame(animate);
