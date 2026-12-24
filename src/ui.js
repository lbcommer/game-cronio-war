/* ---------- Interfaz ---------- */
const $=i=>document.getElementById(i),app=$('app'),stage=$('stage');
const G={run:false,pause:false,sp:1,demo:true,tab:'con',mode:null,sel:0,hov:null,guide:true,gi:0,diff:'normal',fakes:[],acc:0,sig:'',gain:[]};
const txt=(e,t)=>{if(e.textContent!==String(t))e.textContent=t};
const mmss=t=>`${t/60|0}:${String(t%60|0).padStart(2,'0')}`;
const ON={atk:'atacando',def:'en posición',auto:'por iniciativa propia',ret:'replegado'};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};

function toast(t,c='',x,y,ms=5500){if(G.demo)return;const b=document.createElement('button');b.className=c;b.textContent=t;b.onclick=()=>{const p=typeof x==='function'?x():x&&[x,y];if(p)goTo(p[0],p[1]);b.remove()};$('toasts').append(b);while($('toasts').children.length>(PH.matches?2:3))$('toasts').firstChild.remove();setTimeout(()=>b.remove(),ms)}
onEv=(k,x,y,o)=>{if(G.quiet)return;if(VFX[k])VFX[k](x,y,o);if(G.demo)return;sfx(k==='shot'?gun(o):k,x,y,o);
 switch(k){case'alarm':toast(o.k==='b'?`Atacan tu ${BT[o.ty].n.toLowerCase()}`:'Atacan a tus recolectores','bad',x,y);break;
 case'metWarn':toast({gran:'Cae un meteorito enorme, lleno de cronio',lluv:'Lluvia de meteoritos en camino',oro:'Meteorito dorado: trae algo valioso'}[o]||'Cae un meteorito con cronio',o==='oro'?'gold':'',x,y,9000);break;
 case'relic':relToast(x,y,o);break;
 case'wave':{const w=waveAt(),k=S.asq[1].k,d=w?' por el '+rumbo(w[0]-x,w[1]-y):'';toast(k==='sab'?`Sabotaje${d}: ${o} enemigos rápidos van a por una antena`:k?`Caza de IA${d}: ${o} enemigos van a por un datacenter`:`Asalto${d}: vienen ${o} enemigos`,'alien',k?x:waveAt,y,9000);break}
 case'newHive':toast('Nueva colmena en crecimiento','alien',x,y);break;
 case'obe':toast('Los alienígenas despiertan una mente colmena. Si se completa, controlará tus máquinas y pierdes.','alien',x,y,12000);break;
 case'obeDown':toast('Mente colmena destruida. Tardarán en levantar otra.','good');break;
 case'hive':G.at=[x,y];toast('Colmena destruida. La mancha empieza a retirarse'+(S.at.tl<4?' y los alienígenas aprenden más despacio.':'.'),'good',x,y);break;
 case'deploy':say(x,y+2.6,o>1?'Rodean por dos flancos':'Rodean por el lado débil','#ffd36b');break;
 case'charge':say(x,y+2.6,'¡Todos a la vez!','#ffb0a5');break;
 case'reserve':toast(`La reserva acude: ${o} vehículos`,'',x,y);break;
 case'meet':toast('Tu ejército sale al paso de la oleada','',x,y);break;
 case'fall':if(!o)toast('Tu IA retira al ejército: iba a perder. Repite la orden si quieres insistir.','bad',x,y,8000);else if(itf[cellOf(x,y)]<.5)toast('Los alienígenas se retiran','good',x,y);break;
 case'learn':toast(['','Los alienígenas han aprendido a marchar juntos y a sabotear tus antenas','Los alienígenas han aprendido a atacar en formación y a cazar tus datacenters','Los alienígenas han aprendido a rodearte por los flancos','Los alienígenas han aprendido a buscar tu lado débil y a retirarse a tiempo'][o],'alien',null,null,8000);break;
 case'lostB':if(o.ty==='base')G.at=[x,y];toast(o.ty==='dat'?'Has perdido un datacenter':o.ty==='ant'?'Has perdido una antena: tu red encoge':'Has perdido una base','bad',x,y);break;
 case'ia':toast(o===1?'Tu IA está en marcha. Todo rinde más y tus tropas se coordinan.':o>3?'¡AGI alcanzada! Tu civilización funciona al máximo.':`Tu IA sube a nivel ${o}: ${IA[o].n}. ${TAC[o]}${iaNd()?' Para el siguiente, construye otro datacenter.':''}`,o>3?'gold':'good',null,null,8000);cards();break;
 case'iaLow':toast(`Tu IA baja a nivel ${o}: ${IA[o].n}. Con ${iaNd()} datacenters recupera el nivel ${S.ia}.`,'bad',null,null,9000);cards();break;
 case'iaUp':toast(`Tu IA vuelve al nivel ${o}: ${IA[o].n}`,'good');cards();break;
 case'iaOff':toast('Sin datacenters, tu IA se ha apagado. Construye otro para recuperarla.','bad',null,null,9000);cards();break;
 case'pulse':if(itf[cellOf(x,y)]<.5)toast('Pulso alienígena: su zona se acelera','alien',x,y);break;
 case'lvl':say(x,y-o.r,`Nivel ${o.lv}: +${o.mh-lvHp(o.ty,o.lv-1)} de resistencia`,'#ffd36b');if(o.ty==='base'&&o.lv===2&&S.e.filter(e=>e.ty==='base'&&e.lv>1).length<2)toast('Ya puedes fabricar el Coloso en tus fábricas','good');break;
 case'boom':if(o.rv&&!o.s)toast('Has perdido el vehículo que iba al meteorito','bad',x,y);break;
 case'over':finish(o)}};

function relToast(x,y,o){const v=o.v,A=o.k==='nido';if(o.s){if(itf[cellOf(x,y)]<.5)toast('Los alienígenas han abierto un meteorito','alien',x,y);return}
 const t={veta:['Veta de cronio','Ha brotado una veta de cronio'],puro:[`+${v} de cronio`,`Cronio puro: +${v}`],vehi:[v>1?'Dos Linces':'Un Titán',v>1?'Había dos Linces dentro. Se unen a ti.':'Había un Titán dentro. Se une a ti.'],colo:['¡Un Coloso!','Coloso intacto. Se une a tu ejército.'],nano:['Todo reparado','Nanobots: tus vehículos están como nuevos'],furia:['¡Sobrecarga!','Sobrecarga: más daño y velocidad durante 50 segundos'],nido:['¡Emboscada!',`Era un nido: salen ${v} alienígenas`],emp:['EMP gratis','Tienes una bomba EMP gratis'],chip:['Chips de IA','Chips de IA: tu próximo entrenamiento es gratis']}[o.k];
 say(x,y,t[0],A?'#ff8a7a':o.r?'#ffd36b':'#bffcff');toast(t[1],A?'bad':o.r?'gold':'good',x,y,7000);cards()}

/* Iconos a partir de los propios sprites */
const ICO={};
function icon(w,h,f){const q=6,c=mk(w*q,h*q),x=c.getContext('2d');x.scale(q,q);f(x);const d=x.getImageData(0,0,c.width,c.height).data;let a=1e4,b=1e4,p=0,r=0;for(let y=0;y<c.height;y+=2)for(let i=0;i<c.width;i+=2)if(d[(y*c.width+i)*4+3]>50){a=Math.min(a,i);p=Math.max(p,i);b=Math.min(b,y);r=Math.max(r,y)}const o=mk(p-a+4,r-b+4);o.getContext('2d').drawImage(c,1-a,1-b);return o}
const spIcon=(...l)=>icon(80,90,x=>{for(const[n,dx,dy,a]of l){x.save();x.translate(40+(dx||0),50+(dy||0));if(a)x.rotate(a);SP[n].f(x);x.restore()}});
function icons(){ICO.rec=spIcon(['rec0'],['tank',-.4,0]);for(const k of['lin','tit','col'])ICO[k]=spIcon([k+'0'],[k+'_t']);ICO.base=spIcon(['base1']);ICO.fab=spIcon(['fab1']);ICO.tor=spIcon(['tor1'],['tit_t',0,-5,-.5]);ICO.ant=spIcon(['ant']);ICO.dat=spIcon(['dat'],['orb',0,-27]);ICO.x=spIcon(['n12']);
 const cp=(s,h)=>{const c=mk(Math.round(s.width*h/s.height),h),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(s,0,0,c.width,h);return c};$('hm').append(cp(ICO.base,84));{const s=cp(ICO.x,84),i=$('ico');i.width=s.width;i.height=84;i.getContext('2d').drawImage(s,0,0)}
 ICO.auto=icon(26,26,c=>{for(const s of[0,Math.PI]){c.beginPath();c.arc(13,13,10,s+.35,s+2.6);c.strokeStyle='#8fd4ff';c.lineWidth=2.2;c.lineCap='round';c.stroke();const a=s+2.75,x=13+Math.cos(a)*10,y=13+Math.sin(a)*10,g=a+Math.PI/2;poly(c,[x+Math.cos(g)*4,y+Math.sin(g)*4,x+Math.cos(a)*3.6,y+Math.sin(a)*3.6,x-Math.cos(a)*3.6,y-Math.sin(a)*3.6],'#8fd4ff')}ln(c,[8.8,18,13,7.6,17.2,18],'#ffffff',2.2);ln(c,[10.4,14.6,15.6,14.6],'#ffffff',2)});
 ICO.ret=icon(26,26,c=>{poly(c,[13,3,23,12,20,12,20,22,6,22,6,12,3,12],lg(c,3,3,23,22,'#cfe4f6','#7f9cb8'));rr(c,10.6,14.6,4.8,7.4,1,'#152033')});
 ICO.emp=icon(24,26,c=>{poly(c,[14,1.5,4,14.6,10.8,14.6,9,24.5,20,10.4,13,10.4],lg(c,4,2,18,24,'#ffffff','#7df6ff','#1fa9d6'),'#0a3a52',.6)});
 ICO.ia=ICO.ai=icon(24,24,c=>{for(const i of[8,12,16]){ln(c,[i,2,i,22],'#ffc04a',1.3);ln(c,[2,i,22,i],'#ffc04a',1.3)}rr(c,4.5,4.5,15,15,3,lg(c,4,4,20,20,'#5d7694','#22314a'));rr(c,8,8,8,8,2,lg(c,8,8,16,16,'#d9ffff','#1db0c8'))});}

