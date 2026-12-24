/* ---------- Gráficos vectoriales en alta resolución ---------- */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const h1=(a,b,c)=>{let t=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)+Math.imul(c|0,2147483647)|0;t=Math.imul(t^t>>>13,1274126177);return((t^t>>>16)>>>0)/4294967296};
const stops=(g,s)=>{s.forEach((v,i)=>g.addColorStop(s.length>1?i/(s.length-1):0,v));return g};
const lg=(c,x,y,X,Y,...s)=>stops(c.createLinearGradient(x,y,X,Y),s);
const rg=(c,x,y,r,...s)=>stops(c.createRadialGradient(x,y,0,x,y,r),s);
const hg=(c,x,y,r,...s)=>stops(c.createRadialGradient(x-r*.38,y-r*.45,r*.05,x,y,r),s);
function rp(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
const pt=(c,f,s,lw)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw||.6;c.stroke()}};
const rr=(c,x,y,w,h,r,f,s,lw)=>{rp(c,x,y,w,h,r);pt(c,f,s,lw)};
const el=(c,x,y,a,b,f,s,lw)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);pt(c,f,s,lw)};
const poly=(c,p,f,s,lw)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.lineJoin='round';pt(c,f,s,lw)};
const ln=(c,p,s,w)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.lineCap=c.lineJoin='round';c.strokeStyle=s;c.lineWidth=w;c.stroke()};
const qd=(c,a,b,x,y,X,Y,s,w)=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(x,y,X,Y);c.lineCap='round';c.strokeStyle=s;c.lineWidth=w;c.stroke()};
const lamp=(c,x,y,r,col)=>{el(c,x,y,r*3,r*3,rg(c,x,y,r*3,col+'aa',col+'00'));el(c,x,y,r,r,'#fff');el(c,x,y,r,r,col+'88')};

/* Registro de sprites: se dibujan una vez a la resolución que pide el zoom */
const SP={};let Q=4,qT=0,qW=0;
const reg=(n,b,f)=>{SP[n]={b,f,c:null,q:0,s:null}};
function raster(n,q){const s=SP[n],c=mk(Math.ceil(s.b[2]*q),Math.ceil(s.b[3]*q)),x=c.getContext('2d');x.setTransform(q,0,0,q,-s.b[0]*q,-s.b[1]*q);s.f(x);return c}
function get(n){const s=SP[n];if(s.q!==Q){s.c=raster(n,Q);s.q=Q}return s.c}
function shadow(n){const s=SP[n];if(!s.s){const q=2,m=6,src=raster(n,q),c=mk(src.width+m*2*q,src.height+m*2*q),x=c.getContext('2d');x.shadowColor='#05020a';x.shadowBlur=3.2*q;x.shadowOffsetX=4000;x.drawImage(src,m*q-4000,m*q);s.s=c;s.m=m}return s.s}
const put=(n,x,y)=>{const b=SP[n].b;cx.drawImage(get(n),x+b[0],y+b[1],b[2],b[3])};
const putS=(n,x,y,a,al)=>{const s=SP[n],c=shadow(n),b=s.b,m=s.m;cx.globalAlpha=al;if(a==null)cx.drawImage(c,x+b[0]-m,y+b[1]-m,b[2]+m*2,b[3]+m*2);else{cx.save();cx.translate(x,y);cx.rotate(a);cx.drawImage(c,b[0]-m,b[1]-m,b[2]+m*2,b[3]+m*2);cx.restore()}cx.globalAlpha=1};
const putR=(n,x,y,a)=>{const b=SP[n].b;cx.save();cx.translate(x,y);cx.rotate(a);cx.drawImage(get(n),b[0],b[1],b[2],b[3]);cx.restore()};

const HU=['#f4f8fc','#b9c8d8','#6f8399'],HD=['#8a9db3','#4a5c72','#28364a'],LN='#1a2433',AC=['#6ec5ff','#1f7fe6'],EM='#7df6ff';
const PUR=['#d9a2f2','#8c3fb4','#431460'],PDK=['#7b3aa0','#3a1156','#1c0630'],BON=['#fff6ea','#d9c0cf','#82617f'],GRN=['#f4ffc9','#9cf74c','#2f8f2a'];

function tracks(c,x,y,w,h,f){rr(c,x,y,w,h,h*.42,lg(c,0,y,0,y+h,'#39465a','#151c28','#0a0e16'),'#05070c',.7);c.save();rp(c,x,y,w,h,h*.42);c.clip();c.strokeStyle='#5a6a80';c.lineWidth=.55;for(let i=-1;i<w/2.2+1;i++){const X=x+i*2.2+f*.55;c.beginPath();c.moveTo(X,y);c.lineTo(X,y+h);c.stroke()}c.restore();c.fillStyle='rgba(255,255,255,.14)';c.fillRect(x+h*.4,y+.4,w-h*.8,.5)}
const wheel=(c,x,y,f)=>{rr(c,x-2.6,y-1.7,5.2,3.4,1.3,lg(c,0,y-1.7,0,y+1.7,'#4b5668','#0c1017'),'#05070c',.5);c.strokeStyle='#76859a';c.lineWidth=.35;for(let i=0;i<3;i++){const X=x-2.2+((i*1.6+f*.4)%4.6);c.beginPath();c.moveTo(X,y-1.4);c.lineTo(X,y+1.4);c.stroke()}};

function defUnits(){
 for(let f=0;f<4;f++){
  reg('rec'+f,[-13,-11,27,22],c=>{tracks(c,-10,-8.6,17,4.6,f);tracks(c,-10,4,17,4.6,f);
   rr(c,-9,-5.6,17,11.2,2.6,lg(c,0,-6,0,6,...HU),LN,.7);rr(c,-8,-4.6,3,9.2,1,lg(c,0,-5,0,5,...AC));ln(c,[-3.6,-5,-3.6,5],'#5b6d83',.4);
   rr(c,8.4,-7.2,4.2,14.4,1.8,lg(c,8,0,12.6,0,'#ffb35c','#f07418','#8f3a08'),'#3a1604',.6);c.fillStyle='#3a1604';for(let i=0;i<6;i++)c.fillRect(8.8,-6.2+i*2.3,3.4,.7);
   rr(c,3.6,-3.8,3.6,7.6,1.4,lg(c,3,-4,8,4,'#d3f7ff','#2a86d8','#0f3d74'),LN,.5);el(c,-.4,0,3.4,3.4,rg(c,-.4,0,3.4,'#0c1c28','#16303f'),'#7c90a6',.8)});
  reg('lin'+f,[-11,-9,23,18],c=>{for(const x of[-5.6,5.4])for(const y of[-5.6,5.6])wheel(c,x,y,f);
   poly(c,[-8,-3.6,-3,-4.8,4,-4,9.6,-1.7,9.6,1.7,4,4,-3,4.8,-8,3.6],lg(c,0,-5,0,5,...HU),LN,.6);poly(c,[-7,-1.4,2,-2,2,2,-7,1.4],lg(c,0,-2,0,2,...AC));poly(c,[3,-2.7,7,-1.3,7,1.3,3,2.7],lg(c,3,-3,7,3,'#c9f6ff','#2a86d8','#0c3a70'),LN,.4);lamp(c,9.4,-1.3,.5,EM);lamp(c,9.4,1.3,.5,EM)});
  reg('tit'+f,[-15,-12,30,24],c=>{tracks(c,-12,-9.6,23.4,5.2,f);tracks(c,-12,4.4,23.4,5.2,f);
   poly(c,[-10.6,-6,7,-6.4,11.6,-3.4,11.6,3.4,7,6.4,-10.6,6],lg(c,0,-6.5,0,6.5,...HU),LN,.75);poly(c,[7,-5.4,10.6,-3,10.6,3,7,5.4],lg(c,6,0,11,0,'#dfe9f3','#93a7bc'));rr(c,-10,-4.6,3.6,9.2,.9,'#2a3546');for(let i=0;i<4;i++)rr(c,-9.4,-3.8+i*2.1,2.4,1.1,.4,'#0c1119');for(const y of[-6.2,5])rr(c,-5,y,9,1.2,.5,lg(c,-5,0,4,0,...AC));lamp(c,10.6,-3,.55,EM);lamp(c,10.6,3,.55,EM)});
  reg('col'+f,[-20,-17,40,34],c=>{for(const y of[-14.6,8]){tracks(c,-17,y,14.6,6.6,f);tracks(c,1.6,y,14.6,6.6,f)}
   poly(c,[-15,-9,-11,-11,10,-11,15.6,-6,15.6,6,10,11,-11,11,-15,9],lg(c,0,-11,0,11,...HU),LN,.9);poly(c,[9,-9.4,13.8,-5.2,13.8,5.2,9,9.4],lg(c,8,0,14,0,'#e4edf6','#8ea2b8'));rr(c,-14,-7,5,14,1.4,'#243042');for(let i=0;i<5;i++)rr(c,-13.2,-6+i*2.6,3.4,1.3,.5,'#0a0e15');for(const y of[-10.4,8.8])rr(c,-8,y,15,1.6,.6,lg(c,-8,0,7,0,...AC));lamp(c,14.6,-5,.7,EM);lamp(c,14.6,5,.7,EM)});
  const P=(i,s)=>Math.sin(f/4*TAU+i*2.1+(s>0?1.6:0)),legs=(c,n,x0,x1,L,w)=>{for(const s of[-1,1])for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/(n-1),d=(i/(n-1)-.5)*L*.9,p=P(i,s)*L*.2;qd(c,x,s*2,x+d*.7+p*.5,s*L*.75,x+d+p,s*L,'#1b0630',w+.7);qd(c,x,s*2,x+d*.7+p*.5,s*L*.75,x+d+p,s*L,'#8c3fb4',w)}};
  const eye=(c,x,y,r)=>{el(c,x,y,r*2.4,r*2.4,rg(c,x,y,r*2.4,'#9cf74c99','#9cf74c00'));el(c,x,y,r,r,hg(c,x,y,r,...GRN))};
  reg('dro'+f,[-12,-10,24,20],c=>{legs(c,3,-3,4,7.6,.9);el(c,-2.4,0,6.4,4.8,hg(c,-2.4,0,6.4,...PUR),'#1b0630',.6);el(c,-3.2,0,3.6,2.9,hg(c,-3.2,0,3.6,...GRN),'#2a6a22',.4);el(c,5.4,0,3,3,hg(c,5.4,0,3,...PUR),'#1b0630',.5);eye(c,6.8,-1.3,.7);eye(c,6.8,1.3,.7)});
  reg('ras'+f,[-13,-10,27,20],c=>{legs(c,4,-5,4,7.4,.8);const w=P(0,1);qd(c,-5,0,-9,w*2,-12,w*3.4,'#5b2380',1.9);c.beginPath();c.moveTo(-7,0);c.bezierCurveTo(-5,-5,2,-5,6,-2.4);c.bezierCurveTo(8,-1,8,1,6,2.4);c.bezierCurveTo(2,5,-5,5,-7,0);pt(c,hg(c,0,0,7.4,...PUR),'#1b0630',.6);for(let i=0;i<4;i++)el(c,-4+i*2.5,0,.95-.1*i,1.5-.2*i,hg(c,-4+i*2.5,0,1.5,...BON));eye(c,5.6,-1.5,.75);eye(c,5.6,1.5,.75);qd(c,6.8,-1.6,9.6,-3.2,11,-1.2,'#ecdce4',1);qd(c,6.8,1.6,9.6,3.2,11,1.2,'#ecdce4',1)});
  reg('ace'+f,[-18,-15,37,30],c=>{legs(c,4,-7,6,12.4,1.3);c.beginPath();c.moveTo(-12.6,0);c.bezierCurveTo(-11,-9.6,1,-9.8,7,-5);c.bezierCurveTo(9,-3,9,3,7,5);c.bezierCurveTo(1,9.8,-11,9.6,-12.6,0);pt(c,hg(c,-2,0,12,...PUR),'#1b0630',.8);for(let i=0;i<3;i++){const x=-9+i*4.4,h=6.4-i*.7;c.beginPath();c.moveTo(x,-h);c.quadraticCurveTo(x+5.4,0,x,h);c.quadraticCurveTo(x+1.6,0,x,-h);pt(c,lg(c,0,-h,0,h,...BON),'#4a2d4c',.4)}for(const y of[-3.4,3.4])for(let i=0;i<3;i++)eye(c,-5.6+i*3.8,y,.65);el(c,8.4,0,4.6,4.3,hg(c,8.4,0,4.6,...PUR),'#1b0630',.6);eye(c,10.4,-1.9,1);eye(c,10.4,1.9,1);const o=P(0,1)*.8;qd(c,11,-3,16,-6-o,17.4,-1.6,'#f2e2ea',1.5);qd(c,11,3,16,6+o,17.4,1.6,'#f2e2ea',1.5)});
  reg('beh'+f,[-28,-23,56,46],c=>{legs(c,5,-13,9,20,2.3);c.beginPath();c.moveTo(-21,0);c.bezierCurveTo(-20,-16,2,-17,12,-9);c.bezierCurveTo(16,-5,16,5,12,9);c.bezierCurveTo(2,17,-20,16,-21,0);pt(c,hg(c,-4,0,20,'#c98be6','#74309a','#2f0c49'),'#1b0630',1);for(const[x,y,r]of[[-13,-6.5,4.6],[-13,6.5,4.6],[-4,0,6.6],[4,-8.4,3.9],[4,8.4,3.9]]){el(c,x,y,r+.5,r+.5,'#2a0b40');el(c,x,y,r,r,hg(c,x,y,r,...BON));el(c,x,y,r*.42,r*.42,hg(c,x,y,r*.42,...GRN))}el(c,14.6,0,6.6,6.6,hg(c,14.6,0,6.6,...PUR),'#1b0630',.8);for(const y of[-3.4,0,3.4])eye(c,18,y,1.15);const o=P(0,1);qd(c,17,-5,24,-10-o,26.6,-3,'#f6e8ee',2.4);qd(c,17,5,24,10+o,26.6,3,'#f6e8ee',2.4)});
 }
 reg('tank',[-4,-4,8,8],c=>{el(c,0,0,2.7,2.7,hg(c,0,0,2.7,'#ffffff','#5df0f2','#0b8ea0'))});
 reg('lin_t',[-5,-5,15,10],c=>{rr(c,1,-1.1,7,2.2,.6,lg(c,0,-1,0,1,'#dbe6f0','#5d7088'),LN,.45);el(c,0,0,2.7,2.7,hg(c,0,0,2.7,...HU),LN,.5);lamp(c,8,0,.5,EM)});
 reg('tit_t',[-9,-8,24,16],c=>{rr(c,3,-1.5,10.4,3,.7,lg(c,0,-1.5,0,1.5,'#f1f6fb','#8497ad','#40526a'),LN,.5);rr(c,11,-2.1,3,4.2,.8,lg(c,0,-2,0,2,...HD),LN,.5);poly(c,[-7,-3.4,-3,-5.6,3,-4.6,5.4,-2,5.4,2,3,4.6,-3,5.6,-7,3.4],lg(c,-5,-6,2,6,...HU),LN,.7);rr(c,-6,-2,3.4,4,.8,lg(c,0,-2,0,2,...AC));el(c,.6,0,1.9,1.9,hg(c,.6,0,1.9,'#e6fbff','#2f9bff','#0b3a78'),LN,.45)});
 reg('col_t',[-13,-12,36,24],c=>{for(const y of[-4.4,4.4]){rr(c,4,y-1.8,16,3.6,.8,lg(c,0,y-1.8,0,y+1.8,'#f1f6fb','#8497ad','#3a4b62'),LN,.6);for(let i=0;i<3;i++)rr(c,9+i*3,y-2.3,1.3,4.6,.5,lg(c,0,y-2,0,y+2,'#d9fdff','#2fc9e6','#0b5a78'));lamp(c,20,y,.9,EM)}poly(c,[-11,-6,-6,-9.4,4,-8.6,8,-4.4,8,4.4,4,8.6,-6,9.4,-11,6],lg(c,-8,-9,4,9,...HU),LN,.9);rr(c,-9.6,-3.6,5,7.2,1.2,lg(c,0,-4,0,4,...AC),LN,.4);el(c,.8,0,3.6,3.6,hg(c,.8,0,3.6,'#ecfdff','#2f9bff','#0a2f66'),LN,.6)})}

