/* ---------- Interfaz ---------- */
const $=i=>document.getElementById(i),app=$('app'),stage=$('stage');
const G={run:false,pause:false,sp:1,demo:true,tab:'con',sq:0,mode:null,sel:0,rl:0,hov:null,rw:null,guide:true,gi:0,diff:'normal',fakes:[],acc:0,sig:'',gain:[]};
const txt=(e,t)=>{if(e.textContent!==String(t))e.textContent=t};
const mmss=t=>`${t/60|0}:${String(t%60|0).padStart(2,'0')}`;
const SQN=['Alfa','Bravo','Delta'],ON={atk:'ataca',def:'defiende',auto:'iniciativa',ret:'se repliega'};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};

function toast(t,c='',x,y,ms=5500){if(G.demo)return;const b=document.createElement('button');b.className=c;b.textContent=t;b.onclick=()=>{if(x)goTo(x,y);b.remove()};$('toasts').append(b);while($('toasts').children.length>(PH.matches?2:3))$('toasts').firstChild.remove();setTimeout(()=>b.remove(),ms)}
onEv=(k,x,y,o)=>{if(G.quiet)return;if(VFX[k])VFX[k](x,y,o);if(G.demo)return;sfx(k==='shot'?o:k,x,y,o);
 switch(k){case'alarm':toast(o.k==='b'?`Atacan tu ${BT[o.ty].n.toLowerCase()}`:'Atacan a tus recolectores','bad',x,y);break;
 case'metWarn':toast({gran:'Cae un meteorito enorme, lleno de cronio',lluv:'Lluvia de meteoritos en camino',oro:'Meteorito dorado: trae algo valioso'}[o]||'Cae un meteorito con cronio',o==='oro'?'gold':'',x,y,9000);break;
 case'relic':relToast(x,y,o);break;
 case'wave':toast(`Se acerca un ataque: ${o} unidades`,'alien');break;
 case'newHive':toast('Nueva colmena en crecimiento','alien',x,y);break;
 case'obe':toast('Han empezado su obelisco temporal. Si lo terminan, pierdes.','alien',x,y,11000);break;
 case'obeDown':toast('Obelisco destruido. Tardarán en levantar otro.','good');break;
 case'hive':toast('Colmena destruida. La mancha empieza a retirarse.','good',x,y);break;
 case'lostB':toast(`Has perdido una ${BT[o.ty].n.toLowerCase()}`,'bad',x,y);break;
 case'ready':toast('Tu máquina del tiempo está cargada','good',x,y,12000);G.sel=o.id;break;
 case'pulse':if(itf[cellOf(x,y)]<.5)toast('Pulso alienígena: su zona se acelera','alien',x,y);break;
 case'tech':toast(`${TECH[o].n} mejorado`,'good');break;
 case'over':finish(o)}};

function relToast(x,y,o){const v=o.v,A=o.k==='nido';if(o.s){if(itf[cellOf(x,y)]<.5)toast('Los alienígenas han abierto un meteorito','alien',x,y);return}
 const t={veta:['Veta de cronio','Ha brotado una veta de cronio'],puro:[`+${v} de cronio`,`Cronio puro: +${v}`],vehi:[v>1?'Dos Linces':'Un Titán',v>1?'Había dos Linces dentro. Se unen a ti.':'Había un Titán dentro. Se une a ti.'],colo:['¡Un Coloso!','Coloso intacto. Se une a tu ejército.'],nano:['Todo reparado','Nanobots: tus vehículos están como nuevos'],furia:['¡Sobrecarga!','Sobrecarga: más daño y velocidad durante 50 segundos'],nido:['¡Emboscada!',`Era un nido: salen ${v} alienígenas`],tec:[v&&TECH[v]?`${TECH[v].n} +1`:'Tecnología',v&&TECH[v]?`Tecnología olvidada: ${TECH[v].n} sube un nivel gratis`:''],esta:['Estasis gratis','Tienes una bomba de estasis gratis'],frag:['Fragmento temporal',v?'Fragmento temporal: tu máquina del tiempo gana un 25\u00a0% de carga':'Fragmento temporal: tu máquina empezará con un 25\u00a0% de carga']}[o.k];
 say(x,y,t[0],A?'#ff8a7a':o.r?'#ffd36b':'#bffcff');toast(t[1],A?'bad':o.r?'gold':'good',x,y,7000);cards()}

