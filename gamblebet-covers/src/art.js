const W=900,H=1200,c=document.querySelector('canvas'),x=c.getContext('2d');
let seed=1;const R=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*(seed/2147483647)};
const TAU=Math.PI*2;
function lg(x0,y0,x1,y1,s){const g=x.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>g.addColorStop(i/(s.length-1),c));return g}
function rg(cx,cy,r,s,fx=cx,fy=cy){const g=x.createRadialGradient(fx,fy,0,cx,cy,r);s.forEach((c,i)=>g.addColorStop(i/(s.length-1),c));return g}
function circ(a,b,r,f){x.beginPath();x.arc(a,b,r,0,TAU);x.fillStyle=f;x.fill()}
function poly(p,f,s,w=3){x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=w;x.stroke()}}
function rr(a,b,w,h,r,f,s,lw=4){x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}}
function at(a,b,rot,fn){x.save();x.translate(a,b);x.rotate(rot);fn();x.restore()}
function shadow(col,blur,fn,dy=0){x.save();x.shadowColor=col;x.shadowBlur=blur;x.shadowOffsetY=dy;fn();x.restore()}
function add(fn){x.save();x.globalCompositeOperation='lighter';fn();x.restore()}
function glow(a,b,r,col,al=1){add(()=>{x.globalAlpha=al;circ(a,b,r,rg(a,b,r,[col,col+'00']))})}
function bg(top,mid,bot,halo,ray){x.fillStyle=lg(0,0,0,H,[top,mid,bot]);x.fillRect(0,0,W,H);
 add(()=>{for(let i=0;i<22;i++){const a=i/22*TAU+R(-.05,.05),d=R(.02,.07);x.globalAlpha=R(.04,.13);poly([[450,500],[450+Math.cos(a-d)*1300,500+Math.sin(a-d)*1300],[450+Math.cos(a+d)*1300,500+Math.sin(a+d)*1300]],rg(450,500,850,[ray,ray+'00']))}});
 glow(450,500,560,halo,.75);
 add(()=>{for(let i=0;i<46;i++){const r=R(8,44),a=R(0,W),b=R(0,H);x.globalAlpha=R(.05,.22);circ(a,b,r,rg(a,b,r,[ray,ray,ray+'00']))}})}
