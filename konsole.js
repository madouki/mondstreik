/* Konsole und Fernseher: Speicher sparen (Xbox Edge) und Steuerung mit dem Controller */
const Q_=location.search,UA=navigator.userAgent;
export const XB=/\bXbox\b/i.test(UA)||/[?&]xbox/.test(Q_);
export const ALT=XB&&/Xbox One/i.test(UA)&&!/Series/i.test(UA)||/[?&]xbox=alt/.test(Q_);
let kn=0;try{kn=+sessionStorage.getItem('ms_knapp')||0}catch{}
export const KNAPP=kn;
// hoechstens so viele Bildpunkte rechnen (1080p waeren 2,07 Mio.)
export const PUNKTE=(ALT?7.5e5:1.25e6)*.62**Math.min(kn,3);
if(XB)document.documentElement.classList.add('tv');

/* Geht der Grafikspeicher aus, faengt sich das Spiel selbst: eine Stufe sparsamer neu starten, am letzten Stand */
export function rettung(cv,stand){cv.addEventListener('webglcontextlost',e=>{e.preventDefault();try{if(kn>3)return;const d=stand();if(d)sessionStorage.setItem('ms_start',JSON.stringify(d));sessionStorage.setItem('ms_knapp',kn+1)}catch{}const p=document.createElement('p');p.id='rett';p.textContent='Kurz Luft holen, gleich geht es weiter …';document.body.append(p);setTimeout(()=>location.reload(),900)})}

/* Texturen: nur Rot und Gruen, ohne Leinwand im Hauptspeicher */
export function rg(c,THREE){const w=c.width,h=c.height,s=c.getContext('2d').getImageData(0,0,w,h).data,d=new Uint8Array(w*h*2);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,o=((h-1-y)*w+x)*2;d[o]=s[i];d[o+1]=s[i+1]}c.width=c.height=0;const t=new THREE.DataTexture(d,w,h,THREE.RGFormat,THREE.UnsignedByteType);t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;t.roh=d;t.onUpdate=()=>{t.image={data:null,width:w,height:h}};return t}
export function alsBild(t){if(!t.roh)return t.image;const{width:w,height:h}=t.image,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),I=x.createImageData(w,h),d=t.roh;for(let y=0;y<h;y++)for(let q=0;q<w;q++){const i=(y*w+q)*4,o=((h-1-y)*w+q)*2;I.data[i]=d[o];I.data[i+1]=d[o+1];I.data[i+3]=255}x.putImageData(I,0,0);return c}
export const leeren=t=>{t.onUpdate=()=>{const c=t.image;if(c?.getContext)c.width=c.height=0};return t};
/* Modelle: nach dem Hochladen zur Grafikkarte braucht der Hauptspeicher die Punkte nicht mehr */
const N8=new Uint8Array(0);function weg(){this.array=N8}
export function schlankGeo(o){const g=o.geometry;g.computeBoundingBox();g.computeBoundingSphere();for(const a of[g.index,...Object.values(g.attributes)]){const b=a&&(a.isInterleavedBufferAttribute?a.data:a);b?.onUpload(weg)}}

/* Ton: Geraeusche einkanalig und nur die zuletzt gebrauchten, Musik als Strom statt entpackt */
export function mono(b,AC){if(b.numberOfChannels<2)return b;const m=AC.createBuffer(1,b.length,b.sampleRate),d=m.getChannelData(0),l=b.getChannelData(0),r=b.getChannelData(1);for(let i=0;i<d.length;i++)d[i]=(l[i]+r[i])*.5;return m}
export function lager(max){const m=new Map;let s=0;return{get(u){const e=m.get(u);if(e){m.delete(u);m.set(u,e)}return e?.b},set(u,b){const z=b.length*b.numberOfChannels*4;m.set(u,{b,z});s+=z;for(const[k,e]of m){if(s<=max||k==u)break;m.delete(k);s-=e.z}}}}
const stroeme=new Set;
export class Strom{constructor(AC,url,L){this.AC=AC;this.url=url;this.L=L;this.aus=AC.createGain();this.v=.06;this.rate=1;const me=this;this.playbackRate={get value(){return me.rate},setTargetAtTime(r){me.rate=r;for(const e of[me.a,me.b])if(e)e.el.playbackRate=r}};stroeme.add(this)}
 neu(o){const el=new Audio;el.crossOrigin='anonymous';el.preload='auto';el.src=this.url;el.preservesPitch=false;el.playbackRate=this.rate;const s=this.AC.createMediaElementSource(el),g=this.AC.createGain();s.connect(g).connect(this.aus);if(o>.01)el.currentTime=o;return{el,s,g}}
 frei(e){if(!e)return;e.el.pause();e.el.removeAttribute('src');e.el.load();e.s.disconnect();e.g.disconnect()}
 connect(n){return this.aus.connect(n)}
 start(o=0){this.a=this.neu(o);this.spiel();if(this.L)this.uhr=setInterval(()=>this.naht(),40)}
 spiel(){if(this.tot||!this.a||!this.a.el.paused)return;this.a.el.play().catch(()=>{})}
 // Schleife ohne Loch: das zweite Stueck wird vorher bereitgelegt und genau an der Naht eingeblendet
 naht(){const a=this.a;if(!a||this.dran)return;const r=(this.L+.1-a.el.currentTime)/this.rate;if(r<8&&!this.b)this.b=this.neu(.1);if(r>this.v||!this.b)return;this.dran=1;const b=this.b,t0=performance.now(),da=()=>{if(this.tot)return;const t=this.AC.currentTime;this.v=Math.min(.2,this.v*.5+.5*(performance.now()-t0)/1000);b.g.gain.setValueAtTime(0,t);b.g.gain.linearRampToValueAtTime(1,t+.03);a.g.gain.setValueAtTime(1,t);a.g.gain.linearRampToValueAtTime(0,t+.03);this.a=b;this.b=null;this.dran=0;setTimeout(()=>this.frei(a),120)};b.g.gain.value=0;b.el.addEventListener('playing',da,{once:true});b.el.play().catch(()=>{this.dran=0})}
 stop(t=0){setTimeout(()=>{this.tot=1;clearInterval(this.uhr);this.frei(this.a);this.frei(this.b);this.a=this.b=null;this.aus.disconnect();stroeme.delete(this)},Math.max(0,(t-this.AC.currentTime)*1000))}}