/* Iconos a partir de los propios sprites */
const ICO={};
function icon(w,h,f){const q=6,c=mk(w*q,h*q),x=c.getContext('2d');x.scale(q,q);f(x);const d=x.getImageData(0,0,c.width,c.height).data;let a=1e4,b=1e4,p=0,r=0;for(let y=0;y<c.height;y+=2)for(let i=0;i<c.width;i+=2)if(d[(y*c.width+i)*4+3]>50){a=Math.min(a,i);p=Math.max(p,i);b=Math.min(b,y);r=Math.max(r,y)}const o=mk(p-a+4,r-b+4);o.getContext('2d').drawImage(c,1-a,1-b);return o}
const spIcon=(...l)=>icon(80,90,x=>{for(const[n,dx,dy,a]of l){x.save();x.translate(40+(dx||0),50+(dy||0));if(a)x.rotate(a);SP[n].f(x);x.restore()}});
function icons(){ICO.rec=spIcon(['rec0'],['tank',-.4,0]);for(const k of['lin','tit','col'])ICO[k]=spIcon([k+'0'],[k+'_t']);ICO.base=spIcon(['base1']);ICO.fab=spIcon(['fab1']);ICO.tor=spIcon(['tor1'],['tit_t',0,-5,-.5]);ICO.ant=spIcon(['ant']);ICO.maq=spIcon(['maq'],['aro',0,-22]);ICO.x=spIcon(['n12']);
 const cp=(s,h)=>{const c=mk(Math.round(s.width*h/s.height),h),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(s,0,0,c.width,h);return c};$('hm').append(cp(ICO.base,84));{const s=cp(ICO.x,84),i=$('ico');i.width=s.width;i.height=84;i.getContext('2d').drawImage(s,0,0)}
 ICO.w=icon(26,24,c=>{rr(c,3,8,15,6,2,lg(c,0,8,0,14,...HU));rr(c,16,9,7,4,1,lg(c,0,9,0,13,'#d9fdff','#2fc9e6'));poly(c,[6,14,12,14,10,20,5,20],'#6f8399');rr(c,6,6,7,2,1,'#6ec5ff')});
 ICO.a=icon(24,24,c=>{c.beginPath();c.moveTo(12,2);c.quadraticCurveTo(16,5,21,5);c.quadraticCurveTo(21,17,12,22);c.quadraticCurveTo(3,17,3,5);c.quadraticCurveTo(8,5,12,2);pt(c,lg(c,3,2,21,22,'#9ad8ff','#2f8ff0','#124a94'));c.beginPath();c.moveTo(12,5);c.quadraticCurveTo(15,7.4,18.4,7.6);c.quadraticCurveTo(18,16,12,19.4);c.closePath();pt(c,'rgba(255,255,255,.35)')});
 ICO.ai=icon(24,24,c=>{for(const i of[8,12,16]){ln(c,[i,2,i,22],'#ffc04a',1.3);ln(c,[2,i,22,i],'#ffc04a',1.3)}rr(c,4.5,4.5,15,15,3,lg(c,4,4,20,20,'#5d7694','#22314a'));rr(c,8,8,8,8,2,lg(c,8,8,16,16,'#d9ffff','#1db0c8'))});
 ICO.s=icon(24,22,c=>{for(const r of[4,7.4,10.8]){c.beginPath();c.arc(12,16,r,-2.45,-.69);c.strokeStyle='#4fe6ee';c.lineWidth=1.8;c.lineCap='round';c.stroke()}el(c,12,16,2,2,'#fff')});
 ICO.flag=icon(22,24,c=>{ln(c,[5,3,5,22],'#d9e6f2',1.8);c.beginPath();c.moveTo(6,4);c.quadraticCurveTo(11,1.6,14,4.4);c.quadraticCurveTo(17,6.4,20,4.6);c.lineTo(20,13);c.quadraticCurveTo(17,15,14,12.8);c.quadraticCurveTo(11,10.6,6,13);c.closePath();pt(c,lg(c,6,3,20,14,'#8fd4ff','#1f7fe6'))})}

const TABS={con:'Construir',uni:'Vehículos',mej:'Mejoras',army:'Ejército'};
const LIST={con:['base','fab','tor','ant','maq'],uni:['rec','lin','tit','col'],mej:['w','a','ai','s','x']};
function tabs(){$('tabs').innerHTML=Object.entries(TABS).map(([k,n])=>`<button id="t-${k}" class="${k==='army'?'only':''}" aria-pressed="${G.tab===k&&!(PH.matches&&G.shut)}">${n}</button>`).join('');for(const k in TABS){const b=$('t-'+k);b.onclick=()=>{sfx('ui');openTab(k,PH.matches&&!G.shut&&G.tab===k)};if(PH.matches){const s=ICO[TI[k]],i=mk(s.width,s.height);i.getContext('2d').drawImage(s,0,0);b.prepend(i)}}}
const TI={con:'fab',uni:'tit',mej:'ai',army:'flag'};
function openTab(k,shut){G.tab=k;G.shut=!!shut;app.classList.toggle('tarmy',k==='army');app.classList.toggle('shut',G.shut);if(!shut&&PH.matches){G.sel=G.rl=0;panel()}tip();tabs();cards()}
function relayout(){const b=$('body2'),a=$('army');if(matchMedia('(max-width:1080px)').matches||PH.matches)b.append(a);else $('dock').insertBefore(a,$('tip'));if(S&&!G.demo)openTab(!PH.matches&&G.tab==='army'&&innerWidth>1080?'con':G.tab,PH.matches&&G.shut)}
function pads(){const t=$('top').offsetHeight,d=$('dock').offsetHeight;PAD.t=t;PAD.b=d;app.style.setProperty('--tp',t+'px');app.style.setProperty('--dk',d+'px')}
function cards(){const L=LIST[G.tab];const box=$('cards');if(!L)return;box.innerHTML='';for(const k of L){const D=BT[k]||UT[k]||TECH[k],b=document.createElement('button');b.className='card';b.id='c-'+k;const i=mk(ICO[k].width,ICO[k].height);i.getContext('2d').drawImage(ICO[k],0,0);b.append(i);b.insertAdjacentHTML('beforeend',`<b>${PH.matches&&k==='maq'?'Máquina':D.n}</b>${G.tab==='mej'?'<span class="pips"></span>':''}<span class="c"></span>`);
  b.onclick=()=>card(k);b.onpointerenter=e=>{if(e.pointerType==='mouse')tip(k)};b.onpointerleave=e=>{if(e.pointerType==='mouse')tip()};box.append(b)}hud(true)}
function tip(k){G.tip=k;app.classList.toggle('tipon',!!k);const D=k&&(BT[k]||UT[k]||TECH[k]);txt($('tip'),D?(Array.isArray(D.d)?D.d[S.th.ai-1]:D.d):defTip())}
const TOUCH=matchMedia('(pointer: coarse)').matches,defTip=()=>`Los vehículos nuevos se unen al escuadrón ${SQN[G.sq]}. ${TOUCH?'Dale órdenes desde Ejército.':'Clic derecho en el mapa para darle una orden.'}`;
function card(k){audioOn();tip(k);if(BT[k]){if(S.res[0]<BT[k].cost)return no('Te falta cronio');if(k==='maq'&&count('maq'))return no('Solo puedes tener una máquina');setMode({k:'build',ty:k});return}
 if(UT[k]){S.join=G.sq;const e=train(k);if(e)no(e);else sfx('ui');hud(true);return}
 if(!research(k))no(thCost(k)?'Te falta cronio':'Ya está al máximo');hud(true)}
