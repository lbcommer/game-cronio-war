/* ---------- Audio: todo se sintetiza en el navegador ---------- */
const AU={c:null,on:true,ten:.1,bt:0,last:{},step:0,next:0,rev:0,war:0,duck:0,wOn:false,wd:false,wm:0,wk:0,wT:0,ld:0,lt:0};
const MUV=.9;
const mf=m=>440*2**((m-69)/12),CHR=[[57,64,69,72,76,83],[53,60,69,72,76,79],[50,57,65,69,72,76],[52,59,64,69,71,74]],MEL=[[76,0,0,79,0,76,74,0],[72,0,0,76,0,0,79,0],[77,0,76,0,72,0,69,0],[71,0,0,74,0,76,0,71]];
function impulse(c,s,d){const b=c.createBuffer(2,c.sampleRate*s,c.sampleRate);for(let k=0;k<2;k++){const a=b.getChannelData(k);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**d}return b}
/* iPhone: el interruptor de silencio calla Web Audio salvo que la página se declare como reproducción.
   Se pide con audioSession y, donde no exista, con un <audio> mudo en bucle. Reanudar exige un toque terminado. */
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function session(on){try{if(navigator.audioSession)navigator.audioSession.type=on?'playback':'auto'}catch(e){}if(!IOS)return;try{if(!on){AU.el&&AU.el.pause();return}if(!AU.el){const n=4000,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,s)=>{for(let i=0;i<s.length;i++)b[o+i]=s.charCodeAt(i)};w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);b.fill(128,44);let s='';for(const q of b)s+=String.fromCharCode(q);const a=AU.el=new Audio('data:audio/wav;base64,'+btoa(s));a.loop=true;a.setAttribute('playsinline','')}if(AU.el.paused)AU.el.play().catch(()=>{})}catch(e){}}
function wake(){if(!AU.on)return;audioOn();session(true)}
for(const k of['touchend','pointerup','click','keydown'])addEventListener(k,wake,{capture:true,passive:true});
function audioOn(){if(AU.c){if(AU.c.state!=='running')AU.c.resume().catch(()=>{});return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{const c=AU.c=new C();AU.m=c.createGain();AU.m.gain.value=AU.on?.95:0;const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=4;k.attack.value=.004;k.release.value=.18;const sh=c.createWaveShaper(),cu=new Float32Array(1025);for(let i=0;i<1025;i++){const v=i/512-1;cu[i]=Math.tanh(v*1.9)/Math.tanh(1.9)}sh.curve=cu;AU.m.connect(sh);sh.connect(k);k.connect(c.destination);
 AU.mu=c.createGain();AU.mu.gain.value=MUV;AU.mu.connect(AU.m);AU.fx=c.createGain();AU.fx.gain.value=.9;AU.fx.connect(AU.m);
 AU.rv=c.createConvolver();AU.rv.buffer=impulse(c,2.6,2.6);const g=c.createGain();g.gain.value=.55;AU.rv.connect(g);g.connect(AU.m);
 AU.nz=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const a=AU.nz.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
 const h=c.createBufferSource();h.buffer=AU.nz;h.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=2600;f.Q.value=.6;AU.st=c.createGain();AU.st.gain.value=0;h.connect(f);f.connect(AU.st);AU.st.connect(AU.fx);h.start();
 const o=c.createOscillator();o.type='sawtooth';o.frequency.value=58;AU.hm=c.createGain();AU.hm.gain.value=0;const f2=c.createBiquadFilter();f2.type='lowpass';f2.frequency.value=260;o.connect(f2);f2.connect(AU.hm);AU.hm.connect(AU.fx);o.start();AU.next=c.currentTime+.1}catch(e){AU.c=null}}
function tone(c,out,t,o){const g=c.createGain(),s=c.createOscillator(),f=c.createBiquadFilter();s.type=o.w||'sine';s.frequency.setValueAtTime(o.f,t);if(o.e)s.frequency.exponentialRampToValueAtTime(Math.max(20,o.e),t+(o.et||o.d));if(o.dt)s.detune.value=o.dt;f.type=o.ft||'lowpass';f.frequency.setValueAtTime(o.c||9000,t);if(o.ce)f.frequency.exponentialRampToValueAtTime(o.ce,t+o.d);f.Q.value=o.q||.7;
 g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(o.g,t+(o.a||.004));g.gain.exponentialRampToValueAtTime(.0001,t+o.d);s.connect(f);f.connect(g);for(const k of out)g.connect(k);
 if(o.fm){const m=c.createOscillator(),q=c.createGain();m.frequency.value=o.fm[0];q.gain.value=o.fm[1];m.connect(q);q.connect(s.frequency);m.start(t);m.stop(t+o.d+.05)}s.start(t);s.stop(t+o.d+.05)}
function nois(c,out,t,o){const s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();s.buffer=AU.nz;f.type=o.ft||'lowpass';f.frequency.setValueAtTime(o.c,t);if(o.ce)f.frequency.exponentialRampToValueAtTime(o.ce,t+o.d);f.Q.value=o.q||.8;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(o.g,t+(o.a||.003));g.gain.exponentialRampToValueAtTime(.0001,t+o.d);s.connect(f);f.connect(g);for(const k of out)g.connect(k);s.start(t,Math.random());s.stop(t+o.d+.05)}
/* Un paso de semicorchea; la tensión añade capas. Registro medio para que se oiga en un altavoz de móvil */
function beat(c,o,rv,t,n,x,b,w=0,dk=0){const ml=1-.85*dk,pd=1-.5*dk,bar=n>>4,s=n&15,q=(bar>>1)&3,ch=CHR[q],sec=(bar>>3)&3;
 if(s===0&&!(bar&1))for(const[i,m]of ch.slice(1,5).entries()){tone(c,[o,rv],t,{w:'sawtooth',f:mf(m),d:5.6,a:.9,g:.05*pd,c:900+x*1500,ce:650,dt:-8});tone(c,[o,rv],t,{w:'sawtooth',f:mf(m),d:5.6,a:.9,g:.05*pd,c:900+x*1500,ce:650,dt:8});if(i>1)tone(c,[o],t,{f:mf(m+12),d:5.2,a:1.2,g:.035*pd})}
 const ar=[0,3,5,2,4,1,5,3];if(ml>.25&&s%2===0&&(x>.3||s%4===0||h1(n,7,1)<.6)){const m=ch[ar[(n>>1)&7]]+12;tone(c,[o,rv],t,{w:'triangle',f:mf(m),d:.55,g:.12*ml,c:5200,ce:1400});tone(c,[o],t,{f:mf(m+12),d:.22,g:.035*ml})}
 if(ml>.4&&sec!==0&&s%2===0){const m=MEL[q][((bar&1)<<2|s>>2)&7];if(m&&s%4===0){tone(c,[o,rv],t,{w:'triangle',f:mf(m),d:1.1,a:.02,g:.13,c:3600,fm:[5,2.4]});tone(c,[o,rv],t,{w:'sawtooth',f:mf(m),d:.9,a:.03,g:.03,c:2200})}}
 if(s%8===0||(x>.26&&s%4===0)||(x>.5&&s%2===0)){const m=ch[0]-12+(s===12?7:0);tone(c,[o],t,{w:'sawtooth',f:mf(m),d:.3,g:.17+.08*x,c:900+x*1500,ce:260,q:3});tone(c,[o],t,{w:'square',f:mf(m+12),d:.16,g:.035,c:1500})}
 if(w>0)drums(c,o,rv,t,n,w);
 if(!w&&((x>.3&&s%8===0)||(x>.48&&s%4===0))){tone(c,[o],t,{f:190,e:52,et:.09,d:.24,g:.5});nois(c,[o],t,{ft:'bandpass',c:2400,d:.02,g:.16})}
 if(!w&&x>.42&&(s===4||s===12)){nois(c,[o,rv],t,{ft:'bandpass',c:1900,d:.17,g:.26});tone(c,[o],t,{w:'triangle',f:230,e:160,d:.1,g:.14})}
 if(x>.34&&s%2)nois(c,[o],t,{ft:'highpass',c:7000,d:.045,g:.05+.04*b});if(s===14&&x>.34)nois(c,[o],t,{ft:'highpass',c:6000,d:.13,g:.045});
 if(x>.7&&s===0)tone(c,[o,rv],t,{w:'sawtooth',f:mf(ch[0]+13),d:1.8,a:.2,g:.06,c:1700,fm:[6,9]})}
/* Tambores de guerra: espaciados cuando el ataque está lejos, un galope cuando llega */
function taiko(c,o,rv,t,g,k){const f=k===2?205:k?132:88;tone(c,[o,rv],t,{f:f*1.9,e:f*.62,et:.11,d:k===2?.2:k?.26:.4,g:.56*g});tone(c,[o],t,{w:'triangle',f:f*3.1,e:f*1.5,et:.06,d:.2,g:.3*g,c:2600,ce:500});nois(c,[o,rv],t,{ft:'bandpass',c:k===2?1500:850,ce:260,d:.09,g:.42*g,q:.9})}
const WAR=[['X.......x.......','................'],['X.....x.X...x...','..............o.'],['X..x..x.X..x..x.','....o.....o...oo'],['X..xX..xX..xX.xx','..o...o...o..o.o']];
function drums(c,o,rv,t,n,w){const s=n&15,L=Math.min(3,w*4|0),p=WAR[L],v=(.6-.12*w)*(1-.4*Math.min(1,AU.ld/2.5)),h=p[0][s],i=p[1][s];
 if(h==='X')taiko(c,o,rv,t,v,0);else if(h==='x')taiko(c,o,rv,t,v*.62,1);if(i==='o')taiko(c,o,rv,t,v*.5,2);
 if(L>1&&s%4===2)nois(c,[o],t,{ft:'highpass',c:5200,d:.04,g:.07*v});
 if(s===0&&!(n>>4&1)&&L>0)tone(c,[o,rv],t,{w:'sawtooth',f:55,e:52,d:2.6,a:.25,g:.09*v,c:480,ce:200,fm:[5.5,3]})}
/* Berrido: gruñido que sube a chillido y se quiebra. z 0..1 según el tamaño del ataque */
function roar(c,O,t,z,g=1){const D=1.7+z*.8,b=1.12-z*.34,o=c.createGain(),ws=c.createWaveShaper(),cu=new Float32Array(513);for(let i=0;i<513;i++)cu[i]=Math.tanh((i/256-1)*5);ws.curve=cu;
 const E=(p,q)=>{p.setValueAtTime(q[0][1],t);for(const[k,v]of q.slice(1))p.exponentialRampToValueAtTime(v,t+k*D)};
 const am=c.createGain(),lf=c.createOscillator(),lg=c.createGain();lf.type='sawtooth';E(lf.frequency,[[0,26],[.35,44],[.62,31],[1,13]]);lg.gain.value=.42;am.gain.value=.6;lf.connect(lg);lg.connect(am.gain);
 const P=[[0,74*b],[.16,96*b],[.38,360*b],[.52,560*b],[.66,500*b],[.72,310*b],[.8,390*b],[1,88*b]],S=[lf];
 for(const[w,k,dt,v]of[['sawtooth',1,-14,.5],['sawtooth',1.006,17,.5],['square',.5,0,.34],['sawtooth',1.498,9,.2]]){const s=c.createOscillator(),q=c.createGain();s.type=w;s.detune.value=dt;E(s.frequency,P.map(([a,f])=>[a,f*k]));q.gain.value=v;s.connect(q);q.connect(am);S.push(s)}
 const n=c.createBufferSource(),nf=c.createBiquadFilter(),ng=c.createGain();n.buffer=AU.nz;n.loop=true;nf.type='bandpass';nf.Q.value=1.6;E(nf.frequency,[[0,320],[.4,1700],[.6,2600],[1,420]]);ng.gain.value=.55;n.connect(nf);nf.connect(ng);ng.connect(am);S.push(n);
 am.connect(ws);for(const[q,f,v]of[[4,[[0,330],[.4,880],[.6,1050],[1,360]],.8],[5,[[0,820],[.4,1900],[.62,2700],[1,900]],.55],[.7,[[0,240],[.5,420],[1,200]],.5]]){const y=c.createBiquadFilter(),x=c.createGain();y.type=q<1?'lowpass':'bandpass';y.Q.value=q;E(y.frequency,f);x.gain.value=v;ws.connect(y);y.connect(x);x.connect(o)}
 o.gain.setValueAtTime(.0001,t);o.gain.exponentialRampToValueAtTime(.2*g,t+.1*D);o.gain.exponentialRampToValueAtTime(.55*g,t+.45*D);o.gain.exponentialRampToValueAtTime(.34*g,t+.78*D);o.gain.exponentialRampToValueAtTime(.0001,t+D+.15);for(const k of O)o.connect(k);for(const s of S){s.start(t);s.stop(t+D+.2)}}
/* Quién dispara decide el sonido */
const gun=e=>{const h=(BT[e.ty]||UT[e.ty]).sh;return h!=='laser'?h:e.ty==='lin'?'laser':e.ty==='tor'?'laserT':'laserB'},GUN={laser:1,laserT:1,laserB:1,plasma:1,obus:1,acido:1,pulso:1,espora:1};
/* Cerca del ataque: AU.war 0 = nada, 1 = encima. En combate la melodía se aparta */
function warTick(){const w=waveAt(),c=AU.c,o=S.asq[1],k=S.ai.wn;let v=0;if(k>AU.wk){AU.wd=false;AU.wm=0}AU.wk=k;
 if(w&&!S.over&&!AU.wd){v=.05+.95*clamp(1-(hyp(w[0]-o.x,w[1]-o.y)-7)/42,0,1);AU.wm=Math.max(AU.wm,v);if(AU.wm>.6&&v<.25){AU.wd=true;v=0}}
 if(v)AU.wOn=true;else if(AU.wOn){AU.wOn=false;if(!S.over)sfx('warEnd')}
 AU.war=v&&c&&c.currentTime<AU.wT?0:v;const d=S.over?0:v?Math.max(.55,v):S.bt>.35?.8:0;AU.duck+=(d-AU.duck)*(d>AU.duck?.35:.05)}
function music(){const c=AU.c;if(!c||c.state!=='running'||AU.rev>c.currentTime)return;const x=clamp(AU.ten,0,1),d=60/(84+x*34)/4;if(AU.next<c.currentTime-.3)AU.next=c.currentTime+.05;while(AU.next<c.currentTime+.18){beat(c,AU.mu,AU.rv,AU.next,AU.step++,x,AU.bt,AU.war,AU.duck);AU.next+=d}}
const GAP={laser:.05,laserT:.06,laserB:.08,plasma:.07,acido:.07,pulso:.08,obus:.12,espora:.12,mine:.09,coin:.12,hit:.08,boom:.07};
function sfx(k,x,y,e){const c=AU.c;if(!c||!AU.on||c.state!=='running')return;const t=c.currentTime,g=GAP[k];if(g&&t-(AU.last[k]||0)<g)return;AU.last[k]=t;
 let v=1,p=0;if(x||y){const dx=x*T-cam.x,dy=y*T-cam.y,r=Math.max(vw,vh)/cam.z*.6,d=hyp(dx,dy)/r;v=clamp(1.25-d,0,1);p=clamp(dx/r,-1,1)*.7;if(k==='boom'&&e&&e.k==='b')v=Math.max(v,.35);if(GUN[k]){v=Math.max(v,.1);AU.ld*=Math.exp(-(t-AU.lt)*6);AU.lt=t;if(AU.ld>.5+v*3.2)return;AU.ld++}if(k==='wave'){const w=waveAt()||[x,y];p=clamp((w[0]*T-cam.x)/r,-1,1)*.75;v=1}if(v<.03)return}
 const out=c.createGain();out.gain.value=v;if(c.createStereoPanner){const q=c.createStereoPanner();q.pan.value=p;out.connect(q);q.connect(AU.fx)}else out.connect(AU.fx);const far=GUN[k]&&v<.6?.35+v:1;const rs=c.createGain();rs.gain.value=v*.5;rs.connect(AU.rv);const O=[out],R=[out,rs],j=.92+Math.random()*.16,N=o=>nois(c,o.r?R:O,t+(o.t||0),o),Z=o=>tone(c,o.r?R:O,t+(o.t||0),o);
 switch(k){
 case'mine':Z({f:2100*j*[1,1.19,1.5][Math.random()*3|0],d:.16,g:.05,r:1});break;
 case'coin':[0,1,2].forEach(i=>Z({t:i*.05,f:mf(84+[0,4,7][i]),d:.22,g:.07,r:1}));break;
 case'laser':Z({w:'sawtooth',f:3100*j,e:430,et:.09,d:.15,g:.272,c:8500*far,ce:1300,q:2});Z({w:'square',f:1550*j,e:215,et:.1,d:.13,g:.136,c:5200*far,ce:700,r:1});N({ft:'highpass',c:5200,d:.018,g:.144*far});break;
 case'laserT':Z({w:'sawtooth',f:1750*j,e:150,et:.17,d:.27,g:.32,c:6200*far,ce:520,q:3,r:1});Z({w:'sawtooth',f:1790*j,e:156,et:.17,d:.25,g:.208,c:5200*far,ce:520});Z({w:'triangle',f:420*j,e:80,et:.12,d:.2,g:.384});N({ft:'bandpass',c:3400,ce:900,d:.05,g:.208*far});break;
 case'laserB':Z({w:'sawtooth',f:1180*j,e:96,et:.24,d:.36,g:.32,c:4800*far,ce:380,q:4,r:1});Z({w:'square',f:592*j,e:60,et:.24,d:.32,g:.192,c:2600*far,ce:300});Z({f:300*j,e:52,et:.16,d:.28,g:.448});break;
 case'plasma':Z({w:'sawtooth',f:980*j,e:88,et:.2,d:.32,g:.336,c:3600*far,ce:260,q:6,r:1});Z({w:'square',f:260*j,e:55,d:.26,g:.16,c:1500,ce:200});Z({f:210,e:58,d:.28,g:.512});N({ft:'bandpass',c:1500,ce:500,d:.08,g:.272*far});break;
 case'obus':Z({f:260*j,e:45,d:.5,g:.45,r:1});N({c:1600,ce:140,d:.4,g:.32,r:1});Z({w:'square',f:900,e:120,d:.09,g:.07});break;
 case'acido':Z({w:'sine',f:520*j,e:1250,d:.11,g:.17,fm:[70,260]});N({ft:'bandpass',c:1700,ce:500,d:.16,g:.24,q:7});break;
 case'pulso':Z({f:190*j,e:480,et:.1,d:.26,g:.28,fm:[33,120]});N({ft:'bandpass',c:420,ce:1300,d:.22,g:.3,q:9});break;
 case'espora':Z({w:'triangle',f:75*j,e:200,d:.5,g:.3,fm:[18,48],r:1});N({ft:'bandpass',c:300,ce:900,d:.42,g:.2,q:6,r:1});break;
 case'hit':if(e.spl)N({c:900,ce:90,d:.35,g:.24,r:1});break;
 case'boom':{const b=e.k==='b'?1:.45;N({c:2400,ce:70,d:.35+b*.8,g:.4*b+.08,r:1});Z({f:240,e:38,d:.3+b*.7,g:.5*b,r:1});if(e.s)Z({w:'sawtooth',f:700*j,e:140,d:.3,g:.08,fm:[42,260],c:2200,r:1});else N({ft:'bandpass',c:3200,ce:1100,d:.18,g:.09,q:9});break}
 case'metWarn':[0,.2,.4].forEach(q=>Z({t:q,w:'triangle',f:988,d:.16,g:.13,r:1}));break;
 case'crack':N({ft:'bandpass',c:1200+e*2600,d:.09,g:.2,q:5});Z({w:'triangle',f:mf(64+e*14|0),d:.3,g:.13,r:1});break;
 case'relic':if(e.k==='nido'){Z({w:'sawtooth',f:330,e:110,d:.8,g:.2,fm:[27,90],c:2200,r:1});N({ft:'bandpass',c:700,ce:2400,d:.6,g:.2,q:6,r:1})}else{(e.r?[0,4,7,11,14,19,23]:[0,4,7,12]).forEach((n,i)=>{Z({t:i*.075,w:'triangle',f:mf(74+n),d:.9,g:.15,r:1});Z({t:i*.075,f:mf(86+n),d:.4,g:.06,r:1})});N({c:3000,ce:200,d:.5,g:.25,r:1})}break;
 case'meteor':N({c:3000,ce:50,d:1.7,g:.6,r:1});Z({f:80,e:20,d:1.5,g:.6,r:1});[0,1,2,3].forEach(i=>Z({t:.3+i*.09,f:mf(88+[0,4,7,11][i]),d:.6,g:.05,r:1}));break;
 case'place':case'done':Z({w:'triangle',f:330,d:.12,g:.14});Z({t:.09,w:'triangle',f:k==='done'?660:440,d:.2,g:.14,r:1});N({ft:'bandpass',c:2400,d:.05,g:.08});break;
 case'lvl':[0,4,7,12].forEach((n,i)=>Z({t:i*.07,w:'triangle',f:mf(67+n),d:.4,g:.13,r:1}));N({t:.2,ft:'highpass',c:4200,d:.5,g:.06,r:1});break;
 case'grow':Z({f:90,e:170,d:.7,g:.18,fm:[14,40],r:1});N({ft:'bandpass',c:260,ce:700,d:.6,g:.12,q:6});break;
 case'train':[0,3,7,12].forEach((n,i)=>Z({t:i*.07,w:'triangle',f:mf(69+n),d:.35,g:.11,r:1}));break;
 case'stasis':Z({f:2400,e:180,d:1.3,g:.2,r:1});Z({f:2412,e:90,d:1.6,g:.16,r:1});N({ft:'highpass',c:3000,d:.9,g:.12,r:1});break;
 case'iaOff':[0,1,2,3].forEach(i=>Z({t:i*.16,w:'sawtooth',f:520-i*110,e:300-i*60,d:.3,g:.14,c:1800,r:1}));break;
 case'iaLow':[0,1].forEach(i=>Z({t:i*.16,w:'sawtooth',f:420-i*110,e:260-i*60,d:.3,g:.12,c:1800,r:1}));break;
 case'iaUp':[0,7].forEach((n,i)=>Z({t:i*.1,f:mf(72+n),d:.7,g:.09,r:1}));break;
 case'learn':[45,51,57].forEach((n,i)=>Z({t:i*.16,w:'sawtooth',f:mf(n),e:mf(n+2),d:.7,g:.1,c:1100,fm:[9,20],r:1}));break;
 case'pulse':Z({w:'sawtooth',f:60,e:240,d:1.2,g:.2,fm:[9,30],c:900,r:1});break;
 case'alarm':[0,.18].forEach(q=>Z({t:q,w:'square',f:740,e:560,d:.15,g:.08,c:2400,r:1}));break;
 case'wave':{const z=clamp(((e||4)-3)/13,0,1);AU.wT=t+2.1+z*.8;roar(c,R,t,z,1.9);const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=1100;f.connect(rs);roar(c,[f],t+1.75+z*.7,1-z*.6,1.5);break}
 case'warEnd':[0,.16,.32].forEach((q,i)=>taiko(c,out,rs,t+q,i<2?.7:1.1,i<2?1:0));N({t:.32,ft:'highpass',c:3800,ce:2200,d:1.5,g:.11,r:1});[45,52,57,64].forEach(n=>Z({t:.32,w:'sawtooth',f:mf(n),d:2,a:.02,g:.055,c:1600,ce:400,r:1}));break;
 case'newHive':[0,1,2,3].forEach(i=>{Z({t:i*.19,f:130+i*42,e:290+i*80,et:.12,d:.2,g:.2,fm:[21,38],r:1});N({t:i*.19,ft:'bandpass',c:380+i*160,ce:1100,d:.17,g:.16,q:8,r:1})});break;
 case'obe':[45,46,52,57,58].forEach((n,i)=>Z({t:i*.22,w:'sawtooth',f:mf(n),e:mf(n+1),d:3.4-i*.2,a:1.1,g:.1,c:500,ce:2400,fm:[3+i*.7,4],r:1}));Z({f:40,e:62,d:3,a:.8,g:.3});break;
 case'ia':[0,4,7,11,16].forEach((n,i)=>Z({t:i*.1,f:mf(72+n),d:1,g:.1,r:1}));break;
 case'ui':Z({w:'triangle',f:880,d:.05,g:.06});break;case'no':Z({w:'square',f:170,d:.13,g:.07,c:900});break;
 case'over':(e==='victoria'?[0,4,7,12,16]:[0,-1,-5,-9,-12]).forEach((n,i)=>Z({t:i*.2,w:'triangle',f:mf(64+n),d:1.4,g:.16,r:1}))}}
function ambience(){const c=AU.c;if(!c)return;const q=cellOf(cam.x/T,cam.y/T),v=itS[q];AU.st.gain.setTargetAtTime(v*v*.05*(.6+Math.random()*.8),c.currentTime,.08);AU.hm.gain.setTargetAtTime(v*.05,c.currentTime,.3)}
function mute(on){AU.on=on;if(AU.c){if(on)wake();else session(false)}if(AU.c)AU.m.gain.setTargetAtTime(on?.95:0,AU.c.currentTime,.03)}