const TABS={con:'Construir',uni:'Vehículos',ia:'IA'},TI={con:'fab',uni:'tit',ia:'ai'},LIST={con:['base','fab','tor','ant','dat'],uni:['rec','lin','tit','col']};
function tabs(){$('tabs').innerHTML='';for(const k in TABS){const b=document.createElement('button');b.id='t-'+k;b.setAttribute('aria-label',TABS[k]);b.setAttribute('aria-pressed',G.tab===k&&!(PH.matches&&G.shut));if(k==='ia')b.innerHTML='<i class="ring"><b></b></i>';else b.append(pic(TI[k]));if(k==='uni')b.insertAdjacentHTML('beforeend','<span class="k"></span>');b.onclick=()=>{sfx('ui');openTab(k,PH.matches&&!G.shut&&G.tab===k)};$('tabs').append(b)}}
const LS=matchMedia('(max-height:560px) and (min-width:561px)');
function openTab(k,shut){G.tab=k;G.shut=!!shut;app.classList.toggle('shut',G.shut);if(!shut&&PH.matches){G.sel=0;panel()}tip();tabs();cards()}
/* Móvil: tocar fuera del menú abierto lo cierra al apoyar el dedo, aunque luego tiemble o arrastre, y ese toque no da órdenes (G.eat).
   Los botones esperan al clic, para que no se muevan bajo el dedo. No basta el clic para todo: Safari no lo emite en zonas sin botones */
const away=e=>PH.matches&&!G.shut&&!G.demo&&!G.mode&&!e.target.closest('#tabs,#cards,#tip');
{let w=0;addEventListener('pointerdown',e=>{G.eat=null;w=0;if(!away(e))return;if(e.target.closest('button,#guide')){w=1;return}G.eat=e.pointerId;openTab(G.tab,true)},true);
addEventListener('click',e=>{w=0;G.was=null;if(away(e)){G.was=G.tab;openTab(G.tab,true)}},true);
/* Si el dedo resbala sobre un botón no hay clic: se cierra igual */
for(const k of['pointerup','pointercancel'])addEventListener(k,()=>{if(w)setTimeout(()=>{if(w&&PH.matches&&!G.shut&&!G.mode)openTab(G.tab,true);w=0},120)},true)}
function relayout(){const h=$('body2');if($('army').parentNode!==h)h.append($('army'));if(S&&!G.demo)openTab(G.tab,PH.matches&&G.shut)}
function pads(){const t=$('top').offsetHeight,d=$('dock').offsetHeight;PAD.t=t;PAD.b=d;app.style.setProperty('--tp',t+'px');const k=stage.getBoundingClientRect().bottom-$('body2').getBoundingClientRect().top;if(!PH.matches)PAD.b=k;if(LS.matches)PAD.b=20;app.style.setProperty('--dk',d+'px');app.style.setProperty('--bk',k+'px')}
const shown=()=>PH.matches?LIST[G.tab]:[...LIST.con,...LIST.uni],KEYS={base:'1',fab:'2',tor:'3',ant:'4',dat:'5',rec:'6',lin:'7',tit:'8',col:'9',ia:'T',auto:'Q',ret:'E',emp:'F'};
const pic=k=>{const i=mk(ICO[k].width,ICO[k].height);i.getContext('2d').drawImage(ICO[k],0,0);return i};
function hov(b,k,f){b.onclick=f;b.onpointerenter=e=>{if(e.pointerType==='mouse')tip(k,b)};b.onpointerleave=e=>{if(e.pointerType==='mouse')tip()}}
/* Un hueco: imagen, precio y, en escritorio, su tecla. El nombre completo va en la ayuda */
function slot(k){const D=BT[k]||UT[k],b=document.createElement('button');b.className='card';b.id='c-'+k;b.append(pic(k));b.setAttribute('aria-label',`${D.n}, ${D.cost} de cronio`);b.insertAdjacentHTML('beforeend',`${PH.matches?`<b>${k==='dat'?(innerWidth<375?'IA':'Datacenter'):D.n}</b>`:`<kbd>${KEYS[k]}</kbd>`}<span class="c"></span><i class="pg"></i>`);hov(b,k,()=>card(k));b.oncontextmenu=e=>{e.preventDefault();if(UT[k]&&untrain(k)){sfx('ui');hud(true)}};return b}
function cards(){const box=$('cards');box.innerHTML='';G.isig='';if(PH.matches){const L=shown();if(!L)iaCard();else for(const k of L)box.append(slot(k));hud(true);return}
 const grp=(t,...x)=>{const g=document.createElement('section'),d=document.createElement('div');g.innerHTML=`<h3>${t}</h3>`;d.append(...x);g.append(d);box.append(g)};
 const a=document.createElement('button');a.id='c-ia';a.className='aib';a.innerHTML=`<span class="ring"><b></b></span><span class="c"></span><kbd>${KEYS.ia}</kbd>`;hov(a,'ia',()=>card('ia'));
 grp('Construir',...LIST.con.map(slot));grp('IA',a);grp('Fabricar',...LIST.uni.map(slot));hud(true)}
/* Por qué no se puede todavía */
function why(k){const D=BT[k]||UT[k];if(!D)return'';if(UT[k]&&k!=='rec'){if(!S.e.some(b=>b.ty==='fab'&&b.pr>=1))return count('fab')?'La fábrica está en obras':'Primero necesitas una fábrica';if(D.lv&&!S.e.some(b=>b.ty==='base'&&b.lv>=D.lv))return'Necesitas una base de nivel 2'}if(k==='dat'&&count('dat')>=3)return'Ya tienes el máximo, tres';return''}
const TAC=['','Tus tropas marchan juntas y defienden en arco.','Titanes delante; Colosos y heridos, detrás.','Flancos que atacan a la vez y una reserva para defender.','Avanzadilla, ataque al lado débil y retirada a tiempo.'];
/* Nivel al que lleva el siguiente paso, entrenar o reponer datacenters; 0 en el máximo */
const iaTo=()=>{const L=iaLv(),n=iaNd();return L>3?0:!L?clamp(S.ia,1,2):n?n+1:S.ia+1};
/* Lo que da la IA: nombre, ahora y después. Sin siguiente nivel, solo lo de ahora */
const iaVs=()=>{const L=iaLv(),t=iaTo(),p=q=>l=>(t?'':'+')+Math.round(q*l);return[['Daño',p(15),' %'],['Blindaje',p(10.5),' %'],['Extracción',p(20),' %'],['Fábricas',p(12),' %'],['Antenas',antR,''],['EMP',empT,' s']].map(([n,f,u])=>t&&f(t)!==f(L)?`<li>${n} <s>${f(L)}</s> → <b>${f(t)+u}</b></li>`:t?'':`<li>${n} <b>${f(L)+u}</b></li>`).join('').replace(/ (%|s<)/g,'\u00a0$1')};
const iaTac=()=>{const t=iaTo();return t?`${IA[t].n}: ${TAC[t][0].toLowerCase()+TAC[t].slice(1)}`:TAC[4]};
const HELP={auto:['Auto','Tus tropas deciden solas qué defender y qué atacar.'],ret:['Replegar','Vuelven a la base más cercana y se reparan.'],emp:['Bomba EMP','Congela todo en una zona durante 11 segundos, también la mente colmena.']};
function help(k){const D=BT[k]||UT[k];if(D){const w=why(k),f=D.cost-S.res[0];return[D.n,D.d,w||(f>0?`Te faltan ${Math.ceil(f)} de cronio`:''),D.cost]}
 if(k==='ia'){const c=iaCost();return!dats()?['IA apagada',count('dat')?'El datacenter está en obras.':'Construye un datacenter para encenderla. Lo mejora todo a la vez.','','',iaVs()]:iaNd()?[`${S.ia>iaLv()?'Recuperar':'Siguiente'}: ${IA[iaNd()+1].n}`,iaTac(),`Necesitas ${iaNd()} datacenters${count('dat')>dats()?'. Hay uno en obras':''}`,BT.dat.cost,iaVs()]:c===null?['AGI, nivel máximo',iaTac(),'','',iaVs()]:S.tr>0?[`Entrenando: ${IA[S.ia+1].n}`,'Con más datacenters se entrena más rápido.','','',iaVs()]:[`Entrenar: ${IA[S.ia+1].n}`,iaTac(),S.res[0]<c?`Te faltan ${Math.ceil(c-S.res[0])} de cronio`:'',c||'gratis',iaVs()]}
 const h=HELP[k];return[h[0],h[1],k==='emp'&&S.scd>0&&!S.fst?`Se recarga en ${Math.ceil(S.scd)} s`:'',k==='emp'?(S.fst>0?'gratis':120):'']}
function tip(k,el){G.tip=k;app.classList.toggle('tipon',!!k);const t=$('tip');if(!k)return;const h=help(k),sig=h.join('|');if(sig!==G.tsig||t.dataset.k!==k){G.tsig=sig;t.dataset.k=k;t.innerHTML=`<span class="th"><b></b>${PH.matches?'':`<kbd>${KEYS[k]}</kbd>`}<span class="tc"></span></span><span class="td"></span><ul class="fx">${h[4]||''}</ul><span class="tw"></span>`;const q=c=>t.querySelector(c);txt(q('b'),h[0]);txt(q('.tc'),h[3]);txt(q('.td'),h[1]);txt(q('.tw'),h[2])}
 if(el){const r=el.getBoundingClientRect();t.style.setProperty('--x',clamp(r.left+r.width/2,160,innerWidth-160)+'px')}}