/* Edificios en vista tres cuartos, con el origen en el suelo */
const cyl=(c,x,y,a,b,h,side,top,rim)=>{c.beginPath();c.moveTo(x-a,y-h);c.lineTo(x-a,y);c.ellipse(x,y,a,b,0,Math.PI,0,true);c.lineTo(x+a,y-h);c.closePath();pt(c,lg(c,x-a,0,x+a,0,...side),LN,.6);el(c,x,y-h,a,b,top,rim||'#eaf3fb',.6)};
const dome=(c,x,y,a,b,s,g)=>{el(c,x,y,a,b,hg(c,x,y,Math.max(a,b),...s),'#15202f',.6);c.save();c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.clip();el(c,x-a*.34,y-b*.46,a*.42,b*.26,`rgba(255,255,255,${g||.55})`);c.restore()};
const blk=(c,x,y,w,d,h,t,f)=>{rr(c,x,y-h,w,d+h,2,lg(c,0,y+d-h,0,y+d,...f),LN,.7);rr(c,x,y-h,w,d,2,lg(c,x,y-h,x+w,y-h+d,...t),'#eef5fb',.45)};
const SIDE=['#2a384c','#9fb3c8','#5a6e86','#222e40'],TOP=c=>lg(c,-20,-14,20,14,'#dbe6f0','#8195ab','#4d5f76');
function defBuild(){
 for(const l of[1,2,3]){
  reg('base'+l,[-32,-42,64,70],c=>{cyl(c,0,8,28,16,6,SIDE,TOP(c));el(c,0,2,24.5,13.6,null,'#2b3a4f',.7);for(let i=0;i<24;i++){const a=i/24*TAU;ln(c,[Math.cos(a)*24.5,2+Math.sin(a)*13.6,Math.cos(a)*27.4,2+Math.sin(a)*15.6],'#33445a',.4)}for(let i=0;i<10;i++){const a=i/10*TAU+.2;lamp(c,Math.cos(a)*26,2+Math.sin(a)*14.6,.75,l>2?EM:'#58b4ff')}
   for(const s of[-1,1]){blk(c,s*18-6,-2,12,8,7,['#f0f6fb','#a9bbce'],['#7f93a9','#36475d']);rr(c,s*18-4,1.2,8,3.6,.8,s<0?lg(c,0,1,0,5,'#9ffaff','#12879a'):lg(c,0,1,0,5,'#ffc27a','#d95d0c'),LN,.4)}
   cyl(c,0,1,16,9,8,SIDE,TOP(c));for(let i=-3;i<4;i++){const X=i*4.3,Y=1+Math.sqrt(1-(X/16)**2)*9-5.4;rr(c,X-1.3,Y-1.6,2.6,3.6,.6,lg(c,0,Y-2,0,Y+2,'#d6ffff','#21b8cf'))}
   dome(c,0,-10,13,11.6,['#ffffff','#c5d6e6','#6d87a3','#3a4e68']);c.save();c.beginPath();c.ellipse(0,-10,13,11.6,0,0,TAU);c.clip();c.strokeStyle='rgba(40,60,86,.35)';c.lineWidth=.4;for(const k of[.35,.72])el(c,0,-10,13*k,11.6,null,'rgba(40,60,86,.35)',.4);el(c,0,-9,13,5,null,'rgba(40,60,86,.35)',.4);c.restore();dome(c,0,-13.6,6,4.8,['#e8fdff','#58c4ff','#1161b8','#082f66'],.7);
   ln(c,[0,-20,0,-32],'#5d7088',1.5);ln(c,[-.3,-20,-.3,-32],'#e3edf6',.5);ln(c,[-4,-29,4,-29],'#c4d3e2',.9);ln(c,[-2.6,-26.4,2.6,-26.4],'#c4d3e2',.7);
   if(l>1){blk(c,-22,-13,9,6,9,['#f0f6fb','#a9bbce'],['#7f93a9','#36475d']);el(c,-17.5,-19,2.6,1.8,hg(c,-17.5,-19,2.6,'#e8fdff','#2f9bff','#0a3a80'))}if(l>2){blk(c,13,-13,9,6,9,['#f0f6fb','#a9bbce'],['#7f93a9','#36475d']);el(c,17.5,-19,2.6,1.8,hg(c,17.5,-19,2.6,'#fff',EM,'#0b7a8c'))}});
  reg('fab'+l,[-26,-34,52,50],c=>{el(c,0,7,23,8,'rgba(16,24,36,.55)');blk(c,-21,-10,42,16,13,['#e7eff7','#a5b7ca','#7c91a8'],['#8ea2b8','#4a5d75','#2a394e']);
   for(let i=0;i<7;i++)ln(c,[-19+i*6.3,-22.4,-19+i*6.3,-7.6],'rgba(50,70,96,.3)',.35);for(let i=0;i<2+l;i++){const x=-18+i*6;rr(c,x,-20,4.4,9.4,1,lg(c,0,-20,0,-10,'#3b4b61','#151d29'),'#8ea2b8',.4);for(let j=0;j<4;j++)ln(c,[x+.8,-18.2+j*2.1,x+3.6,-18.2+j*2.1],'#5e7189',.5)}
   rr(c,-18,-4.4,17,10.4,1.2,lg(c,0,-5,0,6,'#0d131d','#1c2737'),'#101825',.6);for(let i=0;i<4;i++)ln(c,[-17,-2.2+i*2.3,-2,-2.2+i*2.3],'#33445c',.6);rr(c,-18,-5.8,17,1.6,.6,lg(c,-18,0,-1,0,'#ffd27a','#f0851d'));for(let i=0;i<3;i++)rr(c,2+i*6,-3,4.2,5,.9,lg(c,0,-3,0,2,'#d9ffff','#1db0c8'),LN,.4);rr(c,-21,-9.4,42,1.2,.4,lg(c,-21,0,21,0,...AC));
   if(l>2){blk(c,-20,-24,20,7,8,['#f4f8fc','#b9c8d8'],['#8ea2b8','#36475d']);for(let i=0;i<3;i++)rr(c,-18+i*5.8,-23.2,4.4,3.6,.7,lg(c,0,-23,0,-19,'#d9ffff','#1db0c8'),LN,.4)}
   for(const X of l>1?[4,14]:[14]){cyl(c,X,-17,4.4,2.6,11,SIDE,'#2a3648');el(c,X,-28,2.9,1.6,'#0a0e15');rr(c,X-4.3,-22,8.6,1.4,.5,'#f0851d')}});
  reg('tor'+l,[-14,-13,28,26],c=>{cyl(c,0,3.6,11.6,7,4,SIDE,TOP(c));el(c,0,-.4,8.6,5,'#33455c','#6f859d',.6);dome(c,0,-2.4,7.4,5.6,['#eef5fb','#a5b8cb','#5a6e86','#2f3f55']);for(let i=0;i<l;i++)lamp(c,-3+i*3+(3-l)*1.5,7.6,.7,EM)});
  if(l>1)reg('tor_t'+l,[-11,-11,30,22],c=>{const w=l>2?5:3.6;for(const y of[-w,w]){rr(c,2,y-1.7,l>2?14:11,3.4,.7,lg(c,0,y-1.7,0,y+1.7,'#f1f6fb','#8497ad','#40526a'),LN,.5);rr(c,l>2?13.4:10.6,y-2.2,3,4.4,.8,l>2?lg(c,0,y-2,0,y+2,'#ffe2a0','#f0851d'):lg(c,0,y-2,0,y+2,...HD),LN,.5)}
   poly(c,[-8,-4.6,-3,-w-2.8,4,-w-2.2,6.4,-2.4,6.4,2.4,4,w+2.2,-3,w+2.8,-8,4.6],lg(c,-5,-7,2,7,...HU),LN,.7);rr(c,-6.6,-2.4,3.6,4.8,.8,lg(c,0,-2,0,2,...AC));el(c,.8,0,2.4,2.4,hg(c,.8,0,2.4,'#e6fbff','#2f9bff','#0b3a78'),LN,.45)})}
 reg('ant',[-18,-46,36,56],c=>{cyl(c,0,3.4,9.6,5.6,3,SIDE,TOP(c));for(const[x,X,s]of[[-6,-2,'#d5e1ec'],[6,2,'#7c90a7']])ln(c,[x,0,X,-24],s,1.3);for(let i=0;i<5;i++){const a=1-i/5,b=1-(i+1)/5,Y=-i*4.8,Z=-(i+1)*4.8,p=2+4*a,q=2+4*b;ln(c,[-p,Y,q,Z],'#9fb2c6',.6);ln(c,[p,Y,-q,Z],'#5e738b',.6)}
  c.save();c.translate(-.5,-29);c.rotate(-.42);el(c,0,1.4,13.4,8.4,'#22303f');el(c,0,0,13.4,8.4,lg(c,-12,-8,12,8,'#ffffff','#a9bccf','#5a6f88'),LN,.6);el(c,.6,-.2,10.6,6.4,lg(c,-10,-6,10,6,'#4f6782','#8fa6bd','#dbe7f1'));el(c,.6,-.2,6,3.5,null,'rgba(255,255,255,.35)',.4);c.restore();ln(c,[-.5,-29,7,-36],'#e3edf6',1);ln(c,[-7,-29,7,-36],'#8ea2b8',.6);ln(c,[2,-24,7,-36],'#8ea2b8',.6);lamp(c,7,-36,1.1,EM)});
 reg('dat',[-30,-36,60,62],c=>{cyl(c,0,9,27,14,4,SIDE,TOP(c));for(let i=0;i<14;i++){const a=i/14*TAU;lamp(c,Math.cos(a)*24.6,5+Math.sin(a)*12.4,.6,EM)}
  blk(c,-21,-9,42,15,14,['#e7eff7','#a5b7ca','#72879f'],['#3a4a61','#1a2536','#0f1724']);
  for(let i=0;i<6;i++){const x=-19+i*6.5;rr(c,x,-6.6,5.5,11.4,.8,lg(c,0,-7,0,5,'#26364c','#0b111b'),'#50647f',.4);for(let j=0;j<5;j++){rr(c,x+.8,-5.6+j*2.1,3.9,1.2,.3,'#16202f');el(c,x+1.6,-5+j*2.1,.36,.36,h1(i,j,4)>.6?'#ffc04a':'#7df6ff');el(c,x+2.8,-5+j*2.1,.36,.36,h1(i,j,9)>.5?'#86f43a':'#7df6ff')}}
  rr(c,-21,-9.2,42,1.3,.5,lg(c,-21,0,21,0,...AC));for(const x of[-14,14]){el(c,x,-15.6,5.4,4.4,'#121b29','#dbe6f0',.7);for(let i=0;i<6;i++){const a=i/6*TAU;ln(c,[x,-15.6,x+Math.cos(a)*4.6,-15.6+Math.sin(a)*3.7],'#5b6f8a',.9)}el(c,x,-15.6,1.3,1.1,'#dbe6f0')}
  el(c,0,-15.6,6.4,4.4,'#0b1626','#c9f6ff',.8);el(c,0,-15.6,4.6,3,rg(c,0,-15.6,4.6,'#eaffff','#25d3dd','#0c4a66'))});
 reg('orb',[-13,-13,26,26],c=>{el(c,0,0,9.6,9.6,hg(c,0,0,9.6,'rgba(240,255,255,.95)','rgba(60,205,235,.55)','rgba(20,70,150,.75)'),'#d9fdff',.6);const r=rng32(4),p=[];for(let i=0;i<11;i++){const a=r()*TAU,d=Math.sqrt(r())*8.4;p.push([Math.cos(a)*d,Math.sin(a)*d])}for(let i=0;i<11;i++)for(let j=i+1;j<11;j++)if(hyp(p[i][0]-p[j][0],p[i][1]-p[j][1])<6.4)ln(c,[...p[i],...p[j]],'rgba(230,255,255,.75)',.45);for(const q of p)el(c,q[0],q[1],.95,.95,'#ffffff')});
 const gut=(c,x,y,a,b)=>{el(c,x,y,a,b,hg(c,x,y,Math.max(a,b),...PUR),'#1b0630',.6)},egg=(c,x,y,r)=>{el(c,x,y,r*2,r*2,rg(c,x,y,r*2,'#9cf74c77','#9cf74c00'));el(c,x,y,r,r*1.05,hg(c,x,y,r,...GRN),'#23661f',.4)};
 const thorn=(c,x,y,X,Y,w)=>{const a=Math.atan2(Y-y,X-x)+Math.PI/2,p=Math.cos(a)*w,q=Math.sin(a)*w;c.beginPath();c.moveTo(x-p,y-q);c.quadraticCurveTo((x+X)/2-p*1.4,(y+Y)/2,X,Y);c.quadraticCurveTo((x+X)/2+p*.5,(y+Y)/2+w*.6,x+p,y+q);c.closePath();pt(c,lg(c,x-w,y,x+w,y,...BON),'#3b2140',.5)};
 for(const l of[1,2,3])reg('colm'+l,[-46,-46,92,76],c=>{const r=rng32(9);for(let i=0;i<18;i++){const a=i/18*TAU+r()*.2,d=30+r()*9+l*2;const x=Math.cos(a)*18,y=5+Math.sin(a)*10,X=Math.cos(a+.24)*d,Y=6+Math.sin(a+.24)*d*.55;qd(c,x,y,(x+X)/2+r()*8-4,(y+Y)/2+4,X,Y,'#1b0630',4.6);qd(c,x,y,(x+X)/2+r()*4-2,(y+Y)/2+3,X,Y,'#7a34a2',3);egg(c,X,Y,1.1)}
  el(c,0,7,27+l,15,hg(c,0,7,28,...PDK));for(const[x,y,a,b]of[[-18,2,11,10],[18,3,11,10],[-10,-8,12,12],[11,-8,12,12],[0,10,13,9.6]])gut(c,x,y,a,b);
  c.beginPath();c.moveTo(-17,-4);c.bezierCurveTo(-15,-22,-9,-32,0,-32);c.bezierCurveTo(9,-32,15,-22,17,-4);c.bezierCurveTo(12,8,-12,8,-17,-4);pt(c,hg(c,0,-12,21,'#e2aef8','#9a48c4','#4b1769','#250838'),'#1b0630',.8);for(let i=0;i<5;i++){const y=-24+i*5.4,w=6+i*2.7;c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+5.4,w,y);c.lineCap='round';c.strokeStyle='rgba(38,8,58,.55)';c.lineWidth=1.1;c.stroke();c.beginPath();c.moveTo(-w,y+.9);c.quadraticCurveTo(0,y+6.3,w*.4,y+4.4);c.strokeStyle='rgba(240,190,255,.35)';c.lineWidth=.6;c.stroke()}
  el(c,0,-30,7.4,3.9,'#1b0630');el(c,0,-29.6,5.8,2.8,rg(c,0,-29.6,5.8,'#f8ffd8','#9cf74c','#1f6a1c'));for(const[x,y,q]of[[-19,1,3.6],[19,2,3.6],[0,12,4.3],[-9,-10,2.7],[10,-9,2.7],[-26,7,2],[27,8,2]])egg(c,x,y,q);
  if(l>1)for(const s of[-1,1])thorn(c,s*15,-8,s*27,-34,3);if(l>2)for(const s of[-1,1]){thorn(c,s*24,4,s*41,-17,3);thorn(c,s*7,-22,s*13,-44,2.2)}});
 reg('foso',[-28,-22,56,44],c=>{el(c,0,3,24,14.6,'#170426');for(let i=0;i<13;i++){const a=i/13*TAU;gut(c,Math.cos(a)*18.4,2+Math.sin(a)*10,5.4,4.9)}el(c,0,.6,14.6,7.8,'#12031f');el(c,0,1.6,13,6.6,rg(c,-2,2,13,'#f4ffc9','#8df03e','#1f6a1c','#0c2410'));for(let i=0;i<14;i++){const a=i/14*TAU+.1;thorn(c,Math.cos(a)*16,.6+Math.sin(a)*8.6,Math.cos(a)*9.6,-3+Math.sin(a)*4.8,1.5)}});
 reg('esp',[-15,-42,32,54],c=>{for(let i=0;i<7;i++){const a=i/7*TAU+.3;qd(c,0,2,Math.cos(a)*7,5+Math.sin(a)*3,Math.cos(a)*12,5+Math.sin(a)*6,'#5b2380',2.2)}gut(c,0,1.6,10,7);c.beginPath();c.moveTo(-6,-1);c.bezierCurveTo(-6,-14,0,-20,2,-32);c.bezierCurveTo(8,-22,8,-10,6.4,-1);c.quadraticCurveTo(0,3,-6,-1);pt(c,lg(c,-6,0,8,0,'#e2aef8','#8c3fb4','#350f50'),'#1b0630',.7);for(let i=0;i<5;i++)qd(c,-4.4+i*.8,-4-i*5,1,-2-i*5,5.8-i*.4,-5-i*5,'rgba(38,8,58,.5)',.8);egg(c,3,-33,4.3);egg(c,-6,3.4,1.8);egg(c,6,4,1.8)});
 reg('obe',[-32,-20,64,44],c=>{el(c,0,4,27,14.4,'#170426');el(c,0,2,25,13,hg(c,0,2,25,...PDK),'#1b0630',.6);el(c,0,0,14,6.6,'#0e0218');el(c,0,0,12,5.4,rg(c,0,0,12,'#ffd9ff','#d64ef0','#3a0a52'));for(let i=0;i<9;i++){const a=i/9*TAU+.3;thorn(c,Math.cos(a)*21,3+Math.sin(a)*10.6,Math.cos(a)*25,-9+Math.sin(a)*12,2)}});
 reg('cris',[-13,-29,26,58],c=>{const p=[0,-27,9,-9,6,16,0,27,-6,16,-9,-9];c.shadowColor='#e06bff';c.shadowBlur=14;poly(c,p,'#7a24a0');c.shadowBlur=0;poly(c,[0,-27,-9,-9,-6,16,0,27,-1.6,0],lg(c,-9,-20,0,20,'#ffe6ff','#d66cf2','#8a2bb0'));poly(c,[0,-27,9,-9,6,16,0,27,-1.6,0],lg(c,0,-20,9,20,'#b04ad2','#5a1580','#2a0640'));ln(c,[0,-27,-1.6,0,0,27],'#fff0ff',.6);for(const y of[-12,-4,4,12])ln(c,[-4,y,3.6,y+1.6],'#b8ff6a',.9)});
}
const shard=(c,x,b,h,w,t)=>{const X=x+t*h,Y=b-h,m=b-h*.7,s=t*h*.7;poly(c,[x-w,b,x-w*1.06+s,m,X,Y,x+w*1.06+s,m,x+w,b,x,b+w*.5],'#0d7f92','#053842',.5);poly(c,[x-w,b,x-w*1.06+s,m,X,Y,x-w*.1+s,m+h*.06,x-w*.05,b+w*.3],lg(c,x-w,Y,x,b,'#f1ffff','#8ff7f4','#2cc9d6'));poly(c,[x-w*.05,b+w*.3,x-w*.1+s,m+h*.06,X,Y,x+w*1.06+s,m,x+w,b],lg(c,x,Y,x+w,b,'#5fe6ea','#139db0','#0a5a6c'));ln(c,[x-w*.05,b,x-w*.1+s,m+h*.06,X,Y],'rgba(255,255,255,.85)',.35)};
function defRel(){for(const g of[0,1])reg('rel'+g,[-18,-17,36,32],c=>{const a=g?['#fff6cf','#ffc04a','#e0761a']:['#eaffff','#4ff0f2','#0f8ea3'];el(c,0,4,16,8.4,lg(c,-14,-4,12,12,'#160b0d','#3a2520','#8a6248'));el(c,0,4,13,6.4,'#1a0e10');
 const p=[-11,4,-10,-4,-6,-10,0,-13,6.4,-11,10.4,-5,11,3,7,6.6,0,8,-7,7];poly(c,p,hg(c,-1,-3,14,'#a08f94','#594b55','#241b26'),'#0d080e',.8);poly(c,[-10,-4,-6,-10,0,-13,-1,-6,-6,-1],'rgba(255,240,230,.16)');poly(c,[0,-13,6.4,-11,3,-5,-1,-6],'rgba(255,240,230,.09)');poly(c,[3,-5,10.4,-5,11,3,5,2],'rgba(0,0,0,.24)');for(const[x,y,r]of[[-6,1,1.7],[6.6,-1.6,1.4],[1,4,1.3]]){el(c,x,y,r,r*.8,'#140d14');el(c,x+.2,y+r*.5,r*.7,r*.24,'rgba(255,255,255,.14)')}
 for(const l of[[-7,-6,-3,-4,-2,0,-4,4],[-2,0,2,-2,5,-7],[-2,0,1,2,3,6]]){ln(c,l,a[2],2.1);ln(c,l,a[1],1.2);ln(c,l,a[0],.5)}el(c,-1.6,-.4,5,5,rg(c,-1.6,-.4,5,a[1]+'cc',a[1]+'00'));for(const[x,y]of[[-13,7],[12,8],[-4,11],[8,11]])el(c,x,y,1.6,1.1,hg(c,x,y,1.6,'#8b7a80','#2c222c'))})}
