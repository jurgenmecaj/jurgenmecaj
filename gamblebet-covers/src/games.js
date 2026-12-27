const GOLD=['#fffbe0','#ffd23c','#b36a00','#5c3400'];
const T=(l,cols=GOLD,glowc='#ffae00',f='Cinzel')=>title(l,f,cols,glowc);
const G={
'lucky-sevens':()=>{bg('#1a0208','#7a0a1e','#120106','#ff5a1f','#ffc84a');coins(26,120,900);
 shadow('#000',50,()=>rr(105,300,690,420,50,lg(0,300,0,720,['#fdfdfd','#8b8f99','#eef0f4','#4a4d57']),'#ffd23c',10),25);
 for(let i=0;i<3;i++)rr(140+i*210,340,200,340,18,lg(0,340,0,680,['#6a6a72','#ffffff','#ffffff','#6a6a72']),'#333',5);
 seven(240,505,.92,-.04);seven(450,500,1.12,0);seven(660,505,.92,.04);shadow('#ffd23c',30,()=>txt('★ JACKPOT ★',450,260,60,'#fff1a8','Bungee','#5a0010'));
 coins(10,720,880);sparks(90,'#ffe27a');T(['LUCKY','SEVENS'])},
'aurora-wheel':()=>{bg('#02081c','#0b3a46','#05040f','#21e3a1','#8f7bff');add(()=>{for(let k=0;k<4;k++){x.lineWidth=R(30,80);x.strokeStyle=['#1dffb044','#7a4dff44','#22c8ff33','#ff4de122'][k];x.beginPath();x.moveTo(-50,140+k*90);x.bezierCurveTo(250,-20+k*70,600,420+k*40,960,80+k*80);x.stroke()}});
 const cx=450,cy=515,r=345,cl=['#e8174b','#ffb400','#0fbf7a','#1b7cff','#8a2be2','#ff5ea8'];shadow('#3dffc0',70,()=>circ(cx,cy,r+32,lg(cx-r,cy-r,cx+r,cy+r,GOLD)));
 for(let i=0;i<18;i++){x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,r,i*TAU/18,(i+1)*TAU/18);x.fillStyle=rg(cx,cy,r,['#ffffff',cl[i%6],cl[i%6],'#120828']);x.fill();x.lineWidth=5;x.strokeStyle='#ffe38a';x.stroke();at(cx,cy,(i+.5)*TAU/18,()=>txt('★♦●'[i%3],r*.78,0,44,'#fffc','serif'))}
 for(let i=0;i<30;i++){const a=i*TAU/30;glow(cx+Math.cos(a)*(r+16),cy+Math.sin(a)*(r+16),24,'#fff0a0');circ(cx+Math.cos(a)*(r+16),cy+Math.sin(a)*(r+16),7,'#fff')}
 gem(cx,cy,.8,['#b6fff0','#17c9a3','#06604f']);poly([[405,130],[495,130],[450,225]],lg(0,130,0,225,GOLD),'#fff',4);sparks(70,'#bfffea');T(['AURORA','WHEEL'],['#f4fffb','#63f2c4','#1a8a86','#0a3a40'],'#21e3a1')},
'velvet-21':()=>{bg('#05071a','#14245e','#03040d','#3759d6','#d9b45a');x.save();x.translate(450,900);x.scale(1,.42);shadow('#000',60,()=>circ(0,0,520,lg(-520,0,520,0,['#3a1d0b','#8a5128','#3a1d0b'])));circ(0,0,470,rg(0,0,470,['#24409c','#101c52']));x.lineWidth=7;x.strokeStyle='#e8c060';x.beginPath();x.arc(0,0,400,0,TAU);x.stroke();x.restore();
 card(345,450,-.24,'A','♠',1.2);card(580,480,.2,'K','♥',1.2);stack(130,830,9,'#b5102a');stack(775,840,12,'#141418');stack(670,880,6,'#1565c0');stack(235,885,5,'#1d8a4a');
 shadow('#ffc83c',40,()=>txt('21',450,185,130,'#ffe79a','Bungee','#3a2100'));sparks(70,'#ffe9a8');T(['VELVET 21'])},