function no(t){sfx('no');toast(t,'',null,null,2200)}
function setMode(m){G.mode=m;G.sel=G.rl=0;stage.classList.toggle('aim',!!m);app.classList.toggle('aiming',!!m);const gh=m&&m.k==='build'&&G.touch;$('mk').hidden=!gh;if(gh){tip();ghost(m.ty)}else if(G.touch)G.hov=null;$('mode').hidden=!m;if(m)txt($('mt'),m.k==='build'?`Toca dónde poner: ${BT[m.ty].n}`:m.k==='stasis'?'Toca dónde lanzar la bomba de estasis':m.o==='atk'?`${SQN[G.sq]}: toca el objetivo`:`${SQN[G.sq]}: toca la zona a defender`);panel()}
$('mx').onclick=()=>setMode(null);
/* En táctil el edificio aparece ya colocado: se arrastra o se toca otro sitio, y se confirma */
function ghost(ty){const c=[cam.x/T,cam.y/T],find=(o,R)=>{for(let r=0;r<=R;r+=.7)for(let i=0,n=Math.max(1,r*6|0);i<n;i++){const a=i/n*TAU,x=o[0]+Math.cos(a)*r,y=o[1]+Math.sin(a)*r;if(!canPlace(ty,x,y))return[x,y]}return null};
 let p=find(c,6);if(!p){const h=near(c[0],c[1],e=>!e.s&&e.k==='b');if(h)p=find([h.x,h.y],11)}G.hov=p||c;if(p&&hyp(p[0]-c[0],p[1]-c[1])>5)goTo(p[0],p[1]);ghostUI()}
function ghostUI(){const m=G.mode;if(!m||m.k!=='build'||$('mk').hidden||!G.hov)return;const e=canPlace(m.ty,...G.hov);txt($('mt'),e||`${BT[m.ty].n}: arrástrala o toca otro sitio`);$('mk').disabled=!!e}
$('mk').onclick=()=>{const m=G.mode;if(!m||!G.hov||!place(m.ty,...G.hov))return;if(m.ty==='tor'&&S.res[0]>=BT.tor.cost)ghost('tor');else setMode(null);hud(true)};
addEventListener('pointerdown',e=>{G.touch=e.pointerType==='touch'},true);
$('hm').onclick=()=>{const b=home(0,cam.x/T,cam.y/T);if(b){goTo(b.x,b.y);sfx('ui')}};

function armyUI(){$('army').innerHTML=SQN.map((n,i)=>`<button class="sq" id="s-${i}" style="--c:${SQC[i]}" aria-pressed="${G.sq===i}"><b></b><span></span></button>`).join('')+`<button id="stz" title="Congela todo en una zona (F)">Estasis<span></span></button>`+[['atk','Atacar'],['def','Defender'],['auto','Iniciativa'],['ret','Replegar']].map(([k,n])=>`<button id="o-${k}">${n}</button>`).join('');
 for(let i=0;i<3;i++)$('s-'+i).onclick=()=>squad(i);
 $('stz').onclick=()=>aimStasis();for(const k of['atk','def','auto','ret'])$('o-'+k).onclick=()=>order(k)}
const team=i=>S.e.filter(e=>e.k==='u'&&!e.s&&UT[e.ty].dmg&&e.sq===i);
function squad(i){sfx('ui');if(G.sq===i){const u=team(i);if(u.length)goTo(u.reduce((a,e)=>a+e.x,0)/u.length,u.reduce((a,e)=>a+e.y,0)/u.length)}G.sq=i;S.join=i;hud(true);tip()}
function order(k){audioOn();tip();sfx('ui');if(k==='atk'||k==='def')return setMode({k:'order',o:k});S.sq[G.sq].o=k;S.sq[G.sq].go=0;hud(true)}
function aimStasis(){audioOn();if(S.fst>0)return setMode({k:'stasis'});if(S.scd>0)return no(`Se recarga en ${Math.ceil(S.scd)} s`);if(S.res[0]<120)return no('La estasis cuesta 120 de cronio');setMode({k:'stasis'})}
function command(o,x,y){for(const u of team(G.sq))u.rv=0;const[a,b]=freeNear(clamp(x,1,W-2),clamp(y,1,H-2));S.sq[G.sq]={o,x:a,y:b};G.ping={x:a,y:b,t:1,o};sfx('ui');if(!team(G.sq).length)toast(`${SQN[G.sq]} no tiene vehículos todavía`,'',null,null,2500);hud(true)}

/* Panel de un meteorito enterrado */
function relPanel(p,r){const go=S.e.find(e=>e.rv===r.id&&!e.s),k=(S.st.kn||{})[(r.x|0)+','+(r.y|0)]===r.ty,sig=['r',r.id,!!go,k].join();if(sig===G.psig&&!p.hidden)return;G.psig=sig;p.hidden=false;const g=REL[r.ty].r;
 p.innerHTML=`<header><h2>${g?'Meteorito dorado':'Meteorito antiguo'}</h2><button id="px">Cerrar</button></header><p>${k?`Ya lo abriste antes de viajar en el tiempo. Dentro hay: ${REL[r.ty].n.toLowerCase()}.`:g?'Brilla en dorado: lo que guarda es valioso.':'Guarda algo dentro. Puede ser bueno o puede estar vivo.'} ${go?'Hay un vehículo en camino.':'Un vehículo de combate lo abre en 4 segundos.'}</p><div class="row"></div>`;$('px').onclick=()=>{G.sel=G.rl=0;panel()};
 const b=document.createElement('button');b.textContent=go?'Cancelar el envío':'Enviar un vehículo';b.onclick=()=>{if(go)go.rv=0;else if(!scout(r,0))no('No tienes vehículos de combate libres');else sfx('ui');panel()};p.querySelector('.row').append(b)}
