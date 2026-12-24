/* ---------- Simulación ---------- */
const W=96,H=64,T=16,N=W*H,DT=1/30;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot,TAU=Math.PI*2;
const cellOf=(x,y)=>clamp(y|0,0,H-1)*W+clamp(x|0,0,W-1);

const UT={
 rec:{s:0,n:'Recolector',hp:70,sp:2.4,cost:50,bt:6,r:.42,d:'Recoge cronio solo y lo lleva a la base más cercana.'},
 lin:{s:0,n:'Lince',hp:80,sp:3.4,cost:45,bt:5,r:.38,dmg:7,cd:.5,rng:4,sh:'laser',d:'Vehículo rápido y barato. Ideal para llegar primero a los meteoritos.'},
 tit:{s:0,n:'Titán',hp:200,sp:2,cost:100,bt:10,r:.52,dmg:20,cd:1.1,rng:5.2,sh:'plasma',d:'Tanque equilibrado. El centro de cualquier ataque.'},
 col:{s:0,n:'Coloso',hp:290,sp:1.35,cost:210,bt:17,r:.72,dmg:52,cd:2.6,rng:8,spl:1.5,sh:'obus',lv:2,d:'Artillería pesada con daño en área. Necesita una base de nivel 2.'},
 dro:{s:1,n:'Zángano',hp:60,sp:2.3,cost:45,bt:6,r:.4},
 ras:{s:1,n:'Rastrero',hp:62,sp:3.2,cost:36,bt:4.5,r:.36,dmg:8,cd:.6,rng:2.4,sh:'acido'},
 ace:{s:1,n:'Acechador',hp:170,sp:2.1,cost:95,bt:9,r:.55,dmg:17,cd:1.05,rng:5,sh:'pulso'},
 beh:{s:1,n:'Behemot',hp:460,sp:1.15,cost:230,bt:17,r:.85,dmg:46,cd:2.3,rng:6.4,spl:1.4,sh:'espora'}
};
const BT={
 base:{s:0,n:'Base',hp:1000,cost:350,bt:24,r:1.5,dmg:12,cd:.8,rng:6,sh:'laser',em:9,es:3.6,d:'Centro de recogida. Fabrica recolectores, repara, limpia el terreno y extiende tu red.'},
 fab:{s:0,n:'Fábrica',hp:480,cost:140,bt:11,r:1.15,em:4,es:2.2,d:'Construye vehículos con inteligencia artificial.'},
 tor:{s:0,n:'Torreta',hp:340,cost:75,bt:6,r:.65,dmg:15,cd:.65,rng:6.6,sh:'laser',em:3.4,es:2.4,d:'Defensa fija. También sirve para sujetar terreno.'},
 ant:{s:0,n:'Antena',hp:200,cost:80,bt:6,r:.6,em:6,es:3,d:'Extiende tu red para construir más lejos, y más con cada nivel de IA. Limpia la interferencia, que desvía tus disparos.'},
 dat:{s:0,n:'Datacenter IA',hp:800,cost:130,bt:14,r:1.4,em:5,es:2.4,d:'Enciende tu IA, que lo mejora todo a la vez. Con dos llega a Experta y con tres, a AGI.'},
 colm:{s:1,n:'Colmena',hp:1500,cost:260,bt:22,r:1.55,dmg:13,cd:.9,rng:6,sh:'pulso',es:2.4},
 foso:{s:1,n:'Foso de cría',hp:420,cost:110,bt:10,r:1.1,em:4,es:1.6},
 esp:{s:1,n:'Espina',hp:300,cost:75,bt:7,r:.6,dmg:14,cd:.8,rng:6.2,sh:'acido',em:4,es:1.6},
 obe:{s:1,n:'Mente colmena',hp:1100,cost:300,bt:18,r:1.35,em:6,es:2}
};
/* Una sola IA que lo mejora todo. Vive en los datacenters: uno sostiene el nivel 2, dos el 3 y tres el 4; sin ninguno se apaga */
const IA=[{n:'Apagada'},{n:'Asistente',c:0,t:1},{n:'Autónoma',c:220,t:32},{n:'Experta',c:300,t:46},{n:'AGI',c:460,t:62}];
const dats=()=>S.e.filter(e=>e.ty==='dat'&&e.pr>=1&&!e.dead).length;
const iaMax=()=>{const n=dats();return n?Math.min(4,n+1):0},iaLv=()=>Math.min(S.ia,iaMax());
/* Datacenters que hacen falta para recuperar el nivel o entrenar el siguiente; 0 si no falta ninguno */
const iaNd=()=>{const l=iaMax();return!l?1:S.ia>l?S.ia-1:S.ia<4&&S.ia===l?S.ia:0};
/* Alcance de la antena en casillas y segundos de recarga de la EMP */
const antR=L=>22+2*Math.max(0,L-1),empT=L=>50-5*L;
function applyIA(){const L=iaLv();S.th={r:antR(L),e:empT(L),w:.75*L,a:.75*L,x:.8*L,s:.75*L,p:1+.12*L,ai:L>=3?3:L>=1?2:1,tl:L}}
const iaCost=()=>S.ia<4?(S.fia>0?0:IA[S.ia+1].c):null;
function trainIA(){const c=iaCost();if(c===null)return'Tu IA ya es AGI';if(!dats())return'Necesitas un datacenter';if(iaNd())return`Necesitas ${iaNd()} datacenters en pie`;if(S.tr>0)return'Ya se está entrenando';if(S.res[0]<c)return'Te falta cronio';if(S.fia>0)S.fia--;else S.res[0]-=c;S.tr=.001;ev('train',0,0);return''}
function runIA(dt){const n=dats();if(n&&!S.ia){S.ia=S.on=1;applyIA();ev('ia',0,0,1)}if(S.tr>0&&S.ia<iaMax()){S.tr+=dt/IA[S.ia+1].t*(.6+.4*n);if(S.tr>=1){S.tr=0;S.on=++S.ia;applyIA();ev('ia',0,0,S.ia)}}
 const l=iaLv(),o=S.on===true?S.ia:S.on||0;if(S.on!==l){S.on=l;applyIA();if(l!==o)ev(!l?'iaOff':l<o?'iaLow':'iaUp',0,0,l)}}
const DIFF={
 facil:{n:'Fácil',inc:.5,trick:.1,wave:1.8,maq:600,charge:400,tech:1.8,exp:210,pts:.7,hives:3,cap:20},
 normal:{n:'Normal',inc:.7,trick:.25,wave:1.4,maq:480,charge:300,tech:1.2,exp:165,pts:1,hives:4,cap:30},
 dificil:{n:'Difícil',inc:1,trick:.8,wave:1,maq:350,charge:225,tech:.75,exp:120,pts:1.5,hives:6,cap:44}
};
/* Meteoritos antiguos: lo que guardan se decide al caer */
const REL={
 veta:{n:'Veta de cronio',w:24},puro:{n:'Cronio puro',w:20},vehi:{n:'Vehículo perdido',w:16},nano:{n:'Nanobots',w:10},
 furia:{n:'Sobrecarga',w:10},nido:{n:'Nido dormido',w:12},
 chip:{n:'Chips de IA',w:14,r:1},emp:{n:'Bomba EMP',w:8,r:1},colo:{n:'Coloso intacto',w:5,r:1}
};
function relPick(rare){const L=Object.entries(REL).filter(([,d])=>rare===undefined||!!d.r===rare);let q=R()*L.reduce((a,[,d])=>a+d.w,0);for(const[k,d]of L)if((q-=d.w)<=0)return k;return'puro'}
function mkRel(x,y,ty){const r={id:S.nid++,x,y,ty,pr:0,s:-1};S.rel.push(r);return r}
const relAt=(x,y,d)=>S.rel.some(r=>hyp(r.x-x,r.y-y)<d);
function openRel(r,s){S.rel=S.rel.filter(o=>o!==r);const{x,y}=r,near_=S.e.filter(e=>e.k==='u'&&e.s===s&&hyp(e.x-x,e.y-y)<6);let k=r.ty,v=0;
 if(s===0){S.st.op=(S.st.op||0)+1;if(k==='nido'&&S.st.op===1)k='puro'}
 const spawn=(ty,n,o={})=>{for(let i=0;i<n;i++){const a=R()*TAU,[p,q]=freeNear(x+Math.cos(a)*1.6,y+Math.sin(a)*1.6);Object.assign(mkU(ty,p,q,s?0:near_[0]?near_[0].sq:0),{a},o)}};
 if(k==='nido'&&s===1)k='puro';if(s===1&&k==='emp')k='puro';if(!s&&k==='chip'&&S.ia+(S.tr>0?1:0)+(S.fia||0)>=4)k='puro';
 if(k==='veta'){const a=S.n.length;cluster(x,y,9,90,150,2.4);v=S.n.length-a}
 else if(k==='puro'){v=Math.round((130+R()*170+S.t*.12)/10)*10;S.res[s]+=v;if(!s)S.st.got+=v}
 else if(k==='vehi'){const ty=s?'ace':R()<.6?'tit':'lin';v=ty==='lin'?2:1;spawn(ty,v)}
 else if(k==='colo')spawn(s?'beh':'col',1);
 else if(k==='nano'){for(const e of S.e)if(e.s===s&&hyp(e.x-x,e.y-y)<(e.k==='u'?99:14))e.hp=Math.max(e.hp,e.mh*(e.k==='u'||e.pr>=1?1:.5))}
 else if(k==='furia'){for(const e of S.e)if(e.k==='u'&&e.s===s&&UT[e.ty].dmg)e.bo=50}
 else if(k==='emp')S.fst=(S.fst||0)+1;
 else if(k==='chip'){if(!s)S.fia=(S.fia||0)+1;else{const m=S.e.find(e=>e.ty==='obe');if(m)m.ch=Math.min(.97,m.ch+.08);else S.res[1]+=150}}
 else if(k==='nido'){const n=3+Math.min(3,S.t/200|0);for(let i=0;i<n;i++){const a=i/n*TAU,[p,q]=freeNear(x+Math.cos(a)*2.4,y+Math.sin(a)*2.4);const u=mkU(i%3===2?'ace':'ras',p,q,3);u.w=1;u.a=a}S.res[0]+=80;v=n}
 ev('relic',x,y,{k,v,s,r:!!(REL[r.ty]||{}).r})}