/* Pestaña IA: un nivel, un botón */
function iaCard(){const L=iaLv(),c=iaCost(),n=dats(),b=count('dat'),nd=iaNd(),sig=[L,S.ia,c,n,b,S.tr>0,c!==null&&S.res[0]>=c,S.res[0]>=BT.dat.cost].join();if(sig!==G.isig){G.isig=sig;
 $('cards').innerHTML=`<div class="ia"><div><b>${L?`IA nivel ${L}: ${IA[L].n}`:S.ia?'IA apagada':'Aún no tienes IA'}</b><span class="pips">${[1,2,3,4].map(i=>`<i class="${i<=L?'on':''}"></i>`).join('')}</span><p>${iaTac()}</p></div><button id="iab"></button><ul class="fx" aria-label="${iaTo()?'Al subir de nivel':'Ventajas de tu IA'}">${iaVs()}</ul></div>`;
 const e=$('iab');if(!n){e.textContent=b?'Datacenter en obras':`Construir datacenter (${BT.dat.cost})`;e.disabled=!!b;e.onclick=()=>card('dat')}else if(nd){e.textContent=b>n?'Datacenter en obras':`${nd-n>1?`Faltan ${nd-n} datacenters`:'Otro datacenter'} para ${IA[nd+1].n} (${BT.dat.cost})`;e.disabled=b>n;e.classList.toggle('no',S.res[0]<BT.dat.cost);e.onclick=()=>card('dat')}else if(c===null){e.textContent='Nivel máximo';e.disabled=true}else if(S.tr>0){e.disabled=true}else{e.textContent=`Entrenar: ${IA[S.ia+1].n} (${c||'gratis'})`;e.classList.toggle('no',S.res[0]<c);e.onclick=doTrain}}
 if(S.tr>0&&!nd)txt($('iab'),`Entrenando ${IA[S.ia+1].n}: ${Math.floor(S.tr*100)} %`)}
function doTrain(){audioOn();const e=trainIA();if(e)no(e);hud(true)}
function card(k){audioOn();tip(k);if(k==='ia'){if(!iaNd()){const e=trainIA();if(e)no(e);hud(true)}else if(count('dat')>dats())no('El datacenter está en obras');else card('dat');return}const w=why(k);if(w)return G.tip===k?sfx('no'):no(w);if(BT[k]){if(S.res[0]<BT[k].cost)return G.tip===k?sfx('no'):no('Te falta cronio');setMode({k:'build',ty:k});return}
 if(UT[k]){const e=train(k);if(e)no(e);else sfx('ui');hud(true)}}
function no(t){sfx('no');toast(t,'',null,null,2200)}
function setMode(m){G.mode=m;G.sel=0;stage.classList.toggle('aim',!!m);app.classList.toggle('aiming',!!m);const gh=m&&m.k==='build'&&G.touch;$('mk').hidden=!gh;if(gh){tip();ghost(m.ty)}else if(G.touch)G.hov=null;$('mode').hidden=!m;if(m)txt($('mt'),m.k==='build'?`Elige dónde poner: ${BT[m.ty].n}`:'Elige dónde lanzar la bomba EMP');panel()}
$('mx').onclick=()=>setMode(null);
/* En táctil el edificio aparece ya colocado: se arrastra o se toca otro sitio, y se confirma */
function ghost(ty){const c=[cam.x/T,cam.y/T],find=(o,R)=>{for(let r=0;r<=R;r+=.7)for(let i=0,n=Math.max(1,r*6|0);i<n;i++){const a=i/n*TAU,x=o[0]+Math.cos(a)*r,y=o[1]+Math.sin(a)*r;if(!canPlace(ty,x,y))return[x,y]}return null};
 let p=find(c,20);if(!p){const h=near(c[0],c[1],redR);if(h)p=find([h.x,h.y],redR(h))}G.hov=p||c;if(p&&hyp(p[0]-c[0],p[1]-c[1])>5)goTo(p[0],p[1]);ghostUI()}
function ghostUI(){const m=G.mode;if(!m||m.k!=='build'||$('mk').hidden||!G.hov)return;const e=canPlace(m.ty,...G.hov);txt($('mt'),e||`${BT[m.ty].n}: arrastra o toca otro sitio`);$('mk').disabled=!!e}
$('mk').onclick=()=>{const m=G.mode;if(!m||!G.hov||!place(m.ty,...G.hov))return;if(m.ty==='tor'&&S.res[0]>=BT.tor.cost)ghost('tor');else{setMode(null);if(PH.matches)openTab(G.tab,true)}hud(true)};
addEventListener('pointerdown',e=>{G.touch=e.pointerType==='touch'},true);
$('hm').onclick=()=>{const b=home(0,cam.x/T,cam.y/T);if(b){goTo(b.x,b.y);sfx('ui')}};

function armyUI(){$('army').innerHTML='<h3 id="arm"></h3>'+[['auto','Auto'],['ret','Replegar'],['emp','EMP']].map(([k,n])=>`<button id="${k==='emp'?'stz':'o-'+k}"><b>${n}</b><span></span><kbd>${KEYS[k]}</kbd><i class="cd"></i></button>`).join('');for(const k of['auto','ret','emp']){const b=$(k==='emp'?'stz':'o-'+k);b.prepend(pic(k));hov(b,k,k==='emp'?()=>aimStasis():()=>order(k))}}
const team=()=>S.e.filter(e=>e.k==='u'&&!e.s&&UT[e.ty].dmg);
function order(k){audioOn();tip();sfx('ui');const o=S.sq[0];if(o.o===k)o.o='def';else{o.o=k;o.go=0}if(o.o==='ret')for(const u of team())u.rv=0;if(PH.matches)toast(o.o==='auto'?'Auto: tus tropas deciden solas':o.o==='ret'?'Replegar: vuelven a la base a reparar':'Tropas a tus órdenes','',null,null,2200);hud(true)}
function aimStasis(){audioOn();if(S.fst>0)return setMode({k:'stasis'});if(S.scd>0)return no(`La EMP se recarga en ${Math.ceil(S.scd)} s`);if(S.res[0]<120)return no('La bomba EMP cuesta 120 de cronio');setMode({k:'stasis'})}
function command(o,x,y){const t=team();if(!t.length)return;const[a,b]=freeNear(clamp(x,1,W-2),clamp(y,1,H-2));S.sq[0]={o,x:a,y:b};if(S.t-(S.fall||-99)<25)S.sq[0].fz=1;S.st.cmd++;G.ping={x:a,y:b,t:1,o};G.plan=now;sfx('ui');hud(true);const p=planTxt(S.sq[0]);if(p)say(a,b+2.6,p,o==='atk'?'#ffb0a5':'#bffcff')}
/* Qué hará el ejército con la orden, según tu IA */
function planTxt(o){const L=tac(0),q=squad(0,0);if(!L||q.length<3)return'';const c=q.some(u=>u.ty==='col')&&q.some(u=>u.ty!=='col'),f=L>2&&q.length>5&&q.some(u=>hyp(u.x-o.x,u.y-o.y)>12);return o.o==='atk'?f?(L>3?'Ataque por el lado débil':'Ataque por dos flancos'):L>1&&c?'Ataque en formación':'Ataque en grupo':L>1&&c?'Defensa en arco, Colosos detrás':'Defensa en arco'}
/* El plan sobre el mapa: la ruta del grueso, los rodeos y el arco que van a formar */
let RT=null;
function route(o){const k=[o.mk,o.mc,S.t*2|0].join();if(RT&&RT.k===k)return RT;const f=flow(o.mk),q=squad(0,0).map(u=>[f[cellOf(u.x,u.y)],u]).filter(a=>a[0]>=0).sort((a,b)=>a[0]-b[0]);if(!q.length)return null;const u=q[q.length>>1][1];let x=u.x,y=u.y;const P=[[x,y]];
 for(let i=0;i<30&&hyp(o.x-x,o.y-y)>.6;i++){const w=way(x,y,o.x,o.y);if(hyp(w[0]-x,w[1]-y)<.3)break;[x,y]=w;P.push(w)}return RT={k,P,n:q.length}}