/* Panel del edificio elegido */
function panel(){const p=$('sel'),b=ID.get(G.sel);const rl=!G.mode&&G.rl&&S.rel.find(r=>r.id===G.rl);app.classList.toggle('hassel',!!rl||!!(b&&!b.dead&&!G.mode&&b.k==='b'));if(rl){relPanel(p,rl);return}if(!b||b.dead||G.mode||b.k!=='b'){p.hidden=true;G.psig='';return}const D=BT[b.ty],c=!b.s&&lvCost(b),hid=b.s&&itf[cellOf(b.x,b.y)]>.45;
 const sig=[b.id,b.lv,Math.round(b.hp/b.mh*20),b.pr>=1,b.on,b.ch===1,Math.round((b.ch||0)*50),(b.q||[]).join(),c&&S.res[0]>=c].join('|');if(sig===G.psig&&!p.hidden)return;G.psig=sig;p.hidden=false;
 const q=(b.q||[]).map(u=>UT[u].n);p.innerHTML=`<header><h2>${D.n}${b.lv>1||c?` nivel ${b.lv}`:''}</h2><button id="px" aria-label="Cerrar">Cerrar</button></header><p>${hid?'Señal distorsionada: no se puede leer su estado.':b.pr<1?'En construcción.':`Resistencia ${Math.round(b.hp/b.mh*100)} %.`}${b.ch!=null&&b.pr>=1&&!hid?` Carga ${Math.floor(b.ch*100)} %.`:''}${!b.s&&q.length?` En cola: ${q.join(', ')}.`:''}${b.ty==='maq'?' Los vehículos a menos de 7 casillas viajan contigo.':''}</p><div class="row"></div>`;
 const row=p.querySelector('.row'),add=(t,f,dis,big)=>{const e=document.createElement('button');e.textContent=t;e.disabled=!!dis;e.onclick=f;if(big)e.className='big';row.append(e)};$('px').onclick=()=>{G.sel=G.rl=0;panel()};
 if(b.s){add('Atacar con '+SQN[G.sq],()=>{command('atk',b.x,b.y);G.sel=G.rl=0;panel()});return}
 if(b.pr>=1&&c)add(`Subir a nivel ${b.lv+1} (${c})`,()=>{if(!levelUp(b))no('Te falta cronio');panel()},S.res[0]<c);
 if(b.pr>=1&&b.ty==='base')add('Recolector (50)',()=>card('rec'));if(b.pr>=1&&b.ty==='fab')for(const k of['lin','tit'])add(`${UT[k].n} (${UT[k].cost})`,()=>card(k));
 if(b.ty==='maq'&&b.pr>=1){if(b.ch>=1)add('Viajar al pasado',openTrip,0,1);else add(b.on?'Pausar la carga':'Reanudar la carga',()=>{b.on=!b.on;panel()})}
 if(b.ty!=='base'||count('base')>1){let sure=0;const v=Math.round(D.cost*.5);const e=document.createElement('button');e.textContent=`Desmontar (+${v})`;e.onclick=()=>{if(!sure){sure=1;e.textContent='¿Seguro? Toca otra vez';return}S.res[0]+=v;S.e=S.e.filter(o=>o!==b);ID.delete(b.id);puff(b.x,b.y,20,SMOKE,{v:40,t:.8,w:20});G.sel=G.rl=0;panel()};row.append(e)}}

/* Máquina del tiempo */
let opts=[];
function openTrip(){const b=S.e.find(e=>e.ty==='maq'&&e.ch>=1);if(!b)return;G.wasP=G.pause;setPause(true);opts=HIST.filter(h=>S.t-h.t>=20&&!h.has);if(!opts.length){no('Aún no hay pasado al que volver');setPause(G.wasP);return}G.mq=b;const r=$('tr');r.max=opts.length-1;r.value=Math.max(0,opts.length-37);$('trip').hidden=false;showTrip()}
function showTrip(){const h=opts[+$('tr').value],al=count('colm'),n=riders().length;txt($('tx'),`Retrocedes ${mmss(S.t-h.t)}, hasta el minuto ${mmss(h.t)}. Conservas mejoras, cronio y ${n} ${n===1?'vehículo':'vehículos'} junto a la máquina. Los edificios vuelven a ser los de entonces.`);
 $('tl').innerHTML=`<dt>Colmenas ahora</dt><dd>${al}</dd><dt>Colmenas entonces</dt><dd>${h.h}</dd><dt>Contaminación ahora</dt><dd>${Math.round(S.dom[1])} %</dd><dt>Contaminación entonces</dt><dd>${Math.round(h.d)} %</dd>`}
const riders=()=>S.e.filter(e=>e.k==='u'&&!e.s&&hyp(e.x-G.mq.x,e.y-G.mq.y)<7);
$('tr').oninput=showTrip;$('tc').onclick=()=>{$('trip').hidden=true;setPause(G.wasP)};
$('tg').onclick=()=>{const h=opts[+$('tr').value];$('trip').hidden=true;travel(h)};
function travel(h){const i=HIST.indexOf(h),frames=HIST.slice(i).reverse(),b=G.mq,keep={th:S.th,res:S.res[0],st:S.st,sq:S.sq,units:riders().map(u=>({ty:u.ty,x:u.x,y:u.y,sq:u.sq,hp:u.hp,a:u.a})),at:{x:b.x,y:b.y}};
 VFX.arrive(b.x,b.y);backwards(3.4);$('toasts').innerHTML='';DEC.getContext('2d').clearRect(0,0,W*T,H*T);G.sel=G.rl=0;setMode(null);G.rw={frames,t:0,d:CALM?.8:3.4,i:-1,h,keep};setPause(false)}
function rewind(dt){const r=G.rw;r.t+=dt;const k=clamp(r.t/r.d,0,1),e=k*k*(3-2*k),i=Math.min(r.frames.length-1,Math.floor(e*r.frames.length));if(i!==r.i){r.i=i;unpack(r.frames[i]);S.shots=[];spread(.001);paintCon()}
 if(k>=1){G.rw=null;finishTravel(r.h,r.keep);itS.set(itf);paintCon();goTo(r.keep.at.x,r.keep.at.y);toast('Has vuelto al pasado con tus mejoras','good');save()}}