function defNodes(){defRel();for(let v=0;v<4;v++)for(let s=0;s<3;s++)reg('n'+v+s,[-13,-22,26,28],c=>{const r=rng32(v*31+7),k=[.56,.8,1][s];el(c,0,2.6,9*k,3.6*k,'rgba(8,40,48,.55)');const L=[];for(let i=0;i<5;i++){const t=(i-2)/2;L.push([t*6.4*k+r()*1.6-.8,2.6-Math.abs(t)*1.7+r(),(15-Math.abs(t)*6+r()*4)*k,(2+r()*.8)*(k+.1),t*.3+r()*.1-.05])}L.push([(-3+r()*2)*k,4,7*k,1.6*k+.2,-.2],[(3+r()*2)*k,4.2,6*k,1.5*k+.2,.24]);L.sort((a,b)=>a[1]-b[1]).forEach(a=>shard(c,...a))})}
const GLOW={},glow=c=>{if(GLOW[c])return GLOW[c];const g=mk(96,96),x=g.getContext('2d'),r=x.createRadialGradient(48,48,0,48,48,48);r.addColorStop(0,c);r.addColorStop(.3,c+'80');r.addColorStop(.65,c+'22');r.addColorStop(1,c+'00');x.fillStyle=r;x.fillRect(0,0,96,96);return GLOW[c]=g};