function relics(dt){for(const r of S.rel.slice()){let a=0,b=0;for(const e of S.e)if(e.k==='u'&&!e.dead&&UT[e.ty].dmg&&hyp(e.x-r.x,e.y-r.y)<2.2)e.s?b++:a++;
  if(a&&b)continue;if(!a&&!b){r.pr=Math.max(0,r.pr-dt/6);continue}const s=a?0:1;if(r.s!==s){r.s=s;r.pr=0}const o=r.pr;r.pr+=dt/3.6;if((o*5|0)!==(r.pr*5|0)&&!s)ev('crack',r.x,r.y,r.pr);if(r.pr>=1)openRel(r,s)}}
/* Segundos de camino. Qué tiene ocupado a un vehículo: 'x' explora, 'c' combate, 'r' se repara */
const eta=(u,r)=>Math.max(hyp(u.x-r.x,u.y-r.y),flow(cellOf(r.x,r.y))[cellOf(u.x,u.y)])/UT[u.ty].sp;
const busy=u=>{if(u.rv)return'x';if(u.rt)return'r';const g=ID.get(u.tg);return g&&!g.dead?'c':''};
/* Los tuyos: solo los libres, y a igual camino antes los baratos */
function scout(r,s){let b=null,bd=1e9;for(const e of S.e){if(e.k!=='u'||e.s!==s||e.dead||e.w||!UT[e.ty].dmg||e.rv||(s?e.sq===1:busy(e)))continue;const d=s?hyp(e.x-r.x,e.y-r.y)/UT[e.ty].sp:eta(e,r)*(1+UT[e.ty].cost/150);if(d<bd){bd=d;b=e}}if(b)b.rv=r.id;return b}

let S=null,MAP=null,ID=new Map();
const infl=new Float32Array(N),itf=new Float32Array(N),force=new Float32Array(N),cn=new Float32Array(N);
let flows=new Map();
let onEv=()=>{};
const ev=(k,x,y,o)=>onEv(k,x,y,o);

function rng32(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function R(){S.rng=S.rng+0x6D2B79F5|0;let a=S.rng,t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
function mkNoise(seed){const r=rng32(seed),L=new Float32Array(16384);for(let i=0;i<16384;i++)L[i]=r();
 return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y);let fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
  const a=(yi&127)*128,b=((yi+1)&127)*128,c=xi&127,d=(xi+1)&127;
  const p=L[a+c]+(L[a+d]-L[a+c])*fx,q=L[b+c]+(L[b+d]-L[b+c])*fx;return p+(q-p)*fy}}

function genMap(seed){
 const r=rng32(seed),n=mkNoise(seed^77),blk=new Uint8Array(N);
 const fx=r()<.5,fy=r()<.5;
 const A={x:fx?83:12,y:fy?14:49},B={x:fx?12:83,y:fy?49:14};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=y*W+x,v=n(x/8,y/8)*.62+n(x/3.6+40,y/3.6)*.38,da=hyp(x-A.x,y-A.y),db=hyp(x-B.x,y-B.y);
  cn[i]=n(x/2.7+9,y/2.7+70)*.6+n(x/6+30,y/6+4)*.4;
  if((v>.645&&da>10&&db>10)||x<1||y<1||x>W-2||y>H-2)blk[i]=1;
 }
 const fill=()=>{const seen=new Uint8Array(N),q=[cellOf(A.x,A.y)];seen[q[0]]=1;
  while(q.length){const c=q.pop();for(const d of[1,-1,W,-W])if(!blk[c+d]&&!seen[c+d]){seen[c+d]=1;q.push(c+d)}}return seen};
 let seen=fill();
 if(!seen[cellOf(B.x,B.y)]){for(let k=0;k<=200;k++){const x=A.x+(B.x-A.x)*k/200,y=A.y+(B.y-A.y)*k/200;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)blk[cellOf(clamp(x+i,1,W-2),clamp(y+j,1,H-2))]=0}seen=fill()}
 for(let i=0;i<N;i++)if(!seen[i])blk[i]=1;
 return{seed,blk,A,B};
}
const blocked=(x,y)=>x<0||y<0||x>=W||y>=H||MAP.blk[(y|0)*W+(x|0)]===1;

function mkU(ty,x,y,sq=0){const D=UT[ty],u={id:S.nid++,k:'u',ty,s:D.s,x,y,hp:D.hp,mh:D.hp,r:D.r,a:D.s?2.5:-.6,ta:0,cd:0,sq,th:R()*.4,c:0};S.e.push(u);ID.set(u.id,u);return u}
function mkB(ty,x,y,done){const D=BT[ty],b={id:S.nid++,k:'b',ty,s:D.s,x,y,hp:done?D.hp:D.hp*.15,mh:D.hp,r:D.r,lv:1,pr:done?1:0,q:[],qt:0,cd:0,ta:0,gr:3};
 if(ty==='obe')b.ch=0;S.e.push(b);ID.set(b.id,b);return b}

function cluster(cx,cy,n,lo,hi,rad=2.2){let k=0;for(let t=0;t<60&&k<n;t++){const a=R()*TAU,d=Math.sqrt(R())*rad,x=(cx+Math.cos(a)*d|0)+.5,y=(cy+Math.sin(a)*d|0)+.5;
 if(blocked(x,y)||S.n.some(o=>o.x===x&&o.y===y)||relAt(x,y,1.3)||S.e.some(b=>b.k==='b'&&hyp(b.x-x,b.y-y)<b.r+.7))continue;
 const m=Math.round(lo+R()*(hi-lo));S.n.push({id:S.nid++,x,y,a:m,m});k++}return k}

function newGame(diff='normal',seed=(Math.random()*1e9)|0){
 MAP=genMap(seed);flows.clear();infl.fill(0);itf.fill(0);ID=new Map();
 S={v:2,seed,diff,rng:seed^0x5bd1,t:0,nid:1,res:[320,150],ia:0,tr:0,fia:0,on:0,th:{},at:{w:0,a:0,ai:1,tl:0,s:0,x:0},e:[],n:[],shots:[],
  met:[],rel:[],mt:55,stz:[],pul:[],scd:0,sq:[{o:'def',x:MAP.A.x+(MAP.A.x<W/2?3.4:-3.4),y:MAP.A.y}],
  asq:[{o:'def',x:MAP.B.x,y:MAP.B.y},{o:'def',x:MAP.B.x,y:MAP.B.y},{o:'def',x:MAP.B.x,y:MAP.B.y}],
  ai:{wave:130*DIFF[diff].wave,wn:0,exp:DIFF[diff].exp,pul:120,maq:DIFF[diff].maq,le:0,al:null,ts:0,sent:0},al:null,ft:0,bt:0,
  st:{played:0,hives:0,kills:0,lost:0,got:0,cmd:0,maxd:0},dom:[0,0],over:null};applyIA();
 const{A,B}=MAP;
 for(const[p,o]of[[A,B],[B,A]]){const a=Math.atan2(o.y-p.y,o.x-p.x);for(const[da,d]of[[.7,5.5],[-.8,7]]){cluster(clamp(p.x+Math.cos(a+da)*d,3,W-4),clamp(p.y+Math.sin(a+da)*d,3,H-4),6,90,140)}}
 for(let i=0,t=0;i<22&&t<300;t++){const x=4+R()*(W-8),y=4+R()*(H-8);if(blocked(x,y)||hyp(x-A.x,y-A.y)<11||hyp(x-B.x,y-B.y)<11)continue;if(cluster(x,y,3+R()*4|0,60,130)>1)i++}
{const ok=(x,y)=>x>3&&y>3&&x<W-3&&y<H-3&&!blocked(x,y)&&!blocked(x+1,y)&&!blocked(x-1,y)&&!blocked(x,y+1)&&!blocked(x,y-1)&&!relAt(x,y,9)&&!S.n.some(n=>hyp(n.x-x,n.y-y)<1.5);
  for(const[p,o]of[[A,B],[B,A]]){const g=Math.atan2(o.y-p.y,o.x-p.x);for(let i=0;i<80;i++){const a=g+(R()-.5)*1.7,d=10+R()*3.5,x=(p.x+Math.cos(a)*d|0)+.5,y=(p.y+Math.sin(a)*d|0)+.5;if(ok(x,y)){mkRel(x,y,relPick(false));break}}}
  for(let i=0,t=0;i<9&&t<400;t++){const x=(4+R()*(W-8)|0)+.5,y=(4+R()*(H-8)|0)+.5;if(!ok(x,y)||hyp(x-A.x,y-A.y)<14||hyp(x-B.x,y-B.y)<14)continue;mkRel(x,y,relPick());i++}}
 mkB('base',A.x,A.y,true);mkB('colm',B.x,B.y,true);
 const s=Math.sign(B.x-A.x);
 for(let i=0;i<3;i++){mkU('rec',A.x+s*2.3,A.y-1+i);mkU('dro',B.x-s*2.3,B.y-1+i)}
 {const a=Math.atan2(A.y-B.y,A.x-B.x);for(const k of[-.55,.55,2.4]){const[x,y]=freeNear(B.x+Math.cos(a+k)*4.6,B.y+Math.sin(a+k)*4.6);mkB('esp',x,y,true)}for(let i=0;i<(diff==='facil'?2:4);i++)mkU('ras',B.x+Math.cos(a+i)*3,B.y+Math.sin(a+i)*3)}
 mkU('lin',A.x+s*3.3,A.y+2);mkU('lin',A.x+s*3.3,A.y-2);
 for(let i=0;i<14;i++)spread(.5,i<13);
}