'midnight-roulette':()=>{bg('#120303','#3b0d0d','#080202','#c9521f','#ffcf6a');x.save();x.translate(450,540);x.scale(1,.72);
 shadow('#000',70,()=>circ(0,0,400,lg(-400,-400,400,400,['#a0582a','#3b1a08','#8a4a20','#2a1205'])),40);circ(0,0,352,lg(-350,-350,350,350,GOLD));circ(0,0,336,'#1a0a04');
 for(let i=0;i<37;i++){x.beginPath();x.moveTo(0,0);x.arc(0,0,322,i*TAU/37,(i+1)*TAU/37);x.fillStyle=i==0?'#0a8f4d':i%2?'#c4102c':'#111114';x.fill();x.lineWidth=3;x.strokeStyle='#e9c766';x.stroke();at(0,0,(i+.5)*TAU/37,()=>{x.translate(292,0);x.rotate(Math.PI/2);txt(String((i*19)%37),0,0,26,'#fff','Bungee')})}
 circ(0,0,250,'#0000005a');circ(0,0,200,rg(0,0,200,['#c98848','#6a3514','#2b1206'],-60,-60));circ(0,0,80,lg(-80,-80,80,80,GOLD));for(let i=0;i<4;i++)at(0,0,i*Math.PI/2+.4,()=>{rr(0,-13,170,26,13,lg(0,-13,0,13,GOLD));circ(170,0,28,rg(170,0,28,['#fff8d0','#b36a00']))});circ(0,0,40,rg(0,0,40,['#fff','#c98a10','#5c3400']));x.restore();
 trail(622,395,-190,-90,26,'#ffffff');ball(622,395,34,'#e8e4da');coins(8,110,290);stack(120,880,6,'#b5102a',58);stack(790,875,8,'#1d8a4a',58);sparks(60,'#ffd98a');shadow('#ffd23c',30,()=>txt('☾',450,190,120,'#ffe9a0','serif'));T(['MIDNIGHT','ROULETTE'])},
'hyper-dice':()=>{bg('#0a0220','#24065a','#04010d','#b014ff','#22e4ff');for(let i=0;i<26;i++)trail(R(150,900),R(120,850),-R(150,420),R(90,240),R(4,14),i%2?'#ff2a6d':'#22e4ff');
 die(315,400,205,-.3,['#ff6a8a','#e1103c','#5c0018']);die(610,660,190,.33,['#6ad6ff','#1166f0','#04185c']);die(700,235,75,.6,['#d79bff','#8b2be2','#2d0860']);die(160,780,65,-.7,['#ffe07a','#f59b00','#6a3300']);sparks(110,'#9ff3ff');T(['HYPER','DICE'],['#ffffff','#6ff0ff','#7a2cff','#24065a'],'#22e4ff','Bungee')},
'crystal-mines':()=>{bg('#030a12','#0b2a33','#020406','#18d6c2','#7cf7ff');poly([[0,0],[900,0],[900,260],[760,150],[640,230],[520,90],[390,190],[260,80],[150,250],[0,180]],'#050a10');
 const E=['#b8ffd9','#14c977','#06603a'],S=['#bfe0ff','#2475f5','#0b2f80'],A=['#eccbff','#9b3cf0','#43107a'];
 [[90,880,380,55,.3,A],[190,900,250,42,-.1,S],[810,880,420,60,-.32,E],[710,900,240,40,.12,A],[30,560,200,34,1.1,E],[880,520,220,36,-1.1,S],[300,905,150,30,-.4,E],[610,910,170,32,.45,S]].forEach(s=>shard(...s));
 glow(450,500,330,'#7cf7ff',.6);gem(450,480,2.35,['#e8feff','#4fd8ff','#1173b8']);gem(215,700,.8,E,-.3);gem(700,710,.85,['#ffc0cf','#f0245a','#80082a'],.3);
 const bx=700,by=260;for(let i=0;i<10;i++)at(bx,by,i*TAU/10,()=>poly([[55,-12],[100,0],[55,12]],'#59606c'));ball(bx,by,68,'#2b3140');star(bx-6,by-6,14,'#ff3b30');sparks(80,'#aef8ff');T(['CRYSTAL','MINES'],['#f4ffff','#66e9ff','#1479b8','#06304a'],'#22d8ff')},
'prism-drop':()=>{bg('#0a0626','#1c1060','#05030f','#4a3bff','#ff6ad5');const cl=['#ff3b6b','#ff9f1c','#ffe52c','#2ee66b','#21c4ff','#8a5cff','#ff4fd8'];
 for(let r=0;r<9;r++)for(let i=0;i<=r+1;i++){const a=450+(i-(r+1)/2)*78,b=160+r*55;glow(a,b,26,cl[r%7],.8);circ(a,b,11,rg(a,b,11,['#fff',cl[r%7]],a-3,b-3))}
 cl.forEach((k,i)=>{const a=107+i*99;shadow(k,30,()=>rr(a,700,88,80,14,lg(0,700,0,780,['#fff',k,'#180a30']),'#fff',3));txt(['10','5','2','1','2','5','10'][i]+'×',a+44,740,30,'#160828','Bungee')});
 let p=[[450,100],[422,187],[478,242],[450,297],[506,352],[478,407],[560,480]];cl.forEach((k,j)=>add(()=>{x.strokeStyle=k;x.lineWidth=5;x.globalAlpha=.85;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0]+(j-3)*5,q[1]):x.moveTo(q[0]+(j-3)*5,q[1]));x.stroke()}));
 glow(560,490,200,'#ffffff',.55);ball(560,490,82,'#b9a8ff');gem(560,490,.55,['#fff','#ff8ae0','#4fd0ff']);sparks(60,'#d8c8ff');T(['PRISM','DROP'],['#ffffff','#ff9be6','#6a4bff','#1c0a60'],'#ff6ad5','Bungee')},
