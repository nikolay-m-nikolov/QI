/* QI: избор на изложение (по изнесени лекции / по теми), увеличаване на чертеж. Ползва мястото на екрана от site.js. */
(()=>{'use strict';
const $$=(s,e=document)=>[...e.querySelectorAll(s)],B=document.body,id=x=>document.getElementById(x),M=window.QISITE,EN=document.documentElement.lang==='en';
const LS={g(k){try{return localStorage.getItem('qi.'+k)}catch(_){return null}},s(k,v){try{localStorage.setItem('qi.'+k,v)}catch(_){}}};
const lec=B.dataset.lec,part=B.dataset.them,here=lec?'lec':part?'them':null;
/* страницата на лекция е изложение по лекции, страницата на тема – по теми; другаде важи последният избор */
let ex=here||(LS.g('expo')==='them'?'them':'lec');if(here)LS.s('expo',here);
function apply(){B.classList.toggle('them',ex==='them');$$('[data-expo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.expo===ex)));M.points();M.where();M.near()}
function set(v){ex=v;LS.s('expo',v);apply()}
/* същото място в другото изложение -> [страница, място]. QI_TMAP: {страница на лекция: {котва: [тема, котва в темата]}} – точките и формулите; абзаците, фигурите и таблиците пазят котвата си
   и са на страницата на точката, в която са (изключенията са в таблицата). От началото и от съдържанието – началото на другия списък */
function other(o=M.spot()){const T=window.QI_TMAP,home=['index'],p=o.p,n=(/^t(\d+)$/.exec(p||'')||[])[1];if(!T||!p)return home;const x=M.el(p,o.i),own=/^(p|fig-|tab-|th-)/;
 let F;if(n){const R={};for(const l in T)for(const k in T[l]){const v=T[l][k];if(String(v[0])===n&&!(v[1] in R))R[v[1]]=[l,k]}F=k=>R[k]}else{const m=T[p]||{};F=k=>m[k]&&['t'+m[k][0],m[k][1]]}
 if(x&&!x.matches('.s0')){const k=M.ref(x).i,f=F(k);if(f)return[f[0],{...(own.test(k)&&f[1]!==k?{d:4}:o),p:f[0],i:f[1],r:1}];
  for(let e=x.parentElement.closest('section[id]');e;e=e.parentElement.closest('section[id]')){const g=F(M.ref(e).i);if(g)return own.test(k)?[g[0],{...o,p:g[0],i:k,r:1}]:[g[0],{p:g[0],i:g[1],d:4,r:1}]}}
 /* уводът на лекцията (планът) го няма в темите: води до първата ѝ точка там */
 const b=M.box(p),f=M.rows(M.MN()).filter(r=>r[0]===p).map(r=>F(r[1])).find(Boolean);return b&&f?[f[0],{p:f[0],i:f[1],d:4,h:1,r:1}]:home}
/* отвореното меню за търсене се отваря и в другото изложение, със същата дума */
function go(v){const[p,o]=other(),s=M.sps(1),a=o||s.sp?{...(o||{y:0}),...s}:null;LS.s('expo',v);const ok=a&&M.pass(p,a);location.href=p+'.html'+(o&&!ok?'#'+o.i:'')}
const hd=()=>{const o=M.spot();return o.p?o:null};
document.addEventListener('click',e=>{const t=e.target.closest('[data-expo]');if(!t)return;M.shut();const v=t.dataset.expo;if(v===ex)return;
 if(here||hd()){go(v);return}
 const a=id('tf')&&M.spot();set(v);M.again();if(id('q')){location.reload();return}if(a){M.put(a);return}   // понятия: остава същото понятие
 const m=$$('main').find(x=>x.offsetParent),d=m?m.getBoundingClientRect().top-M.line():0;if(d<0)scrollBy(0,d-6)});
apply();
/* старите котви на началната страница – лекция, част, глава – водят към същото място в списъка */
if(B.dataset.page==='index'){const m=/^#(?:lec-(l\d\d|p1)d?|part-(\d+)|ch-(\d+))$/.exec(location.hash),r=m&&m[3]&&M.rows(document.querySelector('main[data-k=them]')).find(r=>r[1]==='sec-'+m[3]),p=m&&(m[1]||(m[2]?'t'+m[2]:r&&r[0]));if(p)location.replace(p+'.html'+(r?'#'+r[1]:''))}
/* връщане от друга страница (кеш на браузъра): изложението е това на страницата */
addEventListener('pageshow',()=>{if(here&&LS.g('expo')!==here){LS.s('expo',here)}else if(!here){const v=LS.g('expo')==='them'?'them':'lec';if(v!==ex){ex=v;apply();M.again()}}});
/* обяснения на бутоните за големина (за екранни четци) */
$$('[data-fs="-1"]').forEach(x=>x.setAttribute('aria-label',EN?'smaller text':'по-дребен текст'));$$('[data-fs="1"]').forEach(x=>x.setAttribute('aria-label',EN?'larger text':'по-едър текст'));
/* докосване на чертеж: отваря го увеличен (плъзга се във всички посоки); затваря се с докосване или Esc */
(()=>{const N=document.querySelector('.wrap');if(!document.querySelector('main.all'))return;let z=null;const off=()=>{if(z){z.remove();z=null}},big=i=>i.closest('.fg,.eq,.ctr')&&i.clientWidth>120;
 N.addEventListener('click',e=>{const i=e.target;if(i.tagName!=='IMG'||!i.classList.contains('tk')||i.closest('a')||!big(i))return;off();
  const w=Math.max(innerWidth*1.6,(+i.getAttribute('width')||i.clientWidth)*1.7);z=document.createElement('div');z.className='zoom';z.tabIndex=-1;z.setAttribute('role','dialog');z.setAttribute('aria-label',i.alt);
  z.innerHTML='<button type="button" aria-label="'+(EN?'Close':'Затвори')+'">✕</button><div></div>';const c=i.cloneNode();c.removeAttribute('width');c.removeAttribute('height');c.style.cssText='width:'+Math.round(w)+'px;height:auto;max-width:none;vertical-align:top';z.lastChild.append(c);
  B.append(z);z.firstChild.focus();z.scrollLeft=(z.scrollWidth-z.clientWidth)/2;z.addEventListener('click',off)});
 addEventListener('keydown',e=>{if(e.key==='Escape')off()});
 /* знак върху чертеж, който на този екран е силно смален */
 const mark=()=>$$('main.all .fg').map(f=>{const i=f.querySelector('img.tk:not(.ti)');return i&&i.clientWidth?[f,i.clientWidth<.62*(+i.getAttribute('width')||0)]:null}).forEach(x=>x&&x[0].classList.toggle('zm',x[1]));mark();let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(mark,200)});
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-all],[data-set],.outline h2,.outline h3,.outline h4,.outline h5'))setTimeout(mark,60)});addEventListener('qi:text',()=>setTimeout(mark,60))})();
/* таблица, по-широка от екрана: превърта се и с клавиатура */
{const tw=()=>$$('.tw').map(x=>[x,x.scrollWidth>x.clientWidth+2]).forEach(([x,w])=>{if(w)x.tabIndex=0;else x.removeAttribute('tabindex')});tw();let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(tw,250)});addEventListener('qi:text',()=>setTimeout(tw,900));addEventListener('load',()=>setTimeout(tw,1500))}
window.QIEXP={other,expo:()=>ex};
})();