export const wecken=AC=>{if(AC.state!='running')AC.resume();for(const s of stroeme)s.spiel()};
/* Stimmen: nur den gebrauchten Satz holen, nie die ganze Datei behalten */
export async function stueck(u,o,n){const r=await fetch(u,{headers:{Range:`bytes=${o}-${o+n-1}`}});if(!r.ok)throw Error(u);const b=await r.arrayBuffer();return r.status==206?b:b.slice(o,o+n)}

/* ---------- Controller ----------
   Linker Stick: Zeiger, Steuerkreuz: springt zum naechsten Ding, A: klicken, X: begaffen, B: zurueck oder Gespraech ueberspringen,
   Y: umschauen, LB und RB: Verb waehlen, rechter Stick: blaettern */
export function controller(api){const $=i=>document.getElementById(i),cv=$('c'),z=document.createElement('div');z.id='zeig';z.hidden=true;z.innerHTML='<svg viewBox="0 0 32 32" shape-rendering="crispEdges"><path d="M13 0h6v12h-6zM13 20h6v12h-6zM0 13h12v6H0zM20 13h12v6H20z" fill="#0c0520"/><path d="M15 2h2v8h-2zM15 22h2v8h-2zM2 15h8v2H2zM22 15h8v2h-8z" fill="#fff3d6"/></svg>';document.body.append(z);
 let x=innerWidth/2,y=innerHeight*.45,an=0,vor=[],t0=0,maus=-1e9,unter=null,wo='',dT=0,dR='',kl=0,klx=0,kly=0,n=0,sc=0;
 addEventListener('pointermove',e=>{if(e.isTrusted&&(e.movementX||e.movementY)){maus=performance.now();if(an){an=0;z.hidden=true;document.documentElement.classList.remove('pad');treffer(null)}}},true);addEventListener('pointerdown',e=>{if(e.isTrusted)maus=performance.now()},true);
 const da=e=>e&&!e.disabled&&e.offsetParent!==null&&getComputedStyle(e).visibility!='hidden',W='button,input,select,summary';
 const lage=()=>{const p=[...document.querySelectorAll('.panel:not([hidden])')].at(-1);if(p)return[p.id,p];if(!$('ask').hidden)return['ask',$('ask')];if(!$('end').hidden)return['end',$('end')];if(!$('title').hidden)return['title',$('title')];return['spiel',null]};
 const zeig=e=>{x=Math.min(innerWidth-4,Math.max(4,x));y=Math.min(innerHeight-4,Math.max(4,y));z.style.transform=`translate(${x}px,${y}px)`};
 const ev=(el,t,o={})=>el.dispatchEvent(new PointerEvent(t,{bubbles:t!='pointerenter'&&t!='pointerleave',cancelable:true,clientX:x,clientY:y,pointerType:'mouse',pointerId:77,...o}));
 const treffer=e=>{z.classList.toggle('auf',!!e&&e.type!='range');if(e===unter)return;if(unter){unter.classList.remove('pz');ev(unter,'pointerleave')}unter=e;if(e){e.classList.add('pz');ev(e,'pointerenter')}};
 const schau=()=>{const e=document.elementFromPoint(x,y),b=e?.closest('button,input,select,summary,label');treffer(da(b)?b:null);if(e==cv)ev(cv,'pointermove');else if(!unter&&!e?.closest('#bar'))api.nichts();return e};
 const mitte=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
 const setze=e=>{e.scrollIntoView({block:'nearest'});[x,y]=mitte(e);zeig();schau()};
 function spring(dx,dy){const[,k]=lage(),L=[];if(unter?.type=='range'&&dx){unter.value=+unter.value+dx*(+unter.step||.05);unter.dispatchEvent(new Event('input',{bubbles:true}));return}
  for(const e of(k||document).querySelectorAll(k?W:'#top button,#verbs button,#inv button,#probe'))if(da(e))L.push([...mitte(e),e]);if(!k&&!api.fest())for(const p of api.ziele())if(p[2]<1&&p[0]>8&&p[0]<innerWidth-8&&p[1]>8&&p[1]<api.hoehe()-4)L.push(p);
  let b,bd=1e9;for(const p of L){const l=(p[0]-x)*dx+(p[1]-y)*dy,q=Math.abs((p[0]-x)*dy)+Math.abs((p[1]-y)*dx);if(l<9||q>l*4+40)continue;const d=l+q*1.7;if(d<bd){bd=d;b=p}}if(!b)return;if(b[2]?.nodeType)setze(b[2]);else{x=b[0];y=b[1];zeig();schau()}}
 function klick(){const e=schau(),m=lage()[0];if(m=='spiel'&&api.skip()){ev(cv,'pointerdown',{button:0});return}
  if(unter){const u=unter;if(u.tagName=='SELECT'){u.selectedIndex=(u.selectedIndex+1)%u.options.length;u.dispatchEvent(new Event('change',{bubbles:true}))}else if(u.type!='range')u.click();return}
  if(e==cv){const t=performance.now();if(t-kl<380&&Math.hypot(x-klx,y-kly)<50){kl=0;ev(cv,'dblclick');return}kl=t;klx=x;kly=y;ev(cv,'pointerdown',{button:0})}else if(e?.classList?.contains('panel'))e.click()}
 const knopf=c=>document.body.dispatchEvent(new KeyboardEvent('keydown',{code:c,bubbles:true,cancelable:true}));
 function druck(i){api.wach();if(i==0)klick();else if(i==1)knopf('Escape');else if(i==2){schau();if(unter)ev(unter,'contextmenu');else ev(cv,'contextmenu')}else if(i==3){if(lage()[0]=='spiel')api.umschau()}else if(i==4||i==5){if(lage()[0]=='spiel'&&!api.fest()){const L=[...$('verbs').children],j=L.findIndex(b=>b.classList.contains('on')),k=i==5?j+1:j<0?L.length-1:j-1;if(k<0||k>=L.length)L[j].click();else L[k].click();schau()}}else if(i==8)(lage()[0]=='note'?()=>knopf('Escape'):lage()[0]=='spiel'?()=>$('bNote').click():()=>{})();else if(i==9){if(lage()[0]=='set')knopf('Escape');else if(/spiel|title/.test(lage()[0]))$('bSet').click()}}
 return dt=>{const G=navigator.getGamepads?.();if(!G)return;let g=null;for(const p of G)if(p?.connected&&(!g||p.buttons.some(b=>b.pressed)))g=p;if(!g)return;const t=performance.now();
  const B=g.buttons.map(b=>b.pressed||b.value>.5),a=g.axes,ze=v=>Math.abs(v)<.2?0:(Math.abs(v)-.2)/.8*Math.sign(v),dx=ze(a[0]||0),dy=ze(a[1]||0),ry=ze(a[3]||0),rege=B.some(Boolean)||dx||dy||ry;
  // Faehrt der Browser selbst mit dem Zeiger (Browsersteuerung), haelt sich das Spiel heraus: sonst zaehlte jeder Druck doppelt
  if(t-maus<700){vor=B;return}
  if(rege&&!an){an=1;z.hidden=false;document.documentElement.classList.add('pad');zeig()}if(!an){vor=B;return}
  const[m,k]=lage();if(m!=wo){wo=m;if(k){const e=[...k.querySelectorAll(m=='title'?'#bCont,#bStart':W)].find(da);if(e)setze(e)}}
  if(dx||dy){const l=Math.min(1,Math.hypot(dx,dy)),v=innerWidth*(.1+.75*l*l)*(unter||api.heiss()?.5:1)*dt;x+=dx/Math.hypot(dx,dy)*v;y+=dy/Math.hypot(dx,dy)*v;zeig();schau()}else if(!(++n%6))schau();
  if(ry&&k){sc=1;for(const e of[k.firstElementChild,k])if(e&&e.scrollHeight>e.clientHeight+4){e.scrollTop+=ry*dt*900;break}}
  const r=B[12]?'o':B[13]?'u':B[14]?'l':B[15]?'r':'';if(r&&(r!=dR||t>dT)){dT=t+(r!=dR?380:150);api.wach();spring(r=='l'?-1:r=='r'?1:0,r=='o'?-1:r=='u'?1:0)}dR=r;
  for(const i of[0,1,2,3,4,5,8,9])if(B[i]&&!vor[i])druck(i);vor=B}}