'rocket-rush':()=>{bg('#03020f','#190b45','#2a0a2a','#ff5b14','#6aa8ff');add(()=>{for(let i=0;i<240;i++){x.globalAlpha=R(.2,1);circ(R(0,W),R(0,900),R(.6,2.4),'#fff')}});
 circ(760,1230,520,rg(760,1230,520,['#6fc3ff','#1b4fb0','#07123a'],600,900));
 shadow('#2dff8a',35,()=>{x.strokeStyle=lg(60,850,780,150,['#0f9d58','#4dff9e','#fff']);x.lineWidth=16;x.beginPath();x.moveTo(50,850);x.bezierCurveTo(330,830,520,700,650,330);x.stroke()});
 at(622,365,.55,()=>{add(()=>{[[95,520,'#ff3b00'],[65,400,'#ffa200'],[35,260,'#fff6c0']].forEach(([w,h,k])=>poly([[-w,150],[0,150+h],[w,150]],lg(0,150,0,150+h,[k,k+'00'])))});
  poly([[-75,40],[-170,190],[-60,140]],'#c4102c','#ff8a8a');poly([[75,40],[170,190],[60,140]],'#c4102c','#ff8a8a');
  shadow('#000',30,()=>{x.beginPath();x.moveTo(0,-260);x.bezierCurveTo(120,-150,110,80,70,160);x.lineTo(-70,160);x.bezierCurveTo(-110,80,-120,-150,0,-260);x.fillStyle=lg(-100,0,100,0,['#7d8796','#ffffff','#c9d0db','#4a5263']);x.fill()});
  x.save();x.clip();x.fillStyle='#d4142f';x.fillRect(-120,-270,240,115);x.fillRect(-120,110,240,22);x.restore();circ(0,-55,52,lg(-52,-107,52,-3,GOLD));circ(0,-55,39,rg(0,-55,39,['#d8fbff','#1d8fe0','#06244e'],-12,-68))});
 [[150,300,50],[240,520,34],[790,620,44],[130,700,30],[800,180,28]].forEach(([a,b,r])=>coin(a,b,r,R(-1,1),.75));shadow('#2dff8a',40,()=>txt('×100',245,185,104,'#8dffc0','Bungee','#04301a'));sparks(40,'#ffd08a');T(['ROCKET','RUSH'],['#fff7d0','#ffad1f','#e8261c','#5c0a0a'],'#ff5b14','Bungee')},
'starfall-keno':()=>{bg('#050420','#1b1466','#070318','#6b3cff','#ffd45a');add(()=>{for(let i=0;i<260;i++){x.globalAlpha=R(.2,1);circ(R(0,W),R(0,900),R(.6,2.2),'#fff')}});
 [[450,470,165,'#f5a400','7'],[210,300,95,'#1e66f0','21'],[715,285,105,'#e0218a','38'],[180,660,115,'#12b76a','4'],[735,665,120,'#8a2be2','64'],[465,790,80,'#e8273c','11'],[520,185,60,'#10b8d8','80'],[80,470,48,'#e8273c','2'],[830,470,52,'#f5a400','50']].forEach(([a,b,r,k,n])=>{trail(a,b,r*2.6,-r*2.4,r*1.5,k);ball(a,b,r,k,n)});
 sparks(70,'#fff0b0');T(['STARFALL','KENO'],['#ffffff','#ffd966','#c9791a','#4a2a6a'],'#ffd45a')},