/* Texturas repetibles */
let PG2,PGR,PCO,PNZ,PSC,CLOUD,GROUND,TOPN;
function wrap(n,f){for(const a of[-n,0,n])for(const b of[-n,0,n])f(a,b)}
function initArt(){defUnits();defBuild();defNodes();
 {const n=512,c=mk(n,n),x=c.getContext('2d'),r=rng32(3);for(let i=0;i<5200;i++){const X=r()*n,Y=r()*n,s=.5+r()*r()*3.2,l=r()<.5;x.fillStyle=l?`rgba(255,226,190,${.05+r()*.13})`:`rgba(20,8,6,${.06+r()*.17})`;for(const a of X<4?[0,n]:X>n-4?[0,-n]:[0])for(const b of Y<4?[0,n]:Y>n-4?[0,-n]:[0]){x.beginPath();x.ellipse(X+a,Y+b,s,s*.7,0,0,TAU);x.fill()}}PGR=c}
 {const n=1024,c=mk(n,n),x=c.getContext('2d'),r=rng32(8);for(let i=0;i<520;i++){const X=r()*n,Y=r()*n,q=8+r()*r()*46,l=r()<.5,p=[],m=7+r()*5|0;for(let j=0;j<m;j++){const a=j/m*TAU,d=q*(.6+r()*.5);p.push(X+Math.cos(a)*d,Y+Math.sin(a)*d*.7)}wrap(n,(a,b)=>{if(X+a<-60||X+a>n+60||Y+b<-60||Y+b>n+60)return;const P=p.map((v,k)=>v+(k%2?b:a));poly(x,P,l?'rgba(255,214,168,.05)':'rgba(24,9,8,.075)');if(i%3===0){ln(x,P.slice(0,8),'rgba(20,8,8,.2)',1.3);ln(x,P.slice(0,8).map((v,k)=>v+(k%2?1.8:1)),'rgba(255,220,180,.12)',1)}})}for(let i=0;i<260;i++){const X=r()*n,Y=r()*n,q=1.5+r()*3;el(x,X+q*.6,Y+q*.6,q*1.2,q*.8,'rgba(12,5,6,.35)');el(x,X,Y,q,q*.78,hg(x,X,Y,q,'#e2b98e','#94694c','#4c332b'))}PG2=c}
 {const n=1024,c=mk(n,n),x=c.getContext('2d'),r=rng32(11);x.fillStyle='#33104c';x.fillRect(0,0,n,n);const far=(X,Y,q)=>X>q&&Y>q&&X<n-q&&Y<n-q;const at=(X,Y,q,f)=>far(X,Y,q)?f(0,0):wrap(n,f);
  for(let i=0;i<46;i++){const X=r()*n,Y=r()*n,q=60+r()*130,col=r()<.5?'116,46,152':'26,6,44';at(X,Y,q,(a,b)=>{x.fillStyle=rg(x,X+a,Y+b,q,`rgba(${col},.55)`,`rgba(${col},0)`);x.fillRect(X+a-q,Y+b-q,q*2,q*2)})}
  for(let i=0;i<170;i++){const X=r()*n,Y=r()*n,q=9+r()*r()*40;at(X,Y,q+6,(a,b)=>{el(x,X+a+q*.12,Y+b+q*.2,q*1.05,q*.85,'rgba(18,3,32,.45)');el(x,X+a,Y+b,q,q*.8,hg(x,X+a,Y+b,q,'#a55fc8','#6a2b8d','#421360'));el(x,X+a-q*.34,Y+b-q*.36,q*.3,q*.16,'rgba(255,214,255,.3)')})}
  for(let i=0;i<34;i++){let X=r()*n,Y=r()*n,g=r()*TAU;const p=[X,Y];for(let j=0;j<9;j++){g+=(r()-.5)*1.1;X+=Math.cos(g)*30;Y+=Math.sin(g)*24;p.push(X,Y)}wrap(n,(a,b)=>{const P=p.map((v,k)=>v+(k%2?b:a));ln(x,P,'rgba(20,3,34,.55)',7);ln(x,P,'rgba(214,110,240,.4)',2.6)})}
  for(let i=0;i<90;i++){const X=r()*n,Y=r()*n,q=2+r()*4;at(X,Y,q*4,(a,b)=>{el(x,X+a,Y+b,q*3.4,q*3.4,rg(x,X+a,Y+b,q*3.4,'rgba(156,247,76,.4)','rgba(156,247,76,0)'));el(x,X+a,Y+b,q,q,hg(x,X+a,Y+b,q,...GRN))})}PCO=c}
 {const n=256,c=mk(n,n),x=c.getContext('2d'),im=x.createImageData(n,n);for(let i=0;i<n*n;i++){const v=Math.random();im.data.set(v>.5?[236,214,255,v*150]:[14,2,26,170-v*200],i*4)}x.putImageData(im,0,0);PNZ=c}
 {const c=mk(4,6),x=c.getContext('2d');x.fillStyle='rgba(10,0,22,.55)';x.fillRect(0,0,4,2);x.fillStyle='rgba(220,150,255,.14)';x.fillRect(0,3,4,1);PSC=c}
 {const n=mkNoise(5),c=mk(256,256),x=c.getContext('2d'),im=x.createImageData(256,256),w=(a,b)=>n(a/40,b/40)*.6+n(a/15+50,b/15)*.4;for(let y=0;y<256;y++)for(let i=0;i<256;i++){const u=i/256,q=w(i,y)*(1-u)+w(i-256,y)*u;im.data[(y*256+i)*4]=10;im.data[(y*256+i)*4+2]=18;im.data[(y*256+i)*4+3]=clamp((q-.46)*300,0,70)*Math.min(1,Math.min(y,255-y)/50)}x.putImageData(im,0,0);CLOUD=c}}

/* Curvas de nivel: devuelve el área con f>lv como trazado suave */
function contour(f,gw,gh,st,lv,ox,oy){const nx=new Int32Array(gw*gh*2).fill(-1),X=new Float32Array(gw*gh*2),Y=new Float32Array(gw*gh*2),v=(x,y)=>x<=0||y<=0||x>=gw-1||y>=gh-1?-1e3:f[y*gw+x]-lv,cr=(a,b)=>clamp(a/(a-b),.02,.98);
 for(let y=0;y<gh-1;y++)for(let x=0;x<gw-1;x++){const a=v(x,y),b=v(x+1,y),c=v(x+1,y+1),d=v(x,y+1),k=(a>0?8:0)|(b>0?4:0)|(c>0?2:0)|(d>0?1:0);if(!k||k===15)continue;const i=y*gw+x,t=i*2,l=i*2+1,bo=(i+gw)*2,r=(i+1)*2+1;
  const fx=e=>{if(e===t){X[e]=x+cr(a,b);Y[e]=y}else if(e===bo){X[e]=x+cr(d,c);Y[e]=y+1}else if(e===l){X[e]=x;Y[e]=y+cr(a,d)}else{X[e]=x+1;Y[e]=y+cr(b,c)}},s=(p,q)=>{nx[p]=q;fx(p);fx(q)};
  switch(k){case 8:s(l,t);break;case 4:s(t,r);break;case 2:s(r,bo);break;case 1:s(bo,l);break;case 7:s(t,l);break;case 11:s(r,t);break;case 13:s(bo,r);break;case 14:s(l,bo);break;case 12:s(l,r);break;case 3:s(r,l);break;case 9:s(bo,t);break;case 6:s(t,bo);break;case 10:s(l,t);s(r,bo);break;case 5:s(t,r);s(bo,l)}}
 const P=new Path2D();let n=0;for(let i=0;i<nx.length;i++){if(nx[i]<0)continue;const p=[];let e=i;while(nx[e]>=0){const q=nx[e];nx[e]=-1;p.push(ox+X[e]*st,oy+Y[e]*st);e=q}const m=p.length;if(m<6)continue;n++;P.moveTo((p[m-2]+p[0])/2,(p[m-1]+p[1])/2);for(let j=0;j<m;j+=2){const a=(j+2)%m;P.quadraticCurveTo(p[j],p[j+1],(p[j]+p[a])/2,(p[j+1]+p[a+1])/2)}P.closePath()}P.n=n;return P}

