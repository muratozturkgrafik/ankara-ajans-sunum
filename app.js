const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const box=$('#scroll'),S=$$('.s'),stage=$('#stage'),menu=$('#menu'),menuBtn=$('#menuBtn');
let now=-1,hedef=-1,hedefT=-1e9,bekle=false;
const press=(all,b)=>all.forEach(x=>x.setAttribute('aria-pressed',x===b));

/* gecis */
const go=i=>{i=Math.max(0,Math.min(S.length-1,i));hedef=i;hedefT=performance.now();bekle=true;box.scrollTo({top:S[i].offsetTop,behavior:calm?'auto':'smooth'})};
$('#menuList').innerHTML=S.map((s,i)=>`<li><a href="#${s.id}"><i>${String(i+1).padStart(2,'0')}</i>${s.dataset.t.replace('&','&amp;')}</a></li>`).join('');
const toggle=o=>{menu.hidden=!o;menuBtn.setAttribute('aria-expanded',o);box.inert=o;stage.classList.toggle('at-surec',!o&&S[now]?.id==='surec')};
menuBtn.onclick=()=>toggle(menu.hidden);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();toggle(false);const i=S.findIndex(s=>'#'+s.id===a.getAttribute('href'));bekle=false;box.scrollTo({top:S[i].offsetTop,behavior:'auto'})});
box.addEventListener('scrollend',()=>{if(!bekle)return;const y=S[hedef].offsetTop;if(Math.abs(box.scrollTop-y)>4)box.scrollTo({top:y,behavior:calm?'auto':'smooth'});else bekle=false});
['wheel','touchstart'].forEach(e=>box.addEventListener(e,()=>bekle=false,{passive:true}));
const adim=d=>go((performance.now()-hedefT<700?hedef:now)+d);
$('#next').onclick=()=>{toggle(false);adim(1)};$('#prev').onclick=()=>{toggle(false);adim(-1)};
addEventListener('keydown',e=>{
  if(e.key==='Escape')return toggle(false);
  if($('#box').open||!menu.hidden)return;
  if(e.key===' '&&e.target.closest('button,a'))return;
  const d={ArrowDown:1,PageDown:1,' ':1,ArrowUp:-1,PageUp:-1}[e.key];
  if(d){e.preventDefault();adim(d)}
  if(e.key==='Home')go(0);if(e.key==='End')go(S.length-1);
});
function active(i){
  if(i===now)return;now=i;const s=S[i];s.classList.add('in');
  $('#count').textContent=String(i+1).padStart(2,'0');$('#name').textContent=s.dataset.t;
  $('#bar').style.transform=`scaleX(${(i+1)/S.length})`;stage.classList.toggle('last',i===S.length-1);stage.classList.toggle('at-surec',s.id==='surec'&&menu.hidden);
  $('#prev').disabled=!i;$('#next').disabled=i===S.length-1;
  $$('#menuList a').forEach((a,k)=>a.setAttribute('aria-current',k===i));
  history.replaceState(null,'','#'+s.id);
  s.id==='cafeco'&&!calm?play():vid.pause();
  if(s.id==='biz')count();
}
S.forEach(s=>$$('[data-a]',s).forEach((e,k)=>e.style.setProperty('--d2',k*.09+'s')));

/* kapak: isik */
const cover=S[0];let held=0;
const light=(x,y)=>{cover.style.setProperty('--x',x+'%');cover.style.setProperty('--y',y+'%')};
const move=e=>{held=performance.now();const r=cover.getBoundingClientRect();light((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)};
cover.addEventListener('pointermove',move);cover.addEventListener('pointerdown',move);
if(!calm)(function drift(t){if(now===0&&t-held>2500)light(52+34*Math.sin(t/1900),34+17*Math.sin(t/1300));requestAnimationFrame(drift)})(0);

/* rakamlar */
let counted=calm;
function count(){if(counted)return;counted=true;const t0=performance.now();(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/1300)),e=1-(1-k)**3;$$('[data-n]').forEach(b=>b.textContent=Math.round(b.dataset.n*e)+'+');if(k<1)requestAnimationFrame(f)})(t0)}

/* hizmetler */
$$('.it button').forEach(b=>b.onclick=()=>{const it=b.closest('.it'),o=!it.classList.contains('open');$$('.it').forEach(x=>{const y=x===it&&o;x.classList.toggle('open',y);$('button',x).setAttribute('aria-expanded',y)})});