function plan(x,X,Y){const o=S.sq[0],L=tac(0);if(!L||S.over||o.o==='ret')return;const at=o.o==='atk'||(o.o==='auto'&&!o.em),k=at?'#ff8a7a':'#9ff8f2',r=o.mc!==undefined&&route(o);x.lineCap=x.lineJoin='round';
 const head=(a,b,g,s)=>poly(x,[a,b,a-Math.cos(g-.5)*s,b-Math.sin(g-.5)*s,a-Math.cos(g+.5)*s,b-Math.sin(g+.5)*s],k);
 if(r&&r.P.length>1){const P=r.P.map(p=>[X(p[0]),Y(p[1])]),n=P.length,[ex,ey]=P[n-1],[qx,qy]=P[n-2],g=Math.atan2(ey-qy,ex-qx),l=hyp(ex-qx,ey-qy),c=Math.min(26,l*.5);
  if(hyp(P[0][0]-ex,P[0][1]-ey)>70){P[n-1]=[ex-Math.cos(g)*c,ey-Math.sin(g)*c];x.globalAlpha=.55;x.strokeStyle=k;x.lineWidth=3;x.setLineDash([10,7]);x.lineDashOffset=CALM?0:-now*16;x.beginPath();x.moveTo(...P[0]);for(let i=1;i<n-1;i++)x.quadraticCurveTo(...P[i],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);x.lineTo(...P[n-1]);x.stroke();
   if(L===3&&r.n>5&&o.ph===0)for(const s of[-1,1]){const a=g+s*1.45,R=7*T,A=ex+Math.cos(a)*R,B=ey+Math.sin(a)*R,m=ex-Math.cos(g)*R*1.5,z=ey-Math.sin(g)*R*1.5,h=Math.atan2(ey-B,ex-A);x.beginPath();x.moveTo(m,z);x.quadraticCurveTo(m+Math.cos(g+Math.PI/2)*s*R*.9,z+Math.sin(g+Math.PI/2)*s*R*.9,A,B);x.lineTo(A+Math.cos(h)*R*.45,B+Math.sin(h)*R*.45);x.stroke();x.setLineDash([]);head(A+Math.cos(h)*R*.6,B+Math.sin(h)*R*.6,h,12);x.setLineDash([10,7])}
   x.setLineDash([]);head(P[n-1][0]+Math.cos(g)*10,P[n-1][1]+Math.sin(g)*10,g,15);x.globalAlpha=1}}
 if(o.ph===1&&o.fl){const tx=X(o.x),ty=Y(o.y),go=(p,q)=>{const g=Math.atan2(ty-q[1],tx-q[0]),d=hyp(tx-q[0],ty-q[1])*.5,ex=q[0]+Math.cos(g)*d,ey=q[1]+Math.sin(g)*d;x.beginPath();x.moveTo(...p);x.lineTo(...q);x.lineTo(ex,ey);x.stroke();x.setLineDash([]);head(ex+Math.cos(g)*10,ey+Math.sin(g)*10,g,13);x.setLineDash([10,7])};
  x.globalAlpha=.6;x.strokeStyle=k;x.lineWidth=3;x.setLineDash([10,7]);x.lineDashOffset=CALM?0:-now*16;const h=[X(o.hx),Y(o.hy)];go(h,h);for(const p of o.fl)go(h,[X(p[0]),Y(p[1])]);x.setLineDash([]);x.globalAlpha=1}
 if(!at&&o.f&&(o.em||o.ix||r||now-(G.plan||-99)<5)){const c=o.R-2.2,a=X(o.ix||o.x)-Math.cos(o.a)*c*T,b=Y(o.iy||o.y)-Math.sin(o.a)*c*T,R=(o.R+.9)*T;x.globalAlpha=.6;x.strokeStyle=k;x.lineWidth=2.5;x.beginPath();x.arc(a,b,R,o.a-.85,o.a+.85);x.stroke();for(const d of[-.5,0,.5]){const g=o.a+d;head(a+Math.cos(g)*(R+8),b+Math.sin(g)*(R+8),g,7)}x.globalAlpha=1}}

/* Un toque en un meteorito manda un vehículo; otro lo cancela. No abre ningún cartel: todo se ve en el mapa */
function send(r){const n=performance.now(),go=team().find(u=>u.rv===r.id);audioOn();if(G.rt&&G.rt[0]===r.id&&n-G.rt[1]<350)return;G.rt=[r.id,n];
 if(go){go.rv=0;sfx('ui');say(r.x,r.y+3.2,'Envío cancelado','#cfe0ee')}
 else{const u=scout(r,0);if(!u)return no(noScout());sfx('ui');say(r.x,r.y+3.2,`${UT[u.ty].n} en camino, ${Math.max(1,Math.ceil(eta(u,r)))} s`,REL[r.ty].r?'#ffd36b':'#bffcff')}hud(true)}
function noScout(){const t=team(),n={x:0,c:0,r:0};if(!t.length)return'No tienes vehículos de combate';for(const u of t)n[busy(u)]++;
 const L=[['c','combatiendo'],['r','reparándose'],['x','explorando']].filter(([k])=>n[k]);return L.length===1?(t.length>1?`Todos tus vehículos están ${L[0][1]}`:`Tu único vehículo está ${L[0][1]}`):`Ningún vehículo libre: ${L.map(([k,s])=>n[k]+' '+s).join(', ')}`}
/* Lo que se gana al subir: nombre, ahora, después */
function lvFx(b){const l=b.lv,D=BT[b.ty],p=l=>Math.round(100*(1+LVU.sp*(l-1)))+'\u00a0%',d=l=>Math.round(D.dmg*(1+LVU.dmg*(l-1))),f=[['Resistencia máxima',lvHp(b.ty,l),lvHp(b.ty,l+1)]];
 if(D.dmg)f.push(['Daño',d(l),d(l+1)]);if(b.ty!=='tor')f.push(['Fabricación',p(l),p(l+1)]);if(b.ty==='base')f.push(['Territorio',emR(b),emR(b)+1]);return f}
/* Panel del edificio elegido */
function panel(){const p=$('sel'),b=ID.get(G.sel);app.classList.toggle('hassel',!!(b&&!b.dead&&!G.mode&&b.k==='b'));if(!b||b.dead||G.mode||b.k!=='b'){p.hidden=true;G.psig='';return}const D=BT[b.ty],c=!b.s&&lvCost(b),hid=b.s&&itf[cellOf(b.x,b.y)]>.45;
 const sig=[b.id,b.lv,hid,b.pr>=1,b.ch===1,b.ty==='dat'&&[S.ia,iaLv(),iaNd(),S.tr>0,S.res[0]>=iaCost()],Math.round((b.ch||0)*50),(b.q||[]).join(),c&&S.res[0]>=c].join('|'),hp=()=>`${Math.ceil(b.hp)} de ${b.mh}`;if(sig===G.psig&&!p.hidden){if($('php'))txt($('php'),hp());return}G.psig=sig;p.hidden=false;
 const q=(b.q||[]).map(u=>UT[u].n);p.innerHTML=`<header><h2>${D.n}${b.lv>1||c?` nivel ${b.lv}`:''}</h2><button id="px" aria-label="Cerrar">Cerrar</button></header><p>${hid?'Señal distorsionada: no se puede leer su estado.':b.pr<1?'En construcción.':`Resistencia <span id="php">${hp()}</span>.${!b.s&&b.lv>2?' Nivel máximo.':''}`}${b.ch!=null&&b.pr>=1&&!hid?` Carga ${Math.floor(b.ch*100)} %.`:''}${!b.s&&q.length?` En cola: ${q.join(', ')}.`:''}${b.ty==='dat'&&b.pr>=1?` IA nivel ${iaLv()}: ${IA[iaLv()].n}.${iaNd()?` Con ${iaNd()} datacenters ${S.ia>iaLv()?'recupera':'puede llegar a'} ${IA[iaNd()+1].n}.`:''}`:''}${b.ty==='ant'&&b.pr>=1?' El círculo grande es hasta donde puedes construir, y crece con tu IA. En el pequeño, la interferencia no desvía tus disparos.':''}</p>${b.ty==='dat'&&b.pr>=1?`<ul class="fx">${iaVs()}</ul>`:''}${b.pr>=1&&c?`<ul class="fx" aria-label="Al subir a nivel ${b.lv+1}">${lvFx(b).map(([n,x,y])=>`<li>${n} <s>${x}</s> → <b>${y}</b></li>`).join('')}${b.ty==='base'&&b.lv<2?'<li><b>Desbloquea el Coloso</b></li>':''}</ul>`:''}<div class="row"></div>`;
 const row=p.querySelector('.row'),add=(t,f,dis,big)=>{const e=document.createElement('button');e.textContent=t;e.disabled=!!dis;e.onclick=f;if(big)e.className='big';row.append(e)};$('px').onclick=()=>{G.sel=0;panel()};
 if(b.s){add('Atacar',()=>{command('atk',b.x,b.y);G.sel=0;panel()});return}
 if(b.pr>=1&&c)add(`Subir a nivel ${b.lv+1} (${c})`,()=>{if(!levelUp(b))no('Te falta cronio');panel()},S.res[0]<c);
 if(b.ty==='dat'&&b.pr>=1&&iaCost()!==null&&!iaNd())add(S.tr>0?'Entrenando…':`Entrenar: ${IA[S.ia+1].n} (${iaCost()||'gratis'})`,()=>{doTrain();panel()},S.tr>0||S.res[0]<iaCost());
 if(b.ty!=='base'||count('base')>1){let sure=0;const v=Math.round(D.cost*.5);const e=document.createElement('button');e.textContent=`Desmontar (+${v})`;e.onclick=()=>{if(!sure){sure=1;e.textContent='¿Seguro? Toca otra vez';return}S.res[0]+=v;S.e=S.e.filter(o=>o!==b);ID.delete(b.id);puff(b.x,b.y,20,SMOKE,{v:40,t:.8,w:20});G.sel=0;panel()};row.append(e)}}

/* Guía */
const GUIDE=[
 ['Pon más recolectores','Fabrica dos recolectores más. Más cronio, más de todo.',()=>count('rec')>=5||S.e.some(e=>e.ty==='base'&&e.q.length>1),'uni'],
 ['Levanta una fábrica','Elige Fábrica y colócala cerca de tu base.',()=>count('fab')>0,'con'],
 ['Mueve a tus tropas','Toca cualquier punto libre del mapa y tus vehículos van hacia allí.',()=>S.st.cmd>0],
 ['Abre un meteorito antiguo','Tócalo y un vehículo irá a por la sorpresa. Toca aquí para ver el más cercano.',()=>(S.st.op||0)>0||!S.rel.length,'rel'],
 ['Prepara la defensa','Pon una torreta hacia el lado enemigo. El primer ataque no tarda.',()=>count('tor')>0,'con'],
 ['Enciende tu IA','Construye un datacenter. Mejora el ataque, el blindaje, la extracción y todo lo demás.',()=>S.ia>0,'ia'],
 ['Crece','Pon antenas para extender tu red y funda otra base junto a un yacimiento lejano.',()=>count('base')>1,'con'],
 ['Al ataque','Reúne 10 vehículos y toca una colmena para atacarla.',()=>S.st.hives>0,'uni']];