/* Guía */
const GUIDE=[
 ['Pon más recolectores','En Vehículos, fabrica dos recolectores. Más cronio, más de todo.',()=>count('rec')>=5||S.e.some(e=>e.ty==='base'&&e.q.length>1)],
 ['Levanta una fábrica','En Construir, elige Fábrica y toca un hueco cerca de tu base.',()=>count('fab')>0],
 ['Abre un meteorito antiguo','Hay varios enterrados por el mapa con sorpresas dentro. Toca aquí para ver el más cercano.',()=>(S.st.op||0)>0||!S.rel.length],
 ['Prepara la defensa','Pon una torreta hacia el lado enemigo. El primer ataque no tarda.',()=>count('tor')>0],
 ['Forma un escuadrón','Fabrica Titanes hasta reunir 6 vehículos de combate.',()=>S.e.filter(e=>!e.s&&e.k==='u'&&UT[e.ty].dmg).length>=6],
 ['Limpia la señal','Pon una antena donde la imagen se rompa para ver qué hay detrás.',()=>count('ant')>0],
 ['Crece','Funda otra base junto a un yacimiento lejano.',()=>count('base')>1],
 ['Al ataque','Marca una colmena en el minimapa y ordena Atacar. Vigila su obelisco.',()=>S.st.hives>0]];
function guide(){if(!G.guide||G.demo||S.over||G.gi>=GUIDE.length){$('guide').hidden=true;return}while(G.gi<GUIDE.length&&GUIDE[G.gi][2]())G.gi++;if(G.gi>=GUIDE.length){$('guide').hidden=true;return}$('guide').hidden=false;txt($('gt'),GUIDE[G.gi][0]);txt($('gd'),GUIDE[G.gi][1])}
$('gx').onclick=e=>{e.stopPropagation();G.guide=false;guide()};
$('guide').onclick=()=>{if(G.gi===2){const h=home(0,MAP.A.x,MAP.A.y),q=h&&S.rel.map(r=>[hyp(r.x-h.x,r.y-h.y),r]).sort((a,b)=>a[0]-b[0])[0];if(q){if(PH.matches)openTab(G.tab,true);goTo(q[1].x,q[1].y);G.sel=0;G.rl=q[1].id;panel()}return}openTab(['uni','con','','con','uni','con','con',innerWidth>1080?'con':'army'][G.gi]||'con')};

/* HUD */
function hud(force){if(G.demo&&!force)return;txt($('rn'),Math.floor(S.res[0]));G.gain.push([S.st.played,S.st.got]);while(G.gain.length>2&&S.st.played-G.gain[0][0]>30)G.gain.shift();const a=G.gain[0],dt=S.st.played-a[0];txt($('rr'),`+${dt>3?Math.max(0,Math.round((S.st.got-a[1])/dt*60)):0}`);
 txt($('dh'),`${Math.round(S.dom[0])} %`);txt($('da'),`${Math.round(S.dom[1])} %`);$('bh').style.width=S.dom[0]+'%';$('ba').style.width=S.dom[1]+'%';
 const m=S.e.find(e=>e.ty==='maq'),o=S.e.find(e=>e.ty==='obe');$('q0').classList.toggle('none',!m);$('q1').classList.toggle('none',!o);txt($('mhv'),!m?'—':m.pr<1?'en obras':m.ch>=1?'lista':Math.floor(m.ch*100)+' %');$('mh').style.width=(m?m.ch*100:0)+'%';txt($('mav'),!o?'—':o.pr<1?'en obras':Math.floor(o.ch*100)+' %');$('ma').style.width=(o?o.ch*100:0)+'%';$('mav').style.color=o&&o.ch>.6?'var(--re)':'';
 txt($('clk'),mmss(S.t));
 for(const k of LIST[G.tab]||[]){const b=$('c-'+k);if(!b)continue;const T_=TECH[k],c=T_?thCost(k):(BT[k]||UT[k]).cost;b.classList.toggle('no',!c||S.res[0]<c);txt(b.querySelector('.c'),c||'Máximo');if(T_){const n=T_.c.length,l=S.th[k]-(k==='ai'?1:0),h=Array.from({length:n},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join(''),p=b.querySelector('.pips');if(p.innerHTML!==h)p.innerHTML=h}
  if(UT[k]){let n=0;for(const e of S.e)if(e.q&&!e.s)for(const q of e.q)if(q===k)n++;let z=b.querySelector('.k');if(n){if(!z){z=document.createElement('span');z.className='k';b.append(z)}txt(z,n)}else if(z)z.remove()}}
 for(let i=0;i<3;i++){const b=$('s-'+i);b.setAttribute('aria-pressed',G.sq===i);txt(b.querySelector('b'),`${SQN[i]} ${team(i).length}`);txt(b.querySelector('span'),ON[S.sq[i].o])}
 for(const k of['atk','def','auto','ret'])$('o-'+k).setAttribute('aria-pressed',S.sq[G.sq].o===k);
 txt($('stz').querySelector('span'),S.fst>0?'gratis':S.scd>0?Math.ceil(S.scd)+' s':'120');ghostUI();if(!G.tip)txt($('tip'),defTip());panel();guide()}
const SVG0='<svg width="20" height="16"><path fill="#eaf2f8" d="M1 5h4l5-4v14l-5-4H1z"/><path fill="none" stroke="#eaf2f8" stroke-width="2" d="';
const PI={s:SVG0+'M13 5q2 3 0 6M16 2q4 6 0 12"/></svg>',n:SVG0+'M13 5l6 6M19 5l-6 6"/></svg>',p:'<svg width="16" height="16"><path fill="#eaf2f8" d="M2 1h4v14H2zM10 1h4v14h-4z"/></svg>',r:'<svg width="16" height="16"><path fill="#eaf2f8" d="M3 1h3v2h3v2h3v2h2v2h-2v2H9v2H6v2H3z"/></svg>'};
function setPause(v){G.pause=v;$('bp').innerHTML=v?PI.r:PI.p;$('bp').setAttribute('aria-pressed',v);$('bp').setAttribute('aria-label',v?'Reanudar':'Pausa')}
$('bp').onclick=()=>{sfx('ui');setPause(!G.pause)};$('bs').onclick=()=>{G.sp=G.sp===1?2:G.sp===2?3:1;txt($('bs'),G.sp+'x');sfx('ui')};
const setSnd=v=>{mute(v);$('bm').innerHTML=v?PI.s:PI.n;$('bm').setAttribute('aria-label',v?'Silenciar':'Activar sonido');$('bm').setAttribute('aria-pressed',!v);store.set('gc-snd',v?1:0)};$('bm').onclick=()=>{audioOn();setSnd(!AU.on)};

/* Mapa: arrastrar, tocar, pellizcar */
const PT=new Map();let drag=null,pin=null,lp=0;
cv.onpointerdown=e=>{audioOn();if(G.demo||G.rw)return;cv.setPointerCapture(e.pointerId);PT.set(e.pointerId,[e.offsetX,e.offsetY]);const w=toWorld(e.offsetX,e.offsetY),gm=G.touch&&G.mode&&G.mode.k==='build';if(!gm)G.hov=w;clearTimeout(lp);if(PT.size===2){const[a,b]=[...PT.values()];pin={d:hyp(a[0]-b[0],a[1]-b[1]),z:cam.z};drag=null}else if(e.button===2)smart(...w);else{drag={x:e.offsetX,y:e.offsetY,cx:cam.x,cy:cam.y,mv:0,gh:gm&&G.hov&&hyp(G.hov[0]-w[0],G.hov[1]-w[1])<2.2?[...G.hov]:null};if(G.touch&&!G.mode){const d=drag;lp=setTimeout(()=>{if(drag===d&&!d.mv){d.mv=2;smart(...w);if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}}},430)}}};
cv.onpointermove=e=>{if(!(G.touch&&G.mode&&G.mode.k==='build'))G.hov=toWorld(e.offsetX,e.offsetY);if(!PT.has(e.pointerId))return;PT.set(e.pointerId,[e.offsetX,e.offsetY]);if(pin&&PT.size===2){const[a,b]=[...PT.values()];setZoom(pin.z*hyp(a[0]-b[0],a[1]-b[1])/pin.d,(a[0]+b[0])/2,(a[1]+b[1])/2);return}
 if(drag){const dx=e.offsetX-drag.x,dy=e.offsetY-drag.y;if(hyp(dx,dy)>7&&!drag.mv){drag.mv=1;clearTimeout(lp)}if(drag.gh&&drag.mv){G.hov=[drag.gh[0]+dx/cam.z/T,drag.gh[1]+dy/cam.z/T];ghostUI();return}if(drag.mv===1){cam.tx=null;cam.x=drag.cx-dx/cam.z;cam.y=drag.cy-dy/cam.z;limit()}}};