'sky-citadel':()=>{bg('#1a2a7a','#7a5ad0','#f09a70','#ffd27a','#fff2c0');const cloud=(a,b,s,c)=>{for(let i=0;i<16;i++){const u=a+R(-130,130)*s,v=b+R(-25,35)*s,r=R(40,85)*s;circ(u,v,r,rg(u,v,r,[c,c,c.slice(0,7)+'00'],u,v-r*.3))}};cloud(150,300,.9,'#ffffffaa');cloud(770,230,1,'#ffffff99');
 poly([[170,650],[730,650],[640,760],[560,740],[470,900],[390,770],[300,790]],lg(0,650,0,900,['#7b5a48','#2c1d30']));rr(165,625,570,45,20,lg(0,625,0,670,['#8ee06a','#2f7d3a']));
 const tower=(a,b,w,h)=>{rr(a-w/2,b-h,w,h,8,lg(a-w/2,0,a+w/2,0,['#8d86ad','#fffaf0','#6f678f']));poly([[a-w*.72,b-h],[a,b-h-w*1.35],[a+w*.72,b-h]],lg(a-w,0,a+w,0,['#1f7fd0','#7fe3ff','#143a80']),'#ffe38a',4);circ(a,b-h-w*1.35,9,'#ffe38a');for(let y=b-h+35;y<b-50;y+=80){glow(a,y,34,'#ffd060');rr(a-11,y-18,22,38,11,'#ffd76a')}};
 tower(240,640,100,230);tower(660,640,100,250);tower(340,640,95,320);tower(560,640,95,300);tower(450,640,150,370);rr(390,540,120,105,[60,60,0,0],'#2a1830','#ffd23c',7);
 gem(450,120,.6,['#fff6c0','#ffc02c','#a85c00']);cloud(170,800,1.2,'#ffffffdd');cloud(720,815,1.3,'#ffeef4dd');coins(9,330,850);sparks(50,'#fff3b0');T(['SKY','CITADEL'],GOLD,'#ffd27a')},
'golden-flip':()=>{bg('#0b0702','#3a2604','#050301','#ffb200','#ffd966');add(()=>{x.lineWidth=14;x.strokeStyle='#ffcf4a66';for(let i=0;i<4;i++){x.beginPath();x.ellipse(450,500,330+i*35,120+i*25,-.35,.3+i,3.6+i);x.stroke()}});
 for(let i=60;i>0;i-=4)at(450+i,500,-.2,()=>{x.scale(.86,1);circ(0,0,300,i%8?'#8a5200':'#c98a10')});at(450,500,-.2,()=>{x.scale(.86,1);shadow('#ffb200',70,()=>circ(0,0,300,lg(-300,-300,300,300,['#fffbe0','#ffc21f','#8a4f00','#ffd84d','#fff2a0'])));circ(0,0,248,lg(300,300,-300,-300,['#fff1a0','#e89f0e','#8a4f00']));
  for(let i=0;i<60;i++)at(0,0,i*TAU/60,()=>circ(273,0,7,'#fff3b0'));shadow('#5c3400',12,()=>txt('☀',0,10,310,lg(0,-150,0,150,['#fffce0','#ffcb2c']),'serif'),8)});
 coins(14,110,900);coin(190,760,105,-.3,1,'☾');sparks(120,'#ffe27a');T(['GOLDEN','FLIP'])},
'neon-hilo':()=>{bg('#0c0225','#3a0a5e','#05010f','#ff1fb4','#18f0ff');add(()=>{x.strokeStyle='#ff2ad488';x.lineWidth=3;for(let i=-9;i<=9;i++){x.beginPath();x.moveTo(450+i*22,640);x.lineTo(450+i*190,1200);x.stroke()}for(let k=0;k<10;k++){const y=640+k*k*6+k*8;x.beginPath();x.moveTo(0,y);x.lineTo(900,y);x.stroke()}});
 const arrow=(a,b,d,k)=>at(a,b,0,()=>{x.scale(1,d);shadow(k,50,()=>poly([[0,-125],[115,15],[45,15],[45,125],[-45,125],[-45,15],[-115,15]],k+'55',k,11))});
 arrow(170,265,1,'#18f0ff');arrow(735,760,-1,'#ff2ad4');card(355,520,-.17,'7','♠',1.15,'#18f0ff');card(575,485,.17,'Q','♥',1.15,'#ff2ad4');txt('HI',735,230,110,'#baffff','Bungee','#055');txt('LO',165,785,110,'#ffc2f0','Bungee','#604');sparks(60,'#b8f8ff');T(['NEON','HI-LO'],['#ffffff','#ff8be4','#c4108f','#3a0a5e'],'#ff1fb4','Bungee')},