function guide(){if(!G.guide||G.demo||S.over||G.gi>=GUIDE.length){$('guide').hidden=true;return}while(G.gi<GUIDE.length&&GUIDE[G.gi][2]())G.gi++;if(G.gi>=GUIDE.length){$('guide').hidden=true;return}$('guide').hidden=false;txt($('gt'),GUIDE[G.gi][0]);txt($('gd'),GUIDE[G.gi][1])}
$('gx').onclick=e=>{e.stopPropagation();G.guide=false;guide()};
$('guide').onclick=()=>{const g=GUIDE[G.gi];if(!g||!g[3])return;if(g[3]!=='rel'){if(PH.matches){if(!G.was)openTab(g[3])}else if(g[3]==='ia')card('dat');return}const h=home(0,MAP.A.x,MAP.A.y),q=h&&S.rel.map(r=>[hyp(r.x-h.x,r.y-h.y),r]).sort((a,b)=>a[0]-b[0])[0];if(q){if(PH.matches)openTab(G.tab,true);goTo(q[1].x,q[1].y);G.sel=0;G.ping={x:q[1].x,y:q[1].y,t:1.6,o:'def'};panel()}};

/* HUD */
function hud(force){if(G.demo&&!force)return;txt($('rn'),Math.floor(S.res[0]));G.gain.push([S.st.played,S.st.got]);while(G.gain.length>2&&S.st.played-G.gain[0][0]>30)G.gain.shift();const a=G.gain[0],dt=S.st.played-a[0];txt($('rr'),`+${dt>3?Math.max(0,Math.round((S.st.got-a[1])/dt*60)):0}`);
 txt($('dh'),`${Math.round(S.dom[0])} %`);txt($('da'),`${Math.round(S.dom[1])} %`);$('bh').style.width=S.dom[0]+'%';$('ba').style.width=S.dom[1]+'%';
 const o=S.e.find(e=>e.ty==='obe'),L=iaLv();$('q0').classList.toggle('none',!S.ia);$('q1').classList.toggle('none',!o);txt($('mhv'),!S.ia?'—':!L?'apagada':S.tr>0&&!iaNd()?`${Math.floor(S.tr*100)} %`:IA[L].n);$('mh').style.width=(L?(L+(iaNd()?0:S.tr||0))*25:0)+'%';txt($('mav'),!o?'—':o.pr<1?'en obras':Math.floor(o.ch*100)+' %');$('ma').style.width=(o?o.ch*100:0)+'%';$('mav').style.color=o&&o.ch>.6?'var(--re)':'';
 txt($('clk'),mmss(S.t));
 for(const k of shown()||[]){const b=$('c-'+k);if(!b)continue;const c=(BT[k]||UT[k]).cost;b.classList.toggle('no',S.res[0]<c);b.classList.toggle('lock',!!why(k));txt(b.querySelector('.c'),c);
  if(UT[k]){let n=0,p=0;for(const e of S.e)if(e.q&&!e.s){for(const q of e.q)if(q===k)n++;if(e.q[0]===k)p=Math.max(p,e.qt)}b.querySelector('.pg').style.transform=`scaleX(${p})`;let z=b.querySelector('.k');if(n){if(!z){z=document.createElement('span');z.className='k';b.append(z)}txt(z,n)}else if(z)z.remove()}}
 if(PH.matches&&G.tab==='ia')iaCard();const q=team(),n=q.length,xp=q.filter(u=>u.rv).length;txt($('arm'),`Tropas: ${n}${xp?` (${xp} explorando)`:''}`);
 for(const a of[$('c-ia'),$('t-ia')]){if(a){const L=iaLv(),c=iaCost(),d=dats(),nd=iaNd(),t=S.tr>0&&!nd;txt(a.querySelector('b'),L||'–');a.querySelector('.ring').style.setProperty('--p',(!L?0:nd?0:c===null?100:t?S.tr*100:0)+'%');if(a.querySelector('.c'))txt(a.querySelector('.c'),!d?(count('dat')?'En obras':'Apagada'):nd?(count('dat')>d?'En obras':`Faltan ${nd-d}`.replace('Faltan 1','Falta 1')):c===null?'AGI':t?Math.floor(S.tr*100)+' %':c||'Gratis');a.classList.toggle('go',!nd&&!t&&c!==null&&S.res[0]>=c);a.classList.toggle('no',!nd&&!t&&c!==null&&S.res[0]<c)}}
 if(G.tip)tip(G.tip);{const g=G.guide&&!G.demo&&GUIDE[G.gi],id=g&&{uni:G.gi?'tit':'rec',con:['','fab','','','tor','',S.e.some(e=>e.ty==='ant'&&e.pr>=1)?'base':'ant'][G.gi],ia:'dat'}[g[3]];for(const b of document.querySelectorAll('.card'))b.classList.toggle('hint',b.id==='c-'+id);if(PH.matches)for(const k in TABS)$('t-'+k).classList.toggle('hint',G.shut&&!!g&&(g[3]===k))}
 if($('t-uni'))txt($('t-uni').querySelector('span'),n);{const v=stage.getBoundingClientRect(),w=vw/2/cam.z/T,h=vh/2/cam.z/T;app.classList.toggle('lost',!S.e.some(b=>b.ty==='base'&&Math.abs(b.x-cam.x/T)<w&&Math.abs(b.y-cam.y/T)<h))}for(const k of['auto','ret'])$('o-'+k).setAttribute('aria-pressed',S.sq[0].o===k);
 txt($('stz').querySelector('span'),S.fst>0?'gratis':S.scd>0?Math.ceil(S.scd)+' s':'120');$('stz').querySelector('.cd').style.setProperty('--p',(S.fst>0?0:Math.min(1,S.scd/S.th.e)*100)+'%');ghostUI();panel();guide()}
const SVG0='<svg width="20" height="16"><path fill="#eaf2f8" d="M1 5h4l5-4v14l-5-4H1z"/><path fill="none" stroke="#eaf2f8" stroke-width="2" d="';
const PI={s:SVG0+'M13 5q2 3 0 6M16 2q4 6 0 12"/></svg>',n:SVG0+'M13 5l6 6M19 5l-6 6"/></svg>',p:'<svg width="16" height="16"><path fill="#eaf2f8" d="M2 1h4v14H2zM10 1h4v14h-4z"/></svg>',r:'<svg width="16" height="16"><path fill="#eaf2f8" d="M3 1h3v2h3v2h3v2h2v2h-2v2H9v2H6v2H3z"/></svg>'};
function setPause(v){if(S&&S.over)v=false;G.pause=v;$('pm').hidden=!v||G.demo;if(v){txt($('ps'),`Velocidad ${G.sp}x`);txt($('pn'),AU.on?'Silenciar':'Activar sonido');$('pg').hidden=G.guide}$('bp').innerHTML=v?PI.r:PI.p;$('bp').setAttribute('aria-pressed',v);$('bp').setAttribute('aria-label',v?'Reanudar':'Pausa')}
$('bp').onclick=()=>{sfx('ui');setPause(!G.pause)};$('bs').onclick=()=>{G.sp=G.sp===1?2:G.sp===2?3:1;txt($('bs'),G.sp+'x');sfx('ui')};
$('pr').onclick=()=>{sfx('ui');setPause(false)};$('ps').onclick=()=>{$('bs').onclick();txt($('ps'),`Velocidad ${G.sp}x`)};$('pn').onclick=()=>{$('bm').onclick();txt($('pn'),AU.on?'Silenciar':'Activar sonido')};$('pg').onclick=()=>{G.guide=true;setPause(false);guide()};
const setSnd=v=>{mute(v);$('bm').innerHTML=v?PI.s:PI.n;$('bm').setAttribute('aria-label',v?'Silenciar':'Activar sonido');$('bm').setAttribute('aria-pressed',!v);store.set('gc-snd',v?1:0)};$('bm').onclick=()=>{audioOn();setSnd(!AU.on)};