/* ---------- Terreno: se pinta por losetas a la resolución de la pantalla ---------- */
const EXT=256,CK=256,WW=W*T,HH=H*T;let MESA,MESA2,DECO,CHK=new Map(),OVER,DEC,cnz;
function paintTerrain(){const M=MAP,n=mkNoise(M.seed^9),b=(X,Y)=>M.blk[clamp(Y,0,H-1)*W+clamp(X,0,W-1)];CHK.clear();
 {const w=(WW+EXT*2)/4,h=(HH+EXT*2)/4,c=mk(w,h),x=c.getContext('2d'),im=x.createImageData(w,h),hf=new Float32Array(w*h),A=[58,40,36],B=[122,86,62],D=[156,114,80];for(let y=0;y<h;y++)for(let i=0;i<w;i++)hf[y*w+i]=n(i/26+9,y/26+9)*.5+n(i/10+30,y/10)*.3+n(i/4,y/4+50)*.2;
  for(let y=0;y<h;y++)for(let i=0;i<w;i++){const o=y*w+i,v=hf[o],s=(v-hf[Math.max(0,o-w-1)])*2.5,t=clamp((v-.27)*2.1,0,1),r=n(i/40+77,y/40);for(let k=0;k<3;k++){let q=t<.6?A[k]+(B[k]-A[k])*t/.6:B[k]+(D[k]-B[k])*(t-.6)/.4;q*=1+clamp(s,-.2,.2);q+=(k===0?14:k===2?-8:0)*(r-.5)*2;im.data[o*4+k]=q}im.data[o*4+3]=255}x.putImageData(im,0,0);GROUND=c}
 {const st=4,gw=(WW+EXT*2)/st+1,gh=(HH+EXT*2)/st+1,f=new Float32Array(gw*gh);for(let y=0;y<gh;y++)for(let i=0;i<gw;i++){const wx=i*st-EXT,wy=y*st-EXT,u=wx/T-.5,v=wy/T-.5,X=Math.floor(u),Y=Math.floor(v),p=u-X,q=v-Y;f[y*gw+i]=(b(X,Y)*(1-p)+b(X+1,Y)*p)*(1-q)+(b(X,Y+1)*(1-p)+b(X+1,Y+1)*p)*q+(n(wx/17+7,wy/17+3)-.5)*.34+(n(wx/6,wy/6)-.5)*.1}MESA=contour(f,gw,gh,st,.5,-EXT,-EXT);const bl=new Float32Array((W+8)*(H+8));for(let y=0;y<H+8;y++)for(let i=0;i<W+8;i++){let q=0;for(let a=-1;a<2;a++)for(let c=-1;c<2;c++)q+=b(i-4+a,y-4+c);bl[y*(W+8)+i]=q/9}for(let y=0;y<gh;y++)for(let i=0;i<gw;i++){const wx=i*st-EXT,wy=y*st-EXT,u=clamp(wx/T+3.5,0,W+6.9),v=clamp(wy/T+3.5,0,H+6.9),X=u|0,Y=v|0,p=u-X,q=v-Y,o=Y*(W+8)+X;f[y*gw+i]=(bl[o]*(1-p)+bl[o+1]*p)*(1-q)+(bl[o+W+8]*(1-p)+bl[o+W+9]*p)*q+(n(wx/44+7,wy/44+3)-.5)*.5+(n(wx/12,wy/12)-.5)*.08}MESA2=contour(f,gw,gh,st,.9,-EXT,-EXT)}
 {const r=rng32(M.seed^3);DECO=[];const free=(X,Y,q)=>{for(const a of[-q,0,q])for(const c of[-q,0,q])if(blocked((X+a)/T,(Y+c)/T))return false;return true};
  for(let i=0;i<44;i++){const X=r()*WW,Y=r()*HH,q=6+r()*17;if(free(X,Y,q+8))DECO.push({k:0,x:X,y:Y,r:q})}
  for(let i=0;i<34;i++){let X=r()*WW,Y=r()*HH,g=r()*TAU;const p=[X,Y];for(let j=0;j<8;j++){g+=(r()-.5)*.9;X+=Math.cos(g)*13;Y+=Math.sin(g)*10;p.push(X,Y)}DECO.push({k:1,x:p[8],y:p[9],r:80,p})}
  for(let i=0;i<900;i++){const X=r()*WW,Y=r()*HH;if(free(X,Y,5))DECO.push({k:2,x:X,y:Y,r:.8+r()*r()*3.6,s:r()})}}
 OVER=mk((WW+EXT*2)/2,(HH+EXT*2)/2);land(OVER.getContext('2d'),-EXT,-EXT,WW+EXT*2,HH+EXT*2,.5);
 DEC=mk(WW,HH);cnz=null;fields(true)}
function land(x,x0,y0,w,h,q){x.setTransform(q,0,0,q,-x0*q,-y0*q);x.imageSmoothingQuality='high';x.drawImage(GROUND,-EXT,-EXT,WW+EXT*2,HH+EXT*2);const pg=x.createPattern(PGR,'repeat');pg.setTransform(new DOMMatrix().scale(.25));x.fillStyle=pg;x.fillRect(x0,y0,w,h);const p2=x.createPattern(PG2,'repeat');p2.setTransform(new DOMMatrix().rotate(17).scale(.3));x.fillStyle=p2;x.fillRect(x0,y0,w,h);
 for(const d of DECO){if(d.x+d.r*2<x0||d.y+d.r*2<y0||d.x-d.r*2>x0+w||d.y-d.r*2>y0+h)continue;const{x:X,y:Y,r}=d;
  if(d.k===0){el(x,X,Y,r*1.35,r,rg(x,X,Y,r*1.35,'rgba(30,17,16,0)','rgba(210,160,115,.0)','rgba(214,164,118,.3)','rgba(214,164,118,0)'));el(x,X,Y,r,r*.74,lg(x,X-r,Y-r,X+r*.6,Y+r,'rgba(16,8,10,.8)','rgba(44,27,24,.6)','rgba(150,108,78,.55)'));el(x,X+r*.08,Y+r*.1,r*.62,r*.42,lg(x,X,Y-r*.4,X,Y+r*.4,'rgba(28,16,16,.55)','rgba(74,50,40,.5)'))}
  else if(d.k===1){ln(x,d.p,'rgba(18,9,10,.4)',1.7);ln(x,d.p.map((v,i)=>v+(i%2?.9:.5)),'rgba(220,170,124,.22)',.6)}
  else{el(x,X+r*.7,Y+r*.6,r*1.25,r*.7,'rgba(10,5,8,.45)');x.beginPath();x.moveTo(X-r,Y+r*.3);x.lineTo(X-r*.5,Y-r*.7);x.lineTo(X+r*.4,Y-r*.8);x.lineTo(X+r,Y);x.lineTo(X+r*.5,Y+r*.6);x.closePath();pt(x,lg(x,X-r,Y-r,X+r,Y+r,d.s>.5?'#d8ac80':'#c4977a','#7d5743','#3f2a25'))}}
 // Mesetas: sombra proyectada, pared y cima
 x.save();x.translate(9,13);x.fillStyle='rgba(8,3,8,.34)';x.fill(MESA);x.translate(-3,-4);x.fillStyle='rgba(8,3,8,.3)';x.fill(MESA);x.restore();
 const wall=(P,H_,c0,c1)=>{for(let i=H_;i>0;i-=.5){const t=1-i/H_;x.save();x.translate(0,i);x.fillStyle=`rgb(${c0.map((v,k)=>Math.round(v+(c1[k]-v)*t+((i*2)%3===0?-7:0)))})`;x.fill(P);x.restore()}};
 const top=(P,a,t)=>{x.save();x.clip(P);x.drawImage(GROUND,-EXT-60,-EXT-90,WW+EXT*2+120,HH+EXT*2+180);x.fillStyle=t;x.fillRect(x0,y0,w,h);x.fillStyle=pg;x.fillRect(x0,y0,w,h);x.fillStyle=p2;x.fillRect(x0,y0,w,h);x.lineJoin='round';x.strokeStyle='rgba(40,20,16,.3)';x.lineWidth=7;x.save();x.translate(-1.5,-2);x.stroke(P);x.restore();x.strokeStyle='rgba(255,226,184,.34)';x.lineWidth=1.8;x.save();x.translate(.7,.9);x.stroke(P);x.restore();x.restore()};
 wall(MESA,8,[38,22,22],[112,76,56]);top(MESA,1,'rgba(196,142,96,.36)');
 x.save();x.translate(3,4);x.save();x.clip(MESA);x.fillStyle='rgba(20,8,10,.28)';x.fill(MESA2);x.restore();x.restore();wall(MESA2,3.4,[84,54,42],[136,96,70]);top(MESA2,1,'rgba(222,172,122,.42)');
 x.fillStyle='rgba(12,5,10,.5)';for(const[a,b,c,d]of[[-EXT,-EXT,WW+EXT*2,EXT],[-EXT,HH,WW+EXT*2,EXT],[-EXT,0,EXT,HH],[WW,0,EXT,HH]])x.fillRect(a,b,c,d)}
function terrain(L,U,w,h){let made=0;const i0=Math.max(-1,Math.floor(L/CK)),i1=Math.min(WW/CK,Math.floor((L+w)/CK)),j0=Math.max(-1,Math.floor(U/CK)),j1=Math.min(HH/CK,Math.floor((U+h)/CK)),q=Math.min(Q,5);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=i+','+j;let c=CHK.get(k);if((!c||c.q!==q)&&(made<1||frames<3)){made++;const m=mk(CK*q+2,CK*q+2);land(m.getContext('2d'),i*CK,j*CK,CK+2/q,CK+2/q,q);c={c:m,q,u:0};CHK.set(k,c)}
  if(c){c.u=frames;cx.drawImage(c.c,i*CK,j*CK,c.c.width/c.q,c.c.height/c.q)}else cx.drawImage(OVER,(i*CK+EXT)/2,(j*CK+EXT)/2,CK/2,CK/2,i*CK,j*CK,CK,CK)}
 if(CHK.size>20){let o=null,u=1e9;for(const[k,c]of CHK)if(c.u<u){u=c.u;o=k}if(u<frames){CHK.get(o).c.width=0;CHK.delete(o)}}}

/* Campos vivos: contaminación, territorio e interferencia */
let PA=null,PB=null,PH_=null,PIL=null,PIH=null;const inS=new Float32Array(N),FW=W*2+3,FH=H*2+3,fA=new Float32Array(FW*FH),fI=new Float32Array(FW*FH);
function fields(now_){if(!cnz){const z=mkNoise(MAP.seed^51);cnz=new Float32Array(FW*FH);for(let y=0;y<FH;y++)for(let x=0;x<FW;x++)cnz[y*FW+x]=(z(x/3.1,y/3.1)-.5)*46+(z(x/1.3+40,y/1.3)-.5)*16}
 if(now_)inS.set(infl);else for(let i=0;i<N;i++)inS[i]+=(infl[i]-inS[i])*.35;
 for(let y=0;y<FH;y++){const v=clamp((y-1)/2-.5,0,H-1.001),Y=v|0,g=v-Y;for(let x=0;x<FW;x++){const u=clamp((x-1)/2-.5,0,W-1.001),X=u|0,f=u-X,o=Y*W+X,i=y*FW+x;fA[i]=(inS[o]*(1-f)+inS[o+1]*f)*(1-g)+(inS[o+W]*(1-f)+inS[o+W+1]*f)*g;fI[i]=((itS[o]*(1-f)+itS[o+1]*f)*(1-g)+(itS[o+W]*(1-f)+itS[o+W+1]*f)*g)+cnz[i]*.004}}
 PH_=contour(fA,FW,FH,8,20,-8,-8);for(let i=0;i<fA.length;i++){const v=-fA[i];fA[i]=v<4?v-20:v+cnz[i]*Math.min(1,v/34)}PA=contour(fA,FW,FH,8,24,-8,-8);PB=contour(fA,FW,FH,8,62,-8,-8);PIL=contour(fI,FW,FH,8,.32,-8,-8);PIH=contour(fI,FW,FH,8,.68,-8,-8)}
const paintCon=()=>fields(true);