/* --- Guardado --- */
const enc=a=>{let s='';for(let i=0;i<N;i++)s+=String.fromCharCode(200+Math.round(a[i]));return s};
const pack=()=>JSON.stringify(S,(k,v)=>typeof v==='number'&&v%1?Math.round(v*1000)/1000:v);
function unpack(h){S=typeof h.j==='string'?JSON.parse(h.j):h.j;for(let i=0;i<N;i++)infl[i]=h.f.charCodeAt(i)-200;if(!S.rel)S.rel=[];ID=new Map(S.e.map(e=>[e.id,e]));if(S.ai.le==null){S.ai.le=S.t;S.at.tl=S.at.ai>2?3:S.at.ai-1}applyIA()}

/* --- Rutas --- */
function flow(c){let f=flows.get(c);if(f)return f;if(flows.size>90)flows.clear();
 f=new Int16Array(N).fill(-1);const q=new Int32Array(N);let a=0,b=0,B=MAP.blk;f[c]=0;q[b++]=c;
 while(a<b){const i=q[a++],d=f[i]+1;for(const[o,p,r]of NB)if(!B[i+o]&&f[i+o]<0&&(!p||(!B[i+p]&&!B[i+r]))){f[i+o]=d;q[b++]=i+o}}
 flows.set(c,f);return f}
const NB=[[1],[-1],[W],[-W],[W+1,W,1],[W-1,W,-1],[1-W,-W,1],[-W-1,-W,-1]];
function clear(x,y,tx,ty){const dx=tx-x,dy=ty-y,d=hyp(dx,dy);if(d<.01)return true;const px=-dy/d*.34,py=dx/d*.34,n=Math.ceil(d/.4);
 for(let i=1;i<=n;i++){const a=x+dx*i/n,b=y+dy*i/n;if(blocked(a+px,b+py)||blocked(a-px,b-py))return false}return true}
function freeNear(x,y){if(!blocked(x,y))return[x,y];for(let r=1;r<14;r++)for(let k=0;k<r*8;k++){const a=k/(r*8)*TAU,p=x+Math.cos(a)*r,q=y+Math.sin(a)*r;if(!blocked(p,q))return[(p|0)+.5,(q|0)+.5]}return[x,y]}
function way(x,y,tx,ty){if(hyp(tx-x,ty-y)<16&&clear(x,y,tx,ty))return[tx,ty];[tx,ty]=freeNear(tx,ty);
 const f=flow(cellOf(tx,ty));let c=cellOf(x,y),best=null;if(f[c]<0)return[tx,ty];
 for(let s=0;s<12;s++){let bn=-1,bv=f[c],bd=1e9;for(const[o,p,r]of NB){const n=c+o;if(f[n]<0||f[n]>=f[c]||(p&&(MAP.blk[c+p]||MAP.blk[c+r])))continue;const d=hyp(n%W+.5-tx,(n/W|0)+.5-ty);if(f[n]<bv||(f[n]===bv&&d<bd)){bv=f[n];bd=d;bn=n}}
  if(bn<0)break;c=bn;const p=[c%W+.5,(c/W|0)+.5];if(!best||clear(x,y,p[0],p[1]))best=p;else break}
 return best||[tx,ty]}
const turn=(a,b,m)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return a+clamp(d,-m,m)};
function steer(u,tx,ty,dt,v=99){const sp=Math.min(v,UT[u.ty].sp*(u.c?.9:1)*(u.bo>0?1.25:1));u.pt=(u.pt||0)-dt;
 if(u.pt<=0||hyp(u.wx-u.x,u.wy-u.y)<.3){u.pt=.3+R()*.15;[u.wx,u.wy]=way(u.x,u.y,tx,ty)}
 const dx=u.wx-u.x,dy=u.wy-u.y,d=hyp(dx,dy);if(d<.05)return;const m=Math.min(sp*dt,d),g=Math.atan2(dy,dx);u.a=turn(u.a,g,dt*7);
 const k=Math.max(.25,Math.cos(u.a-g)),vx=dx/d*m*k,vy=dy/d*m*k;if(!blocked(u.x+vx,u.y))u.x+=vx;if(!blocked(u.x,u.y+vy))u.y+=vy;u.mv=.15}

/* --- Consultas --- */
const near=(x,y,f)=>{let b=null,bd=1e9;for(const e of S.e){if(!f(e))continue;const d=hyp(e.x-x,e.y-y);if(d<bd){bd=d;b=e}}return b};
const home=(s,x,y)=>near(x,y,e=>e.k==='b'&&e.s===s&&e.pr>=1&&(e.ty==='base'||e.ty==='colm'));
const count=(ty)=>{let n=0;for(const e of S.e)if(e.ty===ty)n++;return n};
const frozen=(x,y)=>S.stz.some(z=>hyp(z.x-x,z.y-y)<z.r);
const haste=e=>e.s===1&&S.pul.some(z=>hyp(z.x-e.x,z.y-e.y)<z.r)?1.7:1;

/* --- Combate --- */
function hurt(e,d,s,x,y){if(e.dead)return;const L=(e.s?S.at:S.th).a;d*=1-.14*L;e.hp-=d;e.hu=.12;
 if(e.s===0){if(e.k==='b'||e.ty==='rec'){if(!S.al||S.t-S.al.t>9)ev('alarm',e.x,e.y,e);S.al={x:e.x,y:e.y,t:S.t}}}else if(e.k==='b'||e.ty==='dro')S.ai.al={x:e.x,y:e.y,t:S.t};
 if(e.ty==='rec'||e.ty==='dro')e.fl=3.5;
 S.bt=Math.min(1,S.bt+.035);
 if(e.hp<=0){e.dead=1;ev('boom',e.x,e.y,e);if(e.s){S.st.kills++;if(e.ty==='colm'){S.st.hives++;S.ai.le-=75;ev('hive',e.x,e.y)}if(e.ty==='obe'){S.ai.maq=S.t+170*DIFF[S.diff].wave;ev('obeDown',e.x,e.y)}}else{S.st.lost++;if(e.ty==='dat'||e.ty==='base'||e.ty==='ant')ev('lostB',e.x,e.y,e)}}}
function fire(e,D,g){const s=e.s,L=(s?S.at:S.th).w;let miss=0;if(s===0&&itf[cellOf(g.x,g.y)]>.4&&R()<.35)miss=1;
 e.cd=D.cd*(.92+R()*.16);const a=e.ta,o=e.k==='b'?.5:e.r;
 S.shots.push({x:e.x+Math.cos(a)*o,y:e.y+Math.sin(a)*o-(e.k==='b'?.5:0),g:g.id,tx:g.x+(miss?(R()-.5)*3:0),ty:g.y+(miss?(R()-.5)*3:0),m:miss,d:D.dmg*(1+.2*L)*(e.bo>0?1.5:1)*(e.k==='b'?1+LVU.dmg*(e.lv-1):1),s,k:D.sh,spl:D.spl||0,sp:D.sh==='laser'?22:D.sh==='obus'||D.sh==='espora'?9:13});
 e.fz=.1;ev('shot',e.x,e.y,e)}