/* Avisos en el borde: apuntan a lo que pasa fuera de la vista y te llevan allí */
const rumbo=(x,y)=>['este','sureste','sur','suroeste','oeste','noroeste','norte','noreste'][Math.round(Math.atan2(y,x)/TAU*8+8)%8];
/* Edificio al que va una oleada con objetivo */
const marked=()=>{const q=S.asq[1];return q.o==='atk'&&q.k&&!S.over?ID.get(q.id):null};
function waveAt(){const q=S.asq[1];if(q.o!=='atk')return null;let b=null,d=1e9,n=0;for(const e of S.e)if(e.s&&e.sq===1&&e.k==='u'){n++;const v=hyp(e.x-q.x,e.y-q.y);if(v<d){d=v;b=e}}return b&&[b.x,b.y,n]}
const AR=new Map();let ob=[],fr=null,arT=0;
function arrows(dt){const L=[];if(!G.demo&&!S.over){const al=S.al&&S.t-S.al.t<6?S.al:null,w=waveAt();
  if(al)L.push(['al',al.x,al.y,'!','Ir a donde te atacan']);if(w&&!(al&&hyp(al.x-w[0],al.y-w[1])<12))L.push(['wv',w[0],w[1],w[2],'Ver el ataque que se acerca']);
  const m=S.met.filter(m=>m.k!=='mini').sort((a,b)=>a.t-b.t)[0];if(m)L.push([m.k==='oro'?'or':'me',m.x,m.y,'','Ver dónde cae el meteorito'])}
 if(!L.length&&!AR.size)return;
 if((arT-=dt)<0||!fr){arT=.2;const o=stage.getBoundingClientRect(),box=e=>{const r=e.getBoundingClientRect();return[r.left-o.left,r.top-o.top,r.right-o.left,r.bottom-o.top]};fr=box($('sa'));ob=['map','guide','body2','hm','sel','mode','tip'].map(k=>$(k)).concat([...$('toasts').children]).filter(e=>e&&e.offsetParent).map(box)}
 const seen=new Set(),M=25,cx=(fr[0]+fr[2])/2,cy=(fr[1]+fr[3])/2,put=[];
 for(const[k,wx,wy,t,lab]of L){const px=vw/2+(wx*T-cam.x)*cam.z,py=vh/2+(wy*T-cam.y)*cam.z,dx=px-cx,dy=py-cy,z=Math.max(Math.abs(dx)/((fr[2]-fr[0])/2-M),Math.abs(dy)/((fr[3]-fr[1])/2-M));
  if(z<1.02)continue;let x,y;const w=(fr[2]-fr[0])/2-M,h=(fr[3]-fr[1])/2-M,an=Math.atan2(dy,dx),hit=()=>ob.some(r=>x>r[0]-M&&x<r[2]+M&&y>r[1]-M&&y<r[3]+M)||put.some(p=>hyp(p[0]-x,p[1]-y)<46);
  for(let i=0;i<126;i++){const q=an+(i%2?1:-1)*(i+1>>1)*.05,c=Math.cos(q),s=Math.sin(q),f=Math.min(w/Math.abs(c||1e-6),h/Math.abs(s||1e-6));x=cx+c*f;y=cy+s*f;if(!hit())break}put.push([x,y]);seen.add(k);
  let e=AR.get(k);if(!e){const b=document.createElement('button');b.className='ar '+k;b.innerHTML='<i><svg viewBox="-22 -22 44 44"><path d="M20 0 9.5-10A13.8 13.8 0 1 0 9.5 10Z"/></svg></i><b></b>';$('arr').append(b);e={b,x,y,i:b.firstChild,t:b.lastChild};b.onclick=()=>{sfx('ui');goTo(e.wx,e.wy)};AR.set(k,e)}
  const v=1-Math.exp(-dt*14);e.x+=(x-e.x)*v;e.y+=(y-e.y)*v;e.wx=wx;e.wy=wy;txt(e.t,t);if(e.b.ariaLabel!==lab)e.b.setAttribute('aria-label',lab);e.b.style.transform=`translate(${e.x.toFixed(1)}px,${e.y.toFixed(1)}px)`;e.i.style.transform=`rotate(${Math.atan2(py-e.y,px-e.x).toFixed(3)}rad)`}
 for(const[k,e]of AR)if(!seen.has(k)){e.b.remove();AR.delete(k)}}

/* Mapa: arrastrar, tocar, pellizcar */
const PT=new Map();let drag=null,pin=null;
cv.onpointerdown=e=>{audioOn();if(G.demo)return;cv.setPointerCapture(e.pointerId);PT.set(e.pointerId,[e.offsetX,e.offsetY]);const w=toWorld(e.offsetX,e.offsetY),gm=G.touch&&G.mode&&G.mode.k==='build';if(!gm)G.hov=w;if(pin)return;if(e.button===2)smart(...w);else{drag={x:e.offsetX,y:e.offsetY,cx:cam.x,cy:cam.y,mv:0,gh:gm&&G.hov&&hyp(G.hov[0]-w[0],G.hov[1]-w[1])<2.2?[...G.hov]:null}}};
cv.onpointermove=e=>{if(!(G.touch&&G.mode&&G.mode.k==='build'))G.hov=toWorld(e.offsetX,e.offsetY);if(!PT.has(e.pointerId))return;PT.set(e.pointerId,[e.offsetX,e.offsetY]);if(pin)return;
 if(drag){const dx=e.offsetX-drag.x,dy=e.offsetY-drag.y;if(hyp(dx,dy)>(G.touch?12:7)&&!drag.mv)drag.mv=1;if(drag.gh&&drag.mv){G.hov=[drag.gh[0]+dx/cam.z/T,drag.gh[1]+dy/cam.z/T];ghostUI();return}if(drag.mv===1){cam.tx=cam.tz=null;cam.x=drag.cx-dx/cam.z;cam.y=drag.cy-dy/cam.z;limit()}}};
cv.onpointerup=cv.onpointercancel=e=>{PT.delete(e.pointerId);if(pin)return;if(drag&&!drag.mv&&e.type==='pointerup'&&G.eat!==e.pointerId&&!twice(e))tap(...toWorld(e.offsetX,e.offsetY),e.pointerType);drag=null};
/* Doble toque en terreno libre: vuelve a la vista normal y deshace la orden que dio el primer toque. Con la vista ya normal no hace nada especial */
let LT=null;
function twice(e){const n=e.timeStamp,X=e.offsetX,Y=e.offsetY,[x,y]=toWorld(X,Y),p=LT;LT=null;
 if(G.mode||S.rel.some(r=>hyp(r.x-x,r.y-y)<1.4)||near(x,y,e=>e.k==='b'&&hyp(e.x-x,e.y-.5-y)<e.r+.7)||S.e.some(e=>e.s&&hyp(e.x-x,e.y-y)<e.r+1.2)||Math.abs(cam.z/Z0()-1)<.06)return false;
 if(p&&p.S===S&&n-p.n<330&&hyp(p.X-X,p.Y-Y)<32){if(S.st.cmd>p.cmd){S.sq[0]=p.sq;S.st.cmd=p.cmd;G.ping=null;G.gi=p.gi}cam.tx=null;if(CALM)setZoom(Z0(),X,Y);else cam.tz=[Z0(),X,Y];hud(true);return true}
 LT={S,n,X,Y,sq:{...S.sq[0]},cmd:S.st.cmd,gi:G.gi};return false}
cv.onpointerleave=()=>{if(!PT.size&&!G.touch)G.hov=null};cv.oncontextmenu=e=>e.preventDefault();
/* Pellizco: cuentan todos los dedos de la pantalla, también los que caen sobre un botón o el minimapa, y nunca amplía la página */
{let c0=null,off=0;const o={passive:false,capture:true},at=t=>{const r=cv.getBoundingClientRect();return[t.clientX-r.left,t.clientY-r.top]},two=e=>{const a=at(e.touches[0]),b=at(e.touches[1]);return[Math.max(20,hyp(a[0]-b[0],a[1]-b[1])),(a[0]+b[0])/2,(a[1]+b[1])/2]},free=()=>!G.demo&&['menu','pm','end'].every(k=>$(k).hidden);
addEventListener('pointerdown',e=>{if(e.isPrimary)c0=[cam.x,cam.y]},true);
const down=e=>{if(e.touches.length<2){pin=null;return}e.preventDefault();off=performance.now();drag=null;if(e.touches.length>2||!free()){pin=null;return}if(c0&&[...e.touches].some(t=>t.target.id==='map')){cam.x=c0[0];cam.y=c0[1]}cam.tx=null;pin={d:two(e)[0],z:cam.z}};
addEventListener('touchstart',down,o);
addEventListener('touchmove',e=>{if(e.touches.length<2)return;e.preventDefault();if(pin&&e.touches.length===2){const[d,x,y]=two(e);setZoom(pin.z*d/pin.d,x,y)}},o);
const up=e=>{if(e.touches.length>1)return down(e);if(!pin)return;off=performance.now();pin=null;const t=e.touches[0];if(t&&t.target===cv){const[x,y]=at(t);drag={x,y,cx:cam.x,cy:cam.y,mv:1,gh:null}}};
addEventListener('touchend',up,o);addEventListener('touchcancel',up,o);
addEventListener('click',e=>{if(off&&performance.now()-off<350){e.preventDefault();e.stopPropagation()}},true);
for(const k of['gesturestart','gesturechange'])addEventListener(k,e=>e.preventDefault(),o)}
stage.addEventListener('wheel',e=>{if(G.demo)return;e.preventDefault();setZoom(cam.z*Math.exp(-e.deltaY*.0014),e.offsetX,e.offsetY)},{passive:false});
function smart(x,y){if(S.over)return;if(G.mode){setMode(null);return}const f=S.e.some(e=>e.s&&hyp(e.x-x,e.y-y)<e.r+1.2);command(f||infl[cellOf(x,y)]<-25?'atk':'def',x,y)}
function tap(x,y){if(S.over){if(G.fin&&!G.fin.done)showEnd();return}const m=G.mode;if(m){if(m.k==='build'&&G.touch){G.hov=[x,y];ghostUI();return}if(m.k==='build'){const e=canPlace(m.ty,x,y);if(e){no(e);return}place(m.ty,x,y);if(!(m.ty==='tor'&&S.res[0]>=BT.tor.cost))setMode(null)}else if(stasis(x,y))setMode(null);hud(true);return}
 const had=G.sel;
 const rl=S.rel.find(r=>hyp(r.x-x,r.y-y)<1.4);if(rl){G.sel=0;panel();send(rl);return}
 const b=near(x,y,e=>e.k==='b'&&hyp(e.x-x,e.y-.5-y)<e.r+.7);if(b&&b.s){if(team().length){G.sel=0;command('atk',b.x,b.y);panel();return}}G.sel=0;if(b){sfx('ui');G.sel=b.id}else if(!had)smart(x,y);panel()}
{const m=$('map');const go=e=>{if(pin)return;const r=m.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;if(e.button===2){smart(x,y);m._o=1;return}if(m._o)return;cam.tx=null;cam.x=x*T;cam.y=y*T;limit()};m.onpointerdown=e=>{m._o=0;m.setPointerCapture(e.pointerId);go(e)};m.onpointermove=e=>{if(e.buttons&1)go(e)};m.oncontextmenu=e=>e.preventDefault()}
const KEY=new Set();
addEventListener('keydown',e=>{if(G.demo||e.ctrlKey||e.metaKey||e.altKey||/INPUT/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(/^arrow|^[wasd]$/.test(k)){KEY.add(k);e.preventDefault();return}if(e.repeat||S.over)return;
 if(k===' '){e.preventDefault();if(document.activeElement)document.activeElement.blur();setPause(!G.pause)}else if(k>='1'&&k<='9'||k==='t'){const c=Object.keys(KEYS).find(c=>KEYS[c].toLowerCase()===k);if(c)card(c),tip()}else if(k==='q')order('auto');else if(k==='e')order('ret');else if(k==='f')aimStasis();else if(k==='m')setSnd(!AU.on);else if(k==='escape'){setMode(null);G.sel=0;panel()}else if(k==='+')setZoom(cam.z*1.25);else if(k==='-')setZoom(cam.z/1.25)});
addEventListener('keyup',e=>KEY.delete(e.key.toLowerCase()));addEventListener('blur',()=>KEY.clear());
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!G.demo&&!S.over)setPause(true);AU.c&&AU.c.suspend();session(false)}else wake()});