'ember-fruits':()=>{bg('#120300','#4a0f00','#090100','#ff4d00','#ffb02a');flames(46,900,'#ff2a00','#ffb300');
 const citrus=(a,b,r,k,in_)=>{circ(a,b,r,k);circ(a,b,r*.86,'#fff4d0');for(let i=0;i<9;i++){x.beginPath();x.moveTo(a,b);x.arc(a,b,r*.78,i*TAU/9+.05,(i+1)*TAU/9-.05);x.fillStyle=in_;x.fill()}};
 shadow('#ffae00',40,()=>citrus(245,375,140,'#ff8a00','#ffa81f'));shadow('#ffe000',40,()=>citrus(690,365,120,'#ffd000','#ffe54a'));
 at(450,330,0,()=>{shadow('#ffd23c',50,()=>{x.beginPath();x.moveTo(-160,110);x.bezierCurveTo(-90,60,-130,-150,0,-160);x.bezierCurveTo(130,-150,90,60,160,110);x.closePath();x.fillStyle=lg(-160,0,160,0,['#a96400','#fff3a0','#ffc21f','#8a5200']);x.fill()});ball(0,135,38,'#f5a400');ball(0,-170,24,'#f5a400')});
 cherry(330,650,1.45);x.save();x.translate(650,600);shadow('#ff3030',40,()=>{x.beginPath();x.arc(0,0,185,0,Math.PI);x.fillStyle='#14803c';x.fill()});x.beginPath();x.arc(0,0,166,0,Math.PI);x.fillStyle='#e8f8c8';x.fill();x.beginPath();x.arc(0,0,148,0,Math.PI);x.fillStyle=rg(0,0,148,['#ff6a6a','#e3102f']);x.fill();for(let i=0;i<9;i++)circ(-110+i*27,35+(i%2)*40,8,'#1a0500');x.restore();
 flames(14,930,'#ff4400','#ffd000');sparks(150,'#ffb347');T(['EMBER','FRUITS'],['#fffbe0','#ffa51f','#d1200a','#4a0800'],'#ff4d00')},
'volt-fruits':()=>{bg('#020818','#052a5c','#01030a','#1b8cff','#7fe8ff');const bolt=(a,b,a2,b2,w)=>{let p=[[a,b]];for(let i=1;i<9;i++)p.push([a+(a2-a)*i/9+R(-45,45),b+(b2-b)*i/9+R(-30,30)]);p.push([a2,b2]);add(()=>{shadow('#38c8ff',30,()=>{x.strokeStyle='#bff4ff';x.lineWidth=w;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()})})};
 for(let i=0;i<11;i++){const a=i*TAU/11;bolt(450,500,450+Math.cos(a)*520,500+Math.sin(a)*520,R(2,7))}
 const p=[[520,150],[250,540],[420,540],[340,860],[680,410],[490,410],[620,150]];for(let i=22;i>0;i-=2)at(i,i,0,()=>poly(p,'#8a4a00'));shadow('#ffe42c',80,()=>poly(p,lg(250,150,680,860,['#fffde0','#ffe42c','#ff9d00']),'#fff',8));
 cherry(180,310,.95);seven(745,690,.7,.22);ball(175,760,85,'#8ae01c');ball(735,285,78,'#ff9a14');txt('2×',450,205,0,'#fff');glow(450,500,200,'#ffffff',.3);sparks(120,'#aef0ff');T(['VOLT','FRUITS'],['#ffffff','#ffe94a','#e08a00','#3a2400'],'#38c8ff','Bungee')},
'jade-temple':()=>{bg('#02140c','#0a5236','#010704','#2fe09a','#e8c766');
 for(let i=0;i<5;i++){const w=760-i*120,y=780-i*92;shadow('#000',25,()=>rr(450-w/2,y-92,w,92,6,lg(0,y-92,0,y,['#5f8a72','#1f4434']),'#e8c766',4));for(let k=0;k<w/70-1;k++)txt('◈',450-w/2+60+k*70,y-46,36,'#9fe0bd88','serif')}
 rr(405,420,90,360,4,lg(405,0,495,0,['#0b2418','#1d4a35','#0b2418']),'#e8c766',3);
 x.save();x.translate(0,70);glow(450,300,300,'#3dffb0',.7);const face=[[330,170],[450,120],[570,170],[590,330],[520,430],[380,430],[310,330]];shadow('#3dffb0',60,()=>poly(face,rg(450,280,220,['#d8fff0','#35c98f','#06452f'],390,200),'#ffd85a',10));
 poly([[320,175],[280,70],[370,135],[450,40],[530,135],[620,70],[580,175]],lg(0,40,0,175,GOLD),'#fff3b0',4);gem(450,160,.32,['#ffc0cf','#f0245a','#80082a']);
 for(const d of[-1,1]){poly([[450+d*25,265],[450+d*105,245],[450+d*85,295],[450+d*35,295]],'#032016','#ffd85a',5);star(450+d*65,273,13,'#fff27a');circ(450+d*150,310,30,lg(450+d*150-30,280,450+d*150+30,340,GOLD))}
 poly([[450,290],[420,355],[480,355]],'#1c7a55');rr(390,375,120,26,12,'#032016','#ffd85a',5);
 add(()=>{x.strokeStyle='#1f9a4a';x.globalAlpha=.9});for(const d of[-1,1])for(let i=0;i<14;i++)at(450+d*(400-R(0,60)),80+i*55,d*R(.3,1.4),()=>{x.beginPath();x.ellipse(0,0,R(35,70),R(12,24),0,0,TAU);x.fillStyle=lg(-50,0,50,0,['#0c5a2a','#3fbf5a']);x.fill()});
 x.restore();coins(12,500,880);sparks(70,'#c8ffe0');T(['JADE','TEMPLE'],GOLD,'#3dffb0')},