function shots(dt){for(const p of S.shots){const g=ID.get(p.g);if(g&&!g.dead&&!p.m){p.tx=g.x;p.ty=g.y}
  if(frozen(p.x,p.y))continue;
  const dx=p.tx-p.x,dy=p.ty-p.y,d=hyp(dx,dy),m=p.sp*dt;if(d>m){p.x+=dx/d*m;p.y+=dy/d*m;continue}
  p.x=p.tx;p.y=p.ty;p.dead=1;ev('hit',p.x,p.y,p);
  if(p.spl){for(const e of S.e)if(e.s!==p.s&&!e.dead){const q=hyp(e.x-p.x,e.y-p.y)-e.r;if(q<p.spl)hurt(e,p.d*(1-.5*Math.max(0,q)/p.spl),p.s)}}
  else if(!p.m&&g&&!g.dead)hurt(g,p.d,p.s)}
 S.shots=S.shots.filter(p=>!p.dead)}
function pick(e,rng,il,ord){let b=null,bv=1e9;const L=ord&&ord.o==='def';for(const g of S.e){if(g.s===e.s||g.dead)continue;const d=hyp(g.x-e.x,g.y-e.y)-g.r;if(d>rng)continue;
  if(L&&d>UT[e.ty].rng&&hyp(g.x-(ord.ix||ord.x),g.y-(ord.iy||ord.y))>(tac(e.s)>3?13:9))continue;
  let v=d+(g.k==='b'?(BT[g.ty].dmg?1.5:3.5):0)+(g.ty==='rec'||g.ty==='dro'?1.5:0);if(il>=2)v+=g.hp/g.mh*2.5+(g.id===e.tg?-1:0);if(ord&&ord.k&&g.id===ord.id)v-=8;if(v<bv){bv=v;b=g}}return b}

function army(u,dt){const D=UT[u.ty],s=u.s,il=(s?S.at:S.th).ai;let o=u.w?{o:'atk',x:u.ox||u.x,y:u.oy||u.y}:(s?S.asq:S.sq)[u.sq]||S.sq[0];if(u.fg===4&&o.al&&o.o==='def'&&!u.w)o={o:'atk',x:o.al[0],y:o.al[1]};
 u.th-=dt;if(u.th<=0){u.th=.3+R()*.15;const g=pick(u,Math.max(D.rng+2.5,7),il,o);u.tg=g?g.id:0;if(u.w){const h=near(u.x,u.y,e=>e.s===0&&e.k==='b');if(h){u.ox=h.x;u.oy=h.y}}}
 let g=ID.get(u.tg);if(g&&g.dead)g=null;
 const gd=g?hyp(g.x-u.x,g.y-u.y)-g.r:99;
 if(g){u.ta=turn(u.ta,Math.atan2(g.y-u.y,g.x-u.x),dt*9);if(gd<=D.rng&&u.cd<=0)fire(u,D,g)}else u.ta=turn(u.ta,u.a,dt*4);
 const hold=o.ph===1&&(!g||gd>D.rng+(g.k==='u'?2:0));if(u.fg===3&&g&&o.ph===0&&hyp(o.cx-u.x,o.cy-u.y)>4&&!u.rt){steer(u,o.cx,o.cy,dt);return}
 if(il>=2){if(!u.rt&&u.hp<u.mh*.3)u.rt=1;else if(u.rt&&u.hp>u.mh*.85)u.rt=0}else u.rt=0;
 if(u.rt||(o.o==='ret'&&!u.rv)){const h=home(s,u.x,u.y);if(h){const k=u.id*2.4,x=h.x+Math.cos(k)*3.4,y=h.y+Math.sin(k)*3.4;if(hyp(x-u.x,y-u.y)>.8)steer(u,x,y,dt);return}}
 if(u.rv){const r=S.rel.find(r=>r.id===u.rv);if(!r)u.rv=0;else{if(hyp(r.x-u.x,r.y-u.y)>1.5)steer(u,r.x,r.y,dt);return}}
 /* El sabotaje dispara de paso, pero no se entretiene hasta llegar */
 if(g&&!hold&&!(o.k==='sab'&&hyp(g.x-o.x,g.y-o.y)>6)){if(gd>D.rng*.92){steer(u,g.x,g.y,dt);return}
  if(il>=3&&D.rng>4.5&&gd<D.rng*.5&&g.k==='u'){const a=Math.atan2(u.y-g.y,u.x-g.x),x=u.x+Math.cos(a)*2,y=u.y+Math.sin(a)*2;if(!blocked(x,y))steer(u,x,y,dt)}return}
 const c=o.ph===1?o.fl&&u.fg<3&&o.fl[u.fg-1]||[o.hx,o.hy]:[o.x,o.y];let k=u.id*2.4,q=Math.sqrt(u.id%19)*.78,x=c[0]+Math.cos(k)*q,y=c[1]+Math.sin(k)*q;if(o.f&&u.fx){x=u.fx;y=u.fy}
 if(hyp(x-u.x,y-u.y)>.7)steer(u,x,y,dt,pace(u,o,dt))}

/* --- Táctica: th.tl y at.tl dicen cuánto sabe cada bando. 1 marcha junta y defiende en arco, 2 en formación, 3 flancos a la vez y reserva, 4 avanzadilla, lado débil, salir al paso y retirada --- */
const tac=s=>(s?S.at:S.th).tl||0,squad=(s,i)=>S.e.filter(e=>e.k==='u'&&e.s===s&&e.sq===i&&!e.dead&&!e.rt&&!e.rv&&!e.w&&UT[e.ty].dmg);
/* Casillas que cada uno va por delante de la artillería */
const LEAD={tit:3,lin:1.5,col:0,beh:2,ras:3,ace:0},lead=(u,s)=>(tac(s)>1?LEAD[u.ty]:0)+(u.fg===3&&tac(s)>3?6:0);
/* mc es el camino que le queda al grueso del grupo, ms la velocidad del más lento y mk la casilla de destino. Los rezagados no cuentan */
function march(list,s){for(let i=0;i<list.length;i++){const o=list[i],us=tac(s)?squad(s,i):[],go=!o.ph&&us.length>2&&(o.o==='atk'||(o.o==='auto'&&o.go&&!o.em)||(o.o==='def'&&!s&&infl[cellOf(o.x,o.y)]<25));
  if(!go){delete o.mc;continue}if(o.mc===undefined)for(const u of us)u.hw=0;o.mk=cellOf(...freeNear(o.x,o.y));const f=flow(o.mk),q=us.map(u=>[f[cellOf(u.x,u.y)]+lead(u,s),UT[u.ty].sp]).sort((a,b)=>a[0]-b[0]),m=q[q.length>>1][0]+10,L=q.filter(a=>a[0]<=m);
  o.mc=L[(L.length-1)*.7|0][0];o.ms=Math.min(...L.map(a=>a[1]))}}
/* Quien se adelanta frena, pero no más de 12 segundos por orden */
function pace(u,o,dt){if(o.mc===undefined||u.w)return 99;const p=flow(o.mk)[cellOf(u.x,u.y)],q=p+lead(u,u.s);if(p<4||q>=o.mc)return 99;if(q<o.mc-2.5&&(u.hw||0)<12){u.hw=(u.hw||0)+dt;return o.ms*.45}return o.ms}
/* Defensa en arco, de cara al enemigo; desde el nivel 2, heridos y artillería detrás, y esta junto a una torreta si la hay */
function form(list,s){const tl=tac(s);for(let i=0;i<list.length;i++){const o=list[i],us=tl?squad(s,i):[];if(us.length<3||o.o==='atk'||o.o==='ret'||(o.o==='auto'&&o.go&&!o.em)){o.f=0;delete o.al;delete o.ix;delete o.iy;continue}if(!s)guard(o,us,tl);const ox=o.ix||o.x,oy=o.iy||o.y;
  const e=near(ox,oy,e=>e.s!==s&&!e.dead&&e.k==='u'&&UT[e.ty].dmg&&hyp(e.x-ox,e.y-oy)<16)||near(ox,oy,e=>e.s!==s&&!e.dead&&e.k==='b');if(!e){o.f=0;continue}
  const g=Math.atan2(e.y-oy,e.x-ox);if(o.a===undefined||Math.abs(Math.atan2(Math.sin(g-o.a),Math.cos(g-o.a)))>.5)o.a=g;
  const back=u=>tl>1?(u.ty==='col'||u.ty==='beh'?2:u.hp<u.mh*.55?1:0):0,t=tl>1&&near(ox,oy,b=>b.k==='b'&&b.s===s&&b.pr>=1&&(b.ty==='tor'||b.ty==='esp')&&hyp(b.x-ox,b.y-oy)<8),A=t?us.filter(u=>back(u)===2):[],F=us.filter(u=>!A.includes(u)).sort((a,b)=>back(a)-back(b)||a.id-b.id);
  const Q=[];for(const G of[F.filter(u=>back(u)<2),F.filter(u=>back(u)>1)])for(let k=0;k<G.length;k+=6)Q.push(G.slice(k,k+6));
  const r0=Math.max(5.4,2+1.7*(Q.length-1)),c=Math.cos(o.a),d=Math.sin(o.a),put_=(u,x,y)=>{[u.fx,u.fy]=freeNear(clamp(x,1,W-2),clamp(y,1,H-2))};o.R=r0;
  Q.forEach((G,w)=>G.forEach((u,j)=>{const r=r0-w*1.7,a=o.a+(j-(G.length-1)/2)*1.6/r;put_(u,ox-c*(r0-2.2)+Math.cos(a)*r,oy-d*(r0-2.2)+Math.sin(a)*r)}));
  A.forEach((u,j)=>{const k=(j-(A.length-1)/2)*1.6;put_(u,t.x-c*2-d*k,t.y-d*2+c*k)});o.f=1}}