/* Dibujos por encima de la interferencia */
/* Dos alcances de la antena: hasta dónde se construye y dónde limpia la señal */
const SEN=()=>(9+S.th.s*2)*.83;
function ring(x,a,b,g,c,al){x.globalAlpha=al;x.strokeStyle=c;x.lineWidth=1;x.setLineDash([4,4]);x.beginPath();x.arc(a,b,g*T,0,TAU);x.stroke();x.setLineDash([]);x.globalAlpha=1}
/* La red al construir: relleno común y solo el borde de fuera */
function net(x,X,Y){const B=S.e.filter(redR);x.save();x.beginPath();for(const b of B){const r=redR(b)*T;x.moveTo(X(b.x)+r,Y(b.y));x.arc(X(b.x),Y(b.y),r,0,TAU)}x.fillStyle='rgba(79,240,242,.07)';x.fill();
 x.beginPath();for(const b of B){const r=redR(b),n=r*6|0;for(let i=0;i<n;i++){const a=i/n*TAU,c=(i+1)/n*TAU,p=b.x+Math.cos(a+.5/n*TAU)*r,q=b.y+Math.sin(a+.5/n*TAU)*r;if(B.some(o=>o!==b&&hyp(o.x-p,o.y-q)<redR(o)-.01))continue;x.moveTo(X(b.x+Math.cos(a)*r),Y(b.y+Math.sin(a)*r));x.arc(X(b.x),Y(b.y),r*T,a,c)}}x.strokeStyle='rgba(125,246,255,.55)';x.lineWidth=1.5;x.stroke();x.restore()}
const UIx={fakes:G.fakes,over(x,X,Y){if(G.demo)return;const m=G.mode,h=G.hov;plan(x,X,Y);
 {const e=marked();if(e){const a=X(e.x),b=Y(e.y)-4,r=e.r*T+13+(CALM?0:Math.sin(now*5)*2.5),g=CALM?0:now*.8;x.strokeStyle='#f0a4ff';x.lineWidth=2.4;for(let i=0;i<4;i++){const q=g+i*TAU/4;x.beginPath();x.arc(a,b,r,q-.5,q+.5);x.stroke();ln(x,[a+Math.cos(q)*(r-5),b+Math.sin(q)*(r-5),a+Math.cos(q)*(r+5),b+Math.sin(q)*(r+5)],'#f0a4ff',2.4)}}}
 for(const i of[0]){const o=S.sq[0];const at=o.o==='atk'||(o.o==='auto'&&o.go&&!o.em);if(o.o==='ret'||(o.o==='auto'&&!o.go&&!o.em)||!team().length)continue;const a=X(o.x),b=Y(o.y),w=Math.sin(now*3+i)*1.2;el(x,a,b,4,2.4,'rgba(0,0,0,.4)');ln(x,[a,b,a,b-20],'#eaf3fb',1.4);x.beginPath();x.moveTo(a+.6,b-20);x.quadraticCurveTo(a+6,b-22+w,a+14,b-19);x.lineTo(a+14,b-11);x.quadraticCurveTo(a+6,b-14+w,a+.6,b-11);x.closePath();pt(x,SQC[i],'rgba(0,0,0,.45)',.6);if(at){ln(x,[a+5,b-18.4,a+9.6,b-13],'#10151f',1.1);ln(x,[a+9.6,b-18.4,a+5,b-13],'#10151f',1.1)}else el(x,a+7.4,b-15.8,2.1,2.1,null,'#10151f',1.1)}
 for(const u of team()){const r=u.rv&&S.rel.find(r=>r.id===u.rv);if(!r)continue;const a=X(u.x),b=Y(u.y),c=X(r.x),d=Y(r.y),l=hyp(c-a,d-b),k=REL[r.ty].r?'#ffd36b':'#9ff8f2',i=ICO[u.ty],w=17,h=w*i.height/i.width,v=d-34+(CALM?0:Math.sin(now*3+r.id)*1.4);
  if(l>34){const f=(l-18)/l;x.globalAlpha=.8;x.setLineDash([5,5]);x.lineDashOffset=CALM?0:-now*14;ln(x,[a,b,a+(c-a)*f,b+(d-b)*f],k,1.5);x.setLineDash([]);x.globalAlpha=1}
  poly(x,[c-4,v+9,c+4,v+9,c,v+15],k);el(x,c,v,12,12,'#101825',k,1.4);x.drawImage(i,c-w/2,v-h/2,w,h)}
 if(G.ping){G.ping.t-=.02;const p=G.ping;if(p.t<=0)G.ping=null;else{x.globalAlpha=p.t;x.strokeStyle=p.o==='atk'?'#ff6d5c':'#9ff8f2';x.lineWidth=2;x.beginPath();x.ellipse(X(p.x),Y(p.y),30*p.t,22*p.t,0,0,TAU);x.stroke();x.globalAlpha=1}}
 const b=ID.get(G.sel);if(b){x.strokeStyle=b.s?'#9bf24f':'#9ff8f2';x.lineWidth=1;x.beginPath();x.ellipse(X(b.x),Y(b.y)+2,b.r*T+7,b.r*T*.75+5,0,0,TAU);x.stroke();const g=BT[b.ty].rng||(b.ty==='ant'?SEN():0);if(g&&!b.s)ring(x,X(b.x),Y(b.y),g,'#9ff8f2',.4);if(b.ty==='ant'&&!b.s)ring(x,X(b.x),Y(b.y),S.th.r,'#9ff8f2',.8)}
 if(m&&m.k==='build')net(x,X,Y);if(m&&h){if(m.k==='build'){const D_=BT[m.ty],n=key({ty:m.ty,lv:1}),e=canPlace(m.ty,h[0],h[1]),a=X(h[0]),b=Y(h[1]);x.globalAlpha=.7;put(n,a,b);if(m.ty==='dat')put('orb',a,b-29);if(m.ty==='tor')putR('tit_t',a,b-5,-.5);x.globalAlpha=1;x.strokeStyle=e?'#ff6d5c':'#9ff8f2';x.lineWidth=2;x.beginPath();x.ellipse(a,b+2,D_.r*T+4,D_.r*T*.8+3,0,0,TAU);x.stroke();const g=D_.rng||(m.ty==='ant'?SEN():0),q=e?'#ff6d5c':'#9ff8f2';if(g)ring(x,a,b,g,q,.45);if(m.ty==='ant')ring(x,a,b,S.th.r,q,.8)}
  else if(m.k==='stasis'){x.strokeStyle='#fff';x.lineWidth=1;x.setLineDash([4,3]);x.beginPath();x.arc(X(h[0]),Y(h[1]),5*T,0,TAU);x.stroke();x.setLineDash([])}}}};
function fakes(dt){for(const f of G.fakes){f.t-=dt;f.x+=Math.cos(f.a)*1.4*dt;f.y+=Math.sin(f.a)*1.4*dt}G.fakes=UIx.fakes=G.fakes.filter(f=>f.t>0&&itS[cellOf(f.x,f.y)]>.3);if(G.fakes.length<9&&Math.random()<dt*5){const x=cam.x/T+(Math.random()-.5)*vw/cam.z/T,y=cam.y/T+(Math.random()-.5)*vh/cam.z/T;if(x>0&&y>0&&x<W&&y<H&&!blocked(x,y)&&itS[cellOf(x,y)]>.45){const m=2+Math.random()*3;G.fakes.push({x,y,a:Math.random()*TAU,t:m,m,ty:['ras','ace','ace','beh'][Math.random()*4|0]})}}}

