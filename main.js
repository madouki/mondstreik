import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import story,{NAMES,ITEMS,INTRO,EPILOG,IDLE,QUIPS} from './story.js';
import {ORDEN,CHECK,COMBOS,MEM,POKE,POKEK,QUIPSK,IDLEK} from './extras.js';
import story2,{NAMES2,ITEMS2} from './story2.js';
import story3,{NAMES3,ITEMS3} from './story3.js';
Object.assign(NAMES,NAMES3);Object.assign(ITEMS,ITEMS3);Object.assign(NAMES,NAMES2);Object.assign(ITEMS,ITEMS2);
const $=i=>document.getElementById(i),V3=(x,y,z)=>new THREE.Vector3(x,y,z),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const KEY='mondstreik1',store={get(){try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}},set(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}},cfg(v){try{if(v)localStorage.setItem(KEY+'cfg',JSON.stringify(v));return JSON.parse(localStorage.getItem(KEY+'cfg'))}catch{return null}}};
const TEST=/test/.test(location.search), CFG=Object.assign({v:1,m:.55,s:.7,q:'auto',fps:false},store.cfg());

let ending=0,started=0;
/* ---------- Bild ----------
   Stufen: 3 hoch (Leuchten, Kantenglaettung, volle Schatten), 2 mittel, 1 niedrig (einfaches Licht, Fleckschatten), 0 sehr niedrig.
   Automatik: schaetzt den Start nach Grafikchip und senkt bei Rucklern erst die Aufloesung, dann die Stufe. */
const guess=()=>{let n='';try{const g=document.createElement('canvas').getContext('webgl'),e=g.getExtension('WEBGL_debug_renderer_info');n=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'';g.getExtension('WEBGL_lose_context')?.loseContext()}catch{}
 if(/swiftshader|llvmpipe|basic render|software/i.test(n))return 0;if(/HD Graphics|GMA|Mali-[4T]|Adreno \(TM\) [345]\d\d|PowerVR/i.test(n))return 1;if(/Intel|UHD|Iris|Vega|Radeon\(TM\) Graphics|Mali|Adreno/i.test(n)||matchMedia('(pointer:coarse)').matches||(navigator.hardwareConcurrency||8)<=4)return 2;return 3};