/* Nivel 3: una reserva con los más rápidos acude a donde ataquen, si con la mitad del ejército o menos basta para ganar. Nivel 4: si viene una oleada que se puede parar, se le sale al paso */
const armed=e=>!e.dead&&(e.k==='u'?UT[e.ty].dmg:e.pr>=1&&BT[e.ty].dmg),
 dps=e=>{const D=UT[e.ty]||BT[e.ty];return D.dmg/D.cd*(D.spl?1.5:1)*(1+.2*(e.s?S.at:S.th).w)},
 might=L=>{let h=0,d=0;for(const e of L){h+=e.hp*(e.r>1?.4:1)*(1+.14*(e.s?S.at:S.th).a);d+=dps(e)}return Math.sqrt(h*d)};
function guard(o,us,tl){const l=S.al,al=tl>2&&o.o==='def'&&us.length>7&&l&&S.t-l.t<8&&hyp(l.x-o.x,l.y-o.y)>8;
 if(!al||!o.al)for(const u of us)u.fg=0;if(!al)delete o.al;else if(o.al)o.al=[l.x,l.y];
 else{const f=might(S.e.filter(e=>e.s&&armed(e)&&hyp(e.x-l.x,e.y-l.y)<9)),C=us.filter(u=>u.ty!=='col').sort((a,b)=>UT[b.ty].sp-UT[a.ty].sp||a.id-b.id),M=Math.min(C.length,us.length>>1);let n=us.length>>2;while(n<M&&might(C.slice(0,n))<f*1.3)n++;
  if(n<=C.length&&might(C.slice(0,n))>=f*1.3){C.slice(0,n).forEach(u=>u.fg=4);o.al=[l.x,l.y];ev('reserve',l.x,l.y,n)}}
 const q=S.asq[1],W_=tl>3&&o.o==='def'&&q.o==='atk'&&hyp(q.x-o.x,q.y-o.y)<28?S.e.filter(e=>e.s&&e.k==='u'&&e.sq===1&&!e.dead):[];if(W_.length<3){delete o.ix;delete o.iy;return}if(o.ix)return;
 let x=0,y=0;for(const e of W_){x+=e.x/W_.length;y+=e.y/W_.length}const d=hyp(x-q.x,y-q.y);if(d>26||d<6||might(us)<might(W_)*.7)return;const m=Math.min(7,d*.4);[o.ix,o.iy]=freeNear(q.x+(x-q.x)/d*m,q.y+(y-q.y)/d*m);ev('meet',o.ix,o.iy)}
/* Ataque desde el nivel 3. ph 0 marcha, 1 los flancos (fl) se colocan mientras el centro espera en hx,hy, 2 todos a la vez.
   fg es el papel de cada uno: 1 y 2 flancos, 3 avanzadilla que atrae al enemigo hacia el grupo, 4 reserva */
function sides(o,s,x,y){const a=Math.atan2(y-o.y,x-o.x),C=[];for(const g of[-1.25,1.25]){const p=freeNear(clamp(o.x+Math.cos(a+g)*10,2,W-3),clamp(o.y+Math.sin(a+g)*10,2,H-3)),d=hyp(p[0]-o.x,p[1]-o.y),l=flow(cellOf(...p))[cellOf(x,y)];if(d<8||d>13||l<0||l>24)continue;
  let t=0;const mx=(p[0]+o.x)/2,my=(p[1]+o.y)/2;for(const e of S.e)if(e.s!==s&&armed(e)&&hyp(e.x-mx,e.y-my)<6)t+=dps(e);C.push([p[0],p[1],t])}
 if(tac(s)>3&&C.length>1){C.sort((a,b)=>a[2]-b[2]);C.length=1}return C}
function assault(list,s){const tl=tac(s);for(let i=0;i<list.length;i++){const o=list[i],us=squad(s,i),at=tl>2&&us.length&&(o.o==='atk'||(o.o==='auto'&&o.go&&!o.em));if(!at){delete o.ph;delete o.fl;continue}
  o.cx=0;o.cy=0;for(const u of us){o.cx+=u.x/us.length;o.cy+=u.y/us.length}const f=flow(cellOf(...freeNear(o.x,o.y))),P=us.map(u=>f[cellOf(u.x,u.y)]).sort((a,b)=>a-b),m=P[P.length>>1];
  if(tl>3&&m<14&&losing(o,s,us)){retreat(o,s,us);continue}
  if(o.ph===undefined||hyp(o.tx-o.x,o.ty-o.y)>12){o.ph=0;delete o.fl;for(const u of us)u.fg=0;if(tl>3&&us.length>8)us.filter(u=>u.ty==='lin'||u.ty==='ras').slice(0,3).forEach(u=>u.fg=3)}
  o.tx=o.x;o.ty=o.y;if(o.ph===0&&m<=16){for(const u of us)u.fg=0;const F=us.length>5&&m>7&&S.e.some(e=>e.s!==s&&armed(e)&&hyp(e.x-o.x,e.y-o.y)<9)?sides(o,s,o.cx,o.cy):[];if(!F.length){o.ph=2;continue}
   let q=us.filter(u=>u.ty!=='col'&&u.ty!=='beh');const n=Math.min(us.length*(F.length>1?.3:.5)|0,(q.length/F.length)|0);if(n<1){o.ph=2;continue}
   F.forEach((p,j)=>{q.sort((a,b)=>hyp(a.x-p[0],a.y-p[1])-hyp(b.x-p[0],b.y-p[1]));q.splice(0,n).forEach(u=>u.fg=j+1)});const d=hyp(o.cx-o.x,o.cy-o.y)||1;[o.hx,o.hy]=freeNear(o.x+(o.cx-o.x)/d*10.5,o.y+(o.cy-o.y)/d*10.5);o.fl=F.map(p=>[p[0],p[1]]);o.ph=1;o.dt=S.t;if(!s)ev('deploy',o.hx,o.hy,F.length)}
  else if(o.ph===1){const L=us.filter(u=>u.fg===1||u.fg===2),k=L.filter(u=>o.fl[u.fg-1]&&hyp(u.x-o.fl[u.fg-1][0],u.y-o.fl[u.fg-1][1])<3.5).length;if(k>=L.length*.75||S.t-o.dt>14){o.ph=2;delete o.fl;if(!s)ev('charge',o.x,o.y)}}}}
/* Va a perder si, contando lo que hay alrededor, su fuerza no llega a un tercio. Nunca se retira de una mente colmena a punto de completarse ni si el jugador insiste (fz) */
function losing(o,s,us){if(o.fz||S.e.some(e=>e.ty==='obe'&&e.ch>.6))return false;const F=S.e.filter(e=>e.s!==s&&armed(e)&&(hyp(e.x-o.x,e.y-o.y)<9||hyp(e.x-o.cx,e.y-o.cy)<8));return F.length>0&&might(us.filter(u=>hyp(u.x-o.x,u.y-o.y)<18))<might(F)*.28}
function retreat(o,s,us){const h=home(s,o.cx,o.cy);if(!h)return;delete o.ph;delete o.fl;delete o.mc;for(const u of us){u.fg=0;if(s)u.sq=0}if(o.o==='auto'){o.go=0;o.w8=S.t+25}else{const d=hyp(o.cx-h.x,o.cy-h.y)||1;[o.x,o.y]=freeNear(h.x+(o.cx-h.x)/d*4,h.y+(o.cy-h.y)/d*4);o.o='def'}
 if(s)S.ai.wave=Math.max(S.ai.wave,S.t+30);else S.fall=S.t;ev('fall',o.cx,o.cy,s)}

/* --- Recolectores --- */
const okNode=(n,s)=>s?infl[cellOf(n.x,n.y)]<45:infl[cellOf(n.x,n.y)]>-28;
function pickNode(u){const w=new Map();for(const e of S.e)if(e.nd)w.set(e.nd,(w.get(e.nd)||0)+1);const h=home(u.s,u.x,u.y);let b=null,bv=1e9;
 for(const n of S.n){if(n.a<=0||!okNode(n,u.s)||(w.get(n.id)||0)>=2)continue;let v=hyp(n.x-u.x,n.y-u.y)*.6+(h?hyp(n.x-h.x,n.y-h.y):0);if(n.rich)v*=.75;if(v>=bv)continue;
  let bad=0;for(const e of S.e)if(e.s!==u.s&&e.k==='b'&&BT[e.ty].dmg&&hyp(e.x-n.x,e.y-n.y)<BT[e.ty].rng+1.5){bad=1;break}if(bad)continue;bv=v;b=n}return b}