'pearl-lagoon':()=>{bg('#021526','#0a4a6a','#01070f','#38d6e8','#ffd9f0');const shell=(dy,open)=>{const p=[];for(let i=0;i<=11;i++){const a=Math.PI+i*Math.PI/11;p.push([450+Math.cos(a)*370,dy+Math.sin(a)*370*open])}
  x.beginPath();x.moveTo(450,dy+(open>0?60:-60));x.lineTo(...p[0]);for(let i=1;i<p.length;i++){const m=[(p[i-1][0]+p[i][0])/2,(p[i-1][1]+p[i][1])/2];x.quadraticCurveTo(450+(m[0]-450)*1.13,dy+(m[1]-dy)*1.16,...p[i])}x.closePath();shadow('#ff9ad8',40,()=>{x.fillStyle=rg(450,dy,390,['#fff4fb','#f3a8d0','#8a5ab8','#3a2a6a']);x.fill()});
  for(const q of p){x.strokeStyle='#fff6';x.lineWidth=5;x.beginPath();x.moveTo(450,dy+(open>0?50:-50));x.lineTo(...q);x.stroke()}};
 shell(570,1);shell(640,-.55);glow(450,560,280,'#ffffff',.55);shadow('#ffffff',60,()=>circ(450,550,155,rg(450,550,165,['#ffffff','#f4e9ff','#c9b6e8','#7a68a8'],395,490)));circ(400,495,30,'#fffd');
 for(let i=0;i<30;i++){const a=R(0,W),b=R(100,900),r=R(6,24);x.strokeStyle='#bff4ff88';x.lineWidth=2;x.beginPath();x.arc(a,b,r,0,TAU);x.stroke();circ(a-r*.3,b-r*.3,r*.18,'#fffa')}const fish=(a,b,sc,k,d)=>at(a,b,0,()=>{x.scale(sc*d,sc);shadow(k,20,()=>{x.beginPath();x.ellipse(0,0,70,40,0,0,TAU);x.fillStyle=lg(0,-40,0,40,['#fff',k,k]);x.fill();poly([[-55,0],[-115,-42],[-115,42]],k)});circ(38,-10,9,'#fff');circ(41,-10,5,'#123')});
 fish(175,190,1,'#ffb020',1);fish(735,330,.8,'#2fe0c0',-1);fish(140,800,.7,'#ff5ea8',1);
 const coral=(a,b,ang,len,n,k)=>{if(n<1)return;const u=a+Math.sin(ang)*len,v=b-Math.cos(ang)*len;x.strokeStyle=k;x.lineCap='round';x.lineWidth=n*7;x.beginPath();x.moveTo(a,b);x.lineTo(u,v);x.stroke();coral(u,v,ang-.55,len*.75,n-1,k);coral(u,v,ang+.45,len*.75,n-1,k)};
 coral(90,900,.15,105,4,'#ff5a7a');coral(815,900,-.15,115,4,'#ff8a3c');
 at(760,560,.25,()=>shadow('#ffd23c',30,()=>{rr(-9,-200,18,420,9,lg(-9,0,9,0,GOLD));rr(-80,-170,160,18,9,lg(0,-170,0,-152,GOLD));for(const q of[-72,0,72]){rr(q-8,-270,16,110,8,lg(q-8,0,q+8,0,GOLD));poly([[q-24,-255],[q,-315],[q+24,-255]],'#ffd23c','#fff3b0',3)}}));
 sparks(60,'#ffe6fb');T(['PEARL','LAGOON'],['#ffffff','#ffd1ee','#b477c9','#3a2a6a'],'#ff9ad8')},