let Q=CFG.q=='auto'?(CFG.aq??guess()):+CFG.q,RS=1;
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:Q==2||Q==1,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,260);S.fog=new THREE.FogExp2('#b8627c',.018);
const hemi=new THREE.HemisphereLight('#ffb9a8','#5a3a78',1.5),sun=new THREE.DirectionalLight('#ffc3a0',2.2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:45});
const rim=new THREE.DirectionalLight('#8fe3cb',1.1);S.add(hemi,sun,sun.target,rim,rim.target);
const lamps=[...Array(4)].map(()=>{const l=new THREE.PointLight('#ffa868',0,9,1.7);S.add(l);return l});
const night={v:0};
// Wolken werden selten in eine kleine Textur gerechnet, der Himmel selbst liest sie nur aus
const cloudRT=new THREE.WebGLRenderTarget(512,256,{depthBuffer:false,wrapS:THREE.RepeatWrapping}),cloudU={t:{value:0}},cloudS=new THREE.Scene(),cloudC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
cloudS.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:cloudU,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=0.,b=.5;for(int i=0;i<5;i++){a+=b*ns(p);p=p*2.03+7.;b*=.5;}return a;}
void main(){vec2 a=vec2((u.x-.5)*6.2832,u.y*.8-.05);gl_FragColor=vec4(fb(vec2(a.x*2.2+t*.006,a.y*9.-t*.004)+fb(vec2(a.x*3.,a.y*6.+t*.01))*1.4));}`})));
let cloudAge=1e9;function clouds(){if(++cloudAge<(Q>2?6:Q>1?20:240))return;cloudAge=0;cloudU.t.value=T;const o=R.getRenderTarget();R.setRenderTarget(cloudRT);R.render(cloudS,cloudC);R.setRenderTarget(o)}
const sky=new THREE.Mesh(new THREE.SphereGeometry(200,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{t:{value:0},n:{value:0},b:{value:0},cl:{value:cloudRT.texture}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 d;uniform float t,n,b;uniform sampler2D cl;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
void main(){vec3 D=normalize(d);float y=D.y;vec2 a=vec2(atan(D.x,-D.z),y);
vec3 du=mix(vec3(1.,.40,.10),vec3(.72,.10,.36),smoothstep(-.02,.13,y));du=mix(du,vec3(.17,.06,.50),smoothstep(.07,.30,y));du=mix(du,vec3(.03,.03,.22),smoothstep(.26,.72,y));
vec3 ni=mix(vec3(.10,.33,.38),vec3(.06,.13,.28),smoothstep(0.,.25,y));ni=mix(ni,vec3(.03,.03,.11),smoothstep(.2,.8,y));
vec3 da=mix(vec3(1.,.46,.24),vec3(.92,.60,.38),smoothstep(-.02,.05,y));da=mix(da,vec3(.10,.50,.62),smoothstep(.03,.17,y));da=mix(da,vec3(.02,.16,.52),smoothstep(.15,.55,y));
vec3 c=mix(mix(du,da,b),ni,n);float w=texture2D(cl,vec2(a.x/6.2832+.5,(y+.05)/.8)).r;
float k=smoothstep(.45,.82,w)*smoothstep(-.02,.1,y)*(1.-smoothstep(.35,.7,y));
c=mix(c,mix(vec3(1.,.38,.45),vec3(.30,.55,.56),n)*mix(vec3(1.),vec3(1.2,2.1,1.9),b)*mix(1.,.62,smoothstep(.05,.4,y)),k*.55);
if(y>.1&&b<.5){vec2 g=vec2(a.x*46.,y*60.),ig=floor(g);float s=h(ig);if(s>.86){vec2 o=vec2(h(ig+3.1),h(ig+7.7))*.7+.15;c+=smoothstep(.13*fract(s*77.)+.03,.0,length(fract(g)-o))*(.6+.4*sin(t*2.+s*99.))*vec3(1.,.93,.82)*smoothstep(.12,.5,y)*(1.-k);}}
c*=mix(mix(.80,1.,b),1.,n);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));sky.renderOrder=-1;S.add(sky);
const comp=new EffectComposer(R,new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4})),bloom=new UnrealBloomPass(new THREE.Vector2(400,300),.42,.7,.86);comp.addPass(new RenderPass(S,cam));comp.addPass(bloom);comp.addPass(new OutputPass());
let cH=innerHeight;function size(){const w=innerWidth,h=cH=innerHeight-(started&&!ending?$('bar').offsetHeight:0);$('c').style.height=h+'px';const p=TEST&&!window.PR?1:Math.min(devicePixelRatio,[.7,1,1.25,1.75][Q])*RS;R.setPixelRatio(p);R.setSize(w,h,false);if(Q>2){comp.setPixelRatio(p);comp.setSize(w,h);bloom.setSize(w*p/2,h*p/2)}cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',size);
/* Stufe anwenden: Materialien, Schatten, Lampen */
const low=new Map(),lowMat=m=>{if(!m.isMeshStandardMaterial)return m;if(!low.has(m)){const l=new THREE.MeshLambertMaterial({vertexColors:true,side:m.side,emissive:m.emissive,emissiveIntensity:m.emissiveIntensity,fog:m.fog});low.set(m,l)}return low.get(m)};
const dress=o=>o.traverse(o=>{if(!o.isMesh||!o.material||o.userData.keep)return;o.userData.hi??=o.material;if(o.userData.hi.isMeshStandardMaterial)o.material=Q<2?lowMat(o.userData.hi):o.userData.hi});
const blobs=[];function blob(a){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:softTex(),color:'#1a0b26',transparent:true,opacity:.55,depthWrite:false}));m.rotation.x=-Math.PI/2;m.userData.keep=1;m.a=a;blobs.push(m);S.add(m)}
let _st;const softTex=()=>{if(_st)return _st;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),r=x.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.5,'#fffa');r.addColorStop(1,'#fff0');x.fillStyle=r;x.fillRect(0,0,64,64);return _st=new THREE.CanvasTexture(c)};
function quality(){sun.castShadow=Q>1;const z=Q>2?2048:1024;if(sun.shadow.mapSize.x!=z){sun.shadow.mapSize.set(z,z);sun.shadow.map?.dispose();sun.shadow.map=null}R.shadowMap.autoUpdate=Q>2;R.shadowMap.needsUpdate=true;lamps.forEach((l,i)=>l.visible=Q>1||i<2);rim.visible=Q>1;S.traverse(o=>{if(o.userData.ink)o.visible=Q>0});cloudAge=1e9;dress(S);dust.visible=Q>0;if(cur&&typeof ambience=='function')ambience(cur);size()}
/* Gemaltes Material: Pinselrauschen + Kantenlicht */
const paint=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82});const char=paint.clone();
for(const [m,k] of [[paint,0],[char,1]]) {m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>',`#include <project_vertex>\nvWP=${k?'position*2.2':'(modelMatrix*vec4(position,1.)).xyz'};`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vWP;float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float nn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
 .replace('#include <color_fragment>',`#include <color_fragment>
float b1=nn(vWP*vec3(3.,9.,3.)),b2=nn(vWP*vec3(17.,40.,17.));diffuseColor.rgb*=.86+.2*b1+.1*b2;`)
 .replace('#include <opaque_fragment>',`float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*rm*${k?'vec3(1.1,.75,.7)':'vec3(.22,.16,.2)'};\n#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'p'+k}
const glow=new THREE.MeshBasicMaterial({vertexColors:true,color:new THREE.Color(1.5,1.35,1.2)});

const mkInk=w=>{const m=new THREE.MeshBasicMaterial({color:'#160a2c',side:THREE.BackSide});m.onBeforeCompile=s=>s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*'+w+';');m.customProgramCacheKey=()=>'ink'+w;return m},ink=mkInk('.011'),inkBig=mkInk('.028');
/* ---------- Ton ---------- */
const AC=new (window.AudioContext||window.webkitAudioContext)(),bus={};for(const k of['v','m','s']){bus[k]=AC.createGain();bus[k].gain.value=CFG[k];bus[k].connect(AC.destination)}
const an=AC.createAnalyser();an.fftSize=512;an.connect(bus.v);const anB=new Uint8Array(256),bufs={};
const load=u=>bufs[u]??=fetch(u).then(r=>r.ok?r.arrayBuffer():Promise.reject(u)).then(b=>AC.decodeAudioData(b)).catch(()=>null);
const hash=s=>{let x=5381;for(const c of s)x=(Math.imul(x,33)^c.codePointAt(0))>>>0;return x.toString(16)};
// Stimmen: je Figur eine Datei mit aneinandergehaengten MP3s, voices.json nennt Figur, Start und Laenge
const VN={O:'tako',G:'stelz',W:'wolf',B:'biber',Q:'frosch',P:'pilze',Y:'tuer',X:'paket',T:'tilda',K:'knips',D:'tusche',F:'falter',M:'mond'},vf={};let vi;
const vfile=w=>vf[w]??=fetch(`audio/stimme-${VN[w]}.mp3`).then(r=>r.arrayBuffer());
async function voice(h){try{vi??=fetch('voices.json').then(r=>r.json());const[w,o,n]=(await vi)[h];return await AC.decodeAudioData((await vfile(w)).slice(o,o+n))}catch(e){return null}}
async function sfx(n,g=1){const b=await load(`audio/${n}.mp3`);if(!b)return;const s=AC.createBufferSource(),q=AC.createGain();q.gain.value=g;s.buffer=b;s.connect(q).connect(bus.s);s.start();return s}
let mus={},duck=1;
async function music(n,loop=true){if(mus.n==n)return;const old=mus;mus={n};if(old.g){old.g.gain.setTargetAtTime(0,AC.currentTime,.5);setTimeout(()=>old.s.stop(),2500)}if(!n)return;const me=mus,b=await load(`audio/${n}.mp3`);if(!b||mus!=me)return;me.s=AC.createBufferSource();me.g=AC.createGain();me.s.buffer=b;me.s.loop=loop;me.g.gain.value=0;me.g.gain.setTargetAtTime(1,AC.currentTime,.6);me.s.connect(me.g).connect(bus.m);me.s.start()}
const ambs={},ambN=()=>ST.scenes[cur]?.amb||(cur=='wald'?'nacht':'wind');async function ambient(on){const n=!on?null:ambN();for(const k in ambs)ambs[k].gain.setTargetAtTime(k==n?.5:0,AC.currentTime,.7);if(!n||ambs[n])return;const q=ambs[n]=AC.createGain();q.gain.value=0;q.connect(bus.s);const b=await load(`audio/${n}.mp3`);if(!b)return;const s=AC.createBufferSource();s.buffer=b;s.loop=true;s.connect(q);s.start();q.gain.setTargetAtTime(ambN()==n&&!scn?.d.indoor?.5:0,AC.currentTime,.7)}

/* ---------- Modelle ---------- */
const GL=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),models={};
async function model(n){if(models[n])return models[n];const g=(await GL.parseAsync(Uint8Array.from(atob((await(await fetch(`models/${n}.json`)).json()).glb),c=>c.charCodeAt(0)).buffer,'')).scene,isC=['tilda','knips','tusche','falter','moon','gull','wolf','biber','frosch','tako','stelz','mondzeug'].includes(n);g.P={};g.traverse(o=>{g.P[o.name]=o;if(o.isMesh){const gl=o.material.name=='Glow';o.material=gl?glow:isC?char:paint;o.castShadow=!gl;o.receiveShadow=!gl;if(!gl)vivid(o.geometry)}});if(isC){const L=[];g.traverse(o=>{if(o.isMesh)L.push(o)});for(const o of L){if(/Lid|mouth|lashes|monocle|strick|spiegel|hut|brille|band/.test(o.name))continue;const k=new THREE.Mesh(o.geometry,n=='moon'?inkBig:ink);k.userData.keep=k.userData.ink=1;k.castShadow=false;o.add(k)}}return models[n]=g}
function vivid(g){const c=g.attributes.color;if(!c||g.viv)return;g.viv=1;const m=c.normalized?(c.array instanceof Uint8Array?255:65535):1;for(let i=0;i<c.count;i++){const r=c.array[i*c.itemSize]/m,q=c.array[i*c.itemSize+1]/m,b=c.array[i*c.itemSize+2]/m,l=r*.3+q*.55+b*.15,f=x=>Math.round(clamp((l+(x-l)*1.42)*1.04,0,1)*m*1e4)/1e4;c.array[i*c.itemSize]=f(r);c.array[i*c.itemSize+1]=f(q);c.array[i*c.itemSize+2]=f(b)}c.needsUpdate=true}
const actors={},A=(id,g,rate)=>({id,g,P:g.P,talk:0,blink:Math.random()*4,ph:Math.random()*9,look:0,rate});
let til,tilA,knA,icons={};
async function makeIcons(){const g=await model('items'),g2=await model('items2'),g3=await model('items3'),r=new THREE.WebGLRenderer({alpha:true,antialias:true});r.setSize(144,144);r.toneMapping=THREE.ACESFilmicToneMapping;const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(24,1,.1,20);s.add(new THREE.HemisphereLight('#fff4e8','#7a5a98',2.6));const l=new THREE.DirectionalLight('#ffe0c0',3.2);l.position.set(2,3,3);s.add(l);
 for(const o of [...g.children,...g2.children,...g3.children]){if(!ITEMS[o.name])continue;s.add(o);o.rotation.set(0,-.45,0);const b=new THREE.Box3().setFromObject(o),m=b.getCenter(V3()),z=b.getSize(V3()).length();c.position.set(m.x,m.y+z*.5,m.z+z*1.62);c.lookAt(m);r.render(s,c);icons[o.name]=r.domElement.toDataURL();s.remove(o)}r.dispose();r.forceContextLoss()}

/* ---------- Spielzustand ---------- */
let F={},inv=[],cur=null,scn=null,busy=0,sel=null,over=null,skip=null;
const save=()=>{if(started)orden();if(started&&!ending)store.set({ch:CH,F:{...F},inv:[...inv],s:cur,p:[til.g.position.x,til.g.position.z]})};
const wait=s=>new Promise(r=>setTimeout(r,(TEST?.02:1)*s*1000));
/* Mimik: Zielwerte je Gefuehl, animate() blendet weich dorthin. lid = wie weit das Lid zu ist, ex = Augenrollen */
const EMO={
 angry:{br:-.05,lid:.30,hx:.26,sh:1,sq:-.07,es:.12,mo:.7,mw:.35,sym:'puff',arm:[-1.9,.35,-.5,-.75],os:.55,of:19},
 shock:{br:.12,es:.85,hx:-.22,hop:1.3,sq:.17,mo:2.6,sym:'!',arm:[-.35,2.35,-.35,-2.35],os:.16,of:34},
 smug:{br:.07,lid:.52,hz:.3,hx:-.14,mw:.5,sq:.03,arm:[-.1,.75,-2.15,.42],os:.05,of:2},
 roll:{br:.08,ex:-1.05,lid:.12,hz:-.34,hx:-.16,es:.18,sq:-.04,arm:[-.55,1.15,-.55,-1.15],os:.06,of:3},
 sad:{br:.075,lid:.5,hx:.5,hz:.12,sq:-.16,es:.14,mw:-.3,arm:[-.25,-.05,-.25,.05],os:.03,of:1.5},
 happy:{br:.09,es:.32,hop:1,hz:.1,sq:.06,mo:1.3,mw:.6,arm:[-.2,2.6,-.2,-2.6],os:.4,of:11},
 cam:{br:-.012,lid:.5,sq:-.05,mw:-.2,sym:'…',arm:[-.95,.95,-.95,-.95],os:.04,of:2}};
/* Gestik beim normalen Reden: zeigen, abwinken, Hand in die Huefte, dozieren */
const TALKG=[[-1.55,.12,.1,-.1,.18,5],[-.9,.5,-.9,-.5,.35,6],[-.1,.8,-1.3,-.15,.3,4.5],[-2.3,.25,-.3,-.7,.2,7]];
const LID={tilda:.058,knips:.098,tusche:.102,falter:.091,moon:.275,wolf:.069,biber:.078,frosch:.089,tako:.109,stelz:.065},TOP={tilda:2.0,knips:1.7,tusche:1.35,falter:2.25,moon:3.7,wolf:2.05,biber:1.85,frosch:.95,tako:1.65,stelz:2.45};
const symT={};function symTex(k){if(symT[k])return symT[k];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';if(k=='puff'){x.fillStyle='#fff0dc';for(const[a,b,r]of[[42,74,22],[68,58,28],[92,76,20]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}}else{x.font='700 104px Georgia,serif';x.lineWidth=16;x.strokeStyle='#2a1736';x.strokeText(k,64,k=='…'?44:66);x.fillStyle=k=='!'?'#ff8a6e':'#fff0dc';x.fillText(k,64,k=='…'?44:66)}return symT[k]=new THREE.CanvasTexture(c)}
function pop(a,k){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:symTex(k),transparent:true,depthTest:false}));m.userData.keep=1;const z=a.id=='moon'?1.1:.5;S.add(m);tween(1.1,q=>{const e=Math.min(1,q*7),o=1+.35*Math.sin(Math.min(1,q*5)*Math.PI);m.scale.setScalar(z*e*o);m.position.copy(a.g.position);m.position.y+=TOP[a.id]*a.g.scale.x+.12+q*.12+(F.gull&&a.id=='tilda'?.45:0);m.material.opacity=q>.75?(1-q)*4:1}).then(()=>S.remove(m))}
function emo(a,e){a.E=EMO[e]||{};if(a.E.hop)a.hop=a.E.hop;if(a.E.sym)pop(a,a.E.sym)}
const who={O:'tako',G:'stelz',W:'wolf',B:'biber',Q:'frosch',T:'tilda',K:'knips',D:'tusche',F:'falter',M:'moon'},COL={T:'#a5f0da',K:'#ffb3a0',D:'#f3b8e6',F:'#ffe0a8',M:'#fff6d8',X:'#d8c0ae',Y:'#b9c8ff',W:'#c9d2ff',B:'#ffcf9a',Q:'#c4f08a',P:'#8ff5e0',O:'#ffc27a',G:'#ffa8c8'};
const actorOf=w=>til&&til.id==who[w]?til:actors[who[w]];
async function say(...ls){busy++;closeCoin();for(const [w,t,em] of ls){const a=actorOf(w);$('sub').hidden=false;$('sub').innerHTML='';const b=document.createElement('b');b.textContent=NAMES[w];$('sub').style.color=COL[w];$('sub').append(b,t);$('sub').dataset.w=w;$('sub').classList.toggle('x',w=='X'||w=='Y');subA=a;placeSub();
  if(a){speaker=a;a.talk=1;emo(a,em);if(em=='shock'&&T-lastSt>14){lastSt=T;sfx('tusch',.55)}else if(em=='cam'&&T-lastWa>40){lastWa=T;sfx('womp',.35)}if(em=='cam'||em=='shock'||em=='angry'&&t.length<70){zt=em=='angry'?.6:1;za=a}else zt=0;a.gest=(t.length*7+t.charCodeAt(3))%4;if(em=='cam'){a.back=a.g.rotation.y;a.want=Math.atan2(cam.position.x-a.g.position.x,cam.position.z-a.g.position.z)}}if(a&&a!=til&&cur&&!ending)face(til,a.g.position);
  if(mus.g)mus.g.gain.setTargetAtTime(.45,AC.currentTime,.15);
  const buf=TEST?null:await Promise.race([voice(hash(w+t)),wait(2.5).then(()=>null)]);let src;
  await new Promise(done=>{let to;const end=()=>{clearTimeout(to);skip=null;try{src?.stop()}catch{}done()};
   if(buf&&AC.state=='running'){src=AC.createBufferSource();src.buffer=buf;src.connect(an);src.start();to=setTimeout(end,buf.duration*1000+280)}else to=setTimeout(end,TEST?5:900+t.length*58);skip=end;if(TEST)LOG.push(w+': '+t)});
  if(a){a.talk=0;if(em=='cam')await wait(.45);emo(a,null);if(em=='cam'&&a.back!=null&&!ending)a.want=a.back}speaker=null}
 zt=0;$('sub').hidden=true;if(mus.g)mus.g.gain.setTargetAtTime(1,AC.currentTime,.5);busy--}
let speaker=null,subA=null,lastSt=-99,lastWa=-99;const LOG=[];
function placeSub(){const el=$('sub');if(el.hidden)return;let p;const a=subA;if(a&&!(ending&&cur=='harbor'&&a.id=='moon')){p=V3().copy(a.g.position);p.y+=TOP[a.id]*a.g.scale.y+(F.gull&&a.id=='tilda'?.5:.1);p=proj([p.x,p.y,p.z])}else p=el.dataset.w=='P'?proj([2.6,1.15,2.9]):ending?[innerWidth/2,cH*.52]:proj(cur=='wald'?[3.4,1.2,-2]:cur=='strand'?(focus>6?[6.9,1.3,1]:[5.6,1.5,3.2]):cur=='lobby'?[-2.9,2.9,-3]:CH==3&&cur=='harbor'?[3.2,4.2,-4.6]:[.6,1.6,-3.3]);const w=el.offsetWidth/2+10,h=el.offsetHeight;el.style.left=clamp(p[0],w,innerWidth-w)+'px';el.style.top=clamp(p[1]-h,(innerWidth<700?64:14),cH-h-8)+'px'}
function menu(o){return new Promise(r=>{const el=$('ask');el.innerHTML='';for(const q of o){const b=document.createElement('button');b.textContent=q.t;b.onclick=()=>{el.hidden=true;sfx('click');r(q)};el.append(b)}el.hidden=false;hud()})}
async function ask(o){busy++;try{for(;;){const q=await menu(o.filter(q=>!q.w||q.w()));await q.f?.();if(q.end)break}}finally{busy--;hud()}}
async function pick(o){busy++;try{return await menu(o)}finally{busy--;hud()}}
async function quiz(o){for(;;){const q=await menu(o);if(q.ok)return;await say(q.l)}}
const has=i=>inv.includes(i),give=i=>{if(!has(i))inv.push(i);if(i!='needle')sfx('take',.8);drawInv(i);save()},take=i=>{inv=inv.filter(x=>x!=i);if(sel==i)sel=null;drawInv();save()};
const show=(n,v,a)=>{const o=a?actors[a]?.P[n]:n=='moonblanket'?blanketMesh():scn?.g.P[n];if(o)o.visible=!!v};
let blk;function blanketMesh(){if(blk)return blk;const m=actors.moon;if(!m)return;const g=new THREE.SphereGeometry(1.72,44,26,0,Math.PI*2,0,Math.PI*.60),p=g.attributes.position,c=[],pal=['#f4e3cd','#e8d0ba','#f2705c','#f4e3cd','#59c2ab','#f4e3cd','#d978a8'].map(x=>new THREE.Color(x));for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(x,z),k=1+.02*Math.sin(a*14)*(1.2-y/1.7);p.setXYZ(i,x*k,y*k,z*k);const q=pal[(Math.floor(a*3.2+20)*3+Math.floor(y*2.4+9)*5)%7];c.push(q.r,q.g,q.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();blk=new THREE.Mesh(g,Object.assign(paint.clone(),{side:THREE.DoubleSide,onBeforeCompile:paint.onBeforeCompile}));blk.rotation.x=-1.18;blk.position.set(0,0,-.03);blk.castShadow=true;m.P.body.add(blk);return blk}
const g={F:null,pick,say,has,give,take,ask,quiz,sfx,wait,save,show,go,nope(){},
 spin(n){const o=scn.g.P[n];if(o)tween(2.1,k=>{o.rotation.x=k*Math.PI*8})},
 puddle(){tween(1.5,k=>{if(water)water.scale.setScalar(1+k*.35)})},
 async lullaby(){busy++;const d=mus.n;music(null);const s=await sfx('lullaby',1.5);const a=actors.moon;a.sleepy=1;await Promise.race([wait(11),new Promise(r=>skip=()=>{skip=null;r()})]);skip=null;try{s?.stop()}catch{}a.sleepy=0;music(d);busy--},finale};
/* ---------- Orden ---------- */
let Z={got:[],unfug:0,stups:0,warten:0};try{Z=Object.assign(Z,JSON.parse(localStorage.getItem(KEY+'orden')))}catch{}
const keep=()=>{try{localStorage.setItem(KEY+'orden',JSON.stringify(Z))}catch{}};let toastQ=Promise.resolve();
function orden(){for(const[id,n]of ORDEN){if(Z.got.includes(id)||!CHECK[id](F,CH,Z))continue;Z.got.push(id);toastQ=toastQ.then(async()=>{const e=$('toast');e.lastElementChild.textContent=n;e.classList.add('on');sfx('solve',.8);await wait(3.4);e.classList.remove('on');await wait(.5)})}keep()}
/* ---------- Slapstick ---------- */
let gull=null,mk=null,dk=0,bh=null;const spray=(p,n,col,v)=>{const a=new Float32Array(n*3),V=[];for(let i=0;i<n;i++){a.set(p,i*3);V.push([v[0]+(Math.random()-.5)*1.6,v[1]+Math.random()*2.2,v[2]+(Math.random()-.5)*1.6])}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(a,3));const m=new THREE.Points(q,new THREE.PointsMaterial({size:.13,map:softTex(),color:col,transparent:true,depthWrite:false}));S.add(m);return tween(1.1,k=>{const t=k*1.1;for(let i=0;i<n;i++){a[i*3]=p[0]+V[i][0]*t;a[i*3+1]=Math.max(.03,p[1]+V[i][1]*t-4.9*t*t);a[i*3+2]=p[2]+V[i][2]*t}q.attributes.position.needsUpdate=true;m.material.opacity=1-k*k}).then(()=>S.remove(m))};
const jolt=(v=.05,t=.35)=>{shake=v;setTimeout(()=>shake=0,t*1000)};
g.stamp=async(f)=>{const k=actors.knips;await tween(.45,q=>k.arm=-q*.9);tween(.12,q=>k.arm=-.9+q*1.5).then(()=>{sfx('stamp');jolt(.07);if(f){til.hop=1;emo(til,'shock');marks()}});await wait(.75);tween(.3,q=>k.arm=.6*(1-q))};
g.marks=marks;function marks(){const til=tilA;if(!mk){mk={};const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.strokeStyle=x.fillStyle='#2c3f9a';x.lineWidth=9;x.beginPath();x.arc(64,64,54,0,7);x.stroke();x.font='700 50px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('JA!',64,68);
  mk.st=new THREE.Mesh(new THREE.PlaneGeometry(.125,.125),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,polygonOffset:true,polygonOffsetFactor:-4}));mk.st.position.set(-.137,.178,.243);mk.st.rotation.set(.05,-.45,-.25,'YXZ');
  mk.eye=new THREE.Mesh(new THREE.TorusGeometry(.068,.013,8,24),new THREE.MeshBasicMaterial({color:'#1d1226'}));mk.eye.position.set(.088,.245,.212);for(const m of[mk.st,mk.eye]){m.userData.keep=1;til.P.head.add(m)}}mk.st.visible=!!F.stampface;mk.eye.visible=!!F.eye}
g.bucketHead=async v=>{if(!bh){bh=models.harbor.P.bucket.clone();bh.visible=true;bh.traverse(o=>{if(o.userData.ink)return;o.userData={};if(o.isMesh)o.material=paint});dress(bh);til.P.head.add(bh);bh.position.set(0,1.5,0);bh.rotation.set(Math.PI,0,0);bh.scale.setScalar(1.6);bh.visible=false}bh.visible=true;if(gull)gull.g.visible=!v||!F.gull;if(v){await tween(.4,q=>bh.position.y=1.5-.83*q*q);sfx('bonk');jolt(.04);til.hop=1;til.blind=1}else{til.blind=0;sfx('squirt');await tween(.35,q=>{bh.position.y=.67+q*1.1;bh.rotation.z=q*2});bh.visible=false;bh.rotation.z=0}};
g.splashFace=async()=>{face(til,V3(6.1,0,-.4));sfx('splash');const p=til.g.position;spray([6.1,.8,-.35],Q>0?70:30,'#bff0e2',[(p.x-6.1)*1.3,2.6,(p.z+.35)*1.3]);await wait(.3);emo(til,'shock');jolt(.03);await wait(.5)};
g.moonTurn=v=>{const m=actors.moon;m.want=m.ry+(v?Math.PI*.97:0);sfx(v?'cloth':'good',.5)};
g.dark=v=>tween(v?.08:.25,q=>dk=v?q:1-q);
g.lampHug=()=>{const f=actors.falter;f.g.position.set(1.38,.12,-1.35);f.want=.5};
g.gull=async m=>{if(!gull)return;sfx('gull');if(m=='say'){gull.say=1.2;return}const a=gull.g,p0=a.position.clone(),q=V3();gull.fly=1;til.want=null;await tween(1.5,k=>{til.P.head.getWorldPosition(q);q.y+=.6;a.position.lerpVectors(p0,q,k*k*(3-2*k));a.position.y+=Math.sin(k*Math.PI)*1.1;a.rotation.y=2.2-k*2.2});gull.fly=0;wearGull();sfx('bonk',.4);til.hop=.6};
/* Stimmung je Schauplatz: wenige weiche Flaechen, auf niedrigen Stufen aus */
const AMB={harbor:{smoke:[[1.2,5.3,-5.7],[4.1,6.2,-6],[6.75,5.0,-5.7]],birds:4},tower:{birds:5},wald:{mist:[[-5,.35,-4],[1,.3,-4.6],[6.5,.35,-5.2],[10,.4,-1],[-3,.2,3.4],[5,.2,3.6]],rays:[[-2.1,-3.8],[2.0,-4.8],[7.6,-4.2]],fly:'#d8ff7a'},get strand(){return{birds:5,smoke:F.cool?[]:[[2.2,3.5,-1.3],[3.0,3.4,-1.2]]}},lobby:{fly:'#fff0c0'},office:{fly:'#ffd9a0'},praxis:{fly:'#fff0c0'}};
const amb=new THREE.Group();amb.userData.keep=1;S.add(amb);let ambU=[];const puffs=[...Array(6)].map(()=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex(),color:'#d8c8e8',transparent:true,opacity:0,depthWrite:false}));m.userData.keep=1;m.life=0;S.add(m);return m});let pi_=0;
const puff=(x,z)=>{if(Q<1)return;const m=puffs[pi_++%6];m.life=1;m.position.set(x,.08,z)};
const rayTex=(()=>{const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d'),a=x.createLinearGradient(0,0,0,128);a.addColorStop(0,'#fff9');a.addColorStop(1,'#fff0');x.fillStyle=a;x.fillRect(0,0,64,128);x.globalCompositeOperation='destination-in';const b=x.createLinearGradient(0,0,64,0);b.addColorStop(0,'#0000');b.addColorStop(.5,'#000');b.addColorStop(1,'#0000');x.fillStyle=b;x.fillRect(0,0,64,128);return new THREE.CanvasTexture(c)})();
const birdTex=(()=>{const c=document.createElement('canvas');c.width=64;c.height=32;const x=c.getContext('2d');x.strokeStyle='#fff3e8';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(4,8);x.quadraticCurveTo(20,2,32,20);x.quadraticCurveTo(44,2,60,8);x.stroke();return new THREE.CanvasTexture(c)})();
function ambience(id){amb.clear();ambU=[];const d=AMB[id]||{};dust.material.color.set(d.fly||'#ffd0a0');dust.material.size=id=='wald'?.12:.075;if(Q<1)return;const sp=(map,col,op,add)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map,color:col,transparent:true,opacity:op,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));m.userData.keep=1;amb.add(m);return m};
 for(const c of d.smoke||[])for(let i=0;i<5;i++){const m=sp(softTex(),'#cdb8e6',0),o=i/5;ambU.push(t=>{const k=(t*.13+o)%1;m.position.set(c[0]+Math.sin(t*.6+o*6)*.12+k*k*1.1,c[1]+k*2.3,c[2]);m.scale.setScalar(.25+k*1.1);m.material.opacity=.42*Math.sin(k*Math.PI)})}
 if(Q>1)for(const[i,c]of(d.mist||[]).entries()){const m=sp(softTex(),'#9fd8e8',.13);m.scale.set(8,1.5,1);ambU.push(t=>{m.position.set(c[0]+Math.sin(t*.09+i*2)*1.6,c[1]+.08*Math.sin(t*.4+i),c[2]);m.material.opacity=.13+.05*Math.sin(t*.3+i*1.7)})}
 for(const[i,c]of(d.rays||[]).entries()){const m=new THREE.Mesh(new THREE.PlaneGeometry(2.0,8.5),new THREE.MeshBasicMaterial({map:rayTex,color:'#9fe8ff',transparent:true,opacity:.2,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false}));m.userData.keep=1;m.position.set(c[0],4.1,c[1]);m.rotation.z=.32;amb.add(m);ambU.push(t=>{m.material.opacity=.17+.09*Math.sin(t*.35+i*2.1)})}
 for(let i=0;i<(d.birds||0);i++){const m=sp(birdTex,'#fff3e8',.85),o=i*1.9;m.material.fog=false;ambU.push(t=>{const k=(t*.022+i*.03+.2)%1;m.position.set(-24+k*52,9.5+Math.sin(t*.4+o)*.7+(i%3)*.8,-24-(i%2)*2);m.scale.set(1.0,.5*(.55+.45*Math.sin(t*7+o)),1)})}}
/* Kapitel 2 */
g.leave=async k=>{const a=actors[k];if(!a)return;busy++;const p=a.g.position.clone(),to=cur=='wald'?[5.3,-1.6]:[-3.8,.7];a.want=Math.atan2(to[0]-p.x,to[1]-p.z);await tween(1.7,q=>{a.g.position.set(lerp(p.x,to[0],q),Math.abs(Math.sin(q*22))*.12,lerp(p.z,to[1],q))});sfx('door');S.remove(a.g);delete actors[k];buildGrid();busy--};
g.giggle=()=>{sfx('squirt');sfx('gull',.25);const o=scn.g.P.pilzAus;tween(1,q=>{o.rotation.z=.12*Math.sin(q*40)*(1-q);o.scale.y=1+.25*Math.sin(q*30)*(1-q)});jolt(.02,.5)};
const shiny=a=>{const m=new THREE.MeshStandardMaterial({color:'#ffd23a',metalness:.55,roughness:.25,emissive:'#ff9a00',emissiveIntensity:.35});a.P.krone.traverse(o=>{if(o.isMesh&&!o.userData.ink){o.userData.keep=1;o.material=m}})};
g.polish=()=>{const a=actors.frosch;a.shine=9;shiny(a);pop(a,'!');setTimeout(()=>a.shine=.5,1500)};
g.boing=(v=.35)=>{const b=scn.g.P.birke;sfx('cloth');tween(1.3,q=>b.rotation.z=.12-v*Math.sin(q*Math.PI*7)*(1-q)*(1-q))};
g.finale2=async()=>{busy++;const b=scn.g.P.birke;await say(["T","Käse, Faden, Birke. Wenn das klappt, streiche ich »Physik« von der Liste der Feinde.","smug"]);
 const me=models.items2.P.kaesemond.clone(),ck=new THREE.Group();me.position.set(0,-.34,0);ck.add(me);dress(ck);S.add(ck);const tip=V3(),put=()=>{b.updateMatrixWorld();tip.set(0,4.0,0).applyMatrix4(b.matrixWorld);ck.position.copy(tip)};
 // Birke biegt sich nach links ueber die Lichtung
 sfx('crank');await tween(2.2,q=>{b.rotation.z=.12+q*q*1.22;put();ck.scale.setScalar(1.25)});await say(["T","Zurücktreten. Alle. Auch du.","cam"]);ending=1;hud();size();store.set(null);sfx('rise');sfx('crash',.4);shake=.09;setTimeout(()=>shake=0,500);tween(1.6,q=>b.rotation.z=1.34*Math.cos(q*26)*(1-q)*(1-q));
 const p0=ck.position.clone(),gm=new THREE.MeshBasicMaterial({vertexColors:true,color:new THREE.Color(1.35,1.3,1.1),fog:false});ck.traverse(o=>{if(o.isMesh){o.userData.keep=1;o.material=gm}});
 music('finale');await tween(5,q=>{const e=1-(1-q)**2.4;ck.position.set(lerp(p0.x,-1.65,e),lerp(p0.y,5.0,e)+Math.sin(q*Math.PI)*2.6,lerp(p0.z,-4.6,e));ck.rotation.z=(1-q)*(1-q)*18;ck.scale.setScalar(1.25+e*2.3);night.v=.66+e*.3;camUp=e*.75;hemi.b=1.5+e*.8;sun.b=2.2+e*1.2});sfx('good');mice=ck;
 for(const w of['wolf','biber']){if(actors[w])continue;const q=await model(w);q.position.set(w=='wolf'?-.2:4.3,0,w=='wolf'?-2.62:.3);q.rotation.y=w=='wolf'?.1:-.2;q.scale.setScalar(1);S.add(q);actors[w]=A(w,q);dress(q)}{const w=actors.wolf.P;w.verband.visible=false;w.strick.visible=w.muetze.visible=true}
 await say(...ST.epilog);$('end').querySelector('h1').textContent=ST.endTitle;$('end').querySelector('p').textContent=ST.endText;$('bNext').hidden=false;$('bNext').textContent='Weiter: Kapitel 3, Der Mond am Strand';Z.ende2=1;orden();$('end').hidden=false;busy--};
function wearGull(){const til=tilA;gull.g.rotation.set(0,.5,0);gull.g.position.set(.02,.545,-.02);gull.g.scale.setScalar(.95);til.P.head.add(gull.g)}
function placeGull(){if(!gull){gull={g:models.gull,P:models.gull.P,say:0}}if(F.gull)wearGull();else if(cur=='harbor'&&CH<3){gull.g.position.set(-2.3,.6,1);gull.g.rotation.set(0,1.1,0);gull.g.scale.setScalar(1.15);S.add(gull.g)}else gull.g.removeFromParent();gull.g.visible=true}
function gullStep(dt){if(!gull)return;const P=gull.P,t=T;gull.say=Math.max(0,gull.say-dt);const j=Math.floor(t*1.3);P.ghead.rotation.y=lerp(P.ghead.rotation.y,(Math.sin(j*12.9)*.9),.25);P.ghead.rotation.z=lerp(P.ghead.rotation.z,Math.sin(j*7.1)*.4,.2);P.ghead.rotation.x=gull.say?-.5+.25*Math.sin(t*28):0;const w=gull.fly?1.2+.9*Math.sin(t*26):gull.say?.3+.3*Math.sin(t*18):0;P.gwingL.rotation.z=w;P.gwingR.rotation.z=-w}
let ST,CH=1;function newState(d){CH=d?.ch||1;F=d?.F||{};inv=d?.inv||[];g.F=new Proxy({},{get:(_,k)=>F[k],set:(_,k,v)=>(F[k]=v,true)});ST=(CH==3?story3:CH==2?story2:story)(g);if(tilA){til?.g.removeFromParent();til=F.wer=='K'?knA:tilA}const c0=g.combine,n0=g.nope;g.nope=()=>{Z.unfug++;orden();return n0()};g.combine=async(a,b)=>{const q=COMBOS[[a,b].sort().join('+')];if(!q)return c0(a,b);Z.unfug++;await say(...q);orden()}}

/* ---------- Kapitel 3: zwei Figuren, eine Rohrpost ---------- */
Object.assign(g,{who:()=>til.id=='knips'?'K':'T',other:i=>!!F.p2?.inv.includes(i),emo:(k,e)=>{const a=actors[k];if(!a)return;emo(a,e);setTimeout(()=>emo(a,null),TEST?20:1500)},hud:()=>hud(),
 mail(i){take(i);F.p2.inv.push(i);Z.post=(Z.post||0)+1;save()},
 wobble(){if(actors.stelz)actors.stelz.wob=1},hopp(){til.hop=1.3;jolt(.05);emo(til,'shock')},
 dreh(){const k=scn.g.P.karten,r0=k.rotation.y;tween(1.4,q=>k.rotation.y=r0+(1-(1-q)**3)*Math.PI*4)},
 fisch(){const f=scn.g.P.fisch,z0=f.userData.z0??=f.position.z;tween(1.6,q=>{f.position.z=z0+Math.sin(q*Math.PI*2)*.32;f.rotation.y=Math.sin(q*Math.PI)*.5})},
 async nuss(){const n=scn.g.P.nuss,p0=n.position.clone(),h=TOP.tilda;til.want=0;await tween(.35,q=>n.rotation.z=.5*Math.sin(q*30));const q0=til.g.position;await tween(.5,q=>n.position.set(lerp(p0.x,q0.x,q),lerp(p0.y,h,q*q),lerp(p0.z,q0.z,q)));sfx('bonk');jolt(.08);til.hop=1;emo(til,'shock');await tween(.7,q=>{n.position.set(q0.x+q*1.6,Math.max(.17,h+Math.sin(q*Math.PI)*.9-q*q*h),q0.z+q*1.1);n.rotation.z=q*9})},
 async tropf(){const m=new THREE.Mesh(new THREE.SphereGeometry(.16,14,10),kaeseM.clone());m.material.vertexColors=false;m.material.color.set('#8ff0d8');m.userData.keep=1;S.add(m);const p=til.g.position;await tween(.9,q=>{m.position.set(lerp(-1.6,p.x,q),lerp(5.2,1.75,q*q),lerp(-9,p.z,q));m.scale.y=1.5});S.remove(m);sfx('squirt');til.hop=1;emo(til,'shock');spray([p.x,1.7,p.z],Q>0?26:12,'#8ff0d8',[0,1.6,0]);await wait(.5)},
 snip(){const b=actors.moon.g.band;jolt(.04);emo(actors.moon,'shock');tween(1.1,q=>{b.position.set(q*1.6,Math.sin(q*Math.PI)*1.2-q*2.4,q*1.4);b.rotation.z=q*7}).then(()=>{b.visible=false;emo(actors.moon,null)})},
 cool(){const m=actors.moon.g;spray([2.5,2.2,.4],Q>0?80:30,'#e8ffff',[0,1.8,1]);tween(2.2,q=>tint(q)).then(()=>ambience('strand'))},finale3});
/* Sonnenbrand: eigenes rotes Material fuer den Mond, dazu Brille und Baendchen */
const redM=char.clone();redM.onBeforeCompile=char.onBeforeCompile;redM.customProgramCacheKey=()=>'p1';const HOT=new THREE.Color('#ff6a58'),COLD=new THREE.Color('#fff4e4'),tint=q=>{for(const m of[redM,low.get(redM)])if(m)m.color.lerpColors(HOT,COLD,q)};
async function sunburn(){const m=models.moon;if(!m.band){const z=await model('mondzeug');for(const k of['brille','band']){m[k]=z.P[k];m.P.body.add(m[k])}m.traverse(o=>{if(o.isMesh&&!o.userData.ink&&o.name!='eyes'&&!o.name.startsWith('eyes_')&&o.parent!=m.brille&&o.parent!=m.band&&o!=m.brille&&o!=m.band&&o!=blk&&!/mouth/.test(o.name)&&!/mouth/.test(o.parent?.name||''))o.userData.hi=o.material=redM})}m.brille.visible=true;m.brille.position.set(0,F.cool?.62:0,F.cool?-.28:0);m.band.position.set(0,0,0);m.band.rotation.set(0,0,0);m.band.visible=!F.cut;lowMat(redM);tint(F.cool?1:0)}
async function swap(){if(busy||CH!=3||!F.knips||ending)return;busy++;hud();sfx('rohr',.6);setVerb(null);sel=null;await fade(1);const o=F.p2;F.p2={s:cur,p:[til.g.position.x,til.g.position.z],inv:[...inv]};til.g.removeFromParent();til.path=[];F.wer=til==tilA?'K':'T';til=F.wer=='K'?knA:tilA;inv=o.inv;drawInv();await enter(o.s,o.p);save();await fade(0);busy--;hud()}
async function finale3(){const m=actors.moon,b=m.g;busy++;sfx('blubber');await say(["M","Prost. Mhm. Prickelt. Prickelt sehr. Prickelt überall.","happy"]);m.E={};await tween(1.8,q=>{b.scale.set(.92*(1+q*.24+.03*Math.sin(q*60)*q),.92*(1+q*.1),.92*(1+q*.24));shake=q*.05});sfx('blubber');await say(["M","Tilda. Da kommt etwas.","shock"],["T","Und wie komme ich jetzt eigentlich nach Hau…","cam"]);
 ending=1;hud();size();store.set(null);sfx('ruelps',1.4);shake=.16;emo(til,'shock');emo(m,'shock');for(const a of Object.values(actors))a.hop=1.3;const p0=b.position.clone(),t0=til.g.position.clone();b.brille.visible=false;
 for(let i=0;i<4;i++)setTimeout(()=>spray([b.position.x,Math.max(.4,b.position.y),b.position.z+.6],Q>0?70:24,i%2?'#ff9ad8':'#fff0fa',[0,1.2,1.4]),TEST?1:i*260);
 await tween(3.2,q=>{const e=q*q;b.position.set(p0.x+Math.sin(q*9)*.5*q,p0.y+e*17,p0.z-e*6);b.rotation.z=Math.sin(q*14)*.35*q;const k=Math.min(1,q*5);til.g.position.set(lerp(t0.x,b.position.x+.2,k),lerp(t0.y,b.position.y+2.5,k),lerp(t0.z,b.position.z+.9,k));til.g.rotation.z=Math.sin(q*30)*.4;camUp=e*5;shake=.16*(1-q)});
 shake=0;til.g.rotation.z=0;await fade(1);camUp=0;til.g.removeFromParent();til=tilA;night.v=.7;await enter('harbor',[-1.2,1.2]);night.v=.7;music('finale');hud();til.want=-2.2;til.g.rotation.y=-1.6;til.g.visible=false;S.remove(extraG[0]);
 const kn=models.knips;kn.position.set(1.7,0,.5);kn.rotation.y=-.7;kn.scale.setScalar(.95);S.add(kn);actors.knips=A('knips',kn);const f=actors.falter.g;f.position.set(4.3,0,-.1);f.rotation.y=-.9;
 const mo=models.moon;S.add(mo);mo.scale.setScalar(2.6);mo.rotation.set(0,.12,0);const mm=char.clone();mm.onBeforeCompile=char.onBeforeCompile;mm.emissive.set('#ffe9b8');mm.emissiveIntensity=.42;mm.fog=false;mo.traverse(o=>{if(o.isMesh&&o.userData.hi==redM)o.userData.hi=o.material=mm});dress(mo);happy=1;mo.brille.visible=mo.band.visible=false;sea=mkWater(0);S.add(sea);sea.position.y=-1.9;const bo=scn.g.P.boat,by=bo.position.y,tu=actors.tusche,kk=kaese,k0=kk.position.clone();S.fog.density=.012;actors.moon=A('moon',mo);actors.moon.ry=.12;emo(actors.moon,'shock');
 mo.position.set(26,17,-30);await fade(0);sfx('rise');let hit_=0;await tween(3.4,q=>{const e=q*q*(3-2*q);mo.position.set(lerp(26,-10,e),lerp(17,7.2,e)+Math.sin(q*Math.PI)*3,-30);mo.rotation.z=(1-e)*7;if(q>.62){if(!hit_){hit_=1;kk.weg=1;sfx('bonk');sfx('crash',.6);shake=.1;setTimeout(()=>shake=0,400)}const k=(q-.62)/.38;kk.position.set(k0.x+k*7.2,k0.y+Math.sin(k*2.2)*2.4-k*k*7.5,k0.z+k*3.2);kk.rotation.z=k*9}});mo.rotation.z=0;kk.visible=false;sfx('squirt');spray([4,3.4,-5],Q>0?80:30,'#8ff0d8',[0,2.6,1.2]);
 til.g.visible=true;til.g.position.set(-1.2,0,1.2);til.hop=1.4;sfx('bonk');emo(actors.moon,null);emo(til,'shock');spray([-1.2,.3,1.2],30,'#d8c8e8',[0,1,0]);sfx('splash',.6);
 await tween(6.5,k=>{const e=k*k*(3-2*k);night.v=.75+.25*e;sea.position.y=-1.9+e*1.45;sea.material.uniforms.md.value.set(-10,11,-30).sub(cam.position);bo.position.y=by+e*.75;tu.g.position.y=-1.38+e*.72});emo(til,null);
 floating={b:bo,y:bo.position.y,tu,ty:tu.g.position.y};await say(...ST.epilog);$('end').querySelector('h1').textContent=ST.endTitle;$('end').querySelector('p').textContent=ST.endText;$('bNext').hidden=true;Z.ende3=1;orden();$('end').hidden=false;busy=0;$('bStart').disabled=false}

/* ---------- Szene wechseln ---------- */
let water,sea,grid,anims=[];const tween=(d,f)=>new Promise(r=>{anims.push({t:0,d:TEST?.05:d,f,r})});
const fade=async v=>{const el=$('iris'),q=til?.g.parent?proj([til.g.position.x,1.3,til.g.position.z]):[innerWidth/2,innerHeight/2],far=Math.hypot(innerWidth,innerHeight)*2.1;el.style.left=q[0]+'px';el.style.top=q[1]+'px';const go=(z,ms)=>{el.style.transition=`width ${ms}ms cubic-bezier(.5,0,.4,1),height ${ms}ms cubic-bezier(.5,0,.4,1)`;el.style.width=el.style.height=z+'px'};el.hidden=false;
 if(v){go(far,0);el.offsetWidth;go(150,430);await wait(.52);go(0,150);await wait(.2)}else{go(0,0);el.offsetWidth;go(far,620);await wait(.6);el.hidden=true}};
const mkWater=(r)=>{const m=new THREE.Mesh(r?new THREE.CircleGeometry(r,48):new THREE.PlaneGeometry(260,260,1,1),new THREE.ShaderMaterial({transparent:true,fog:false,uniforms:{t:sky.material.uniforms.t,n:sky.material.uniforms.n,b:sky.material.uniforms.b,md:{value:V3(-.4,.35,-1)},r:{value:r||0}},vertexShader:'varying vec3 w;varying vec2 u;void main(){u=uv*2.-1.;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
 fragmentShader:`varying vec3 w;varying vec2 u;uniform float t,n,r,b;uniform vec3 md;
void main(){vec2 p=w.xz;vec3 N=normalize(vec3(sin(p.x*1.7+t*1.1)*.05+sin(p.x*4.3-p.y*3.+t*1.9)*.035,1.,cos(p.y*2.1-t*.9)*.06+sin(p.y*6.+p.x*2.-t*2.3)*.03));vec3 V=normalize(cameraPosition-w),Q=reflect(-V,N);float fr=.12+.88*pow(1.-max(dot(V,N),0.),4.);
vec3 s=mix(mix(vec3(1.,.42,.16),vec3(.20,.09,.52),smoothstep(0.,.5,Q.y)),mix(vec3(.12,.36,.41),vec3(.04,.08,.2),smoothstep(0.,.5,Q.y)),n);vec3 c=mix(mix(vec3(.12,.30,.36),vec3(.02,.11,.17),n),s,fr);
c=mix(c,mix(vec3(.0,.30,.36),vec3(.06,.44,.54),fr)+.10*smoothstep(.72,1.,sin(p.x*1.3+sin(p.y*1.9+t*.6)*1.4+t*.5)*sin(p.y*2.2-t*.8+sin(p.x*.8)))+.22*smoothstep(-7.2,-3.6,p.y)*(.5+.5*sin(p.y*3.2-t*1.4+sin(p.x*.9))),b*(1.-n));
float sp=pow(max(dot(Q,normalize(md)),0.),90.);c+=n*sp*vec3(1.6,1.45,1.05);c+=n*pow(max(dot(Q,normalize(md)),0.),12.)*vec3(.22,.24,.2);
float a=.93;if(r>0.){float e=length(u)+.06*sin(atan(u.y,u.x)*5.)+.03*sin(atan(u.y,u.x)*9.+1.);a=smoothstep(1.,.9,e)*.9;c+=smoothstep(.8,.92,e)*.12;}else{float d=length(w-cameraPosition);c=mix(c,mix(mix(vec3(.62,.24,.27),vec3(.12,.46,.55),b),vec3(.09,.25,.30),n),1.-exp(-d*d*.00022));}
gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`}));m.rotation.x=-Math.PI/2;return m};
const dust=(()=>{const n=130,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([Math.random()*22-9,Math.random()*5,Math.random()*13-7],i*3);const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(a,3));const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),r=x.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(1,'#fff0');x.fillStyle=r;x.fillRect(0,0,32,32);const p=new THREE.Points(q,new THREE.PointsMaterial({size:.075,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,color:'#ffd0a0',opacity:.7,blending:THREE.AdditiveBlending}));S.add(p);return p})();
const LAMP={harbor:[[3.5,2.3,-1.9],[-1.7,2.4,3.6],[5.24,2.4,-3.2],[7.94,2.4,1.2]],office:[[1.93,1.5,-.55],[-.9,2.75,.3],[3,2.4,-2.4]],tower:[[-3.66,1.9,-.9]]};
const extraG=[],extra=q=>{extraG.push(q);S.add(q);return q},kaeseM=new THREE.MeshBasicMaterial({vertexColors:true,color:new THREE.Color(1.25,1.25,1.0),fog:false});let kaese=null;
async function enter(id,from){const d=ST.scenes[id];const m=await model(d.file);await Promise.all(d.actors.map(a=>model(a[0])));
 if(scn){S.remove(scn.g);for(const k in actors){S.remove(actors[k].g);delete actors[k]}}for(const w of[water,sea])if(w)S.remove(w);water=sea=null;
 for(const k in MEM)if(F[MEM[k][0]])F['o'+MEM[k][0]]=1;cur=id;scn={d,g:m};S.add(m);for(const[k,p,ry,s,wn]of d.actors){if(wn&&!wn())continue;const q=models[k];q.position.set(...p);q.rotation.y=ry*Math.PI/180;q.scale.setScalar(s);S.add(q);actors[k]=A(k,q);actors[k].ry=q.rotation.y}
 const sp=(from&&d.from[from])||d.spawn;til.g.position.set(Array.isArray(from)?from[0]:sp[0],0,Array.isArray(from)?from[1]:sp[1]);til.path=[];til.g.rotation.y=.3;S.add(til.g);
 const ind=!!d.indoor;hemi.intensity=ind?1.25:d.tag?1.25:1.5;sun.intensity=ind?1.0:d.tag?1.75:2.2;rim.intensity=ind?.8:2.0;S.fog.density=ind?.004:id=='tower'?.012:.018;
 sun.position.set(ind?3:-9,ind?9:9,ind?7:7);sun.target.position.set(2,0,-1);rim.position.set(4,6,-10);dust.visible=Q>0;
 tcolC=d.fog?new THREE.Color(d.fog[0]):null;if(d.fog)S.fog.density=d.fog[1];if(!ending)night.v=d.dark||0;lamps.forEach((l,i)=>{const p=(d.lamps||LAMP[id])[i];l.base=p?(ind?13:17)*(d.lampK||1):0;if(p)l.position.set(...p)});
 for(const x of extraG)S.remove(x);extraG.length=0;kaese=null;sky.material.uniforms.b.value=d.tag?1:0;cloudAge=1e9;
 if(d.meer!=null){sea=mkWater(0);sea.position.y=d.meer;S.add(sea)}
 if(d.rohr){const q=(await model('rohr')).clone();q.position.set(d.rohr[0],0,d.rohr[1]);q.rotation.y=d.rohr[2]*Math.PI/180;extra(q)}
 if(d.kaese){const q=new THREE.Group(),k=models.items2.P.kaesemond.clone();k.position.set(0,-.34,0);q.add(k);k.traverse(o=>{if(o.isMesh){o.userData={keep:1};o.material=kaeseM}});q.position.set(-1.6,6.1,-9);q.scale.setScalar(2.9);extra(q);kaese=q}
 if(id=='strand')await sunburn();
 if(id=='harbor'){water=mkWater(1.35);water.position.set(-4.6,-1.23,1.5);if(F.watered)water.scale.setScalar(1.35);S.add(water);for(const[k,f]of[['sail','gotSail'],['sock','gotSock'],['bucket','gotBucket'],['crank','gotCrank']])if(m.P[k])m.P[k].visible=CH<3&&!F[f]}
 if(d.pond){water=mkWater(d.pond[3]);water.position.set(d.pond[0],d.pond[1],d.pond[2]);S.add(water)}
 if(id=='wald'){m.P.pilzAus.visible=!F.lit;m.P.pilzAn.visible=m.P.pilzGlow.visible=!!F.lit;m.P.schlafmuetze.visible=!F.gotCap;m.P.birke.rotation.z=.12}
 if(id=='praxis')m.P.kaese.visible=!F.gotKäse;
 if(actors.wolf){const w=actors.wolf.P;w.verband.visible=!F.healed;w.muetze.visible=!!F.brave;w.strick.visible=id=='wald'}
 if(id=='office')m.P.musicbox.visible=!F.boxTaken;if(id=='tower'&&F.gBlanket)blanketMesh().visible=true;else if(blk)blk.visible=false;
 focus=null;ambience(id);placeGull();if(F.stampface||F.eye||mk)marks();dk=0;for(const b of blobs)S.remove(b);blobs.length=0;for(const a of[til,...Object.values(actors)])if(a.id!='tusche')blob(a);if(actors.frosch&&F.polished){shiny(actors.frosch);actors.frosch.shine=.5}dress(S);R.shadowMap.needsUpdate=true;hemi.b=hemi.intensity;sun.b=sun.intensity;buildGrid();camX=clamp(til.g.position.x*.5,...d.cam.track);music(d.music);ambient(!ind);hud();
 R.compile(S,cam)}
async function go(id){busy++;sfx('door');await fade(1);await enter(id,cur);save();await fade(0);busy--}

/* ---------- Laufen ---------- */
const CS=.2;let gx,gz,gw,gh;
function buildGrid(){const[w0,w1,z0,z1]=scn.d.walk;gx=w0;gz=z0;gw=Math.ceil((w1-w0)/CS)+1;gh=Math.ceil((z1-z0)/CS)+1;grid=new Uint8Array(gw*gh);for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const x=gx+i*CS,z=gz+j*CS;for(const[a,b,r,c]of scn.d.blocks)if((!c||c())&&Math.hypot(x-a,z-b)<r+.16){grid[j*gw+i]=1;break}}}
const cell=(x,z)=>[clamp(Math.round((x-gx)/CS),0,gw-1),clamp(Math.round((z-gz)/CS),0,gh-1)];
function free(x,z){let[i,j]=cell(x,z);if(!grid[j*gw+i])return[i,j];let b,bd=1e9;for(let q=0;q<gh;q++)for(let p=0;p<gw;p++)if(!grid[q*gw+p]){const d=(p-i)**2+(q-j)**2;if(d<bd){bd=d;b=[p,q]}}return b}
function path(x,z){buildGrid();const s=free(til.g.position.x,til.g.position.z),e=free(x,z),n=gw*gh,G=new Float32Array(n).fill(1e9),P=new Int32Array(n).fill(-1),O=[],si=s[1]*gw+s[0],ei=e[1]*gw+e[0];G[si]=0;O.push([0,si]);const H=k=>Math.hypot(k%gw-e[0],(k/gw|0)-e[1]);
 while(O.length){let m=0;for(let i=1;i<O.length;i++)if(O[i][0]<O[m][0])m=i;const[,c]=O.splice(m,1)[0];if(c==ei)break;const ci=c%gw,cj=c/gw|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const i=ci+a,j=cj+b;if(i<0||j<0||i>=gw||j>=gh)continue;const k=j*gw+i;if(grid[k]||(a&&b&&(grid[cj*gw+i]||grid[j*gw+ci])))continue;const d=G[c]+Math.hypot(a,b);if(d<G[k]){G[k]=d;P[k]=c;O.push([d+H(k),k])}}}
 if(P[ei]<0)return[];let r=[],k=ei;while(k>=0&&k!=si){r.unshift([gx+k%gw*CS,gz+(k/gw|0)*CS]);k=P[k]}
 const clear=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.08);for(let i=0;i<=n;i++){const[p,q]=cell(lerp(a[0],b[0],i/n),lerp(a[1],b[1],i/n));if(grid[q*gw+p])return false}return true};
 const o=[];let c=[til.g.position.x,til.g.position.z];while(r.length){let i=r.length-1;while(i>0&&!clear(c,r[i]))i--;c=r[i];o.push(c);r=r.slice(i+1)}return o}
function walk(x,z){til.arr?.(false);return new Promise(r=>{til.path=path(x,z);if(TEST&&til.path.length){const e=til.path.at(-1);til.g.position.set(e[0],0,e[1]);til.path=[]}if(!til.path.length)return r(true);til.arr=v=>{til.arr=null;r(v)}})}
const face=(a,p)=>{a.want=Math.atan2(p.x-a.g.position.x,p.z-a.g.position.z)};

/* ---------- Bedienung ---------- */
const spots=()=>scn?scn.d.spots.filter(s=>!s.when||s.when()):[];
const proj=p=>{const v=V3(...p).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*cH,v.z]};
function hit(x,y){let b,bd=1;for(const s of spots()){const p=proj(s.p),d=V3(...s.p).distanceTo(cam.position),r=Math.max(24,s.r/d/Math.tan(cam.fov*Math.PI/360)*cH/2),q=Math.hypot(x-p[0],y-p[1])/r;if(q<bd){bd=q;b=s}}return b}
const ray=new THREE.Raycaster(),pl=new THREE.Plane(V3(0,1,0),0);
async function act(s,verb,item){closeCoin();focus=s.p[0];busy++;hud();try{if(verb!='look'||s.exit){const w=await walk(...s.w);if(!w)return;face(til,V3(...s.p));await wait(.15)}else face(til,V3(...s.p));
  if(s.exit)await go(s.exit);else if(item){const f=s.items?.[item];await(f?f():g.nope())}else{const m=verb=='use'&&MEM[s.id];if(m&&F['o'+m[0]]&&!F['m'+m[0]]){F['m'+m[0]]=1;await say(...m[1])}await s[verb]()}}catch(e){console.error(e)}finally{busy--;hud();save()}}
function closeCoin(){}
const VERB={look:'Begaffe',talk:'Quatsche an',take:'Sacke ein',use:'Fummle an'};let verb=null,qi=0;const kind=s=>s.exit?'go':s.v=='Reden'?'talk':s.v=='Nehmen'?'take':'use';
function setVerb(v){verb=v;document.querySelectorAll('#verbs button').forEach(b=>b.classList.toggle('on',b.dataset.v==v))}
async function doVerb(s,v){const w=v||kind(s);setVerb(null);if(s.exit)return act(s);if(w=='look')return act(s,'look');if(w==kind(s))return act(s,'use');busy++;hud();try{if(!await walk(...s.w))return;face(til,V3(...s.p));await say((til.id=='knips'?QUIPSK:QUIPS)[w][qi++%2])}finally{busy--;hud()}}
document.querySelectorAll('#verbs button').forEach(b=>b.onclick=()=>{if(busy)return;sfx('click');if(sel){sel=null;drawInv()}setVerb(verb==b.dataset.v?null:b.dataset.v);hud()});
$('c').addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(e.pointerType=='mouse'){over=busy||!started?null:hit(e.clientX,e.clientY);hud()}});
$('c').addEventListener('contextmenu',e=>{e.preventDefault();if(sel){sel=null;drawInv();hud();return}const s=!busy&&started&&hit(e.clientX,e.clientY);if(s&&!s.exit)act(s,'look')});
$('c').addEventListener('pointerdown',e=>{if(e.button)return;AC.resume();if(skip&&started){skip();return}if(busy||!started||ending)return;const s=hit(e.clientX,e.clientY);over=s;
 if(s){if(s.exit)return act(s);if(sel){const i=sel;sel=null;drawInv();return act(s,'use',i)}return doVerb(s,verb)}
{const h=proj([til.g.position.x,1.25,til.g.position.z]),R_=cH*.055*(9/Math.max(4,til.g.position.distanceTo(cam.position)))*1.5;if(Math.abs(e.clientX-h[0])<R_&&Math.abs(e.clientY-h[1])<R_*1.9){setVerb(null);const n=Z.stups++;busy++;hud();til.hop=1;sfx('bonk',.35);say(...(til.id=='knips'?POKEK:POKE)[n%(til.id=='knips'?POKEK:POKE).length]).then(()=>{busy--;hud();save()});return}}
 setVerb(null);ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/cH*2},cam);const p=ray.ray.intersectPlane(pl,V3());focus=null;if(p)walk(p.x,p.z).then(save)});
addEventListener('keydown',e=>{if(e.target.matches('input'))return;if(e.code=='Space'&&started&&!e.target.matches('button')){e.preventDefault();if(skip)skip();else reveal()}if(e.code=='Escape'){setVerb(null);sel=null;drawInv();hud();document.querySelectorAll('.panel').forEach(p=>p.hidden=true)}});
function reveal(){if(busy)return;document.querySelectorAll('.pt').forEach(x=>x.remove());for(const s of spots()){const p=proj(s.p),d=document.createElement('div');d.className='pt';d.style.left=clamp(p[0],12,innerWidth-12)+'px';d.style.top=clamp(p[1],20,cH-40)+'px';const n=document.createElement('span');n.textContent=s.n;d.append(n);document.body.append(d);setTimeout(()=>d.remove(),2600)}}
function hud(){const h=!started||ending;$('top').classList.toggle('off',h);$('bar').classList.toggle('off',h);$('bar').classList.toggle('dim',busy>0);$('bSwap').hidden=!(CH==3&&F.knips);$('bSwap').textContent=til?.id=='knips'?'Zu Tilda':'Zu Knips';$('bSwap').disabled=busy>0;const o=busy?null:over;
 $('lab').textContent=busy?'':sel?(o?`Benutze ${ITEMS[sel].n} mit ${o.n}`:`Benutze ${ITEMS[sel].n} mit …`):verb?`${VERB[verb].split(' ')[0]} ${o?.n??'…'}${VERB[verb].split(' ')[1]?' '+VERB[verb].split(' ')[1]:''}`:o?(o.exit?'Gehe: '+o.n:o.n):'Gehe zu';
 document.querySelectorAll('#verbs button').forEach(b=>b.classList.toggle('hint',!verb&&!sel&&!!o?.p&&!o.exit&&kind(o)==b.dataset.v));$('c').style.cursor=!busy&&over?'pointer':'default'}
const itl=i=>til.id=='knips'&&ITEMS[i].k||ITEMS[i].l;
function drawInv(nw){const el=$('inv');el.innerHTML='';if(!inv.length){const p=document.createElement('p');p.textContent='Deine Taschen sind leer.';el.append(p)}for(const i of inv){const b=document.createElement('button');b.title=b.ariaLabel=ITEMS[i].n;if(sel==i)b.className='on';const m=new Image;m.alt='';m.src=icons[i]||'';b.append(m);
 b.onclick=async()=>{if(busy)return;if(verb&&!sel){const v=verb;setVerb(null);if(v=='look'||v=='talk'){busy++;hud();await say(itl(i));busy--;hud();return}}if(sel==i){sel=null;drawInv();busy++;hud();await say(itl(i));busy--;hud();return}if(sel){const a=sel;sel=null;drawInv();busy++;hud();await g.combine(a,i);busy--;hud();save();return}sel=i;sfx('click');drawInv();hud()};
 b.oncontextmenu=async e=>{e.preventDefault();if(busy)return;busy++;hud();await say(itl(i));busy--;hud()};b.onpointerenter=()=>{if(!sel&&!busy){over={n:ITEMS[i].n};hud()}else if(sel&&sel!=i){over={n:ITEMS[i].n};hud()}};b.onpointerleave=()=>{over=null;hud()};el.append(b)}}
$('bSwap').onclick=()=>swap();addEventListener('keydown',e=>{if(e.code=='KeyW'&&started&&!e.target.matches('input'))swap()});
$('bShow').onclick=()=>reveal();$('bNote').onclick=()=>{$('tasks').innerHTML='';for(const[d,t]of g.tasks()){const l=document.createElement('li');l.textContent=t;if(d)l.className='d';$('tasks').append(l)}$('orden').innerHTML='';for(const[id,n,d]of ORDEN){const l=document.createElement('li'),ok=Z.got.includes(id);l.className=ok?'ja':'';const b=document.createElement('b');b.textContent=ok?n:'???';l.append(b,ok?d:'Noch nicht entdeckt');$('orden').append(l)}$('oz').textContent=`Orden für Unfug: ${Z.got.length} von ${ORDEN.length}`;$('hint').hidden=true;$('note').hidden=false};
$('bHint').onclick=()=>{$('hint').textContent=g.hint();$('hint').hidden=false};$('bSet').onclick=()=>$('set').hidden=false;
document.querySelectorAll('.panel').forEach(p=>p.onclick=e=>{if(e.target==p||e.target.hasAttribute('data-x'))p.hidden=true});
for(const[i,k]of[['vV','v'],['vM','m'],['vS','s']]){$(i).value=CFG[k];$(i).oninput=e=>{CFG[k]=+e.target.value;bus[k].gain.value=CFG[k];store.cfg(CFG)}}$('gq').value=CFG.q;$('gq').onchange=e=>{CFG.q=e.target.value;RS=1;if(CFG.q=='auto'){delete CFG.aq;Q=guess()}else Q=+CFG.q;store.cfg(CFG);quality()};$('gf').checked=CFG.fps;$('gf').onchange=e=>{CFG.fps=e.target.checked;store.cfg(CFG);$('fpsv').hidden=!CFG.fps};$('fpsv').hidden=!CFG.fps;
async function begin(d){AC.resume();$('bStart').disabled=$('bCont').disabled=$('bCh2').disabled=$('bCh3').disabled=true;$('title').style.transition='opacity .5s';$('title').style.opacity=0;await fade(1);$('title').hidden=true;$('end').hidden=true;if(floating||happy||mice||CH==3&&actors.moon){try{sessionStorage.setItem('ms_start',JSON.stringify(d||{}))}catch{}return location.reload()}ending=0;night.v=0;busy=0;newState(d);drawInv();await enter(d?.s||ST.start,d?.p);started=1;busy=1;hud();size();await fade(0);if(!d||d.neu)await say(...(ST.intro||INTRO));busy=0;hud();save()}
const CH2=()=>({ch:2,neu:1,F:{gull:1,stampface:1},inv:[],s:'wald'});const CH3=()=>({ch:3,neu:1,F:{gull:1,stampface:1,wer:'T',watered:1,p2:{s:'harbor',p:[1.6,-.9],inv:[]}},inv:[],s:'strand'});$('bCh2').onclick=()=>begin(CH2());$('bCh3').onclick=()=>begin(CH3());$('bNext').onclick=()=>begin(CH==2?CH3():CH2());$('bStart').onclick=()=>begin(null);$('bCont').onclick=()=>begin(store.get());$('bAgain').onclick=()=>begin(null);
$('bReset').onclick=()=>{store.set(null);location.reload()};

/* ---------- Finale ---------- */
async function finale(){ending=1;hud();size();busy++;store.set(null);const m=actors.moon,y0=m.g.position.y;music('finale');sfx('rise');shake=.06;await tween(6.5,k=>{const e=k*k*(3-2*k);m.g.position.y=y0+e*11;m.g.position.x=2.3-e*1.5;m.g.position.z=-1.1-e*5;night.v=e*.75;camUp=e*2.6});shake=0;await fade(1);camUp=0;
 await enter('harbor');music('finale');hud();til.g.position.set(-1.2,0,1.2);til.want=-2.2;til.g.rotation.y=-1.6;const mo=models.moon;S.add(mo);if(blk)blk.visible=true;mo.scale.setScalar(2.6);mo.rotation.y=.12;const mm=char.clone();mm.onBeforeCompile=char.onBeforeCompile;mm.emissive.set('#ffe9b8');mm.emissiveIntensity=.42;mm.fog=false;mo.traverse(o=>{if(o.isMesh&&!o.userData.ink&&o.name!='eyes'&&!o.name.startsWith('eyes_')&&o!=blk)o.userData.hi=o.material=mm});dress(mo);happy=1;sea=mkWater(0);S.add(sea);const b=scn.g.P.boat,q0=b.quaternion.clone(),p0=b.position.clone(),q1=new THREE.Quaternion(),tu=actors.tusche;b.updateMatrixWorld();
 S.fog.density=.012;await fade(0);sfx('splash',.6);await tween(8,k=>{const e=k*k*(3-2*k);night.v=.75+.25*e;sea.position.y=-1.9+e*1.45;mo.position.set(-10,-6+e*13.2,-30);sea.material.uniforms.md.value.set(-10,mo.position.y+4,-30).sub(cam.position);b.position.y=p0.y+e*.75;const up=q0.clone().slerp(q1,e*.0);b.quaternion.copy(up);b.userData.lv=e;tu.g.position.y=-1.38+e*.72});
 floating={b,y:b.position.y,tu,ty:tu.g.position.y};
 const old=enterMoon();await say(...EPILOG);old();Z.ende1=1;orden();$('end').hidden=false;busy=0;$('bStart').disabled=false}
function enterMoon(){actors.moon=A('moon',models.moon);const kn=models.falter;kn.position.set(3.9,0,-.2);kn.rotation.y=-.9;kn.scale.setScalar(1);S.add(kn);actors.falter=A('falter',kn);actors.falter.ry=-.9;actors.moon.ry=.12;actors.moon.fix=1;return()=>{}}
let zm=0,zt=0,za=null,tcolC=null,mice=null,idle=0,ii=0,focus=null,floating=null,happy=0;

/* ---------- Schleife ---------- */
let mx=0,my=0,camX=0,camUp=0,shake=0,T0=performance.now(),T=0,mouth=0,stepT=0,tcol=[new THREE.Color('#5b3aa6'),new THREE.Color('#1d4a58')],hA=[new THREE.Color('#9c9cff'),new THREE.Color('#9fd6e0')],hB=[new THREE.Color('#45238a'),new THREE.Color('#2a3a68')],sA=[new THREE.Color('#ffae66'),new THREE.Color('#cfeee6')];
function animate(a,dt){const P=a.P,t=T+a.ph,talk=a.talk?mouth:0;if(P.mouth)P.mouth.scale.set(1+talk*.1,.28+talk*1.25,1);a.blink-=dt;const cl=a.sleepy||a.blink<.13;if(a.blink<0)a.blink=2+Math.random()*4;
 const e=a.e??={br:0,lid:0,es:0,ex:0,hx:0,hz:0,sh:0,sq:0,mo:0,mw:0,a0:0,a1:0,a2:0,a3:0},v=a.v??={},G=a.E||{},ge=G.arm||(a.talk?TALKG[a.gest||0]:null),os=G.arm?G.os:ge?ge[4]:0,of=G.arm?G.of:ge?ge[5]:0,sw=os*Math.sin(T*of);
 // Feder mit Ueberschwingen statt weicher Blende: das macht die Bewegung comichaft
 const h_=Math.min(dt,.034);for(const k in e){const tg=k[0]=='a'?(ge?ge[+k[1]]+(k=='a0'||k=='a1'?sw:-sw)*(+k[1]%2?.6:1):0):G[k]||0;for(let q=0;q<2;q++){v[k]=((v[k]||0)+(tg-e[k])*230*h_/2)*Math.exp(-15*h_/2);e[k]+=v[k]*h_/2}}const big=a.id=='moon'?4.2:1,R0=LID[a.id],lid=cl?1:clamp(e.lid,0,1);
 if(P.eyes){P.eyes.scale.set(1+e.es*.42,Math.max(.3,1+e.es),1+e.es*.7);P.eyes.rotation.x=e.ex*(.8+.2*Math.sin(T*5))}
 if(P.eyesLid){a.ly??=(a.g.ly0??=P.eyesLid.position.y);P.eyesLid.visible=lid>.05;P.eyesLid.scale.set(P.eyes?P.eyes.scale.x:1,Math.max(.05,lid)*(P.eyes?P.eyes.scale.y:1),P.eyes?P.eyes.scale.z*1.02:1);P.eyesLid.position.y=a.ly+R0*(1-lid)*(P.eyes?P.eyes.scale.y:1)}
 if(P.mouth){P.mouth.scale.y+=Math.max(0,e.mo)*(.55+.45*talk);P.mouth.scale.x*=1+e.mw+Math.max(0,e.mo)*.12}
 const SQ=1+e.sq+(a.talk?.018*Math.sin(T*11):0),SX=1/Math.sqrt(Math.max(.5,SQ));
 a.hop=Math.max(0,(a.hop||0)-dt*3.2);const hop=Math.sin(Math.min(1,a.hop)*Math.PI)*.16*big*(a.hop>0?1:0),shk=e.sh*Math.sin(T*46)*.022;
 if(a.id=='tilda'){const w=a.path?.length?1:0;a.w=lerp(a.w||0,w,1-Math.exp(-dt*12));const s=Math.sin(a.st||0)*a.w;P.legL.rotation.x=s*.75;P.legR.rotation.x=-s*.75;P.armL.rotation.set(-s*.6-(a.talk?.45+.3*Math.sin(t*3.1):0),0,.02*Math.sin(t*1.6)+(a.talk?.12:0));P.armR.rotation.set(s*.6,0,-.02*Math.sin(t*1.6));P.body.position.y=a.by+Math.abs(Math.cos(a.st||0))*.05*a.w+Math.sin(t*1.8)*.006+hop;P.body.position.x=shk;P.armL.rotation.set(-s*.6+e.a0,0,.02*Math.sin(t*1.6)+e.a1);P.armR.rotation.set(s*.6+e.a2,0,-.02*Math.sin(t*1.6)+e.a3);P.body.scale.set(SX,SQ,SX);P.legL.scale.y=P.legR.scale.y=1/SQ;P.head.scale.setScalar(1+Math.abs(e.sq)*.5);P.body.rotation.x=e.hx*.35;if(a.blind){P.armL.rotation.x=-1.2+.3*Math.sin(t*7);P.armR.rotation.x=-1.2-.3*Math.sin(t*6)}P.body.rotation.z=s*.035;P.head.rotation.set(.03*Math.sin(t*1.1)+talk*.05+Math.min(e.hx,.24),a.look*.6,(a.talk?.05*Math.sin(t*2.3):0)+e.hz);P.brows.position.y=a.bry+(a.talk?.008*Math.sin(t*2.7):0)+e.br}
 if(a.id=='knips'){a.w=lerp(a.w||0,a.path?.length?1:0,1-Math.exp(-dt*12));P.body.position.y=a.by+.02*Math.sin(t*2)+hop+Math.abs(Math.sin((a.st||0)*1.3))*.09*a.w;P.body.position.x=shk;P.body.rotation.z=.11*Math.sin((a.st||0)*1.3)*a.w;P.head.rotation.set(e.hx*.6,0,.05*Math.sin(t*.9)+e.hz);a.my??=(a.g.my0??=P.monocle.position.y);a.mv=lerp(a.mv||0,e.es>.15?1:0,1-Math.exp(-dt*(e.es>.15?16:5)));P.monocle.position.y=a.my-a.mv*.42;P.monocle.rotation.z=a.mv*.6*Math.sin(t*9);P.body.scale.set(SX,SQ,SX);P.head.scale.y=clamp(1+e.sq*3.4,.55,1.75);P.moustache.scale.set(1+e.mw*.5,1+e.mo*.2,1);P.armR.rotation.x=a.arm||0;P.armL.rotation.set(0,0,.08*Math.sin(t*1.3)+(a.talk?.25*Math.sin(t*4.2):0));P.armR.rotation.set(a.arm||0,0,-.08*Math.sin(t*1.1)-(a.talk?.2*Math.sin(t*3.7):0)-clamp(e.a1,-.3,1.1)*.75);P.armL.rotation.z+=clamp(e.a1,-.3,1.1)*.75;P.pinchL.rotation.z=-.28*Math.max(0,Math.sin(t*(a.talk?9:1.4)));P.pinchR.rotation.z=.28*Math.max(0,Math.sin(t*(a.talk?8:1.1)+2));P.moustache.rotation.z=talk*.12*Math.sin(t*14)}
 if(a.id=='tusche'||a.id=='tako'){P.body.position.y=a.by+hop;P.body.position.x=shk;P.body.rotation.set(e.hx*.5,.12*Math.sin(t*.7),.06*Math.sin(t*1.2)+(a.talk?.05*Math.sin(t*3):0)+e.hz*.7);P.body.scale.set((1+.015*Math.sin(t*2))*SX,(1-.02*Math.sin(t*2))*(1+(SQ-1)*1.5),(1+.015*Math.sin(t*2))*SX);for(let i=0;i<8;i++){const q=P['ten'+i];const l=(a.talk&&i%3==0?.7:0)+clamp(e.a1,0,2.4)*.42;q.rotation.set(.1*Math.sin(t*1.3+i),.16*Math.sin(t*1.1+i*1.7),.1*Math.cos(t*1.5+i)+l*(.5+.5*Math.sin(t*3+i))*Math.sign(Math.cos(i*Math.PI/4+.2)))}if(P.lashes)P.lashes.visible=!cl;if(a.id=='tako'){P.brows.position.y=a.bry+e.br;P.hut.rotation.z=.05*Math.sin(t*1.3)+e.hz*.4;P.hut.position.y=(a.hy??=P.hut.position.y)+Math.max(0,e.es)*.22;P.moustache.rotation.z=talk*.14*Math.sin(t*13)}}
 if(a.id=='falter'){const f=a.talk?7:1.6;P.wingL.rotation.y=.35+.22*Math.sin(t*f);P.wingR.rotation.y=-.35-.22*Math.sin(t*f);P.body.position.y=a.by+.03*Math.sin(t*1.5)+hop;P.body.position.x=shk;P.head.rotation.set(talk*.04+e.hx,(a.talk?0:.42+.05*Math.sin(t*.6)),.04*Math.sin(t*1.2)+e.hz);const an_=e.es*1.6-e.hx*1.8;P.antL.rotation.z=.1*Math.sin(t*2.1)+an_*.6;P.antR.rotation.z=-.1*Math.sin(t*2.4)-an_*.6;P.wingL.rotation.y-=e.es*.9;P.wingR.rotation.y+=e.es*.9;P.body.scale.set(SX,SQ,SX);P.head.scale.setScalar(1+Math.abs(e.sq)*.6);P.armL.rotation.x=a.talk?-.25*Math.max(0,Math.sin(t*2.6)):0;P.armR.rotation.x=a.talk?-.2*Math.max(0,Math.sin(t*2.1+2)):0;P.armL.rotation.z=clamp(e.a1,-.2,2)*.6;P.armR.rotation.z=clamp(e.a3,-2,.2)*.6;P.body.rotation.x=e.hx*.4}
 if(a.id=='wolf'||a.id=='biber'||a.id=='frosch'||a.id=='stelz'){const fr=a.id=='frosch',ar=clamp;P.body.position.y=a.by+hop+.012*Math.sin(t*1.7)+(fr?.05*Math.max(0,Math.sin(t*.9))**6:0);P.body.position.x=shk;P.body.scale.set(SX,SQ,SX);P.body.rotation.x=e.hx*.3;if(fr)P.body.rotation.z=e.hz*.8;
  if(P.head){P.head.rotation.set(Math.min(e.hx,.3)*.8+talk*.06,.12*Math.sin(t*.6),e.hz+.03*Math.sin(t*1.1));P.head.scale.setScalar(1+Math.abs(e.sq)*.5)}if(P.brows)P.brows.position.y=a.bry+e.br*1.1;
  if(P.tail)P.tail.rotation.set(a.id=='biber'?.12*Math.sin(t*3)+(a.talk?.25*Math.sin(t*9):0):0,.25*Math.sin(t*1.4),0);
  const kn=a.id=='wolf'&&!a.talk&&!G.arm?.09*Math.sin(t*7):0;P.armL.rotation.set(ar(e.a0,-1.4,.6)*.55+kn,0,ar(e.a1,-.3,2.2)*.55);P.armR.rotation.set(ar(e.a2,-1.6,.6)*.55-kn,0,ar(e.a3,-2.2,.3)*.55);if(a.id=='stelz'){P.body.rotation.z=.035*Math.sin(t*.9)+(a.wob||0)*.22*Math.sin(t*22);a.wob=Math.max(0,(a.wob||0)-dt*.9)}if(a.shine)P.krone.rotation.y+=dt*a.shine}
 if(a.id=='moon'){P.body.rotation.set(.02*Math.sin(t*.8)+e.hx*.5,.05*Math.sin(t*.5),.03*Math.sin(t*.7)+e.hz*.8);P.body.position.x=shk*3;P.body.position.y=a.by+hop;{const q=1+.006*Math.sin(t*1.3);P.body.scale.set(q*SX,q*SQ,q*SX)}P.brows.position.y=a.bry+(a.talk?.05*Math.sin(t*2.4):-.05*(!F.gBox))+happy*.14+e.br*big*.8;P.mouth.scale.x*=1+happy*.25;P.brows.scale.y=1}
 if(a.want!=null){let d=((a.want-a.g.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;a.g.rotation.y+=d*(1-Math.exp(-dt*9))}}
function init(a){a.by=a.P.body.position.y;a.bry=a.P.brows?.position.y;a.i=1}
function step(dt){T+=dt;sky.material.uniforms.t.value=T;sky.material.uniforms.n.value=night.v;const n=night.v;
 if(tcolC)S.fog.color.copy(tcolC).lerp(tcol[1],Math.max(0,n-.66)*.8);else S.fog.color.lerpColors(...tcol,n);hemi.color.lerpColors(...hA,n);hemi.groundColor.lerpColors(...hB,n);sun.color.lerpColors(...sA,n);if(scn?.d.tag){hemi.color.set('#ffe9d0');hemi.groundColor.set('#d08a78');sun.color.set('#fff0c4')}if(kaese&&!kaese.weg){kaese.rotation.z=.12*Math.sin(T*.8);kaese.position.y=6.1+.15*Math.sin(T*1.1)}
 for(const a of[...anims]){a.t=Math.min(1,a.t+dt/a.d);a.f(a.t);if(a.t>=1){anims.splice(anims.indexOf(a),1);a.r()}}
 if(speaker&&AC.state=='running'&&skip){an.getByteTimeDomainData(anB);let s=0;for(const v of anB)s+=(v-128)**2;const l=clamp(Math.sqrt(s/256)/24,0,1);mouth=lerp(mouth,l||.3+.3*Math.sin(T*17)*0,.45)}else mouth=speaker?.45+.45*Math.sin(T*16):mouth*.8;
 if(til?.g.parent){const p=til.g.position;if(til.path?.length){const[x,z]=til.path[0],dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),v=2.9*dt;til.want=Math.atan2(dx,dz)+(til.id=='knips'?1.35:0);til.st=(til.st||0)+dt*10.5;stepT+=dt;if(stepT>.3){stepT=0;sfx('step'+(Math.random()*3|0),.5);if(!scn.d.indoor)puff(p.x,p.z)}if(d<=v){p.x=x;p.z=z;til.path.shift();if(!til.path.length){if(til.id=='knips')til.want-=1.35;til.arr?.(true)}}else{p.x+=dx/d*v;p.z+=dz/d*v}}
  for(const a of[til,...Object.values(actors)]){if(!a.i){if(a.g.i0==null){init(a);a.g.i0=[a.by,a.bry]}else{[a.by,a.bry]=a.g.i0;a.i=1}}animate(a,dt)}}
 for(const f of ambU)f(T);for(const m of puffs){if(m.life<=0){m.visible=false;continue}m.visible=true;m.life-=dt*2.2;m.position.y+=dt*.25;m.scale.setScalar(.45+(1-m.life)*.55);m.material.opacity=.34*Math.max(0,m.life)}
 gullStep(dt);const dz=1-.93*dk;hemi.intensity=(hemi.b||1.5)*dz;sun.intensity=(sun.b||2)*(1-dk);glow.color.setRGB(1.5*dz,1.35*dz,1.2*dz);
 for(const b of blobs){b.visible=Q<2&&b.a.g.visible;const z=b.a.id=='moon'?3.6:b.a.id=='tilda'?1.0:1.5;b.scale.set(z,z,1);b.position.set(b.a.g.position.x,.05,b.a.g.position.z)}
 if(started&&!busy&&!ending&&!TEST){idle+=dt;if(idle>40&&!til.path.length){idle=0;Z.warten++;orden();busy++;hud();say((til.id=='knips'?IDLEK:IDLE)[ii++%5]).then(()=>{busy--;hud()})}}else idle=0;
 lamps.forEach((l,i)=>{l.intensity=dz*l.base*(.92+.08*Math.sin(T*9+i*2)+.05*Math.sin(T*23+i*5))});
 if(Q>0){const dp=dust.geometry.attributes.position;for(let i=0;i<dp.count;i++){dp.array[i*3]+=Math.sin(T*.4+i)*.0022;dp.array[i*3+1]+=.0016+.001*Math.sin(T+i);if(dp.array[i*3+1]>5)dp.array[i*3+1]=0}dp.needsUpdate=true}
 if(scn?.g.P.lens&&cur=='tower')scn.g.P.lens.rotation.y=T*.2;
 if(mice){mice.rotation.z=.12*Math.sin(T*.8);mice.position.y=5.0+.12*Math.sin(T*1.1)}
 if(floating){floating.b.position.y=floating.y+.06*Math.sin(T*1.2);floating.b.rotation.z=.02*Math.sin(T*.9);floating.tu.g.position.y=floating.ty+.05*Math.sin(T*1.5)}
 if(scn){const c=scn.d.cam,por=clamp(1.25/cam.aspect,1,2.4);camX=lerp(camX,por>1.15?clamp((focus==null?til.g.position.x:lerp(til.g.position.x,focus,.55))-c.t[0],c.t[0]>1?-5.8:-3,c.t[0]>1?6.6:2.6):clamp((til.g.position.x-c.t[0])*.62,...c.track),1-Math.exp(-dt*2.2));if(!started)camX=0;
  cam.fov=c.fov*(1+(por-1)*.32);cam.updateProjectionMatrix();const fin=ending&&cur=='harbor',q=shake;
  if(fin){cam.position.set(1.2+Math.sin(T*.1)*.3,3.1,11.5);cam.lookAt(-2.2,3.1,-6)}else{cam.position.set(c.p[0]+camX+mx*.5+q*Math.sin(T*40),c.p[1]-my*.3+camUp*.3+q*Math.cos(T*47),c.p[2]);if(za&&!ending){zm=lerp(zm,zt,1-Math.exp(-dt*(zt?9:5)));if(zm>.01){const h=V3().copy(za.g.position);h.y+=TOP[za.id]*za.g.scale.y*.74;const L=V3(c.t[0]+camX*.92,c.t[1]+camUp,c.t[2]).lerp(h,zm*.86);cam.position.lerp(h,zm*(za.id=='moon'?.22:.42));cam.lookAt(L);cam.rotation.z+=zm*.045*(za.id=='tilda'?-1:1)}else cam.lookAt(c.t[0]+camX*.92,c.t[1]+camUp,c.t[2])}else cam.lookAt(c.t[0]+camX*.92,c.t[1]+camUp,c.t[2])}cam.updateMatrixWorld();placeSub()}}
let fn=0;const draw=()=>{clouds();if(Q==2&&!(fn++&1))R.shadowMap.needsUpdate=true;Q>2?comp.render():R.render(S,cam)};
// Bildrate beobachten: ueber 40 Bilder mitteln, bei unter 42 fps erst Aufloesung, dann Stufe senken
let acc=0,cnt=0,calm=0;function pace(ms){if(CFG.fps){fa=lerp(fa,ms,.06);if(T-fs>.4){fs=T;$('fpsv').textContent=Math.round(1000/fa)+' fps · Stufe '+['sehr niedrig','niedrig','mittel','hoch'][Q]+' · '+Math.round(RS*100)+' %'}}
 if(CFG.q!='auto'||busy&&!speaker||ms>400){acc=cnt=0;return}acc+=ms;if(++cnt<40)return;const m=acc/cnt;acc=cnt=0;if(m<24){calm=0;return}if(++calm<2)return;calm=0;
 if(RS>.75)RS-=.15;else if(Q>0){Q--;RS=1;CFG.aq=Q;store.cfg(CFG)}else if(RS>.5)RS-=.1;else return;quality()}
let fa=16,fs=0;function loop(){requestAnimationFrame(loop);const n=performance.now(),ms=n-T0;T0=n;if(document.hidden)return;step(Math.min(.05,ms/1000));draw();pace(ms)}

(async()=>{try{quality();newState(null);let k=0;const all=['items2','items3','gull','tilda','knips','tusche','harbor','items','falter','moon','office','tower'];await Promise.all(all.map(m=>model(m).then(()=>{$('bStart').textContent=`Lädt … ${Math.round(++k/all.length*100)} %`})));await makeIcons();til=tilA=A('tilda',models.tilda);knA=A('knips',models.knips);mus.n='x';await enter('harbor');mus={};til.g.position.set(1.0,0,1.0);til.g.rotation.y=.1;
 $('bStart').textContent='Neues Spiel';$('bStart').disabled=$('bCh2').disabled=$('bCh3').disabled=false;if(store.get()?.s){$('bCont').hidden=false}
 for(const w in VN)vfile(w).catch(()=>{});for(const s of['take','click','step0','step1','step2','door','good'])load(`audio/${s}.mp3`);
 window.claude?.hot?.snapshot?.(()=>started&&!ending?{ch:CH,F:{...F},inv:[...inv],s:cur,p:[til.g.position.x,til.g.position.z]}:null);
 if(TEST)window.G={swap,sky,pl:()=>til.id,say,emo,g,setQ:q=>{Q=q;quality()},R,info:()=>({calls:R.info.render.calls,tri:R.info.render.triangles}),LOG,step,draw,act,enter,begin,S,cam,spots:()=>spots().map(s=>s.id),spot:i=>spots().find(s=>s.id==i),combine:(a,b)=>g.combine(a,b),st:()=>({F,inv,cur,busy,ending}),til,night,actors,hint:()=>g.hint(),setF:o=>Object.assign(F,o),hud,hit,proj};else loop();
 $('fade').style.opacity=0;try{const q=sessionStorage.getItem('ms_start');sessionStorage.removeItem('ms_start');if(q){const d=JSON.parse(q);begin(d.ch?d:null)}}catch{}}catch(e){console.error(e);$('fade').style.opacity=0;$('bStart').textContent='Laden fehlgeschlagen'}})();