cv.onpointerup=cv.onpointercancel=e=>{clearTimeout(lp);PT.delete(e.pointerId);if(pin){if(!PT.size)pin=null;return}if(drag&&!drag.mv&&e.type==='pointerup')tap(...toWorld(e.offsetX,e.offsetY),e.pointerType);drag=null};
cv.onpointerleave=()=>{if(!PT.size&&!G.touch)G.hov=null};cv.oncontextmenu=e=>e.preventDefault();
stage.addEventListener('wheel',e=>{if(G.demo||!$('trip').hidden)return;e.preventDefault();setZoom(cam.z*Math.exp(-e.deltaY*.0014),e.offsetX,e.offsetY)},{passive:false});
function smart(x,y){if(G.mode){setMode(null);return}const f=S.e.some(e=>e.s&&hyp(e.x-x,e.y-y)<e.r+1.2);command(f||infl[cellOf(x,y)]<-25?'atk':'def',x,y)}
function tap(x,y){const m=G.mode;if(m){if(m.k==='build'&&G.touch){G.hov=[x,y];ghostUI();return}if(m.k==='build'){const e=canPlace(m.ty,x,y);if(e){no(e);return}place(m.ty,x,y);if(!(m.ty==='tor'&&S.res[0]>=BT.tor.cost))setMode(null)}else if(m.k==='stasis'){if(stasis(x,y))setMode(null)}else{command(m.o,x,y);setMode(null)}hud(true);return}
 const rl=S.rel.find(r=>hyp(r.x-x,r.y-y)<1.4);if(rl){sfx('ui');if(PH.matches)openTab(G.tab,true);G.sel=0;G.rl=rl.id;panel();return}G.rl=0;
 const b=near(x,y,e=>e.k==='b'&&hyp(e.x-x,e.y-.5-y)<e.r+.7);G.sel=b?b.id:0;if(!b){const u=near(x,y,e=>e.k==='u'&&!e.s&&UT[e.ty].dmg&&hyp(e.x-x,e.y-y)<1.1);if(u&&G.sq!==u.sq)squad(u.sq)}else{sfx('ui');if(PH.matches)openTab(G.tab,true);G.sel=b.id}if(!b&&PH.matches&&!G.shut)openTab(G.tab,true);panel()}
{const m=$('map');const go=e=>{const r=m.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;if(G.mode&&G.mode.k==='order'&&e.type==='pointerdown'){command(G.mode.o,x,y);setMode(null);m._o=1;return}if(e.button===2){smart(x,y);m._o=1;return}if(m._o)return;cam.tx=null;cam.x=x*T;cam.y=y*T;limit()};m.onpointerdown=e=>{m._o=0;m.setPointerCapture(e.pointerId);go(e)};m.onpointermove=e=>{if(e.buttons&1)go(e)};m.oncontextmenu=e=>e.preventDefault()}
const KEY=new Set();
addEventListener('keydown',e=>{if(G.demo||e.ctrlKey||e.metaKey||e.altKey||/INPUT/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(/^arrow|^[wasd]$/.test(k)){KEY.add(k);e.preventDefault();return}if(e.repeat)return;
 if(k===' '){e.preventDefault();if(document.activeElement)document.activeElement.blur();if($('trip').hidden)setPause(!G.pause)}else if('123'.includes(k))squad(+k-1);else if(k==='q')order('atk');else if(k==='e')order('def');else if(k==='r')order('auto');else if(k==='f')aimStasis();else if(k==='m')setSnd(!AU.on);else if(k==='escape'){setMode(null);G.sel=G.rl=0;panel()}else if(k==='+')setZoom(cam.z*1.25);else if(k==='-')setZoom(cam.z/1.25)});
addEventListener('keyup',e=>KEY.delete(e.key.toLowerCase()));addEventListener('blur',()=>KEY.clear());
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!G.demo&&!S.over)setPause(true);AU.c&&AU.c.suspend();session(false)}else wake()});

