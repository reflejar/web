// Hero del inicio (portado de demo-inicio-final.html, mismos tiempos, tamaños y curvas).
// Dos capas con el mismo contenido (lila y negra): el haz entra por la derecha, pega en el punto del
// isotipo, rebota por las diagonales y cambia la tipografía del texto por grupos de letras.
// Sin JavaScript el HTML ya muestra el hero lila completo y quieto (.est); con movimiento reducido,
// lila estático con la frase completa.
(function(){
if(!document.getElementById('inicio'))return;
const A=[[27.23,58.63,-44.8],[33,53.48,-14.9],[33,62.83,0],[33,72.32,15],[26.51,67.84,45]],H=document.getElementById('inicio'),$=s=>H.querySelector(s),$$=(s,r=H)=>[...r.querySelectorAll(s)];
function bz(a,b,c,d){return x=>{if(x<=0)return 0;if(x>=1)return 1;let l=0,h=1,t=x;for(let i=0;i<20;i++){t=(l+h)/2;const q=3*a*t*(1-t)**2+3*c*t*t*(1-t)+t**3;q<x?l=t:h=t}return 3*b*t*(1-t)**2+3*d*t*t*(1-t)+t**3}}
const out=bz(.16,1,.3,1),sig=bz(.6,0,.15,1),ent=bz(.45,.05,.6,1),fO=bz(.1,.7,.3,1),fQ=bz(.35,.3,.3,1),fA=bz(.5,0,.2,1),mix=(a,b,u)=>a+(b-a)*u,p=(t,a,d,f)=>f((t-a)/d),cen=(x,y,s)=>`translate(${x*(1-s)} ${y*(1-s)}) scale(${s})`,SIM='*#&/+=?%{}[]';
/* PAL: las palabras que forma cada haz. Una entrada por haz, con las tres líneas del hero
   (título, segunda línea y bajada). Las MAYÚSCULAS son las letras que arman la palabra; una línea
   del título sin mayúsculas acompaña entera. Para sumar o sacar una frase, agregá o borrá una
   entrada: cada línea tiene que tener exactamente las mismas letras que TX, en el mismo orden. */
const TX=['Materializamos','tus ideas','Generamos infraestructura digital adaptada al contexto.'],PAL=[
 ['MATERIAlizamos','tus IDEAS','GENERAMOS infraestructura digital adaptada al conTEXTO.'],
 ['maTeRiAliZAMOS','tus ideas','generamos infraestRUcTurA DIGITAL adaptada al contexto.'],
 ['materializAMOs','TUs IDEAs','GENERAmos infraestructura digital adaptada al CONTEXTO.'],
 ['materiALIzAMOS','tus IDEAS','GENERAMOS infraestructura digital adaptada al coNtEXtO.'],
 ['MATERIALIZAmos','TUs IDEAs','generamos infraestructura digital ADAPTAda AL CONTEXTO.'],
 ['materiALiZAMOS','tus ideas','GENERAMOS infraESTRUCTURA digital adaptada al contexto.'],
 ['MATERIALizamos','tus IDEAS','generamos INFRAestructura DIGITAL adaptada al contexto.'],
 ['MATErializamos','tus IDEAS','GENERAMOS infraestructura digital aDApTAda al contexto.'],
 ['MATerialIZAMOS','tus ideas','generamos infraestructura digital aDApTAda AL CONTEXTO.'],
 ['materialIZAMOS','tus ideas','generamos infraESTRUCTURA DIGITAL adaptada al contexto.'],
 ['MATErializAMOS','tus IDEAS','GENERAMOS infraestructura digital adaptada al CONTEXTO.'],
 ['maTerialIZAmos','tus IDEAS','GENERAMOS infraestructura digital adaptada al conTEXTO.']];
let semilla=(Math.random()*1e9)|0;const az=()=>{semilla=(semilla*1664525+1013904223)>>>0;return semilla/4294967296},de=a=>a[az()*a.length|0],mezcla=a=>{for(let i=a.length-1;i>0;i--){const j=az()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* Formas de vestir una palabra: maneras de mezclar las familias del manual */
const VEST={T:m=>'T'.repeat(m),C:m=>'C'.repeat(m),B:m=>'B'.repeat(m),TI:m=>{const c=Math.max(1,Math.round(m*(.35+az()*.3)));return'T'.repeat(c)+'I'.repeat(m-c)},IT:m=>{const c=Math.max(1,Math.round(m*(.35+az()*.3)));return'C'.repeat(c)+'T'.repeat(m-c)},MIX:m=>{let q='',u='';while(q.length<m){let e;do e=de('TTCBI'.split(''));while(e===u);u=e;let n=2+(az()*3|0);if(m-q.length-n<2)n=m-q.length;q+=e.repeat(n)}return q}};
let esLibre=false,corregir=false,bolsa=[],vuelta=0,libre=3;
/* Cambio libre: no forma palabra. Mezcla las familias por tramos y a veces deja simbolos puestos hasta el proximo haz */
function suelto(){const sim=az()<.6;return TX.map((x,k)=>{const v=VEST.MIX(x.length).split(''),luz=az()<.5;if(k===2)return[...x].map((c,i)=>'R').map((c,i,a)=>c).map(((d,h)=>(c,i)=>i>=d&&i<d+h&&x[i]!==' '?de(['K','T','C']).replace(/./,q=>q==='T'?'T':q):c)(az()*34|0,6+az()*12|0)).map((c,i,a)=>c==='R'?'R':a.find(q=>q!=='R'));
 const cu=new Set();if(sim)for(let i=0,n=k?1+(az()*2|0):2+(az()*3|0);i<n;i++)cu.add(az()*x.length|0);return v.map((c,i)=>cu.has(i)&&x[i]!==' '?SIM[az()*SIM.length|0]:luz&&k===0&&(i/3|0)%2?'i':c)})}
function estado(base){if(--libre<=0){libre=3+(az()*2|0);esLibre=true;return suelto()}const t=TX.map(x=>[...x]),res=[];if(base||vuelta++%3===2){const f=de(['T','TI','MIX','IT','T']);return[VEST[f](14).split(''),VEST[de(f==='T'?['C','I_']:['T','C','I_'])==='C'?'C':f==='T'?'C':'T'](9).split(''),t[2].map((c,i)=>i>=46&&i<54?'I':'R')]}
 if(!bolsa.length)bolsa=mezcla(PAL.map((_,i)=>i));const P=PAL[bolsa.pop()];let luz=de(['i','r']);
 [0,1].forEach(k=>{const on=[...P[k]].map((c,i)=>c!==' '&&c===c.toUpperCase());if(!on.some(Boolean)){res[k]=VEST[de(['C','C','B','T'])](t[k].length).replace(/C/g,az()<.5?'I':'C').split('');return}let v=VEST[de(k?['T','T','C','IT']:['T','T','T','C','TI','IT','MIX','MIX','B'])](on.filter(Boolean).length);/* el resto no se aclara: la palabra siempre va en Titillium o negrita */v=v.replace(/I/g,'C');if(/C/.test(v)&&!/[TB]/.test(v))luz='r';let j=0;res[k]=on.map(o=>o?v[j++]:luz)});
 const f=de(['T','K','K','T','C']);res[2]=[...P[2]].map((c,i)=>/[a-z]/i.test(c)&&c===c.toUpperCase()?f:'r');return res}
/* Velocidad: arranca rapido y se va calmando; cada tanto, una rafaga corta. Devuelve los segundos hasta el proximo haz */
const ARRANQUE=[1.45,1.12,1.12,1.2,1.35,1.6,1.9,2.2];let rafaga=0,calma=5;
const RITMO=()=>{if(n<ARRANQUE.length)return ARRANQUE[n];if(rafaga>0){rafaga--;return 1.12}if(--calma<=0){calma=5+(az()*4|0);rafaga=1+(az()*2|0);return 1.12}return 2.2+az()*.9};let cada=4;                // segundos entre haces y haces entre cambios de color
const CAP={lila:$('.lila'),negro:$('.negro')},caps=[CAP.lila,CAP.negro];
const cx=document.createElement('canvas').getContext('2d');let G,L=[],est=0,tema='negro',cur=null,armado=false,pausa=false,n=0,reloj=0,visible=true;
caps.forEach(c=>$$('.v[data-t]',c).forEach(v=>{const k=+v.dataset.t;TX[k].split('').forEach((ch,i)=>{const e=document.createElement('i'),u=document.createElement('u');e.append(u);v.append(e);(L[k]=L[k]||[])[i]=L[k][i]||{ch,k,els:[]};L[k][i].els.push(e)})}));
const FT={T:f=>`900 ${f}px "Titillium Web"`,I:f=>`italic 500 ${f}px Lora`,R:f=>`400 ${f}px Lora`,B:f=>`700 ${f}px Lora`,C:f=>`italic 700 ${f}px Lora`},esS=s=>SIM.includes(s),fam=s=>s==='K'||esS(s)?'T':s.toUpperCase();
const ancho=(l,s)=>{const F=fam(s),f=l.k===2?G.fp:G.fs*(F==='T'?1:1.1);cx.font=FT[F](f);return cx.measureText(esS(s)?s:F==='T'?l.ch.toUpperCase():l.ch).width};
function poner(l,s){const F=fam(s);l.s=s;l.els.forEach(e=>{e.className=F+(s==='K'||esS(s)?' K':'');e.firstChild.textContent=esS(s)?s:F==='T'?l.ch.toUpperCase():l.ch})}
function ubicar(k){let x=0,r=0;L[k].forEach(l=>{if((l.r||0)!==r){r=l.r;x=0}const w=ancho(l,l.s);l.w=w;l.x=x;l.els.forEach(e=>{e.style.transform=`translate(${x}px,${(l.r||0)*1.5*(G.fp||0)}px)`;e.style.setProperty('--w',w+'px')});x+=w})}
function renglones(max){const pal=[];let a=[];L[2].forEach(l=>{if(l.ch===' '){a.push(l);pal.push(a);a=[]}else a.push(l)});pal.push(a);const an=pal.map(p=>p.reduce((q,l)=>q+Math.max(ancho(l,'R'),ancho(l,'T')),0)),tot=an.reduce((a,b)=>a+b),n=Math.ceil(tot/max);let lim=max;for(let q=tot/n;q<=max;q+=8){let c=1,x=0;an.forEach(w=>{if(x+w>q){c++;x=0}x+=w});if(c<=n){lim=q;break}}let x=0,r=0;pal.forEach((p,i)=>{if(x+an[i]>lim&&x){r++;x=0}x+=an[i];p.forEach(l=>l.r=r)});$$('.p .v[data-t]').forEach(v=>v.style.setProperty('--ls-n',r+1))}
function medir(){const h=H.getBoundingClientRect(),W=h.width,Al=h.height,cel=W<992,ac=cel&&innerHeight<=500&&innerWidth>innerHeight,m=parseFloat(getComputedStyle(caps[0]).paddingLeft),top=59;G={W,H:Al,m,fs:parseFloat(getComputedStyle($('.lila .h1')).fontSize),fp:parseFloat(getComputedStyle($('.lila .p')).fontSize)};G.max=cel&&!ac?W-2*m:W*(ac?.66:.7)-m;renglones(cel&&!ac?W-2*m:W*(ac?.62:.66)-m);const x=$('.lila .x').getBoundingClientRect();
 let w,X,cy;if(cel&&!ac){const li=x.top-h.top-top;const tr=$('.tr').getBoundingClientRect().width,al=li*.46;w=Math.min(W*.36,al*105/125.5,240);X=tr+(W-tr-w)*.5;cy=top+li-w*.6-Math.max(26,li*.07)}else{w=ac?Math.min(W*.18,140):Math.min(230,W*.155);X=W-m-w-(ac?10:W*.035);cy=ac?top+(Al-top)/2-8:(x.top+x.bottom)/2-h.top}
 G.s=w/105;G.x=X;G.y=cy-62.75*G.s;G.px=X+11.72*G.s;G.py=cy;G.gx0=X+100*G.s;
 $$('.guia').forEach(g=>g.setAttribute('d',`M${W} ${cy}H${G.gx0}M${X+37*G.s} ${G.y-4}V${cel&&!ac?top:Math.max(top+4,G.y-w*.62)}M${X+37*G.s} ${G.y+125.5*G.s+4}V${Math.max(G.y+125.5*G.s+4,Math.min(G.y+125.5*G.s+w*.62,cel&&!ac?x.top-h.top-10:1e4))}`));
 const tw=$('.tr').getBoundingClientRect().width,e=cel?tw/172:tw/344;$$('pattern').forEach(q=>q.setAttribute('patternTransform',`scale(${e})`));
 $$('.iso').forEach(q=>q.setAttribute('transform',`translate(${G.x} ${G.y}) scale(${G.s})`));const b=$('.tec');b.style.left=G.px-22+'px';b.style.top=G.py-22+'px';[0,1,2].forEach(ubicar)}
/* Texto: las letras que cambian pasan por simbolos, de la mas cercana a la luz a la mas lejana */
let tareas=[];
function cambiar(t0,E,vel){const c=1/vel;[0,1].forEach(k=>{const w=q=>L[k].reduce((a,l,i)=>a+ancho(l,q[i]),0);if(w(E[k])>G.max)E[k]=E[k].map(s=>s==='i'||s==='r'?s:'T')});
 const modo=de(['luz','luz','izq','centro','azar']);E.forEach((q,k)=>L[k].forEach((l,i)=>{const s=q[i];if(s===l.s)return;if(l.ch===' '){tareas.push({l,k,s,t:t0+.2*c,dur:0,v:0});return}
 const u=(G.m+l.x)/G.W,ret=k===2?.12+az()*.4:modo==='luz'?(1-u)*.46:modo==='izq'?u*.46:modo==='centro'?Math.abs(i/L[k].length-.5)*.8:az()*.46,F=fam(s)!==fam(l.s)||esS(s)||esS(l.s),paso=F&&k<2&&az()<.4;
 tareas.push({l,k,s:paso?de(['T','B','C','I']):s,t:t0+ret*c,dur:F?c*(k===2?.09:.09+(az()*2|0)*.075):0,v:0});if(paso)tareas.push({l,k,s,t:t0+(ret+.3+az()*.2)*c,dur:.08*c,v:0})}))}
/* Tocar una letra del titulo: cambia de familia y vuelve */
function tocar(k,xx){const l=L[k].find(l=>xx>=l.x&&xx<l.x+l.w);if(!l||l.ch===' '||esS(l.s)||reloj-(l.toque||-9)<1||tareas.some(a=>a.l===l))return;l.toque=reloj;const s=l.s,o=de('TBCIR'.split('').filter(q=>q!==fam(s)));tareas.push({l,k,s:o,t:reloj,dur:.09,v:0},{l,k,s,t:reloj+.75,dur:.09,v:0,vuelve:o})}
function letras(t){let mover=new Set();tareas=tareas.filter(a=>{if(t<a.t)return true;const u=t-a.t;if(a.vuelve&&a.l.s!==a.vuelve)return false;if(u<a.dur){const j=Math.floor(u/.085);if(a.v!==j+1){a.v=j+1;a.l.els.forEach(e=>{e.classList.add('S');e.dataset.s=SIM[(a.l.ch.charCodeAt(0)*7+j*5+Math.floor(a.t*10))%SIM.length]})}return true}poner(a.l,a.s);mover.add(a.k);return false});mover.forEach(ubicar)}
/* Un haz: entra por la derecha, pega en el punto, destella parejo y dispara el cambio */
const D=.5,HIT=D,B=HIT+.07;
function haz(t,primera){const s=G.s,x0=(G.W-G.x)/s+2,b=mix(x0,11.72,p(t,0,D,ent)),a=mix(x0,11.72,p(t,D*.5,D*.8,bz(.5,0,.4,1))),g=Math.min(2.6,4/s);
 caps.forEach(c=>{const q=k=>c.querySelector(k),h=q('.hz');h.setAttribute('d',`M${a} 62.75H${b}`);h.style.strokeWidth=g;h.style.display=a-b<.05||t<=0?'none':'';
 const base=armado&&!primera;
 const n1=p(t,HIT-.03,.35,out),n2=p(t,B+.42,.4,sig);q('.dn').setAttribute('transform',cen(11.72,62.75,n1));q('.dn').style.display=n1&&n2<1?'':'none';q('.db').setAttribute('transform',cen(11.72,62.75,n2));q('.db').style.display=n2?'':'none';q('.d0').style.display=base&&(n1<1||n2>=1)?'':'none';
 const v=p(t,B,.36,out),vb=p(t,B+.3,.5,sig),bar=(k,u,on)=>{q(k).setAttribute('transform',`translate(0 ${62.75*(1-u)}) scale(1 ${u})`);q(k).style.display=on?'':'none'};bar('.bn',v,v&&vb<1);bar('.bar',vb,vb);q('.b0').style.display=base&&(v<1||vb>=1)?'':'none';
 [0,1].forEach(i=>{const[ox,oy,an]=A[i*4],w=an*Math.PI/180,pt=u=>`${ox+Math.cos(w)*mix(-6,125,u)} ${oy+Math.sin(w)*mix(-6,125,u)}`,o=p(t,B+.02,.55,fO),k=p(t,B+.13,.55,fQ),e=q('.r'+(i+1));e.style.display=o>0&&k<.995?'':'none';e.setAttribute('d',`M${pt(k)}L${pt(o)}`);e.style.strokeWidth=mix(g,g*.35,k)});
 $$('.r',c).forEach((r,i)=>{const[ox,oy,an]=A[i],d=Math.abs(i-2)*.035,f=u=>`translate(${ox} ${oy}) rotate(${an}) scale(${u} 1) rotate(${-an}) translate(${-ox} ${-oy})`,n=p(t,B+.03+d,.4,out),w=p(t,B+.48+d,.5,sig),[Z0,N,Z]=r.children;Z0.style.display=base&&(n<1||w>=1)?'':'none';N.style.display=n&&w<1?'':'none';Z.style.display=w?'':'none';N.setAttribute('transform',f(n));Z.setAttribute('transform',f(w))})})}
/* El color se abre en abanico desde el punto */
function abanico(u,c){if(u>=1){c.style.clipPath='';return}const an=u*181*Math.PI/180,R=G.W*2.4;if(u<=0){c.style.clipPath='inset(0 0 0 100%)';return}const P=[`${G.px}px ${G.py}px`];for(let i=0;i<=40;i++){const w=-an+2*an*i/40;P.push(`${G.px+Math.cos(w)*R}px ${G.py+Math.sin(w)*R}px`)}c.style.clipPath=`polygon(${P.join(',')})`}
function disparar(op={}){if(cur&&(reloj-cur.t0)*cur.v<1.6)return false;if(cur&&cur.viejo)cerrar();const color=op.color??((pideColor||--cada<=0)&&armado);pideColor=false;pideHaz=false;if(color||!armado)cada=3+(az()*2|0);n++;esLibre=false;const E=armado?estado():null;let dura=RITMO();if(esLibre)dura=1.12;else if(corregir)dura=Math.max(dura,1.9);const v=esLibre||corregir||dura<1.65?1.5:1.12;corregir=esLibre;cur={E,v,dura,t0:reloj,primera:!armado,color:color||!armado,hecho:false};if(cur.color){cur.nuevo=tema==='lila'?'negro':'lila';cur.viejo=tema;const c=CAP[cur.nuevo];caps.forEach(k=>k.classList.remove('arriba'));c.classList.add('arriba');abanico(0,c)}return true}
function cerrar(){if(!cur||!cur.color||cur.fin)return;abanico(1,CAP[cur.nuevo]);tema=cur.nuevo;cur.fin=true;H.classList.toggle('osc',tema==='negro')}
function cuadro(){const t=reloj;if(!cur||(!pausa&&(t-cur.t0>=cur.dura||((pideColor||pideHaz)&&(t-cur.t0)*cur.v>=1.6))))disparar();const u=(t-cur.t0)*cur.v;haz(u,cur.primera);if(u>=HIT&&!cur.hecho){cur.hecho=true;if(!cur.primera)cambiar(t,cur.E,cur.v);est++}
 if(cur.color&&!cur.fin){const a=p(u,B+.03,.85,fA);abanico(a,CAP[cur.nuevo]);if(a>.45)H.classList.toggle('osc',cur.nuevo==='negro');if(a>=1)cerrar()}if(u>1.63&&cur.primera&&!armado){armado=true;haz(u,false)}letras(t)}
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;let ult=null,corre=false,listo=false,enVista=true,yAnt=scrollY,subio=false,pideColor=false,pideHaz=false;
/* Se detiene fuera de la vista y con la pestaña oculta; el reloj se congela, así sigue sin saltos */
function rAF(m){if(!visible){corre=false;ult=null;return}if(ult!==null)reloj+=Math.min(.05,(m-ult)/1000);ult=m;cuadro();requestAnimationFrame(rAF)}
function arrancar(){visible=enVista&&!document.hidden;if(listo&&!quieto&&visible&&!corre){corre=true;ult=null;requestAnimationFrame(rAF)}}
function iniciar(){const E0=['T'.repeat(14),'I'.repeat(9),TX[2].replace(/./g,(c,i)=>i>=46&&i<54?'I':'R')];[0,1,2].forEach(k=>L[k].forEach((l,i)=>poner(l,E0[k][i])));H.classList.add('vivo','osc');CAP.negro.classList.add('arriba');$$('button[hidden]').forEach(b=>b.hidden=false);medir();
 if(quieto){tema='lila';H.classList.remove('osc');CAP.negro.classList.remove('arriba');CAP.lila.classList.add('arriba');armado=true;haz(9,false);return}listo=true;arrancar()}
/* Interaccion */
caps.forEach(c=>{const iso=c.querySelector('.iso');iso.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&armado)disparar({color:false})});iso.addEventListener('click',e=>{const c=e.target.classList.contains('punto');if(armado&&!disparar({color:c})&&c)pideColor=true});
 $$('.r',c).forEach((r,i)=>{const on=v=>caps.forEach(k=>k.querySelectorAll('.r')[i].classList.toggle('viva',v));r.addEventListener('pointerenter',()=>on(true));r.addEventListener('pointerleave',()=>on(false))})});
caps.forEach(c=>$$('.h1',c).forEach(q=>q.addEventListener('pointermove',e=>{const b=q.getBoundingClientRect();tocar(e.clientY-b.top<b.height/2?0:1,e.clientX-b.left)})));
$('.tec').onclick=()=>{if(armado&&!disparar({color:true}))pideColor=true};$('.pausa').onclick=e=>{pausa=!pausa;const b=e.currentTarget;b.setAttribute('aria-pressed',pausa);b.setAttribute('aria-label',pausa?'Reanudar animación':'Pausar animación')};
/* Al volver a la vista subiendo, un haz enseguida (salvo en pausa) */
addEventListener('scroll',()=>{if(scrollY!==yAnt)subio=scrollY<yAnt;yAnt=scrollY},{passive:true});
new IntersectionObserver(e=>{const antes=enVista,sube=subio;enVista=e[0].isIntersecting;if(enVista&&!antes&&sube&&armado&&!pausa&&!quieto&&!document.hidden){visible=true;if(!disparar())pideHaz=true}arrancar()}).observe(H);
document.addEventListener('visibilitychange',arrancar);
const remedir=()=>{if(!G)return;medir();if(cur)haz((reloj-cur.t0)*cur.v,cur.primera)};addEventListener('resize',remedir);addEventListener('orientationchange',()=>setTimeout(remedir,250));
/* Espera las fuentes antes de medir, como mucho 3 s */
Promise.race([Promise.all([document.fonts.load('900 40px "Titillium Web"'),document.fonts.load('italic 500 40px Lora'),document.fonts.load('italic 700 40px Lora'),document.fonts.load('700 40px Lora'),document.fonts.load('400 40px Lora'),document.fonts.ready]),new Promise(r=>setTimeout(r,3000))]).then(iniciar);
})();
