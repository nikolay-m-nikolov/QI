/* QI: избор на изложение (по изнесени лекции / по теми), увеличаване на чертеж. Ползва мястото на екрана от site.js. */
(()=>{'use strict';
const $$=(s,e=document)=>[...e.querySelectorAll(s)],B=document.body,id=x=>document.getElementById(x),M=window.QISITE,EN=document.documentElement.lang==='en';
const LS={g(k){try{return localStorage.getItem('qi.'+k)}catch(_){return null}},s(k,v){try{localStorage.setItem('qi.'+k,v)}catch(_){}}};
const lec=B.dataset.lec,part=B.dataset.them,here=lec?'lec':part?'them':null,hs=()=>/^#(ch|part)-/.test(location.hash);
/* страницата на лекция е изложение по лекции, страницата на част – по теми; другаде важи последният избор */
let ex=here||(LS.g('expo')==='them'?'them':'lec');if(here)LS.s('expo',here);
function apply(){B.classList.toggle('them',ex==='them');$$('[data-expo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.expo===ex)));M.points();M.where()}
function set(v){ex=v;LS.s('expo',v);apply()}
/* същото място в другото изложение -> [страница, място]. QI_TMAP: {страница на лекция: {котва: [част, котва в текста по теми]}} – точките и формулите;
   абзаците, фигурите и таблиците пазят котвата си, затова за тях се търси само страницата на точката, в която са */
function other(o=M.spot()){const T=window.QI_TMAP,home=['index'];if(!T)return home;const top=o.y!==undefined,x=top?null:id(o.i);
 const up=e=>{const c=[];for(let s=e&&e.closest('section[id^="sec-"]');s;s=s.parentElement.closest('section[id^="sec-"]'))c.push(s.id);return c};
 let F;if(lec){const m=T[lec]||{};F=k=>m[k]&&['t'+m[k][0],m[k][1]]}
 else{const R={};for(const l in T)for(const k in T[l]){const v=T[l][k];if(String(v[0])===part&&!(v[1] in R))R[v[1]]=[l,k]}F=k=>R[k]}
 const first=()=>{const f=$$('main section[id^="sec-"],main p[id]').map(e=>F(e.id)).find(Boolean);return f};
 if(top){const f=first();return f?[f[0]]:home}
 if(!x)return home;
 const own=/^(p|fig-|tab-)/,f=F(x.id);if(f)return own.test(x.id)?[f[0],o]:own.test(f[1])?[f[0],{i:f[1],d:4}]:[f[0],{...o,i:f[1]}];   // уводен абзац (p4-5, p13-6) е със същата котва, макар че в картата води до точката
 for(const k of up(x)){const g=F(k);if(g)return own.test(x.id)?[g[0],o]:[g[0],{i:g[1],d:4}]}
 if(!up(x).length){const g=first();if(g)return[g[0],{i:g[1],d:4}]} /* уводът на лекцията го няма в темите: води до първата ѝ точка там */
 return home}
/* отвореното меню за търсене се отваря и в другото изложение, със същата дума */
function go(v){const[p,o]=other(),s=M.sps(1),a=o||s.sp?{...(o||{y:0}),...s}:null;LS.s('expo',v);const ok=a&&M.pass(p,a);location.href=p+'.html'+(o&&!ok?'#'+o.i:'')}
document.addEventListener('click',e=>{const t=e.target.closest('[data-expo]');if(!t)return;M.shut();const v=t.dataset.expo;if(v===ex)return;
 if(here){go(v);return}
 const a=id('tf')&&M.spot();set(v);M.again();if(id('q')){location.reload();return}if(a){M.put(a);return}   // понятия: остава същото понятие
 const m=$$('main').find(x=>x.offsetParent),d=m?m.getBoundingClientRect().top-M.line():0;if(d<0)scrollBy(0,d-6)});
addEventListener('hashchange',()=>{if(hs()&&!here&&ex!=='them'){set('them');M.hold({i:location.hash.slice(1),d:4})}});
if(!here&&hs()&&ex!=='them')set('them');else apply();
/* връщане от друга страница (кеш на браузъра): изложението е това на страницата */
addEventListener('pageshow',()=>{if(here&&LS.g('expo')!==here){LS.s('expo',here)}else if(!here){const v=LS.g('expo')==='them'?'them':'lec';if(v!==ex){ex=v;apply();M.again()}}});
/* обяснения на бутоните за големина (за екранни четци) */
$$('[data-fs="-1"]').forEach(x=>x.setAttribute('aria-label',EN?'smaller text':'по-дребен текст'));$$('[data-fs="1"]').forEach(x=>x.setAttribute('aria-label',EN?'larger text':'по-едър текст'));
/* докосване на чертеж: отваря го увеличен (плъзга се във всички посоки); затваря се с докосване или Esc */
(()=>{const N=document.querySelector('main');if(!N||!here)return;let z=null;const off=()=>{if(z){z.remove();z=null}},big=i=>i.closest('.fg,.eq,.ctr')&&i.clientWidth>120;
 N.addEventListener('click',e=>{const i=e.target;if(i.tagName!=='IMG'||!i.classList.contains('tk')||i.closest('a')||!big(i))return;off();
  const w=Math.max(innerWidth*1.6,(+i.getAttribute('width')||i.clientWidth)*1.7);z=document.createElement('div');z.className='zoom';z.tabIndex=-1;z.setAttribute('role','dialog');z.setAttribute('aria-label',i.alt);
  z.innerHTML='<button type="button" aria-label="'+(EN?'Close':'Затвори')+'">✕</button><div></div>';const c=i.cloneNode();c.removeAttribute('width');c.removeAttribute('height');c.style.cssText='width:'+Math.round(w)+'px;height:auto;max-width:none;vertical-align:top';z.lastChild.append(c);
  B.append(z);z.firstChild.focus();z.scrollLeft=(z.scrollWidth-z.clientWidth)/2;z.addEventListener('click',off)});
 addEventListener('keydown',e=>{if(e.key==='Escape')off()});
 /* знак върху чертеж, който на този екран е силно смален */
 const mark=()=>$$('.fg').forEach(f=>{const i=f.querySelector('img.tk:not(.ti)');if(i&&i.clientWidth)f.classList.toggle('zm',i.clientWidth<.62*(+i.getAttribute('width')||0))});mark();let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(mark,200)});
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-all],[data-set],.outline h2,.outline h3'))setTimeout(mark,60)})})();
/* таблица, по-широка от екрана: превърта се и с клавиатура */
{const tw=()=>$$('.tw').forEach(x=>{if(x.scrollWidth>x.clientWidth+2)x.tabIndex=0;else x.removeAttribute('tabindex')});tw();let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(tw,250)});addEventListener('load',()=>setTimeout(tw,1500))}
window.QIEXP={other,expo:()=>ex};
})();