'sky-ace':()=>{bg('#06184a','#2a6fc9','#f2a257','#ffd27a','#fff0c0');for(let i=0;i<30;i++){const a=R(0,W),b=R(650,930),r=R(50,130);circ(a,b,r,rg(a,b,r,['#ffffffcc','#ffffff55','#ffffff00'],a,b-30))}
 trail(400,540,-520,250,90,'#ffffff');at(470,480,-.35,()=>{const red=lg(0,-90,0,90,['#ff7a6a','#d4142f','#6a0014']);
  shadow('#000',35,()=>poly([[-20,-10],[-130,-290],[-30,-300],[110,-10]],lg(0,-300,0,0,['#ff5a4a','#8a0018']),'#ffd23c',6),25);
  shadow('#000',30,()=>{x.beginPath();x.moveTo(300,0);x.bezierCurveTo(270,-90,80,-95,-60,-60);x.lineTo(-300,-20);x.lineTo(-300,20);x.bezierCurveTo(-120,90,200,110,300,0);x.fillStyle=red;x.fill();x.lineWidth=6;x.strokeStyle='#ffd23c';x.stroke()},20);
  poly([[-240,-15],[-320,-140],[-270,-145],[-170,-30]],'#d4142f','#ffd23c',5);x.beginPath();x.ellipse(40,-62,90,45,0,Math.PI,TAU);x.fillStyle=lg(-50,-110,130,-60,['#e8fbff','#2a9ae0','#06244e']);x.fill();
  poly([[10,25],[-110,300],[20,295],[150,25]],red,'#ffd23c',6);x.save();x.scale(.3,1);circ(1030,0,150,'#ffffff33');x.restore();circ(305,0,26,lg(280,-26,330,26,GOLD));txt('★',-20,15,80,'#ffe38a','serif')});
 card(155,240,-.4,'A','♠',.55);card(775,720,.35,'A','♦',.5);coins(8,120,380);sparks(40,'#fff6c8');T(['SKY ACE'])},
'barnyard-run':()=>{bg('#2a4a9a','#f08a4a','#7a2a10','#ffd23c','#fff0a0');circ(450,330,190,rg(450,330,190,['#fffbe0','#ffd23c','#ffd23c00']));
 x.fillStyle=lg(0,650,0,900,['#7cbf3a','#2e6a1c']);x.beginPath();x.moveTo(0,700);x.bezierCurveTo(250,610,600,760,900,650);x.lineTo(900,1200);x.lineTo(0,1200);x.fill();
 shadow('#000',35,()=>poly([[220,720],[220,430],[300,310],[450,245],[600,310],[680,430],[680,720]],lg(220,0,680,0,['#8a1220','#e23a36','#8a1220']),'#fff1d0',12));
 x.strokeStyle='#fff1d0';x.lineWidth=14;x.beginPath();x.moveTo(190,445);x.lineTo(292,298);x.lineTo(450,225);x.lineTo(608,298);x.lineTo(710,445);x.stroke();
 rr(330,500,240,220,6,'#5a0a14','#fff1d0',12);x.beginPath();x.moveTo(330,500);x.lineTo(570,720);x.moveTo(570,500);x.lineTo(330,720);x.moveTo(450,500);x.lineTo(450,720);x.stroke();circ(450,385,52,'#fff1d0');txt('★',450,390,75,'#c4182a','serif');
 x.save();x.beginPath();x.moveTo(0,735);x.lineTo(900,700);x.lineTo(900,900);x.lineTo(0,940);x.closePath();x.fillStyle=lg(0,700,0,940,['#6a6470','#2c2a33']);x.fill();x.restore();
 x.setLineDash([60,45]);x.strokeStyle='#ffe27a';x.lineWidth=10;x.beginPath();x.moveTo(0,835);x.lineTo(900,798);x.stroke();x.setLineDash([]);
 const el=(a,b,rx,ry,rot,f)=>{x.beginPath();x.ellipse(a,b,rx,ry,rot,0,TAU);x.fillStyle=f;x.fill()};
 at(590,720,-.08,()=>{x.strokeStyle='#f59b00';x.lineWidth=14;x.lineCap='round';for(const [a,b] of[[-40,-75],[35,75]]){x.beginPath();x.moveTo(a,90);x.lineTo(b,165);x.lineTo(b+35,168);x.stroke()}
  shadow('#000',30,()=>el(0,20,115,100,0,rg(0,20,140,['#ffffff','#fff6e8','#cfc2b0'],-30,-20)));poly([[-95,-10],[-185,-80],[-160,0],[-190,30],[-100,60]],'#f2e9da');el(-20,35,65,42,.3,'#e8dccb');
  el(70,-90,68,66,0,rg(70,-90,80,['#fff','#f4ead8'],50,-110));for(const q of[35,68,100])circ(q,-158+Math.abs(68-q)*.3,24,'#e0182e');el(122,-38,16,30,0,'#e0182e');poly([[130,-105],[190,-80],[128,-62]],'#ffab00','#a85c00',3);circ(92,-100,15,'#14100c');circ(97,-106,5,'#fff')});
 at(190,745,.04,()=>{el(0,100,95,85,0,'#8a5226');shadow('#000',30,()=>el(0,-10,105,95,0,rg(0,-10,130,['#e0a764','#a8682f'],-30,-40)));for(const d of[-1,1])el(d*100,-35,38,80,d*-.35,'#5c3013');el(0,35,62,48,0,'#f6dcb4');el(0,8,26,19,0,'#1c0f08');for(const d of[-1,1]){circ(d*38,-35,15,'#fff');circ(d*36,-33,9,'#140a04');x.strokeStyle='#3a1c08';x.lineWidth=11;x.beginPath();x.moveTo(d*70,-75);x.lineTo(d*16,-55);x.stroke()}rr(-30,52,60,26,10,'#5a0a14');for(const q of[-18,0,18])poly([[q-8,52],[q,68],[q+8,52]],'#fff')});
 coins(10,110,520);sparks(45,'#fff3a0');T(['BARNYARD','RUN'],GOLD,'#ffd23c','Bungee')},