/* surec */
const P=[['Görüşme','Sizi dinliyor, neye ihtiyacınız olduğunu birlikte belirliyoruz.'],['Planlama','Fikri buluyor, neyi ne zaman yapacağımızı netleştiriyoruz.'],['Üretim','Tasarlıyor, çekiyor, basıyor ve yayına hazırlıyoruz.'],['Sonuç','Sonuçları takip ediyor, gerekeni iyileştiriyoruz.']];
const st=$$('#steps button');
st.forEach((b,i)=>b.onclick=()=>{press(st,b);$('#pN').textContent='0'+(i+1);$('#pT').textContent=P[i][0];$('#pD').textContent=P[i][1];if(!calm)$('.panel').animate([{opacity:.35,transform:'translateX(5%)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})});

/* alfella */
const lamp=$('#lamp');
lamp.onclick=()=>{const o=$('#alfella').classList.toggle('lit');lamp.setAttribute('aria-pressed',o);$('span',lamp).textContent=o?'Işığı söndür':'Işığı yak'};

/* cafe co */
var vid=$('#vid');const vb=$$('#vids button');let vi=0;
const src=i=>{vi=i;press(vb,vb[i]);vb[i].style.setProperty('--p',0);const n=vb[i].dataset.v;vid.poster=`assets/video/${n}.webp`;vid.src=`assets/video/${n}.mp4`};
function play(){if(!vid.getAttribute('src'))src(0);vid.play().catch(()=>{})}
vb.forEach((b,i)=>b.onclick=()=>{src(i);play()});
const isaret=()=>$('#cafeco').classList.toggle('durdu',vid.paused&&!vid.ended);vid.onplay=vid.onpause=isaret;if(calm)isaret();
vid.onended=()=>{src((vi+1)%vb.length);play()};
vid.ontimeupdate=()=>{if(vid.duration)vb[vi].style.setProperty('--p',vid.currentTime/vid.duration)};
$('#play').onclick=()=>vid.paused?play():vid.pause();
document.addEventListener('visibilitychange',()=>document.hidden?vid.pause():S[now]?.id==='cafeco'&&!calm&&play());

/* voyager */
const vo=$$('#voy button'),vt=['Ürünleri kolayca bulunan, sade ve güven veren bir web sitesi.','Zemin kaplamalarını tek bir katalogda topladık.'];
vo.forEach((b,i)=>b.onclick=()=>{press(vo,b);$$('.swap img').forEach((m,k)=>m.classList.toggle('on',k===i));$('.swap button').dataset.src=['voyager-web','voyager-katalog'][i];$('#voyP').textContent=vt[i]});

/* froyog: kart destesi */
const deck=$('#deck');let C=$$('img',deck),drag=null,busy=false;
const lay=(dx=0)=>C.forEach((c,i)=>{c.style.zIndex=C.length-i;c.style.transition=drag?'none':'transform .45s cubic-bezier(.2,.8,.2,1),opacity .3s';const k=Math.min(i,3);c.style.opacity=i>3?0:1;c.style.transform=i?`translate(${k*3.2}%,${-k*2.4}%) scale(${1-k*.05}) rotate(${k*2.2}deg)`:`translateX(${dx}px) rotate(${dx/22}deg)`});
let bitir=null;const toss=d=>{if(busy)bitir();busy=true;drag=null;const c=C[0];c.style.transition='transform .35s ease-in,opacity .35s';c.style.transform=`translateX(${d*130}%) rotate(${d*22}deg)`;c.style.opacity=0;const t=setTimeout(()=>bitir(),calm?0:330);bitir=()=>{clearTimeout(t);C.push(C.shift());c.style.transition='none';lay();busy=false}};
lay();
deck.onpointerdown=e=>{if(busy)return;drag={x:e.clientX,d:0};deck.setPointerCapture(e.pointerId)};
deck.onpointermove=e=>{if(drag){drag.d=e.clientX-drag.x;lay(drag.d)}};
deck.onpointerup=()=>{if(!drag)return;const d=drag.d;drag=null;Math.abs(d)>55?toss(Math.sign(d)):lay()};
deck.onpointercancel=()=>{drag=null;lay()};
$('#deckNext').onclick=()=>toss(1);

/* diger isler */
const li=$$('#list button'),view=$('#view');
li.forEach(b=>b.onclick=()=>{press(li,b);const m=$('img',view);m.style.opacity=0;view.dataset.src=b.dataset.src;setTimeout(()=>{m.src=`assets/img/${b.dataset.src}.webp`;m.alt=b.firstChild.textContent+' çalışması';m.style.objectPosition=b.dataset.pos||'';m.decode().catch(()=>{}).then(()=>m.style.opacity=1)},calm?0:180)});

/* buyuk gorsel */
const dlg=$('#box');
document.addEventListener('click',e=>{const b=e.target.closest('.thumbs button,.swap button,#view');if(!b)return;const m=$('img',dlg);m.src=`assets/img/${b.dataset.src}.webp`;m.alt=($('img.on',b)||$('img',b)).alt;dlg.showModal()});
dlg.onclick=e=>{if(e.target.tagName!=='IMG')dlg.close()};

/* baslangic */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)active(S.indexOf(e.target))}),{root:box,threshold:.55});
const h0=S.findIndex(s=>'#'+s.id===location.hash);
if(h0>0)box.scrollTop=S[h0].offsetTop;
S.forEach(s=>io.observe(s));
addEventListener('resize',()=>{if(now>=0)box.scrollTop=S[now].offsetTop});