function star(a,b,r,col='#ffffff'){glow(a,b,r*1.3,col,.8);add(()=>{x.fillStyle=col;for(const rot of[0,Math.PI/2])at(a,b,rot,()=>poly([[-r*2.2,0],[0,-r*.14],[r*2.2,0],[0,r*.14]],col))})}
function sparks(n,col){add(()=>{for(let i=0;i<n;i++){x.globalAlpha=R(.3,1);circ(R(0,W),R(0,960),R(1,3.6),col)}});for(let i=0;i<9;i++)star(R(60,840),R(60,900),R(7,17),col)}
function coin(a,b,r,rot=0,tilt=.8,emb='★'){at(a,b,rot,()=>{x.scale(1,tilt);shadow('rgba(0,0,0,.5)',20,()=>circ(0,r*.16,r,'#8a5200'),10);
 circ(0,0,r,lg(-r,-r,r,r,['#fff6b0','#ffc21f','#a96400','#ffd84d']));circ(0,0,r*.78,lg(r,r,-r,-r,['#fff1a0','#f0a914','#9a5b00']));
 x.fillStyle='#fff3a8';x.font=`900 ${r}px serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(emb,0,r*.05)})}
function coins(n,y0,y1){for(let i=0;i<n;i++)coin(R(40,860),R(y0,y1),R(22,52),R(-1,1),R(.45,1))}
function txt(t,a,b,size,fill,font='Cinzel',stroke){x.font=`${size}px ${font}`;x.textAlign='center';x.textBaseline='middle';if(stroke){x.lineWidth=size*.1;x.strokeStyle=stroke;x.strokeText(t,a,b)}x.fillStyle=fill;x.fillText(t,a,b)}
function seven(a,b,s,rot=0){at(a,b,rot,()=>{x.scale(s,s);const p=[[-90,-110],[95,-110],[95,-60],[20,110],[-55,110],[15,-48],[-40,-48],[-45,-25],[-90,-25]];
 shadow('#ffd23c',35,()=>poly(p,'#7a0010'));for(let i=14;i>0;i--)at(i*.6,i,0,()=>poly(p,'#7a0010'));poly(p,lg(0,-110,0,110,['#ff8a7a','#f4142c','#9c0016']),'#ffdf6b',9);
 poly([[-80,-100],[85,-100],[85,-80],[-80,-70]],'rgba(255,255,255,.4)')})}
function card(a,b,rot,rank,suit,s=1,neon){at(a,b,rot,()=>{x.scale(s,s);const red=suit==='♥'||suit==='♦',col=neon||(red?'#d0102c':'#14161f');
 shadow(neon||'rgba(0,0,0,.65)',40,()=>rr(-130,-185,260,370,22,neon?lg(0,-185,0,185,['#1b1140','#07040f']):lg(-130,-185,130,185,['#ffffff','#e6e2da'])),neon?0:20);
 rr(-130,-185,260,370,22,null,neon||'#c9a44a',neon?9:5);if(neon)shadow(neon,25,()=>rr(-112,-167,224,334,14,null,neon,2));
 txt(rank,-88,-138,58,col,'Bungee');txt(suit,-88,-84,52,col,'serif');txt(suit,0,18,200,col,'serif');at(88,138,Math.PI,()=>txt(rank,0,0,58,col,'Bungee'))})}
function chip(a,b,r,col,tilt=.45){for(let k=0;k<1;k++)at(a,b,0,()=>{x.scale(1,tilt);circ(0,r*.3,r,'#111');circ(0,0,r,col);for(let i=0;i<8;i++)at(0,0,i*TAU/8,()=>rr(-r*.13,-r,r*.26,r*.24,2,'#fff'));circ(0,0,r*.62,'#fff');circ(0,0,r*.52,col);txt('★',0,2,r*.55,'#ffe9a0','serif')})}
function stack(a,b,n,col,r=62){for(let i=0;i<n;i++)chip(a+R(-4,4),b-i*17,r,col)}
function gem(a,b,s,cols,rot=0){at(a,b,rot,()=>{x.scale(s,s);const [l,m,d]=cols;shadow(m,50,()=>poly([[-100,-30],[-55,-85],[55,-85],[100,-30],[0,110]],m));
 poly([[-100,-30],[-55,-85],[-30,-30]],l);poly([[-55,-85],[55,-85],[30,-30],[-30,-30]],'#ffffffcc');poly([[55,-85],[100,-30],[30,-30]],m);poly([[-55,-85],[-30,-30],[30,-30],[55,-85],[0,-60]],l);
 poly([[-100,-30],[-30,-30],[0,110]],m);poly([[-30,-30],[30,-30],[0,110]],l);poly([[30,-30],[100,-30],[0,110]],d);poly([[-100,-30],[-55,-85],[55,-85],[100,-30],[0,110]],null,'#ffffffaa',2.5)});star(a-40*s,b-60*s,9*s)}
function shard(a,b,h,w,rot,cols){at(a,b,rot,()=>{const [l,m,d]=cols;shadow(m,35,()=>poly([[-w,0],[-w,-h*.75],[0,-h],[w,-h*.75],[w,0]],m));poly([[-w,0],[-w,-h*.75],[0,-h],[-w*.2,-h*.68],[-w*.2,0]],l);poly([[w*.35,0],[w*.35,-h*.7],[0,-h],[w,-h*.75],[w,0]],d)})}
function die(a,b,s,rot,cols){at(a,b,rot,()=>{const [t,l,r]=cols,u=s*.866,P={n:[0,-s],ne:[u,-s/2],se:[u,s/2],s:[0,s],sw:[-u,s/2],nw:[-u,-s/2],o:[0,0]};
 shadow(l,60,()=>poly([P.n,P.ne,P.se,P.s,P.sw,P.nw],l));poly([P.n,P.ne,P.o,P.nw],lg(0,-s,0,0,['#ffffff',t]),'#fff8',5);poly([P.nw,P.o,P.s,P.sw],lg(-u,0,0,s,[t,l]),'#fff8',5);poly([P.o,P.ne,P.se,P.s],lg(0,0,u,s,[l,r]),'#fff8',5);
 const pip=(m,n,o,pts)=>{x.save();x.transform(m[0],m[1],n[0],n[1],o[0],o[1]);pts.forEach(p=>circ(p[0],p[1],.1,'#fff'));x.restore()};
 pip([u,s/2],[-u,s/2],[0,-s],[[.25,.25],[.75,.75],[.25,.75],[.75,.25],[.5,.5]]);pip([u,s/2],[0,s],[-u,-s/2],[[.25,.2],[.5,.5],[.75,.8]]);pip([u,-s/2],[0,s],[0,0],[[.25,.25],[.75,.75],[.25,.75],[.75,.25]])})}
function ball(a,b,r,col,num){shadow(col,30,()=>circ(a,b,r,rg(a,b,r*1.05,['#ffffff',col,col,'#12041c'],a-r*.35,b-r*.4)));if(num){circ(a,b,r*.5,'#fff');txt(num,a,b+r*.04,r*.55,'#1a1030','Bungee')}circ(a-r*.38,b-r*.46,r*.14,'#fffc')}
function trail(a,b,dx,dy,w,col){add(()=>poly([[a-w*dy/600,b+w*dx/600],[a+dx,b+dy],[a+w*dy/600,b-w*dx/600]],lg(a,b,a+dx,b+dy,[col,col+'00'])))}
function cherry(a,b,s){at(a,b,0,()=>{x.scale(s,s);x.strokeStyle='#3fa34a';x.lineWidth=12;x.beginPath();x.moveTo(-55,20);x.quadraticCurveTo(-20,-90,40,-120);x.quadraticCurveTo(30,-50,55,30);x.stroke();ball(-55,45,56,'#e3102f');ball(55,55,56,'#c4082a')})}
function flames(n,y,c1,c2){add(()=>{for(let i=0;i<n;i++){const a=R(0,W),h=R(100,330),w=R(25,80);x.globalAlpha=R(.25,.6);x.beginPath();x.moveTo(a-w,y);x.bezierCurveTo(a-w,y-h*.5,a+R(-60,60),y-h*.6,a+R(-40,40),y-h);x.bezierCurveTo(a+w*.3,y-h*.5,a+w*1.3,y-h*.35,a+w,y);x.fillStyle=lg(a,y,a,y-h,[c1,c2,c2+'00']);x.fill()}})}
function frame(accent){x.fillStyle=lg(0,850,0,H,['#00000000','#000000d8','#000000f2']);x.fillRect(0,850,W,350);
 x.fillStyle=rg(450,560,850,['#00000000','#00000000','#000000b0']);x.fillRect(0,0,W,H);
 rr(20,20,W-40,H-40,34,null,lg(0,0,W,H,['#fff3b0',accent,'#6e4a08',accent,'#fff3b0']),12);rr(36,36,W-72,H-72,24,null,accent+'88',2);
 rr(335,52,230,48,24,'#000000a0',accent,2);txt('GAMBLE BET',450,78,22,'#ffe9a8','Bungee')}
function title(lines,font,cols,glowc){const sizes=lines.map(t=>{let s=150;do{x.textAlign='center';x.font=`${s}px ${font}`;s-=2}while((m=>2*Math.max(m.actualBoundingBoxLeft,m.actualBoundingBoxRight))(x.measureText(t))>760);return s});
 let y=1125-sizes.reduce((a,b)=>a+b*1.02,0);lines.forEach((t,i)=>{const s=sizes[i],cy=y+s*.55;y+=s*1.02;
 shadow(glowc,45,()=>txt(t,450,cy,s,cols[2],font,'#12060a'));for(let k=12;k>0;k-=2)txt(t,450,cy+k,s,cols[3],font,'#12060a');
 txt(t,450,cy,s,lg(0,cy-s*.45,0,cy+s*.45,cols.slice(0,3)),font);x.lineWidth=2;x.strokeStyle='#fffc';x.strokeText(t,450,cy-1)})}