'comet-crossing':()=>{bg('#040418','#1c1452','#14041c','#ff7a2a','#7fd8ff');add(()=>{for(let i=0;i<220;i++){x.globalAlpha=R(.2,1);circ(R(0,W),R(0,900),R(.6,2.3),'#fff')}});
 for(let i=0;i<4;i++){const y=560+i*92;poly([[0,y],[900,y-70],[900,y-4],[0,y+66]],lg(0,y,900,y,['#2a1a66','#4a2a8a','#2a1a66']),'#8f7bff',3);txt(['1.2×','1.6×','2.4×','5×'][i],815,y-30,34,'#8dffc0','Bungee')}
 [[250,240,70],[690,500,58],[170,600,44],[760,170,36]].forEach(([a,b,r])=>{trail(a,b,r*4.2,-r*2.6,r*1.6,'#ff6a00');trail(a,b,r*3,-r*1.9,r,'#ffe27a');ball(a,b,r,'#c2551c');circ(a-r*.2,b+r*.3,r*.2,'#5a2008aa');circ(a+r*.4,b-r*.1,r*.14,'#5a2008aa')});
 at(455,560,-.06,()=>{glow(0,0,260,'#7fd8ff',.5);const w=lg(-90,0,90,0,['#aab4c8','#ffffff','#8b96ad']),o=lg(-90,0,90,0,['#d85a10','#ffa03c','#b8450a']);
  for(const d of[-1,1]){at(d*55,120,d*-.25,()=>{rr(-30,0,60,120,30,w);rr(-38,90,76,48,20,o)});at(d*88,-5,d*-.8,()=>{rr(-25,0,50,125,25,w);circ(0,128,30,'#ff8a20')})}
  shadow('#000',30,()=>rr(-90,-30,180,190,60,o));rr(-48,20,96,62,14,'#eef2f8');for(let i=0;i<3;i++)circ(-24+i*24,51,8,['#e0182e','#1db954','#1e66f0'][i]);
  shadow('#000',35,()=>circ(0,-135,135,rg(0,-135,150,['#ffffff','#e4e9f2','#8b96ad'],-45,-180)));rr(-100,-205,200,135,62,lg(-100,-205,100,-70,['#0a1640','#2a6ae0','#051030']),'#ffa03c',9);at(-48,-172,-.5,()=>rr(-34,-13,68,26,13,'#ffffffaa'));
  x.strokeStyle='#ccd4e2';x.lineWidth=8;x.beginPath();x.moveTo(0,-268);x.lineTo(0,-312);x.stroke();circ(0,-318,18,'#4dff9e');star(0,-318,13,'#4dff9e')});
 coins(8,110,520);sparks(50,'#ffd08a');T(['COMET','CROSSING'],['#ffffff','#ffc05a','#e8461c','#4a0f3a'],'#ff7a2a','Bungee')},
};
const FRAME={'aurora-wheel':'#46e6b4','hyper-dice':'#4fd8ff','crystal-mines':'#4fd8ff','prism-drop':'#c77bff','neon-hilo':'#ff4fc8','volt-fruits':'#4fc0ff','jade-temple':'#4fd99a','pearl-lagoon':'#f3a8d0'};
window.draw=(k)=>{seed=[...k].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>1||1;x.clearRect(0,0,W,H);const t=window.title;let args;window.title=(...a)=>args=a;G[k]();window.title=t;frame(FRAME[k]||'#e0ac34');t(...args);return c.toDataURL('image/jpeg',.92)};
window.keys=Object.keys(G);