/* ---------- Escena ---------- */
const cv=document.getElementById('cv'),cx=cv.getContext('2d',{alpha:false});
let gb=mk(8,8),gx=gb.getContext('2d'),vw=0,vh=0,dpr=1,QS=1,frames=0,slow=0;
const PH=matchMedia("(max-width:799px),(max-height:560px)"),PAD={t:0,b:0};
const cam={x:0,y:0,z:2,tx:null,ty:null};
const CALM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let parts=[],rings=[],floats=[],shake=0,flash=0,now=0,itS=new Float32Array(N),fT=0;
function size(){const r=cv.getBoundingClientRect();vw=r.width;vh=r.height;dpr=Math.min(3,Math.max(1,devicePixelRatio||1))*QS;dpr=Math.min(dpr,Math.sqrt(4.4e6/Math.max(1,vw*vh)));cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);gb.width=cv.width>>1;gb.height=cv.height>>1;pickQ(true)}
const alloc=()=>{};
function pickQ(f){const k=cam.z*dpr,q=[1.5,2.2,3,4,5,6.5,9,13].find(v=>v>=k*.96)||13;if(q===Q){qW=q;return}if(f){Q=qW=q;return}if(q!==qW){qW=q;qT=now}else if(now-qT>.18)Q=q}
/* Vista normal, y como mucho el doble de cerca */
const Z0=()=>vw<800||vh<561?4/3:1.6;
function setZoom(z,px=vw/2,py=vh/2,soft){if(!soft)cam.tz=null;const a=toWorld(px,py);cam.z=clamp(z,Math.max(.8,Math.min(vw/WW,vh/HH)),Z0()*2);const b=toWorld(px,py);cam.x+=(a[0]-b[0])*T;cam.y+=(a[1]-b[1])*T;limit()}
const toWorld=(px,py)=>[(cam.x+(px-vw/2)/cam.z)/T,(cam.y+(py-vh/2)/cam.z)/T];
function limit(){const a=vw/2/cam.z,b=vh/2/cam.z,m=70/cam.z;cam.x=a*2>WW?WW/2:clamp(cam.x,a-m,WW-a+m);const p=(PAD.t+PAD.b+40)/cam.z;cam.y=b*2-p>HH?HH/2+(PAD.b-PAD.t)/2/cam.z:clamp(cam.y,b-(PAD.t+20)/cam.z,HH-b+(PAD.b+20)/cam.z)}
const goTo=(x,y)=>{cam.tx=x*T;cam.ty=y*T};
function puff(x,y,n,c,o={}){if(parts.length>520)return;for(let i=0;i<n;i++){const a=Math.random()*TAU,s=(o.v||30)*(.3+Math.random());parts.push({x:x*T+(Math.random()-.5)*(o.w||4),y:y*T+(Math.random()-.5)*(o.w||4),vx:Math.cos(a)*s,vy:Math.sin(a)*s-(o.up||0),t:0,m:(o.t||.5)*(.6+Math.random()*.7),c:c[Math.random()*c.length|0],r:o.r||2,g:o.g||0,d:o.d||2.5,l:o.l})}}
const FIRE=['#fff3c4','#ffc04a','#ff7a1f','#e0481a'],SMOKE=['#2a2226','#3b3033','#524346'],CYA=['#ffffff','#9ff8f2','#25d3dd'],GOO=['#e6ffb4','#86f43a','#35a326','#b866cf'],PURP=['#ecb4f0','#b866cf','#7a34a2'];
function scorch(x,y,r,s){const c=DEC.getContext('2d'),X=x*T,Y=y*T,k=s?'46,12,64':'10,5,8';c.save();c.translate(X,Y);c.scale(1,.74);c.fillStyle=rg(c,0,0,r,`rgba(${k},.55)`,`rgba(${k},.36)`,`rgba(${k},0)`);c.fillRect(-r,-r,r*2,r*2);for(let i=0;i<9;i++){const a=Math.random()*TAU,d=r*(.7+Math.random()*.7);qd(c,Math.cos(a)*r*.4,Math.sin(a)*r*.4,Math.cos(a)*d*.7,Math.sin(a)*d*.7,Math.cos(a)*d,Math.sin(a)*d,`rgba(${k},.2)`,r*.09)}c.restore()}
const vis=(x,y)=>Math.abs(x*T-cam.x)<vw/2/cam.z+40&&Math.abs(y*T-cam.y)<vh/2/cam.z+40;
const bump=(x,y,v)=>{if(!CALM&&vis(x,y))shake=Math.min(9,shake+v)};
const VFX={
 mine(x,y,u){if(vis(x,y))puff(x,y,3,u.s?['#9ff8f2','#86f43a']:CYA,{v:22,up:22,g:60,t:.5,l:1,r:1.6})},
 coin(x,y){if(vis(x,y))puff(x,y,8,CYA,{v:26,up:30,t:.6,l:1,r:1.6})},
 hit(x,y,p){if(!vis(x,y))return;const o=p.k;if(p.spl){puff(x,y,18,p.s?GOO:FIRE,{v:70,t:.5,l:1});puff(x,y,6,SMOKE,{v:20,t:1.1,r:6,up:10});rings.push({x,y,m:p.spl*T,t:0,c:p.s?'#86f43a':'#ffc04a'});scorch(x,y,13,p.s);bump(x,y,1.6)}else puff(x,y,o==='plasma'?7:4,p.s?GOO:o==='laser'?['#ffffff','#6cc0ff']:FIRE,{v:40,t:.25,l:1,r:1.4})},
 boom(x,y,e){const b=e.k==='b',n=b?46:16;if(!vis(x,y)&&!b)return;puff(x,y,n,e.s?GOO:FIRE,{v:b?110:62,t:b?.9:.5,w:e.r*T,l:1,r:b?3.4:2.2});puff(x,y,n/3,e.s?PURP:SMOKE,{v:b?40:20,t:1.4,r:b?11:7,up:14,w:e.r*T});rings.push({x,y,m:e.r*T*2.6,t:0,c:e.s?'#ecb4f0':'#ffe2a0',f:1});scorch(x,y,e.r*T*1.6,e.s);bump(x,y,b?7:e.r>.6?3:.8)},
 crack(x,y,p){puff(x,y-.3,5+p*8|0,CYA,{v:34+p*40,up:20,t:.5,l:1,r:1.4});bump(x,y,.7+p)},
 relic(x,y,o){const c=o.k==='nido'?GOO:o.r?['#fff6cf','#ffc04a','#ff7a1f']:CYA;puff(x,y,o.r?60:36,c,{v:o.r?150:105,up:20,t:.9,l:1});puff(x,y,8,SMOKE,{v:30,t:1.4,r:8});rings.push({x,y,m:o.r?90:58,t:0,c:c[1],f:1});if(o.r)rings.push({x,y,m:130,t:-.15,c:c[1]});scorch(x,y,24,0);bump(x,y,o.r?5:3)},
 meteor(x,y){puff(x,y,60,FIRE.concat(CYA),{v:150,t:1,l:1,r:3.4});puff(x,y,20,SMOKE,{v:50,t:1.9,r:14,up:16});rings.push({x,y,m:80,t:0,c:'#9ff8f2',f:1});scorch(x,y,48,0);bump(x,y,9);if(!CALM&&vis(x,y))flash=.5},
 stasis(x,y){rings.push({x,y,m:5*T,t:0,c:'#ffffff',f:1});puff(x,y,40,['#ffffff','#bfe6ff','#6cc0ff'],{v:120,t:.6,l:1})},
 pulse(x,y){rings.push({x,y,m:7*T,t:0,c:'#86f43a'});rings.push({x,y,m:7*T,t:-.2,c:'#86f43a'})},
 place(x,y){puff(x,y,9,['#9d8064','#7d5e47'],{v:36,t:.7,w:20,r:6})},grow(x,y){puff(x,y,14,PURP,{v:36,t:.7,w:20,r:3,l:1})},
 lvl(x,y,b){const m=b.r*T;puff(x,y,34,['#fff6cf','#ffc04a','#9ff8f2'],{v:70,up:46,t:1,w:m*1.6,l:1,r:2.4});rings.push({x,y,m:m*3,t:0,c:'#ffc04a',f:1});rings.push({x,y,m:m*2.2,t:-.15,c:'#ffffff'})},
 done(x,y,b){puff(x,y,18,b.s?GOO:CYA,{v:44,up:20,t:.7,w:24,l:1,r:1.8})},born(x,y,u){if(vis(x,y))puff(x,y,6,u.s?PURP:['#d9ecf7','#6cc0ff'],{v:20,t:.4,l:1})},
 ia(x,y,n){for(const b of S.e){if(b.s)continue;if(b.ty==='dat'){for(let i=0;i<(n>3?5:3);i++)rings.push({x:b.x,y:b.y,m:90+n*45,t:-i*.16,c:i%2?'#ffffff':'#4ff0f2'});puff(b.x,b.y-1.6,30+n*14,CYA,{v:110+n*20,t:1,l:1})}else if(b.k==='u')puff(b.x,b.y,4,CYA,{v:24,up:20,t:.8,l:1,r:1.4})}if(n>3){shake=CALM?0:6;if(!CALM)flash=.4}},
 train(){for(const b of S.e)if(b.ty==='dat')puff(b.x,b.y-1.6,16,CYA,{v:50,t:.7,l:1})}
};
function glowAt(c,x,y,r,a){cx.globalAlpha=a<0?0:a>1?1:a;cx.drawImage(glow(c),x-r,y-r,r*2,r*2);cx.globalAlpha=1}
const SQC=['#6cc0ff','#ffc04a','#ff7a8a'];
const add=()=>cx.globalCompositeOperation='lighter',nor=()=>cx.globalCompositeOperation='source-over';
const key=e=>{const k=e.ty;return k==='base'||k==='fab'||k==='tor'||k==='colm'?k+Math.min(3,e.lv):k};