/* Dibujos por encima de la interferencia */
const UIx={fakes:G.fakes,rw:false,over(x,X,Y){if(G.demo||G.rw)return;const m=G.mode,h=G.hov;
 for(let i=0;i<3;i++){const o=S.sq[i];if(o.o==='ret'||(o.o==='auto')||!team(i).length)continue;const a=X(o.x),b=Y(o.y),w=Math.sin(now*3+i)*1.2;el(x,a,b,4,2.4,'rgba(0,0,0,.4)');ln(x,[a,b,a,b-20],'#eaf3fb',1.4);x.beginPath();x.moveTo(a+.6,b-20);x.quadraticCurveTo(a+6,b-22+w,a+14,b-19);x.lineTo(a+14,b-11);x.quadraticCurveTo(a+6,b-14+w,a+.6,b-11);x.closePath();pt(x,SQC[i],'rgba(0,0,0,.45)',.6);if(o.o==='atk'){ln(x,[a+5,b-18.4,a+9.6,b-13],'#10151f',1.1);ln(x,[a+9.6,b-18.4,a+5,b-13],'#10151f',1.1)}else el(x,a+7.4,b-15.8,2.1,2.1,null,'#10151f',1.1)}
 if(G.ping){G.ping.t-=.02;const p=G.ping;if(p.t<=0)G.ping=null;else{x.globalAlpha=p.t;x.strokeStyle=p.o==='atk'?'#ff6d5c':'#9ff8f2';x.lineWidth=2;x.beginPath();x.ellipse(X(p.x),Y(p.y),30*p.t,22*p.t,0,0,TAU);x.stroke();x.globalAlpha=1}}
 const b=ID.get(G.sel);if(b){x.strokeStyle=b.s?'#9bf24f':'#9ff8f2';x.lineWidth=1;x.beginPath();x.ellipse(X(b.x),Y(b.y)+2,b.r*T+7,b.r*T*.75+5,0,0,TAU);x.stroke();const g=BT[b.ty].rng||(b.ty==='ant'?9+S.th.s*2:b.ty==='maq'?7:0);if(g&&!b.s){x.globalAlpha=.4;x.setLineDash([4,4]);x.beginPath();x.arc(X(b.x),Y(b.y),g*T,0,TAU);x.stroke();x.setLineDash([]);x.globalAlpha=1}}
 if(m&&h){if(m.k==='build'){const D_=BT[m.ty],n=key({ty:m.ty,lv:1}),e=canPlace(m.ty,h[0],h[1]),a=X(h[0]),b=Y(h[1]);x.globalAlpha=.7;put(n,a,b);if(m.ty==='maq')put('aro',a,b-22);if(m.ty==='tor')putR('tit_t',a,b-5,-.5);x.globalAlpha=1;x.strokeStyle=e?'#ff6d5c':'#9ff8f2';x.lineWidth=2;x.beginPath();x.ellipse(a,b+2,D_.r*T+4,D_.r*T*.8+3,0,0,TAU);x.stroke();const g=D_.rng||(m.ty==='ant'?9+S.th.s*2:0);if(g){x.globalAlpha=.45;x.lineWidth=1;x.setLineDash([4,4]);x.beginPath();x.arc(a,b,g*T,0,TAU);x.stroke();x.setLineDash([]);x.globalAlpha=1}}
  else if(m.k==='stasis'){x.strokeStyle='#fff';x.lineWidth=1;x.setLineDash([4,3]);x.beginPath();x.arc(X(h[0]),Y(h[1]),5*T,0,TAU);x.stroke();x.setLineDash([])}}}};
function fakes(dt){for(const f of G.fakes){f.t-=dt;f.x+=Math.cos(f.a)*1.4*dt;f.y+=Math.sin(f.a)*1.4*dt}G.fakes=UIx.fakes=G.fakes.filter(f=>f.t>0&&itS[cellOf(f.x,f.y)]>.3);if(G.fakes.length<9&&Math.random()<dt*5){const x=cam.x/T+(Math.random()-.5)*vw/cam.z/T,y=cam.y/T+(Math.random()-.5)*vh/cam.z/T;if(x>0&&y>0&&x<W&&y<H&&!blocked(x,y)&&itS[cellOf(x,y)]>.45){const m=2+Math.random()*3;G.fakes.push({x,y,a:Math.random()*TAU,t:m,m,ty:['ras','ace','ace','beh'][Math.random()*4|0]})}}}

/* Partida */
function begin(d){store.set('gc-diff',d);newGame(d);paintTerrain();enter();cam.x=MAP.A.x*T;cam.y=MAP.A.y*T;G.gi=0;G.guide=true;toast('Aterrizaje enemigo confirmado al otro lado del mapa','alien',MAP.B.x,MAP.B.y,9000);save()}
function enter(){G.demo=false;G.rw=null;G.sel=G.rl=0;G.mode=null;G.sq=0;S.join=0;G.gain=[];parts=[];itS.set(itf);app.classList.remove('title');$('menu').hidden=true;$('end').hidden=true;$('trip').hidden=true;$('mode').hidden=true;$('toasts').innerHTML='';size();setZoom(PH.matches?4/3:2.2);limit();setPause(false);armyUI();G.shut=PH.matches;relayout();pads();hud(true)}
const saved=()=>JSON.stringify({j:pack(),f:enc(infl),gi:G.gi,g:G.guide});
function save(){if(!G.demo&&!S.over&&!G.rw)store.set('gc-save',saved())}
function resume(o){const h={j:o.j,f:o.f},p=JSON.parse(o.j);MAP=genMap(p.seed);flows.clear();HIST=[];unpack(h);spread(.001);HIST.push({t:S.t,h:count('colm'),d:S.dom[1],j:o.j,f:o.f});paintTerrain();enter();G.gi=o.gi||0;G.guide=o.g!==false;const b=home(0,MAP.A.x,MAP.A.y);if(b){cam.x=b.x*T;cam.y=b.y*T}limit();hud(true)}
function finish(k){store.del('gc-save');const s=S.st,D=DIFF[S.diff],w=k==='victoria',base=w?6000:0,hv=s.hives*600,tm=w?Math.max(0,3000-Math.round(s.played*2)):0,tr=s.trips*700,kl=s.kills*10,rl=(s.op||0)*100,tot=Math.max(0,Math.round((base+hv+tm+kl+rl-tr)*D.pts)),best=+(store.get('gc-best')||0);if(tot>best)store.set('gc-best',tot);
 txt($('eh'),w?'Planeta recuperado':k==='borrado'?'Borrado del pasado':'Base destruida');txt($('ep'),w?'No queda ninguna colmena. La mancha se retira y el cronio vuelve a ser tuyo.':k==='borrado'?'Terminaron su obelisco y viajaron a un tiempo en el que tú nunca llegaste. La próxima vez, sabotéalo o congélalo con estasis.':'Has perdido tu última base. Prueba a poner torretas antes y a fundar una segunda base pronto.');
 $('el').innerHTML=[['Tiempo de juego',mmss(s.played),tm],['Colmenas destruidas',s.hives,hv],['Enemigos abatidos',s.kills,kl],['Meteoritos abiertos',s.op||0,rl],['Viajes en el tiempo',s.trips,-tr],...(w?[['Victoria','',base]]:[]),[`Dificultad ${D.n.toLowerCase()}`,'','×'+String(D.pts).replace('.',',')]].map(([a,b,c])=>`<dt>${a}${b!==''?`: ${b}`:''}</dt><dd>${typeof c==='number'?(c>0?'+':'')+c:c}</dd>`).join('')+`<dt class="tot">Puntuación</dt><dd class="tot">${tot}</dd><dt>Tu mejor marca</dt><dd>${Math.max(best,tot)}</dd>`;
 G.sel=G.rl=0;setMode(null);setTimeout(()=>$('end').hidden=false,1400)}