function harvest(u,dt){const cap=u.s?14*DIFF[S.diff].inc:17*(1+.25*S.th.x);u.ta=u.a;
 if(u.fl>0){u.fl-=dt;const h=home(u.s,u.x,u.y);if(h&&hyp(h.x-u.x,h.y-u.y)>h.r+.8){steer(u,h.x,h.y,dt);return}}
 if(u.c>=cap-.01||(u.c>0&&u.go)){u.go=1;u.nd=0;const h=home(u.s,u.x,u.y);if(!h)return;if(hyp(h.x-u.x,h.y-u.y)>h.r+.75){steer(u,h.x,h.y,dt);return}
  S.res[u.s]+=u.c;if(!u.s){S.st.got+=u.c;ev('coin',u.x,u.y)}u.c=0;u.go=0;return}
 let n=u.nd&&S.n.find(n=>n.id===u.nd);if(n&&(n.a<=0||!okNode(n,u.s)))n=null;
 if(!n){u.nd=0;u.th-=dt;if(u.th<=0){u.th=.6;n=pickNode(u);if(n)u.nd=n.id;else if(u.c)u.go=1}
  if(!n){const h=home(u.s,u.x,u.y);if(h&&hyp(h.x-u.x,h.y-u.y)>4.5)steer(u,h.x,h.y,dt);return}}
 if(hyp(n.x-u.x,n.y-u.y)>.85){steer(u,n.x,n.y,dt);u.mi=0;return}
 u.a=turn(u.a,Math.atan2(n.y-u.y,n.x-u.x),dt*6);u.mi=(u.mi||0)+dt;if(u.mi>.4){u.mi=0;const q=Math.min(cap/6,n.a,cap-u.c);n.a-=q;u.c+=q;ev('mine',n.x,n.y,u);if(n.a<=0){S.n=S.n.filter(o=>o!==n);u.nd=0;if(u.c>cap*.6)u.go=1}}}

/* --- Edificios --- */
function build(b,dt){const D=BT[b.ty];if(b.pr<1){b.pr=Math.min(1,b.pr+dt/D.bt);b.hp=Math.min(b.mh,b.hp+b.mh*.85*dt/D.bt);if(b.pr>=1)ev('done',b.x,b.y,b);return}
 if(b.q.length){const U=UT[b.q[0]];b.qt+=dt/U.bt*(1+LVU.sp*(b.lv-1))*(b.s?1:S.th.p);if(b.qt>=1){b.qt=0;const ty=b.q.shift(),a=R()*TAU,[x,y]=freeNear(b.x+Math.cos(a)*(b.r+.6),b.y+Math.sin(a)*(b.r+.6));const u=mkU(ty,x,y,0);u.a=a;ev('born',x,y,u)}}
 if(D.dmg&&true){b.th=(b.th||0)-dt;if(b.th<=0){b.th=.3;const g=pick({...b,tg:b.tg},D.rng,2);b.tg=g?g.id:0}const g=ID.get(b.tg);if(g&&!g.dead){b.ta=turn(b.ta,Math.atan2(g.y-b.y,g.x-b.x),dt*8);if(b.cd<=0&&hyp(g.x-b.x,g.y-b.y)-g.r<=D.rng)fire(b,D,g)}else b.ta+=dt*.25}
 if(b.ty==='colm')b.gr=Math.min(b.gr+dt*.05,8+b.lv*2.6);
 if(b.ty==='obe'){b.ch+=dt/DIFF[S.diff].charge*(.8+.1*count('colm'));if(b.ch>=1){b.ch=1;end('control')}}
 if(b.hp<b.mh&&(!b.s||infl[cellOf(b.x,b.y)]<-30))b.hp=Math.min(b.mh,b.hp+b.mh*.006*dt)}
function end(k){if(S.over)return;S.over=k;ev('over',0,0,k)}

/* --- Contaminación, territorio e interferencia --- */
function emR(b){return b.ty==='colm'?b.gr:BT[b.ty].em+(b.ty==='base'?b.lv-1:0)}
function spread(dt,fast){force.fill(0);
 for(const b of S.e){if(b.k!=='b'||b.pr<1||b.dead)continue;const r=emR(b),s=BT[b.ty].es*(b.s?-1:1)*haste(b),m=r*1.25;
  for(let y=Math.max(0,b.y-m|0);y<=Math.min(H-1,b.y+m);y++)for(let x=Math.max(0,b.x-m|0);x<=Math.min(W-1,b.x+m);x++){const i=y*W+x,d=hyp(x+.5-b.x,y+.5-b.y)/(r*(.72+.5*cn[i]));if(d<1)force[i]+=s*(1.25-d)}}
 let a=0,h=0,f=0;const z=S.stz.length;
 for(let i=0;i<N;i++){const g=force[i];let v=infl[i];if(!(z&&frozen(i%W+.5,(i/W|0)+.5))){
   if(g<-.05)v=Math.max(-100,v+g*dt*(v>0?6:5));else if(g>.05)v=Math.min(100,v+g*dt*(fast?14:v<0?3.2:9));else v=v<0?Math.min(0,v+1.3*dt):Math.max(0,v-4*dt);infl[i]=v}
  if(!MAP.blk[i]){f++;if(v>25)h++;else if(v<-25)a++}}
 S.dom=[h/f*100,a/f*100];S.st.maxd=Math.max(S.st.maxd,S.dom[1]);
 itf.fill(0);const sn=S.th.s;
 for(const b of S.e){if(b.s!==1||b.k!=='b'||b.pr<1)continue;const r=b.ty==='colm'?b.gr*1.3+2.5:b.ty==='obe'?11:4;stamp(b,r,(i,d)=>{const v=Math.min(1,(1-d)*1.9);if(v>itf[i])itf[i]=v})}
 for(const b of S.e){if(b.s!==0||(b.k==='b'&&b.pr<1))continue;const r=b.ty==='base'?10+sn*2:b.ty==='ant'?9+sn*2:b.k==='b'?4:2.6+sn*.8;stamp(b,r,(i,d)=>{itf[i]*=clamp((d-.72)*3.5,0,1)})}}
function stamp(b,r,f){for(let y=Math.max(0,b.y-r|0);y<=Math.min(H-1,b.y+r);y++)for(let x=Math.max(0,b.x-r|0);x<=Math.min(W-1,b.x+r);x++){const d=hyp(x+.5-b.x,y+.5-b.y)/r;if(d<1)f(y*W+x,d)}}

/* --- Construir --- */
function siteOk(x,y,r){for(let j=-r;j<=r;j+=.5)for(let i=-r;i<=r;i+=.5)if(hyp(i,j)<=r&&blocked(x+i,y+j))return'Hay roca en medio';
 for(const b of S.e)if(b.k==='b'&&!b.dead&&hyp(b.x-x,b.y-y)<b.r+r+.35)return'Muy pegado a otro edificio';
 for(const n of S.n)if(hyp(n.x-x,n.y-y)<r+.45)return'Hay cristales de cronio';if(relAt(x,y,r+.9))return'Hay un meteorito enterrado';return''}
/* La red: se construye cerca de un edificio terminado, más lejos desde una base y aún más desde una antena */
const redT=ty=>ty==='ant'?S.th.r:ty==='base'?16:10,redR=b=>b.k==='b'&&!b.s&&!b.dead&&b.pr>=1?redT(b.ty):0;
function canPlace(ty,x,y){const D=BT[ty];const e=siteOk(x,y,D.r);if(e)return e;if(infl[cellOf(x,y)]<-20)return'Terreno contaminado';
 if(!S.e.some(e=>hyp(e.x-x,e.y-y)<redR(e)))return S.e.some(e=>e.k==='b'&&!e.s&&e.pr<1&&hyp(e.x-x,e.y-y)<redT(e.ty))?'Espera a que terminen las obras cercanas':'Fuera de tu red: acércate con una antena';
 if(ty==='dat'&&count('dat')>=3)return'Tres datacenters son el máximo';if(S.res[0]<D.cost)return'Te falta cronio';return''}
function place(ty,x,y){if(canPlace(ty,x,y))return null;S.res[0]-=BT[ty].cost;const b=mkB(ty,x,y);ev('place',x,y,b);return b}
function train(ty,s=0){const D=UT[ty],src=ty==='rec'?'base':ty==='dro'?'colm':s?'foso':'fab';if(S.res[s]<D.cost)return'Te falta cronio';
 if(D.lv&&!S.e.some(b=>b.ty==='base'&&b.lv>=D.lv))return'Necesitas una base de nivel 2';
 let b=null;for(const e of S.e)if(e.ty===src&&e.pr>=1&&e.q.length<8&&(!b||e.q.length<b.q.length))b=e;
 if(!b)return src==='fab'?(count('fab')?'La fábrica no da abasto':'Necesitas una fábrica'):'No hay hueco en la cola';S.res[s]-=D.cost;b.q.push(ty);return''}
function untrain(ty){let b=null,j=-1;for(const e of S.e)if(e.q&&!e.s){const i=e.q.lastIndexOf(ty);if(i>=0&&(!b||e.q.length>b.q.length)){b=e;j=i}}if(!b)return false;b.q.splice(j,1);if(j===0)b.qt=0;S.res[0]+=UT[ty].cost;return true}
/* Lo que suma cada nivel de un edificio */
const LVU={hp:.4,dmg:.25,sp:.3},lvHp=(ty,l)=>Math.round(BT[ty].hp*(1+LVU.hp*(l-1)));
const lvCost=b=>b.ty==='base'?[250,420][b.lv-1]:b.ty==='fab'?[160,260][b.lv-1]:b.ty==='tor'?[90,150][b.lv-1]:0;
function levelUp(b){const c=lvCost(b);if(!c||S.res[0]<c)return false;S.res[0]-=c;b.lv++;const k=b.hp/b.mh;b.mh=lvHp(b.ty,b.lv);b.hp=b.mh*Math.min(1,k+.25);ev('lvl',b.x,b.y,b);return true}
function stasis(x,y){if(S.fst>0)S.fst--;else{if(S.scd>0||S.res[0]<120)return false;S.res[0]-=120;S.scd=S.th.e}S.stz.push({x,y,r:5,t:11,m:11});ev('stasis',x,y);return true}