function draw(dt,UIx,rt=dt){now+=dt;frames++;
 if(cam.tz){const[z,x,y]=cam.tz,d=z-cam.z;if(Math.abs(d)<.01){setZoom(z,x,y)}else setZoom(cam.z+d*(1-Math.exp(-rt*12)),x,y,true)}
 if(cam.tx!=null){const k=1-Math.exp(-rt*9);cam.x+=(cam.tx-cam.x)*k;cam.y+=(cam.ty-cam.y)*k;if(hyp(cam.tx-cam.x,cam.ty-cam.y)<1)cam.tx=null;limit()}pickQ();
 for(let i=0;i<N;i++)itS[i]+=(itf[i]-itS[i])*Math.min(1,dt*3);fT-=dt;if(fT<=0){fT=.2;fields()}
 shake*=Math.exp(-dt*7);const sx=shake>.2?(Math.random()-.5)*shake:0,sy=shake>.2?(Math.random()-.5)*shake:0;
 const k=cam.z*dpr,w=vw/cam.z,h=vh/cam.z,L=cam.x-w/2+sx,U=cam.y-h/2+sy,tk=now*(CALM?2:12)|0,X=x=>x*T,Y=y=>y*T,off=(x,y,m)=>x<L-m||y<U-m||x>L+w+m||y>U+h+m;
 cx.setTransform(1,0,0,1,0,0);nor();cx.globalAlpha=1;cx.fillStyle='#120a0e';cx.fillRect(0,0,cv.width,cv.height);
 const wt=()=>cx.setTransform(k,0,0,k,-L*k,-U*k);wt();cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='medium';
 terrain(L,U,w,h);cx.drawImage(DEC,0,0);
 cx.lineJoin='round';cx.fillStyle='rgba(64,150,255,.07)';cx.fill(PH_);cx.strokeStyle='rgba(70,165,255,.16)';cx.lineWidth=5;cx.stroke(PH_);cx.strokeStyle='rgba(120,200,255,.75)';cx.lineWidth=1;cx.setLineDash([7,4]);cx.lineDashOffset=-now*5;cx.stroke(PH_);cx.setLineDash([]);
 if(PA.n){const p=cx.createPattern(PCO,'repeat');p.setTransform(new DOMMatrix().scale(.25));cx.save();cx.translate(2,3);cx.fillStyle='rgba(8,0,14,.35)';cx.fill(PA);cx.restore();cx.fillStyle=p;cx.fill(PA);cx.fillStyle=`rgba(24,2,44,${.24+.07*Math.sin(now*1.3)})`;cx.fill(PB);cx.strokeStyle='rgba(224,84,255,.2)';cx.lineWidth=8;cx.stroke(PA);cx.strokeStyle='rgba(224,110,255,.55)';cx.lineWidth=2.6;cx.stroke(PA);cx.strokeStyle='#ffd3ff';cx.lineWidth=.8;cx.stroke(PA)}
 for(const r of S.rel){const x=X(r.x),y=Y(r.y);if(!off(x,y,30))putS('rel'+(REL[r.ty].r?1:0),x+3,y+3,null,.5)}
 for(const n of S.n){const x=X(n.x),y=Y(n.y);if(!off(x,y,24))putS('n'+(n.id&3)+(n.a>n.m*.6?2:n.a>n.m*.25?1:0),x+3,y+2.5,null,.55)}
 add();for(const n of S.n){const x=X(n.x),y=Y(n.y);if(!off(x,y,30))glowAt('#25d3dd',x,y-3,n.rich?30:22,.32+.12*Math.sin(now*2+n.id))}nor();
 const V=[];for(const r of S.rel)if(!off(r.x*T,r.y*T,30))V.push([r.y,2,r]);for(const n of S.n){if(!off(n.x*T,n.y*T,24))V.push([n.y,0,n])}
 for(const e of S.e){const x=X(e.x),y=Y(e.y);if(off(x,y,56))continue;V.push([e.y+(e.k==='b'?-.3:0),1,e]);if(e.k==='u')putS(e.ty+'0',x+2.2,y+3.4,e.a,.55);else putS(key(e),x+5,y+4,null,.5*e.pr)}
 V.sort((a,b)=>a[0]-b[0]);
 for(const[,q,e]of V){const x=X(e.x),y=Y(e.y);if(q===2){drawR(e,x,y);continue}if(!q){put('n'+(e.id&3)+(e.a>e.m*.6?2:e.a>e.m*.25?1:0),x,y);const s=(now*.5+h1(e.id,1,2)*3)%3;if(s<.35){add();glowAt('#ffffff',x-1,y-11,6*Math.sin(s/.35*Math.PI),.9);nor()}continue}if(e.k==='b')drawB(e,x,y);else drawU(e,x,y,tk)}
 for(const[,q,e]of V)if(q===1&&e.k==='b'&&!e.s&&e.lv>1){const b=SP[key(e)].b;rank(X(e.x)+b[0]+b[2]-1,Y(e.y)+6,e.lv)}
 if(UIx.fakes)for(const f of UIx.fakes){cx.globalAlpha=.7*Math.min(1,f.t,f.m-f.t);putR(f.ty+((now*10|0)&3),X(f.x),Y(f.y),f.a);cx.globalAlpha=1}
 add();for(const p of S.shots){const x=X(p.x),y=Y(p.y);if(off(x,y,20))continue;const a=Math.atan2(p.ty-p.y,p.tx-p.x),c=Math.cos(a),s=Math.sin(a),q={laser:['#3aa0ff','#eaf7ff',11,1.3],plasma:['#2b8cff','#dff6ff',8,3],obus:['#ff7a1f','#fff3c4',12,3.8],acido:['#4fc22c','#eaffc0',5,2.2],pulso:['#a13df0','#e6ffb4',8,3],espora:['#86f43a','#f6d4ff',7,4.6]}[p.k];ln(cx,[x-c*q[2],y-s*q[2],x,y],q[0]+'99',q[3]*1.5);ln(cx,[x-c*q[2]*.5,y-s*q[2]*.5,x,y],q[1],q[3]*.75);glowAt(q[0],x,y,q[3]*3.4+5,.9)}nor();
 parts=parts.filter(p=>(p.t+=dt)<p.m);for(const p of parts){const g=Math.exp(-p.d*dt);p.vx*=g;p.vy=p.vy*g+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.l||off(p.x,p.y,20))continue;const a=p.t/p.m,r=p.r*(1+a*1.5);glowAt(p.c,p.x,p.y,r*1.5,.85*(1-a)*Math.min(1,a*8))}
 add();for(const p of parts){if(!p.l||off(p.x,p.y,8))continue;const a=1-p.t/p.m;glowAt(p.c,p.x,p.y,p.r*2.6*a+.6,a);const v=hyp(p.vx,p.vy);if(v>26){cx.globalAlpha=a;ln(cx,[p.x,p.y,p.x-p.vx*.045,p.y-p.vy*.045],p.c,p.r*.42*a+.15);cx.globalAlpha=1}}
 rings=rings.filter(r=>(r.t+=dt)<.7);for(const r of rings){if(r.t<0)continue;const q=1-(1-r.t/.7)**3,a=1-r.t/.7,R=r.m*q;if(r.f)glowAt(r.c,X(r.x),Y(r.y),r.m*1.5,a*a*.9);cx.globalAlpha=a;el(cx,X(r.x),Y(r.y),R,R*.8,null,r.c,Math.min(.6+3*a,R*.3+.1));cx.globalAlpha=1}nor();
 {const co=(now*6)%700;for(let i=-1;i<4;i++)for(let j=0;j<3;j++){const x=i*700+co-100,y=j*420-60;if(x<L+w&&x+700>L&&y<U+h&&y+420>U)cx.drawImage(CLOUD,x,y,700,520)}}
 for(const z of S.pul){const a=Math.min(1,z.t,z.m-z.t);add();for(let i=0;i<3;i++){const g=(now*.6+i/3)%1,r=z.r*T*g;cx.globalAlpha=a*(1-g)*.8;el(cx,X(z.x),Y(z.y),r,r*.85,null,'#86f43a',2.4)}cx.globalAlpha=1;glowAt('#86f43a',X(z.x),Y(z.y),z.r*T,a*.25);nor()}
 interfere(L,U,w,h,tk,wt);
 for(const z of S.stz){const x=X(z.x),y=Y(z.y),r=z.r*T,a=Math.min(1,z.t);cx.globalAlpha=a;el(cx,x,y,r,r,stops(cx.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r),['rgba(255,255,255,.28)','rgba(150,215,255,.16)','rgba(120,200,255,.42)']),'#e9f8ff',1.4);for(let i=0;i<5;i++){let a=h1(i,tk>>1,3)*TAU,d=r*.96;const p=[x+Math.cos(a)*d,y+Math.sin(a)*d];for(let j=1;j<6;j++){a+=(h1(i,j,tk>>1)-.5)*.9;d-=r*.14*h1(j,i,7);p.push(x+Math.cos(a)*d,y+Math.sin(a)*d)}ln(cx,p,'rgba(120,210,255,.5)',2.2);ln(cx,p,'#f4fdff',.7)}cx.globalAlpha=1}
 for(const m of S.met){const x=X(m.x),y=Y(m.y),q=Math.min(1,m.t/m.m),b=.5+.5*Math.sin(now*(6+8*(1-q)));add();glowAt('#ffb43f',x,y,34,.25+.4*b);nor();cx.save();cx.translate(x,y);cx.rotate(now*.8);cx.setLineDash([9,6]);el(cx,0,0,18+44*q,18+44*q,null,'#ffc04a',1.8);cx.setLineDash([]);cx.restore();el(cx,x,y,15,15,null,'#fff1cf',1);for(let i=0;i<4;i++){const g=i*TAU/4;ln(cx,[x+Math.cos(g)*10,y+Math.sin(g)*10,x+Math.cos(g)*20,y+Math.sin(g)*20],'#ffc04a',1.6)}
  if(m.t<1.3){const d=m.t/1.3,mx=x+d*170,my=y-d*330;add();cx.strokeStyle=lg(cx,mx,my,mx+48,my-94,'rgba(255,214,130,.95)','rgba(255,110,30,.5)','rgba(255,60,10,0)');cx.lineWidth=11;cx.lineCap='round';cx.beginPath();cx.moveTo(mx,my);cx.lineTo(mx+48,my-94);cx.stroke();glowAt('#ff7a1f',mx,my,40,1);glowAt('#ffffff',mx,my,16,1);nor()}}
 UIx.over&&UIx.over(cx,X,Y);drawF(rt);
 cx.setTransform(1,0,0,1,0,0);if(flash>0){cx.globalAlpha=Math.min(1,flash);cx.fillStyle='#eaffff';cx.fillRect(0,0,cv.width,cv.height);cx.globalAlpha=1;flash-=dt*1.6}}

function drawR(r,x,y){const g=REL[r.ty].r?1:0,c=g?'#ffb43f':'#25d3dd',p=.5+.5*Math.sin(now*1.7+r.id),sh=r.pr>0&&!CALM?(Math.random()-.5)*r.pr*2.4:0;put('rel'+g,x+sh,y);add();glowAt(c,x-1,y-1,16+5*p+r.pr*26,.3+.25*p+r.pr*.5);nor();
 if(r.pr>.01){cx.lineCap='round';el(cx,x,y,20,20,null,'rgba(8,10,18,.6)',3.4);cx.beginPath();cx.arc(x,y,20,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,r.pr));cx.strokeStyle=r.s?'#86f43a':'#ffffff';cx.lineWidth=2.4;cx.stroke()}}