/* Partida */
function begin(d){store.set('gc-diff',d);newGame(d);paintTerrain();enter();cam.x=MAP.A.x*T;cam.y=MAP.A.y*T;edge();G.gi=0;G.guide=true;toast('Aterrizaje enemigo confirmado al otro lado del mapa','alien',MAP.B.x,MAP.B.y,9000);save()}
const edge=()=>{const a=vw/2/cam.z;if(vw>799&&a*2<WW)cam.x=clamp(cam.x,a,WW-a)};
function enter(){G.demo=false;G.sel=0;G.mode=null;G.gain=[];parts=[];itS.set(itf);app.classList.remove('title','ended','aiming','hassel');G.fin=null;G.at=null;$('fb').hidden=true;$('menu').hidden=true;$('end').hidden=true;$('pm').hidden=true;$('mode').hidden=true;$('toasts').innerHTML='';size();setZoom(Z0());limit();setPause(false);armyUI();G.shut=PH.matches;relayout();pads();hud(true)}
const saved=()=>JSON.stringify({j:pack(),f:enc(infl),gi:G.gi,g:G.guide});
function save(){if(!G.demo&&!S.over)store.set('gc-save2',saved())}
function resume(o){const h={j:o.j,f:o.f},p=JSON.parse(o.j);MAP=genMap(p.seed);if(p.v!==2)throw 0;flows.clear();unpack(h);spread(.001);paintTerrain();enter();G.gi=o.gi||0;G.guide=o.g!==false;const b=home(0,MAP.A.x,MAP.A.y);if(b){cam.x=b.x*T;cam.y=b.y*T;edge()}limit();hud(true)}
function finish(k){store.del('gc-save2');const s=S.st,D=DIFF[S.diff],w=k==='victoria',base=w?6000:0,hv=s.hives*600,tm=w?Math.max(0,3000-Math.round(s.played*2)):0,il=S.ia*300,kl=s.kills*10,rl=(s.op||0)*100,tot=Math.max(0,Math.round((base+hv+tm+kl+rl+il)*D.pts)),best=+(store.get('gc-best')||0);if(tot>best)store.set('gc-best',tot);
 txt($('eh'),w?'Planeta recuperado':k==='control'?'Tus máquinas ya no te obedecen':'Base destruida');txt($('ep'),w?'No queda ninguna colmena. La mancha se retira y el cronio vuelve a ser tuyo.':k==='control'?'La mente colmena despertó y tomó el control de tu ejército. La próxima vez, destrúyela a tiempo o congélala con una EMP.':'Has perdido tu última base. Prueba a poner torretas antes y a fundar una segunda base pronto.');
 $('el').innerHTML=[['Tiempo de juego',mmss(s.played),tm],['Colmenas destruidas',s.hives,hv],['Enemigos abatidos',s.kills,kl],['Meteoritos abiertos',s.op||0,rl],['Nivel de IA',S.ia?IA[S.ia].n:'sin IA',il],...(w?[['Victoria','',base]]:[]),[`Dificultad ${D.n.toLowerCase()}`,'','×'+String(D.pts).replace('.',',')]].map(([a,b,c])=>`<dt>${a}${b!==''?`: ${b}`:''}</dt><dd>${typeof c==='number'?(c>0?'+':'')+c:c}</dd>`).join('')+`<dt class="tot">Puntuación</dt><dd class="tot">${tot}</dd><dt id="er"></dt><dd>${Math.max(best,tot)}</dd>`;
 txt($('ft'),$('eh').textContent);txt($('fs'),`${tot} puntos`);$('er').textContent=tot>best?'¡Nueva marca!':'Tu mejor marca';
 S.shots=[];G.sel=0;setMode(null);tip();app.classList.add('ended');const o=S.e.find(e=>e.ty==='obe'),a=k==='control'&&o?[o.x,o.y]:G.at||[cam.x/T,cam.y/T];G.fin={k,t:0,x:a[0],y:a[1],n:0};goTo(a[0],a[1])}
/* Desenlace: el planeta se limpia o la mancha lo cubre entero, y luego llega el resumen */
function finale(dt){const f=G.fin;f.t+=dt;const w=f.k==='victoria',src=w?null:[[f.x,f.y],...S.e.filter(e=>e.ty==='colm').map(e=>[e.x,e.y])];itf.fill(0);let h=0,a=0,n=0;
 for(let i=0;i<N;i++){if(w){const d=hyp(i%W-f.x,(i/W|0)-f.y);if(infl[i]<0&&d<f.t*22)infl[i]=Math.min(0,infl[i]*(1-dt*2.4)+dt*4)}else{const x=i%W,y=i/W|0;for(const s of src)if(hyp(x-s[0],y-s[1])<f.t*9){infl[i]=Math.max(-100,infl[i]-dt*170);break}}if(!MAP.blk[i]){n++;infl[i]>25?h++:infl[i]<-25&&a++}}S.dom=[h/n*100,a/n*100];
 f.n-=dt;if(f.n<=0){f.n=.13;const e=near(f.x,f.y,e=>e.s===(w?1:0)&&(w||e.k==='b'||f.k==='derrota'));if(e&&(w||f.k==='derrota')){S.e=S.e.filter(o=>o!==e);ID.delete(e.id);VFX.boom(e.x,e.y,e);sfx('boom',e.x,e.y,e)}else if(f.k==='control')for(const u of S.e)if(!u.s&&u.k==='u'&&Math.random()<.25)puff(u.x,u.y,3,PURP,{v:26,up:16,t:.8,l:1})}
 if(f.k==='control'&&(f.p=(f.p||0)-dt)<=0){f.p=.55;rings.push({x:f.x,y:f.y,m:220,t:0,c:'#e06bff'})}
 if(f.t>(CALM?1:4)&&!f.done){f.done=1;showEnd()}if(f.t>7)G.fin=null}
function showEnd(){if(G.fin)G.fin.done=1;$('fb').hidden=true;$('end').hidden=false;$('end').classList.add('in')}
/* Vuelta al inicio desde cualquier punto; si la partida sigue viva, queda guardada */
function toMenu(){sfx('ui');save();for(const k of['end','pm','fb','mode','sel'])$(k).hidden=true;$('toasts').innerHTML='';G.fin=null;G.demo=true;G.pause=false;G.sel=0;G.mode=null;app.classList.remove('ended','aiming','hassel');app.classList.add('title');$('menu').hidden=false;title();setTimeout(()=>{size();setZoom(PH.matches?1.6:2.4);demo()},30)}
if(PH.matches&&window.top===window&&!navigator.standalone&&!matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches)$('inst').hidden=false;
function title(){$('ct').hidden=!store.get('gc-save2');const b=+(store.get('gc-best')||0);$('bm2').hidden=!b;txt($('bm2'),`Tu mejor marca: ${b} puntos`)}
$('em').onclick=$('pq').onclick=$('fm').onclick=toMenu;$('fa').onclick=()=>begin(G.diff);$('fr').onclick=showEnd;
$('ea').onclick=()=>{$('end').hidden=true;begin(G.diff)};$('ev').onclick=()=>{$('end').hidden=true;$('fb').hidden=false};
$('go').onclick=()=>{audioOn();begin(G.diff)};$('ct').onclick=()=>{audioOn();try{resume(JSON.parse(store.get('gc-save2')))}catch(e){begin(G.diff)}};
function diffs(){$('df').innerHTML=Object.entries(DIFF).map(([k,d])=>`<button id="d-${k}" aria-pressed="${G.diff===k}">${d.n}</button>`).join('');for(const k in DIFF)$('d-'+k).onclick=()=>{G.diff=k;audioOn();sfx('ui');diffs()}}

/* Bucle */
let lt0=0,lt=0,hudT=0,pil=0,svT=0,amb=0;
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.06,(t-lt)/1000||0);lt=t;if(!S)return;
 if(!G.pause&&!S.over){G.acc+=dt*(G.demo?1:G.sp);let n=0;while(G.acc>=DT&&n++<7){step();G.acc-=DT;if(S.over)break}if(n>=7)G.acc=0}
 if(G.demo){pil+=dt;if(pil>1){pil=0;pilot();if(S.over||S.t>900)demo()}const[a,b]=demoCam();cam.x+=(a-cam.x)*dt*.4;cam.y+=(b-cam.y)*dt*.4}
 else{const v=420/cam.z*dt*1.4;let a=0,b=0;if(KEY.has('a')||KEY.has('arrowleft'))a--;if(KEY.has('d')||KEY.has('arrowright'))a++;if(KEY.has('w')||KEY.has('arrowup'))b--;if(KEY.has('s')||KEY.has('arrowdown'))b++;if(a||b){cam.tx=null;cam.x+=a*v;cam.y+=b*v;limit()}}
 if(G.fin&&!G.demo)finale(dt);fakes(dt);draw(G.pause?0.0001:dt,UIx,dt);arrows(dt);
 hudT+=dt;if(hudT>.2){hudT=0;if(!G.demo){hud();mini($('map'),waveAt());const o=S.e.find(e=>e.ty==='obe');AU.bt=S.bt;warTick();const x=.14+S.dom[1]*.011+(o?.12+o.ch*.35:0)+S.bt*.5+AU.war*.28;AU.ten+=(x-AU.ten)*(x>AU.ten?.12:.03)}else{AU.ten=.2;AU.war=AU.duck=0;AU.wOn=false}ambience()}
 amb+=dt;if(amb>.05){amb=0;if(!G.pause)music();else if(AU.c)AU.next=AU.c.currentTime+.05}
 if(!document.hidden&&frames>90){slow+=((t-lt0>26?1:-.6)-slow*.01);lt0=t;if(slow>45&&QS>.55){QS*=.8;slow=0;size()}if(slow<-20)slow=-20}else lt0=t;
 svT+=dt;if(svT>15){svT=0;save()}}
let demoArt=0;
function demo(){G.quiet=true;let sd=22+demoArt++*50;while(genMap(sd).A.x<50)sd++;newGame('normal',sd);for(let i=0;i<30*(vw>760?290:230)&&!S.over;i++){step();if(i%30===0)pilot()}G.quiet=false;paintTerrain();itS.set(itf);parts=[];rings=[];floats=[];[cam.x,cam.y]=demoCam()}
function demoCam(){const A=MAP.A,l=S.al&&S.t-S.al.t<9&&hyp(S.al.x-A.x,S.al.y-A.y)<14?S.al:A,w=vw>760;return[((A.x*2+l.x)/3+Math.sin(S.t*.07)*1.2-(w?vw/cam.z/T*.19:0))*T,((A.y*2+l.y)/3+Math.cos(S.t*.05)+(w?0:vh/cam.z/T*.24))*T]}
function boot(data){initArt();icons();G.diff=DIFF[store.get('gc-diff')]?store.get('gc-diff'):'normal';diffs();setPause(false);size();setZoom(PH.matches?1.6:2.4);setSnd(store.get('gc-snd')!=='0');
 let ok=0;if(data&&data.j)try{resume(data);ok=1}catch(e){}if(!ok){demo();title()}
 new ResizeObserver(()=>{size();setZoom(cam.z)}).observe(stage);{const ro=new ResizeObserver(pads);ro.observe($('dock'));ro.observe($('body2'));ro.observe($('top'))}PH.addEventListener('change',relayout);LS.addEventListener('change',()=>{relayout();pads();limit()});requestAnimationFrame(frame)}
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>!G.demo&&S&&!S.over?JSON.parse(saved()):{});
if(hot&&hot.ready)hot.ready(boot);else boot(hot&&hot.data);