$('ea').onclick=()=>{$('end').hidden=true;begin(G.diff)};$('ev').onclick=()=>$('end').hidden=true;
$('go').onclick=()=>{audioOn();begin(G.diff)};$('ct').onclick=()=>{audioOn();try{resume(JSON.parse(store.get('gc-save')))}catch(e){begin(G.diff)}};
function diffs(){$('df').innerHTML=Object.entries(DIFF).map(([k,d])=>`<button id="d-${k}" aria-pressed="${G.diff===k}">${d.n}</button>`).join('');for(const k in DIFF)$('d-'+k).onclick=()=>{G.diff=k;audioOn();sfx('ui');diffs()}}

/* Bucle */
let lt0=0,lt=0,hudT=0,pil=0,svT=0,amb=0;
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.06,(t-lt)/1000||0);lt=t;if(!S)return;
 if(G.rw)rewind(dt);else if(!G.pause&&!S.over){G.acc+=dt*(G.demo?1:G.sp);let n=0;while(G.acc>=DT&&n++<7){step();G.acc-=DT;if(S.over)break}if(n>=7)G.acc=0}
 if(G.demo){pil+=dt;if(pil>1){pil=0;pilot();if(S.over||S.t>900)demo()}const[a,b]=demoCam();cam.x+=(a-cam.x)*dt*.4;cam.y+=(b-cam.y)*dt*.4}
 else{const v=420/cam.z*dt*1.4;let a=0,b=0;if(KEY.has('a')||KEY.has('arrowleft'))a--;if(KEY.has('d')||KEY.has('arrowright'))a++;if(KEY.has('w')||KEY.has('arrowup'))b--;if(KEY.has('s')||KEY.has('arrowdown'))b++;if(a||b){cam.tx=null;cam.x+=a*v;cam.y+=b*v;limit()}}
 fakes(dt);UIx.rw=!!G.rw;draw(G.pause?0.0001:dt,UIx);
 hudT+=dt;if(hudT>.2){hudT=0;if(!G.demo){hud();mini($('map'));const o=S.e.find(e=>e.ty==='obe');AU.bt=S.bt;const x=.14+S.dom[1]*.011+(o?.12+o.ch*.35:0)+S.bt*.5;AU.ten+=(x-AU.ten)*(x>AU.ten?.12:.03)}else AU.ten=.2;ambience()}
 amb+=dt;if(amb>.05){amb=0;if(!G.pause)music();else if(AU.c)AU.next=AU.c.currentTime+.05}
 if(!document.hidden&&frames>90){slow+=((t-lt0>26?1:-.6)-slow*.01);lt0=t;if(slow>45&&QS>.55){QS*=.8;slow=0;size()}if(slow<-20)slow=-20}else lt0=t;
 svT+=dt;if(svT>15){svT=0;save()}}
let demoArt=0;
function demo(){G.quiet=true;let sd=22+demoArt++*50;while(genMap(sd).A.x<50)sd++;newGame('normal',sd);for(let i=0;i<30*(vw>760?290:230)&&!S.over;i++){step();if(i%30===0)pilot()}G.quiet=false;HIST=[];paintTerrain();itS.set(itf);parts=[];rings=[];floats=[];[cam.x,cam.y]=demoCam()}
function demoCam(){const A=MAP.A,l=S.al&&S.t-S.al.t<9&&hyp(S.al.x-A.x,S.al.y-A.y)<14?S.al:A,w=vw>760;return[((A.x*2+l.x)/3+Math.sin(S.t*.07)*1.2-(w?vw/cam.z/T*.19:0))*T,((A.y*2+l.y)/3+Math.cos(S.t*.05)+(w?0:vh/cam.z/T*.24))*T]}
function boot(data){initArt();icons();G.diff=DIFF[store.get('gc-diff')]?store.get('gc-diff'):'normal';diffs();setPause(false);size();setZoom(PH.matches?1.6:2.4);setSnd(store.get('gc-snd')!=='0');
 if(data&&data.j)resume(data);else{demo();$('ct').hidden=!store.get('gc-save')}
 new ResizeObserver(()=>{size();limit()}).observe(stage);{const ro=new ResizeObserver(pads);ro.observe($('dock'));ro.observe($('top'))}PH.addEventListener('change',relayout);matchMedia('(max-width:1080px)').addEventListener('change',relayout);requestAnimationFrame(frame)}
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>!G.demo&&S&&!S.over&&!G.rw?JSON.parse(saved()):{});
if(hot&&hot.ready)hot.ready(boot);else boot(hot&&hot.data);