function say(x,y,t,c){floats.push({x:x*T,y:y*T-14,t:0,s:t,c})}
function drawF(dt){floats=floats.filter(f=>(f.t+=dt)<2.6);const z=Math.max(.55,Math.min(1.15,2/cam.z));cx.textAlign='center';for(const f of floats){const a=Math.min(1,f.t*5,(2.6-f.t)*2),u=1-Math.exp(-f.t*2.4);cx.globalAlpha=a;cx.font=`800 ${11*z}px Saira,system-ui,sans-serif`;cx.lineWidth=3.2*z;cx.lineJoin='round';cx.strokeStyle='rgba(6,8,16,.85)';cx.strokeText(f.s,f.x,f.y-22*u);cx.fillStyle=f.c;cx.fillText(f.s,f.x,f.y-22*u)}cx.globalAlpha=1;cx.textAlign='left'}
function drawB(e,x,y){const n=key(e),b=SP[n].b,yb=y+e.r*T*.62+7,wd=Math.min(46,e.r*T*1.7);
 if(e.pr<1){cx.globalAlpha=.28+.08*Math.sin(now*6);put(n,x,y);cx.globalAlpha=1;const c=get(n),q=c.height/b[3],hh=b[3]*e.pr,t=y+b[1]+b[3]-hh;cx.drawImage(c,0,(b[3]-hh)*q,c.width,Math.max(1,hh*q),x+b[0],t,b[2],hh);add();ln(cx,[x+b[0]*.7,t,x-b[0]*.7,t],e.s?'#86f43a':'#9ff8f2',1);glowAt(e.s?'#86f43a':'#9ff8f2',x,t,e.r*T,.4);nor();bar(x,yb,wd,e.pr,'#ffc04a');return}
 put(n,x,y);const p=.5+.5*Math.sin(now*2.4+e.id);
 if(e.ty==='tor')putR(e.lv>1?'tor_t'+Math.min(3,e.lv):'tit_t',x-Math.cos(e.ta)*(e.fz>0?2:0),y-5-Math.sin(e.ta)*(e.fz>0?2:0),e.ta);
 add();
 if(e.ty==='base'){glowAt('#6cc0ff',x,y-13,20,.2+.2*p);if(now*1.2%1<.5)glowAt('#ff5a4a',x,y-32,8,1)}
 if(e.ty==='fab'&&e.q.length){glowAt('#ffb43f',x-9,y+1,17,.35+.3*Math.random());if(Math.random()<.2)parts.push({x:x+14,y:y-30,vx:4,vy:-13,t:0,m:1.7,c:SMOKE[2],r:5,g:0,d:.6})}
 if(e.ty==='ant'){for(let i=0;i<2;i++){const g=(now*.7+e.id*.3+i*.5)%1;cx.globalAlpha=(1-g)*.8;el(cx,x+7,y-36,g*30,g*21,null,'#7fd0ff',1)}cx.globalAlpha=1;glowAt('#9ff8f2',x+7,y-36,8,.8)}
 if(e.ty==='colm'){glowAt('#86f43a',x,y-30,22,.4+.35*p);for(const[a,c]of[[-19,1],[19,2],[0,12]])glowAt('#86f43a',x+a,y+c,12,.2+.35*p)}
 if(e.ty==='foso')glowAt('#86f43a',x,y,24,.3+.3*p+(e.q.length?.2:0));if(e.ty==='esp')glowAt('#86f43a',x+3,y-33,13,.5+.4*p);nor();
 if(e.ty==='dat'){const L=iaLv(),z=.55+L*.14+(S.tr>0?.05*Math.sin(now*7):0),f=Math.sin(now*1.4+e.id)*1.6,oy=y-29-L*1.6+f;add();cx.globalAlpha=.3+.1*L;cx.beginPath();cx.moveTo(x-4,y-15.6);cx.lineTo(x-9*z,oy);cx.lineTo(x+9*z,oy);cx.lineTo(x+4,y-15.6);cx.closePath();cx.fillStyle=lg(cx,0,oy,0,y-15,'rgba(60,220,240,0)','rgba(120,245,255,.8)');cx.fill();cx.globalAlpha=1;glowAt(L>3?'#fff3c4':'#25d3dd',x,oy,16+L*7,.5+.1*L);nor();cx.save();cx.translate(x,oy);cx.scale(z,z);cx.rotate(now*(.25+.2*L));cx.drawImage(get('orb'),-13,-13,26,26);cx.restore();add();for(let i=0;i<L;i++){const a=now*(1.1+i*.3)+i*2,R=13*z+i*2.6;glowAt(L>3?'#ffc04a':'#9ff8f2',x+Math.cos(a)*R,oy+Math.sin(a)*R*.38,3.4,1)}for(let i=0;i<5;i++)if(h1(i,now*6|0,e.id)>.5)glowAt(i%2?'#7df6ff':'#ffc04a',x-17+i*8.4,y-2+h1(e.id,i,now*2|0)*6,3,.9);nor();if(S.tr>0)bar(x,yb+4,46,S.tr,'#25d3dd',1)}
 if(e.ty==='obe'){const c=e.ch,f=Math.sin(now*1.6)*3;add();glowAt('#d654e8',x,y-26,26+38*c,.45+.5*c);nor();const R=(a)=>{add();for(let i=0;i<3;i++){cx.globalAlpha=.75;cx.beginPath();cx.ellipse(x,y-26+f,20+i*5,6+i*2,now*(.5+c*2)*(i%2?1:-1)*.2+i*.35,a?0:Math.PI,a?Math.PI:TAU);cx.strokeStyle='#f3b8ff';cx.lineWidth=1.1;cx.stroke()}cx.globalAlpha=1;nor()};R(0);put('cris',x,y-26+f);R(1);bar(x,yb+4,46,c,'#d654e8',1)}
 if(e.hu>0){add();cx.globalAlpha=.45;put(n,x,y);cx.globalAlpha=1;nor()}
 const hid=e.s&&itS[cellOf(e.x,e.y)]>.45;if(e.hp<e.mh*.99&&!hid)bar(x,yb,wd,e.hp/e.mh,e.s?'#86f43a':'#6cc0ff');
 if(e.q&&e.q.length&&!e.s)bar(x,yb+4,wd,e.qt,'#ffc04a');
 if(!e.s&&e.hp<e.mh*.45&&Math.random()<.2)puff(e.x,e.y-.6,1,SMOKE,{v:5,up:18,t:1.5,r:7,w:16,d:.6});}
/* Galones: tantos como el nivel */
function rank(x,y,n){for(const[c,w]of[['rgba(6,9,16,.9)',4],['#ffc04a',2]])for(let i=0;i<n;i++)ln(cx,[x-4,y-i*4.2,x,y-3.4-i*4.2,x+4,y-i*4.2],c,w)}
function drawU(e,x,y,tk){const v=e.s?itS[cellOf(e.x,e.y)]:0;if(v>.5&&h1(e.id,tk>>1,1)<(v-.5)*1.5)return;if(v>.35){x+=(h1(e.id,tk,5)-.5)*v*16;y+=(h1(e.id,tk,6)-.5)*v*7}
 if(e.bo>0){add();glowAt('#ffb43f',x,y,e.r*T*2.1,.45+.2*Math.sin(now*9+e.id));nor()}const f=e.mv>0?(now*(e.s?14:12)+e.id|0)&3:0,n=e.ty+f,o=-SP[n].b[1],D_=UT[e.ty].dmg;putR(n,x,y,e.a);
 if(e.ty==='rec'){if(e.c>2)putR('tank',x-Math.cos(e.a)*.4,y-Math.sin(e.a)*.4,e.a)}if(e.ty==='dro'&&e.c>2){add();glowAt('#25d3dd',x,y,7,.9);nor()}
 const r=e.fz>0?1.8:0;if(!e.s&&D_)putR(e.ty+'_t',x-Math.cos(e.ta)*r,y-Math.sin(e.ta)*r,e.ta);
 if(e.fz>0){add();const l=e.ty==='col'?21:e.ty==='tit'?14:e.r*T;glowAt(e.s?'#86f43a':'#8fd4ff',x+Math.cos(e.ta)*l,y+Math.sin(e.ta)*l,11,1);nor()}
 if(e.hu>0){add();cx.globalAlpha=.55;putR(n,x,y,e.a);cx.globalAlpha=1;nor()}
 if(!e.s&&D_){el(cx,x,y+o*.86+1.4,1.5,1.5,SQC[e.sq],'#0b0e16',.6)}
 if(e.hp<e.mh*.98&&v<.35)bar(x,y-o-1,o*1.5,e.hp/e.mh,e.s?'#86f43a':e.hp<e.mh*.35?'#ff5a4a':'#6cc0ff')}
function bar(x,y,w,v,c,b){const q=b?2.8:1.9;rr(cx,x-w/2-.7,y-.7,w+1.4,q+1.4,1.6,'rgba(6,9,16,.85)');if(v>.02)rr(cx,x-w/2,y,Math.max(q,w*clamp(v,0,1)),q,q/2,c)}

/* Interferencia: recorte suave con bandas desplazadas, líneas y grano */
function interfere(L,U,w,h,tk,wt){if(!PIL.n)return;let any=false;for(let y=Math.max(0,U/T|0),b=Math.min(H-1,(U+h)/T|0);y<=b&&!any;y+=1)for(let x=Math.max(0,L/T|0),a=Math.min(W-1,(L+w)/T|0);x<=a;x++)if(itS[y*W+x]>.28){any=true;break}if(!any)return;
 const cw=cv.width,ch=cv.height,nz=cx.createPattern(PNZ,'repeat'),sc=cx.createPattern(PSC,'repeat'),d=Math.max(1,dpr*.8);gx.drawImage(cv,0,0,gb.width,gb.height);
 cx.save();cx.clip(PIL);cx.setTransform(1,0,0,1,0,0);
 for(let i=0;i<15;i++){const y=h1(i,tk,1)*ch|0,g=(3+h1(i,tk,2)*22)*dpr|0,s=(h1(i,tk,3)-.5)*34*dpr;cx.drawImage(gb,0,y/2,cw/2,g/2,s,y,cw,g);if(i<4){cx.fillStyle=i&1?'rgba(110,255,170,.28)':'rgba(230,110,255,.32)';cx.fillRect(0,y,cw,dpr)}}
 cx.globalAlpha=.2;cx.drawImage(gb,5*dpr*Math.sin(tk),0,cw,ch);cx.globalAlpha=1;
 sc.setTransform(new DOMMatrix().translate(0,(now*14*d)%(6*d)).scale(d));cx.fillStyle=sc;cx.globalAlpha=.55;cx.fillRect(0,0,cw,ch);cx.globalAlpha=1;cx.restore();
 cx.save();cx.clip(PIH);cx.setTransform(1,0,0,1,0,0);nz.setTransform(new DOMMatrix().translate(h1(tk,1,1)*256,h1(tk,2,1)*256).scale(d*1.1));cx.globalAlpha=.42;cx.fillStyle=nz;cx.fillRect(0,0,cw,ch);cx.restore();
 wt();cx.setLineDash([3,5,12,5]);cx.lineDashOffset=now*20;cx.strokeStyle='rgba(240,170,255,.35)';cx.lineWidth=.9;cx.stroke(PIL);cx.setLineDash([])}

/* Minimapa */
function mini(c,wv){const r=PH.matches?3:2,cw=Math.round(c.clientWidth*r)||288,cH=Math.round(c.clientHeight*r)||192;if(c.width!==cw){c.width=cw;c.height=cH}const x=c.getContext('2d'),k=cw/WW,s=1/k;x.setTransform(1,0,0,1,0,0);x.imageSmoothingQuality='high';x.drawImage(OVER,EXT/2,EXT/2,WW/2,HH/2,0,0,cw,cH);x.setTransform(k,0,0,k,0,0);
 x.fillStyle='rgba(60,150,255,.22)';x.fill(PH_);x.strokeStyle='#6cc0ff';x.lineWidth=2*s;x.stroke(PH_);x.fillStyle='rgba(150,48,196,.8)';x.fill(PA);x.strokeStyle='#f0a4ff';x.lineWidth=1.6*s;x.stroke(PA);
 x.fillStyle='#4ff0f2';for(const n of S.n){x.beginPath();x.arc(n.x*T,n.y*T,2.1*s,0,TAU);x.fill()}
 for(const r of S.rel){const q=3.4*s;poly(x,[r.x*T,r.y*T-q,r.x*T+q,r.y*T,r.x*T,r.y*T+q,r.x*T-q,r.y*T],REL[r.ty].r?'#ffc04a':'#fff','#1a0e10',1.2*s)}
 {const p=x.createPattern(PNZ,'repeat'),t=now*8|0;p.setTransform(new DOMMatrix().translate(h1(t,1,1)*900,h1(t,2,1)*900).scale(s*1.4));x.globalAlpha=.75;x.fillStyle=p;x.fill(PIL);x.globalAlpha=1}
 for(const e of S.e){if(e.s&&itS[cellOf(e.x,e.y)]>.35)continue;const q=(e.k==='b'?(e.r>1.2?5.4:3.8):2.3)*s;x.beginPath();if(e.k==='b')x.rect(e.x*T-q,e.y*T-q,q*2,q*2);else x.arc(e.x*T,e.y*T,q,0,TAU);x.fillStyle=e.s?'#9bf24f':e.k==='b'?'#fff':'#7cc8ff';x.fill();if(e.k==='b'){x.strokeStyle='#0b0e16';x.lineWidth=1.4*s;x.stroke()}}
 for(const e of S.e)if(e.ty==='obe'&&now%1<.6)el(x,e.x*T,e.y*T,9*s,9*s,null,'#ff6bff',2.6*s);
 for(const m of S.met)el(x,m.x*T,m.y*T,(6+(now*14%10))*s,(6+(now*14%10))*s,null,'#ffc04a',2.6*s);
 {const e=wv&&marked();if(e){const a=e.x*T,b=e.y*T,q=9*s;x.strokeStyle='#f0a4ff';x.lineWidth=2.2*s;x.strokeRect(a-q,b-q,q*2,q*2)}}
 if(wv)el(x,wv[0]*T,wv[1]*T,(7+now*9%6)*s,(7+now*9%6)*s,null,'#f0a4ff',2.8*s);
 if(S.al&&S.t-S.al.t<6&&now%.6<.35)el(x,S.al.x*T,S.al.y*T,10*s,10*s,null,'#ff5a4a',2.6*s);
 rr(x,cam.x-vw/cam.z/2,cam.y-vh/cam.z/2,vw/cam.z,vh/cam.z,6*s,null,'#fff',1.6*s)}