/* --- Órdenes de escuadrón --- */
function squads(list,s){for(let i=0;i<list.length;i++){const o=list[i],us=S.e.filter(e=>e.k==='u'&&e.s===s&&e.sq===i&&UT[e.ty].dmg);if(!us.length)continue;let cx=0,cy=0;for(const u of us){cx+=u.x;cy+=u.y}cx/=us.length;cy/=us.length;
  const foe=e=>e.k==='b'&&e.s!==s&&!e.dead;
  /* Oleada con objetivo cumplido: busca otro igual cerca. Si no hay, el sabotaje vuelve a casa y la caza sigue como un asalto */
  if(o.o==='atk'&&o.k&&!ID.has(o.id)){const n=prey(o.k,cx,cy);if(n&&hyp(n.x-cx,n.y-cy)<20){o.x=n.x;o.y=n.y;o.id=n.id}else{if(o.k==='sab'){for(const u of us)u.sq=0;o.o='def'}o.k=''}}
  if(o.o==='atk'){if(!S.e.some(e=>e.s!==s&&!e.dead&&hyp(e.x-o.x,e.y-o.y)<4)&&us.some(u=>hyp(u.x-o.x,u.y-o.y)<4)){const n=near(o.x,o.y,foe);if(n&&(s||hyp(n.x-o.x,n.y-o.y)<15)){o.x=n.x;o.y=n.y}else{o.o='def'}}}
  if(o.o==='auto'){const al=s?S.ai.al:S.al;if(al&&S.t-al.t<9){o.x=al.x;o.y=al.y;o.em=1;continue}o.em=0;
   if(us.length<(o.go?4:Math.min(16,8+S.t/60))||S.t<(o.w8||0)){o.go=0;const h=home(s,cx,cy);if(h){o.x=h.x+(W/2>h.x?4:-4);o.y=h.y}continue}
   const ob=S.e.find(e=>e.ty==='obe'&&e.ch>.25),m=S.met.find(m=>hyp(m.x-cx,m.y-cy)<20),n=ob||m||near(cx,cy,foe);if(n){o.go=1;o.x=n.x;o.y=n.y}}}}

/* --- Mente de la colmena --- */
/* Presa de una oleada especial: 'sab' una antena alejada de las bases, 'caza' un datacenter. La más cercana y, desde el nivel 3, la peor defendida */
function prey(k,x,y){const v=e=>hyp(e.x-x,e.y-y)*.5+(tac(1)>2?S.e.reduce((a,b)=>a+(!b.s&&b.k==='b'&&armed(b)&&hyp(b.x-e.x,b.y-e.y)<8?dps(b)*.4:0),0):0);
 return S.e.filter(e=>!e.s&&!e.dead&&e.pr>=1&&(k==='caza'?e.ty==='dat':e.ty==='ant'&&!S.e.some(b=>b.ty==='base'&&hyp(b.x-e.x,b.y-e.y)<7))).sort((a,b)=>v(a)-v(b))[0]}
function spot(x,y,a,b,r){for(let i=0;i<40;i++){const g=R()*TAU,d=a+R()*(b-a),p=x+Math.cos(g)*d,q=y+Math.sin(g)*d;if(p>3&&q>3&&p<W-3&&q<H-3&&!siteOk(p,q,r))return[p,q]}return null}
function hive(dt){const D=DIFF[S.diff],A=S.ai,t=S.t,hs=S.e.filter(e=>e.ty==='colm'),ok=hs.filter(h=>h.pr>=1);if(!ok.length)return;
 S.res[1]+=(D.trick+t/900)*dt;const buy=(ty,h,a,b)=>{if(S.res[1]<BT[ty].cost)return null;const p=spot(h.x,h.y,a,b,BT[ty].r);if(!p)return null;S.res[1]-=BT[ty].cost;const e=mkB(ty,p[0],p[1]);ev('grow',p[0],p[1],e);return e};
 const us=S.e.filter(e=>e.s===1&&e.k==='u'&&e.ty!=='dro'),nd=count('dro')+ok.reduce((a,h)=>a+h.q.length,0),nf=count('foso'),ns=count('esp'),hr=ok[R()*ok.length|0];
 S.at.w=Math.min(3,t/(270*D.tech)|0);S.at.a=Math.min(3,t/(330*D.tech)|0);A.le++;
 /* Aprenden con el tiempo; perder una colmena los retrasa, pero no olvidan */
 {const l=A.le/D.tech,k=l>=560?4:l>=420?3:l>=315?2:l>=210?1:0;if(k>S.at.tl){S.at.tl=k;ev('learn',hr.x,hr.y,k)}S.at.ai=S.at.tl>2?3:S.at.tl?2:1}
 if(nd<Math.min(14,ok.length*4)&&S.res[1]>=45)train('dro',1);
 if(nf<Math.min(ok.length,3)&&t>25)buy('foso',hr,3.2,5.5);
 const obe=S.e.find(e=>e.ty==='obe');
 if(!obe&&t>A.maq&&(ok.length>1||t>A.maq+120)&&S.res[1]>=300){let far=ok[0],fd=-1;for(const h of ok){const b=near(h.x,h.y,e=>e.s===0&&e.k==='b'),d=b?hyp(b.x-h.x,b.y-h.y):0;if(d>fd){fd=d;far=h}}const o=buy('obe',far,3.4,6);if(o){ev('obe',o.x,o.y);for(let i=0;i<2;i++)buy('esp',o,2.4,4)}}
 const save=(!obe&&t>A.maq-25&&t<A.maq+150)||(t>A.exp&&hs.length<D.hives);
 if(t>A.exp&&hs.length<D.hives&&S.res[1]>=260){let b=null,bv=-1e9;for(const n of S.n){const h=near(n.x,n.y,e=>e.ty==='colm'),m=near(n.x,n.y,e=>e.k==='b'&&e.s===0),dh=hyp(h.x-n.x,h.y-n.y),dm=m?hyp(m.x-n.x,m.y-n.y):99;if(dh<14||dm<15)continue;let q=0;for(const o of S.n)if(hyp(o.x-n.x,o.y-n.y)<7)q+=o.a;const v=q/40-dh*.7+dm*.15;if(v>bv){bv=v;b=n}}
  if(b){const e=buy('colm',b,2.5,5);if(e){A.exp=t+D.exp*.9;ev('newHive',e.x,e.y)}}else A.exp=t+30}
 if(!save||S.res[1]>420){if(ns<1+ok.length*2+(t/200|0)&&R()<.4)buy('esp',hr,2.6,5.5);
  for(const h of ok)if(h.lv<3&&t>200*h.lv*D.tech&&S.res[1]>200*h.lv+80){S.res[1]-=200*h.lv;h.lv++;h.mh=1500*(1+.35*(h.lv-1));h.hp+=300;ev('grow',h.x,h.y,h);break}
  if(nf&&us.length<D.cap){const r=R(),ty=t>330*D.tech&&r<.2?'beh':t>95&&r<.6?'ace':'ras';if(S.res[1]>=UT[ty].cost+(save?200:0))train(ty,1)}}
 const G=S.asq,al=A.al&&t-A.al.t<8?A.al:null;
 if(al)Object.assign(G[0],{o:'def',x:al.x,y:al.y});else if((t|0)%12===0){const h=obe&&R()<.7?obe:hr,m=near(h.x,h.y,e=>e.k==='b'&&e.s===0);const a=m?Math.atan2(m.y-h.y,m.x-h.x):0;const[x,y]=freeNear(h.x+Math.cos(a)*4,h.y+Math.sin(a)*4);Object.assign(G[0],{o:'def',x,y})}
 const need=4+A.wn*2.1,g=us.filter(u=>u.sq===0);
 /* Desde el nivel 1 hay sabotajes, con pocos y rápidos, y desde el 2 cazas, con los más fuertes. El sabotaje es un extra: la siguiente llega enseguida. Cada truco se estrena en cuanto se aprende y nunca salen dos seguidas del mismo tipo */
 if(t>A.wave&&g.length>=need){const l=g.sort(()=>R()-.5)[0],r=R(),tl=S.at.tl,U=A.us||(A.us={});let k=tl&&A.k!=='sab'&&(r<.45||!U.sab)?'sab':tl>1&&A.k!=='caza'&&(r>.5||!U.caza)?'caza':'',b=k&&prey(k,l.x,l.y);if(!b){k='';b=near(l.x,l.y,e=>e.s===0&&e.k==='b'&&(R()<.7||e.ty==='dat'))}
  const n=k==='sab'?clamp(Math.ceil(g.length*.35),3,6):Math.ceil(g.length*(k?.85:A.wn?.72:.8));if(k)g.sort((a,b)=>k==='sab'?UT[b.ty].sp-UT[a.ty].sp:UT[b.ty].cost-UT[a.ty].cost);
  if(b){g.slice(0,n).forEach(u=>{u.sq=1;u.fk=0});G[1]={o:'atk',x:b.x,y:b.y,k,id:b.id};A.k=k;U[k]=1;A.wn+=k==='sab'?.1:1;A.wave=t+(62+R()*30)*D.wave*(k==='sab'?.25:1);ev('wave',b.x,b.y,n)}}
 else if(t>A.wave+70*D.wave)A.wave=t-1,A.wn=Math.max(0,A.wn-.5);
 if(!us.some(u=>u.sq===1))G[1].o='def';
 const m=S.met.find(m=>!m.sent);if(m){m.sent=1;const h=home(1,m.x,m.y);if(hyp(h.x-m.x,h.y-m.y)<45){g.slice(0,3+t/160|0).forEach(u=>u.sq=2);G[2]={o:'def',x:m.x,y:m.y};A.back=t+45}}
 if(A.back&&t>A.back){for(const u of us)if(u.sq===2)u.sq=0;A.back=0}
 if(t>(A.rel||70)){A.rel=t+34*D.wave;const h=hr;let b=null,bd=38;for(const r of S.rel){if(us.some(u=>u.rv===r.id))continue;const d=hyp(r.x-h.x,r.y-h.y);if(d<bd){bd=d;b=r}}if(b)scout(b,1)}
 if(t>A.pul&&(al||obe)){A.pul=t+80*D.wave;const h=al||obe;S.pul.push({x:h.x,y:h.y,r:7,t:12,m:12});ev('pulse',h.x,h.y)}
}

/* --- Paso --- */
function step(){const dt=DT;if(S.over)return;S.t+=dt;S.st.played+=dt;
 S.scd=Math.max(0,S.scd-dt);S.bt*=1-.35*dt;
 for(const z of S.stz)z.t-=dt;S.stz=S.stz.filter(z=>z.t>0);for(const z of S.pul)z.t-=dt;S.pul=S.pul.filter(z=>z.t>0);
 for(let i=0,n=S.e.length;i<n;i++){const e=S.e[i];if(e.dead||(S.stz.length&&frozen(e.x,e.y)))continue;const d=dt*haste(e);if(e.cd>0)e.cd-=d;if(e.hu>0)e.hu-=dt;if(e.fz>0)e.fz-=dt;if(e.bo>0)e.bo-=dt;if(e.mv>0)e.mv-=dt;
  if(e.k==='b')build(e,d);else{if(UT[e.ty].dmg)army(e,d);else harvest(e,d);
   if(e.hp<e.mh){const c=infl[cellOf(e.x,e.y)];if(e.s){if(c<-30)e.hp=Math.min(e.mh,e.hp+e.mh*.018*d)}else if(c>30){const h=home(0,e.x,e.y);e.hp=Math.min(e.mh,e.hp+e.mh*(h&&hyp(h.x-e.x,h.y-e.y)<6?.05:.01)*d)}}}}
 const E=S.e;for(let i=0;i<E.length;i++){const a=E[i];if(a.k!=='u')continue;for(let j=0;j<E.length;j++){const b=E[j];if(j===i||(b.k==='u'&&j<i))continue;const dx=a.x-b.x,dy=a.y-b.y,m=a.r+b.r*(b.k==='b'?.95:1);if(dx>m||dx<-m||dy>m||dy<-m)continue;const d=hyp(dx,dy)||.01;if(d>=m)continue;const p=(m-d)*(b.k==='b'?.5:.38),x=dx/d*p,y=dy/d*p;if(!blocked(a.x+x,a.y+y)){a.x+=x;a.y+=y}if(b.k==='u'&&!blocked(b.x-x,b.y-y)){b.x-=x;b.y-=y}}}
 shots(dt);
 relics(dt);
 S.mt-=dt;if(S.mt<=0){S.mt=65+R()*45;for(let i=0;i<60;i++){const x=(6+R()*(W-12)|0)+.5,y=(6+R()*(H-12)|0)+.5;if(blocked(x,y)||S.e.some(e=>e.k==='b'&&hyp(e.x-x,e.y-y)<9))continue;const q=R(),k=q<.48?'norm':q<.66?'gran':q<.84?'lluv':'oro';S.met.push({x,y,t:13,m:13,k});if(k==='lluv')for(let j=1;j<4;j++){const a=R()*TAU,d=4+R()*3,[p,o]=freeNear(clamp(x+Math.cos(a)*d,2,W-3),clamp(y+Math.sin(a)*d,2,H-3));S.met.push({x:p,y:o,t:13+j*.7,m:13+j*.7,k:'mini',sent:1})}ev('metWarn',x,y,k);break}}
 for(const m of S.met){m.t-=dt;if(m.t<=0){for(const e of S.e)if(!e.dead){const d=hyp(e.x-m.x,e.y-m.y);if(d<2.3)hurt(e,70,2)}const a=S.n.length,K=m.k||'norm';if(!relAt(m.x,m.y,2)&&(K==='oro'||(K!=='lluv'&&R()<(K==='mini'?.3:.6))))mkRel(m.x,m.y,relPick(K==='oro'?true:undefined));cluster(m.x,m.y,K==='gran'?14:K==='oro'?5:K==='norm'?8:4,K==='gran'?130:100,K==='gran'?200:160,K==='gran'?2.8:2);for(let i=a;i<S.n.length;i++)S.n[i].rich=1;ev('meteor',m.x,m.y,K)}}S.met=S.met.filter(m=>m.t>0);
 if(S.e.some(e=>e.dead)){for(const e of S.e)if(e.dead)ID.delete(e.id);S.e=S.e.filter(e=>!e.dead)}
 S.ft+=dt;if(S.ft>=.5){spread(S.ft);S.ft=0;march(S.sq,0);march(S.asq,1)}
 S.ai.ts+=dt;if(S.ai.ts>=1){S.ai.ts=0;runIA(1);hive(1);squads(S.sq,0);squads(S.asq,1);form(S.sq,0);form(S.asq,1);assault(S.sq,0);assault(S.asq,1);
  if(!count('colm'))end('victoria');else if(!count('base'))end('derrota')}
}

/* Piloto automático: mueve la escena de portada */
function pilot(){const c=S.res[0],h=home(0,MAP.A.x,MAP.A.y);if(!h)return;const nb=count('base'),put=(ty,a,b,o=h)=>{if(c<BT[ty].cost)return;for(let i=0;i<25;i++){const g=Math.random()*TAU,d=a+Math.random()*(b-a);if(place(ty,o.x+Math.cos(g)*d,o.y+Math.sin(g)*d))return 1}};
 if(count('rec')+S.e.reduce((a,e)=>a+(e.ty==='base'?e.q.length:0),0)<Math.min(12,nb*6))return void train('rec');
 if(!count('fab'))return put('fab',3.5,6);
 if(count('tor')<2+S.t/150)put('tor',3,7);
 if(count('ant')<1+S.t/200)put('ant',4,8);
 if(count('fab')<2&&S.t>200)put('fab',3.5,7);
 if(S.t>75&&count('dat')<clamp(S.ia,1,3)){if(c<BT.dat.cost+10)return;put('dat',4,8)}
 if(S.ia&&!iaNd()&&S.tr<=0&&iaCost()!==null&&S.t>120*S.ia){if(c<iaCost())return;trainIA()}
 if(S.t>110*nb&&nb<4&&!(S.al&&S.t-S.al.t<12)&&count('tor')>1){const n=S.n.filter(n=>infl[cellOf(n.x,n.y)]>-10&&!S.e.some(b=>b.ty==='base'&&hyp(n.x-b.x,n.y-b.y)<9)).sort((a,b)=>hyp(a.x-h.x,a.y-h.y)-hyp(b.x-h.x,b.y-h.y))[0];
  if(n){const far=b=>hyp(b.x-n.x,b.y-n.y)-redR(b),b=S.e.filter(redR).sort((a,b)=>far(a)-far(b))[0],near=far(b)<2;if(near&&c<355)return;if(!(near&&put('base',1.5,5,n))&&!S.e.some(e=>e.ty==='ant'&&e.pr<1)){const g=Math.atan2(n.y-b.y,n.x-b.x),d=redR(b)-2.5;put('ant',0,2.4,{x:b.x+Math.cos(g)*d,y:b.y+Math.sin(g)*d})}}}
 if(S.t>150&&h.lv<2&&c>300)levelUp(h);

 if(S.t>45&&Math.random()<.12){const r=S.rel.map(r=>[hyp(r.x-h.x,r.y-h.y),r]).sort((a,b)=>a[0]-b[0])[0];if(r&&r[0]<34&&!S.e.some(e=>!e.s&&e.rv))scout(r[1],0)}
 train(h.lv>1&&Math.random()<.2?'col':Math.random()<.7?'tit':'lin');for(const o of S.sq)o.o='auto'}

