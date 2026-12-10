// Calendario dell'avvento dei Grimm — logica: icone, caselle 3D, blocco per data, lettura in sovrimpressione
{
const C='#EFE3C8',G='#C9A04E',R='#B5141B',P='#2E4A30',W='#5A1014';
const shade={[C]:'#cdbb93',[G]:'#9c7a33',[R]:'#7d0c11',[P]:'#1c311e',[W]:'#3a080b'};
const I={
1:[P,`<g transform="translate(4,22)"><path d="M32 25 18 12 20 30Z M32 25 46 12 44 30Z" fill="${R}"/><circle cx="32" cy="42" r="16" fill="${G}"/><circle cx="32" cy="42" r="7" fill="${P}"/><rect x="45" y="38" width="42" height="9" rx="3" fill="${G}"/><rect x="66" y="46" width="7" height="13" rx="1" fill="${G}"/><rect x="77" y="46" width="7" height="9" rx="1" fill="${G}"/><circle cx="32" cy="25" r="5" fill="${R}"/></g>`],
2:[W,`<ellipse cx="50" cy="86" rx="30" ry="7" fill="${G}"/><rect x="38" y="38" width="24" height="48" rx="3" fill="${C}"/><path d="M38 44q4 10 8 0q4 14 8 0q4 8 8 0V40H38Z" fill="#fff" opacity=".6"/><path d="M50 10q11 13 0 24q-11-11 0-24Z" fill="${G}"/><path d="M50 19q5 7 0 12q-5-5 0-12Z" fill="${R}"/><path d="M22 82q8-12 20-4q-10 10-20 4Z M78 82q-8-12-20-4q10 10 20 4Z" fill="${P}"/><circle cx="50" cy="80" r="5" fill="${R}"/>`],
3:[C,`<path d="M50 52C34 28 14 34 10 26c8 18 2 22 10 30c6-4 14-4 30-4Z" fill="${P}"/><path d="M50 52c16-24 36-18 40-26c-8 18-2 22-10 30c-6-4-14-4-30-4Z" fill="${P}"/><path d="M50 56C38 72 26 70 22 82c10-6 12 0 22-2c0-8 6-14 6-24Z" fill="#3f6542"/><circle cx="42" cy="52" r="9" fill="${R}"/><circle cx="58" cy="52" r="9" fill="${R}"/><circle cx="50" cy="64" r="9" fill="${R}"/><circle cx="39" cy="49" r="2.5" fill="#fff" opacity=".7"/><circle cx="55" cy="49" r="2.5" fill="#fff" opacity=".7"/><circle cx="47" cy="61" r="2.5" fill="#fff" opacity=".7"/>`],
4:[R,`<path d="M18 58q18-30 46-14l20-10-6 16q4 24-26 30q-24 2-34-22Z" fill="${C}"/><circle cx="66" cy="40" r="11" fill="${C}"/><path d="M76 38l12 3-12 4Z" fill="${G}"/><circle cx="69" cy="38" r="2.2" fill="${W}"/><path d="M30 56q12-26 34-6q-12 20-34 6Z" fill="#fff"/><path d="M60 76q12 4 24-4" stroke="${P}" stroke-width="3" fill="none"/><ellipse cx="70" cy="72" rx="6" ry="3" fill="${P}" transform="rotate(-30 70 72)"/><ellipse cx="80" cy="70" rx="6" ry="3" fill="${P}" transform="rotate(20 80 70)"/><circle cx="85" cy="73" r="3" fill="${G}"/>`],
5:[P,`<path d="M50 6v14" stroke="${G}" stroke-width="3"/><circle cx="50" cy="8" r="4" fill="none" stroke="${G}" stroke-width="3"/><rect x="40" y="20" width="20" height="12" rx="2" fill="${G}"/><circle cx="50" cy="60" r="31" fill="${R}"/><path d="M20 58q8-8 15 0t15 0 15 0 15 0" stroke="${G}" stroke-width="5" fill="none"/><path d="M22 70q7 6 14 0t14 0 14 0 14 0" stroke="${C}" stroke-width="3" fill="none"/><ellipse cx="38" cy="44" rx="8" ry="5" fill="#fff" opacity=".45" transform="rotate(-30 38 44)"/>`],
6:[W,`<g stroke="${C}" stroke-width="6" stroke-linecap="round" fill="none"><path d="M50 10v80M15 30l70 40M15 70l70-40"/><path d="M40 16l10 10 10-10M40 84l10-10 10 10M14 44l14-4-4-14M86 56l-14 4 4 14M14 56l14 4-4 14M86 44l-14-4 4-14"/></g><circle cx="50" cy="50" r="9" fill="${G}"/>`],
7:[G,`<path d="M50 20c-18 0-24 16-24 34 0 10-6 16-10 20h68c-4-4-10-10-10-20 0-18-6-34-24-34Z" fill="${R}"/><rect x="14" y="72" width="72" height="8" rx="4" fill="${W}"/><circle cx="50" cy="86" r="7" fill="${W}"/><path d="M50 22 36 10q-6 6 2 12ZM50 22l14-12q6 6-2 12Z" fill="${P}"/><circle cx="50" cy="20" r="5" fill="${P}"/><path d="M36 40q2-12 12-14" stroke="#fff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/>`],
8:[P,`<path d="M42 14q8-10 16 0" stroke="${G}" stroke-width="4" fill="none"/><path d="M30 26h40l-6 8H36Z" fill="${G}"/><rect x="34" y="34" width="32" height="44" fill="${C}"/><path d="M50 44q9 12 0 22q-9-10 0-22Z" fill="${R}"/><path d="M50 52q4 6 0 10q-4-4 0-10Z" fill="${G}"/><g fill="${G}"><rect x="32" y="34" width="5" height="44"/><rect x="63" y="34" width="5" height="44"/><path d="M28 78h44l-4 8H32Z"/></g>`],
9:[C,`<circle cx="50" cy="52" r="30" fill="none" stroke="${P}" stroke-width="18"/><g fill="#3f6542"><circle cx="24" cy="44" r="6"/><circle cx="76" cy="44" r="6"/><circle cx="34" cy="76" r="6"/><circle cx="66" cy="76" r="6"/><circle cx="50" cy="82" r="6"/></g><g fill="${R}"><circle cx="28" cy="62" r="4"/><circle cx="72" cy="62" r="4"/><circle cx="44" cy="80" r="4"/><circle cx="58" cy="80" r="4"/><circle cx="22" cy="52" r="3"/><circle cx="78" cy="52" r="3"/></g><path d="M50 22 32 10 34 30ZM50 22 68 10 66 30Z" fill="${R}"/><path d="M47 24 40 44 46 42M53 24 60 44 54 42" stroke="${R}" stroke-width="5" fill="none"/><circle cx="50" cy="22" r="6" fill="${G}"/>`],
10:[G,`<path d="M36 20h30v40c0 14-6 24-20 26H26c-10 0-12-14 0-16l10-4Z" fill="${R}"/><rect x="32" y="12" width="38" height="16" rx="5" fill="${C}"/><path d="M26 70c-10 2-8 16 0 16h8c-2-6-4-12-8-16Z" fill="${P}"/><path d="M66 60c0 10-3 18-10 22c4-8 6-14 6-22Z" fill="${P}"/><g fill="${C}"><circle cx="46" cy="44" r="3"/><circle cx="56" cy="52" r="3"/><circle cx="44" cy="60" r="3"/></g><path d="M58 12l8-6" stroke="${G}" stroke-width="3"/>`],
11:[W,`<path d="M24 80h52l-6 12H30Z" fill="${G}"/><circle cx="50" cy="48" r="34" fill="${C}" opacity=".9"/><circle cx="50" cy="48" r="34" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M50 26 36 52h8l-10 14h32L56 52h8Z" fill="${P}"/><rect x="47" y="66" width="6" height="8" fill="${W}"/><g fill="#fff"><circle cx="30" cy="40" r="2"/><circle cx="68" cy="34" r="2"/><circle cx="72" cy="56" r="2"/><circle cx="34" cy="62" r="2"/><circle cx="58" cy="22" r="1.6"/></g><ellipse cx="36" cy="32" rx="8" ry="4" fill="#fff" opacity=".6" transform="rotate(-35 36 32)"/>`],
12:[R,`<path d="M16 34l14 14 20-26 20 26 14-14-6 40H22Z" fill="${G}"/><rect x="20" y="72" width="60" height="12" rx="2" fill="${G}"/><rect x="20" y="72" width="60" height="12" rx="2" fill="#000" opacity=".12"/><g fill="${C}"><circle cx="16" cy="32" r="5"/><circle cx="50" cy="20" r="6"/><circle cx="84" cy="32" r="5"/><circle cx="35" cy="78" r="3"/><circle cx="65" cy="78" r="3"/></g><circle cx="50" cy="78" r="5" fill="${P}"/><path d="M50 40l7 12-7 12-7-12Z" fill="${W}"/>`],
13:[P,`<path d="M50 8l11 26 28 2-21 18 7 28-25-15-25 15 7-28-21-18 28-2Z" fill="${G}"/><path d="M50 8l11 26 28 2-21 18L50 50Z" fill="#fff" opacity=".22"/><g fill="${C}"><path d="M84 70l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/><path d="M16 66l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z"/><circle cx="20" cy="20" r="2"/><circle cx="82" cy="14" r="2"/></g>`],
14:[C,`<path d="M50 14 28 42h10L22 62h12L16 82h68L66 62h12L62 42h10Z" fill="${P}"/><rect x="44" y="82" width="12" height="10" fill="${W}"/><path d="M50 4l3 7 7 .5-5.5 4.5 2 7L50 19l-6.5 4 2-7L40 11.5l7-.5Z" fill="${G}"/><g fill="${R}"><circle cx="42" cy="40" r="4"/><circle cx="58" cy="56" r="4"/><circle cx="36" cy="72" r="4"/><circle cx="64" cy="76" r="4"/></g><g fill="${G}"><circle cx="56" cy="34" r="3"/><circle cx="40" cy="58" r="3"/><circle cx="52" cy="72" r="3"/></g>`],
15:[P,`<path d="M50 8a14 14 0 0 1 9 25h17a7 7 0 0 1 0 14H64v12l10 22a7 7 0 0 1-13 5L50 66 39 86a7 7 0 0 1-13-5l10-22V47H24a7 7 0 0 1 0-14h17A14 14 0 0 1 50 8Z" fill="${G}"/><g fill="none" stroke="${C}" stroke-width="2.5" stroke-linecap="round"><path d="M44 26q6 5 12 0M22 38v4M78 38v4M30 80l4 3M70 80l-4 3"/></g><circle cx="45" cy="19" r="2.5" fill="${W}"/><circle cx="55" cy="19" r="2.5" fill="${W}"/><g fill="${R}"><circle cx="50" cy="42" r="3.5"/><circle cx="50" cy="52" r="3.5"/></g><path d="M42 34h16l-8 5Z" fill="${R}"/>`],
16:[W,`<path d="M62 12a38 38 0 1 0 22 58 30 30 0 1 1-22-58Z" fill="${G}"/><path d="M62 12a38 38 0 0 0-30 14 30 30 0 0 1 26-8Z" fill="#fff" opacity=".3"/><g fill="${C}"><path d="M74 24l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5Z"/><path d="M82 52l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z"/><circle cx="62" cy="44" r="2"/></g><circle cx="40" cy="48" r="3" fill="#a3803a"/><circle cx="30" cy="66" r="4" fill="#a3803a"/>`],
17:[G,`<rect x="22" y="8" width="56" height="9" rx="3" fill="${W}"/><rect x="22" y="83" width="56" height="9" rx="3" fill="${W}"/><path d="M30 17h40c0 18-14 24-14 33s14 15 14 33H30c0-18 14-24 14-33S30 35 30 17Z" fill="${C}"/><path d="M36 26h28c-3 8-10 12-14 16-4-4-11-8-14-16Z" fill="${R}"/><path d="M50 50v20M36 83c2-10 8-14 14-14s12 4 14 14Z" fill="${R}" stroke="${R}" stroke-width="2"/><rect x="24" y="17" width="4" height="66" fill="${W}"/><rect x="72" y="17" width="4" height="66" fill="${W}"/>`],
18:[R,`<path d="M50 30v30" stroke="${P}" stroke-width="4"/><path d="M50 42C38 34 24 40 20 52c12 4 24 0 30-10ZM50 42c12-8 26-2 30 10-12 4-24 0-30-10ZM50 56c-10-4-22 2-24 14 10 2 20-2 24-14ZM50 56c10-4 22 2 24 14-10 2-20-2-24-14Z" fill="${P}"/><g fill="${C}"><circle cx="46" cy="60" r="5"/><circle cx="55" cy="62" r="5"/><circle cx="50" cy="69" r="5"/></g><path d="M50 30 34 16q-4 10 6 14ZM50 30 66 16q4 10-6 14Z" fill="${G}"/><circle cx="50" cy="28" r="5" fill="${G}"/><path d="M50 8v18" stroke="${G}" stroke-width="2"/>`],
19:[W,`<path d="M18 48h30l34-22v48L48 52H18Z" fill="${G}"/><rect x="10" y="44" width="10" height="12" rx="2" fill="${G}"/><ellipse cx="82" cy="50" rx="6" ry="24" fill="#a3803a"/><g fill="${C}"><rect x="30" y="38" width="5" height="10" rx="2"/><rect x="38" y="38" width="5" height="10" rx="2"/><rect x="46" y="38" width="5" height="10" rx="2"/></g><path d="M58 60 46 74q8 4 14-4ZM58 60l4 18q-8 0-8-8Z" fill="${R}"/><path d="M58 58q-14 6-16 18M58 58q8 10 4 20" fill="none"/><circle cx="58" cy="60" r="5" fill="${R}"/><path d="M48 52 28 82" stroke="${R}" stroke-width="3"/>`],
20:[C,`<g transform="rotate(-12 34 52)"><path d="M22 34a14 14 0 0 1 28 0v30H22Z" fill="${R}"/><path d="M22 46a8 8 0 0 0-10 10l10 8Z" fill="${R}"/><rect x="20" y="62" width="32" height="14" rx="3" fill="${W}"/><path d="M26 40h20M26 50h20" stroke="${C}" stroke-width="3" stroke-dasharray="4 3"/></g><g transform="rotate(12 66 52)"><path d="M50 34a14 14 0 0 1 28 0v30H50Z" fill="${R}"/><path d="M78 46a8 8 0 0 1 10 10l-10 8Z" fill="${R}"/><rect x="48" y="62" width="32" height="14" rx="3" fill="${W}"/><path d="M54 40h20M54 50h20" stroke="${C}" stroke-width="3" stroke-dasharray="4 3"/></g><path d="M36 80q14 14 28 0" stroke="${P}" stroke-width="3" fill="none"/>`],
21:[P,`<path d="M42 88V34a15 15 0 0 1 30 0v8" stroke="${C}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M42 88V34a15 15 0 0 1 30 0v8" stroke="${R}" stroke-width="13" fill="none" stroke-dasharray="6 8"/><path d="M45 24q6-6 14-4" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`],
22:[R,`<path d="M18 46 50 18l32 28v44H18Z" fill="${G}"/><path d="M12 50 50 14l38 36" stroke="${C}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M18 58q8 6 16 0t16 0 16 0 16 0" stroke="${C}" stroke-width="4" fill="none"/><rect x="42" y="66" width="16" height="24" rx="8" fill="${P}"/><rect x="24" y="64" width="12" height="12" rx="2" fill="${C}"/><rect x="64" y="64" width="12" height="12" rx="2" fill="${C}"/><circle cx="50" cy="38" r="7" fill="${C}"/><path d="M50 32v12M44 38h12" stroke="${R}" stroke-width="2"/><g fill="${P}"><circle cx="30" cy="84" r="3"/><circle cx="70" cy="84" r="3"/></g><circle cx="54" cy="79" r="1.8" fill="${G}"/>`],
23:[P,`<circle cx="50" cy="70" r="22" fill="${C}"/><circle cx="50" cy="38" r="15" fill="${C}"/><path d="M34 50q16 8 32 0l2 8q-18 8-36 0Z" fill="${R}"/><path d="M60 54l6 18-8 2-4-16Z" fill="${R}"/><rect x="34" y="20" width="32" height="5" rx="2" fill="${W}"/><rect x="38" y="4" width="24" height="18" rx="2" fill="${W}"/><rect x="38" y="15" width="24" height="4" fill="${R}"/><circle cx="45" cy="35" r="2.2" fill="${W}"/><circle cx="55" cy="35" r="2.2" fill="${W}"/><path d="M50 40l10 3-10 2Z" fill="${G}"/><g fill="${W}"><circle cx="50" cy="66" r="2.5"/><circle cx="50" cy="76" r="2.5"/></g><path d="M30 64 14 52M70 64l16-12" stroke="${G}" stroke-width="3" stroke-linecap="round"/>`],
24:[W,`<rect x="18" y="44" width="64" height="44" rx="3" fill="${G}"/><rect x="14" y="32" width="72" height="16" rx="3" fill="${G}"/><rect x="14" y="44" width="72" height="4" fill="#000" opacity=".15"/><rect x="44" y="32" width="12" height="56" fill="${R}"/><path d="M50 32C40 14 22 16 28 28c4 6 14 6 22 4ZM50 32c10-18 28-16 22-4-4 6-14 6-22 4Z" fill="${R}"/><circle cx="50" cy="31" r="6" fill="#8f0f15"/><g fill="${C}"><circle cx="28" cy="62" r="3"/><circle cx="70" cy="70" r="3"/><circle cx="32" cy="80" r="2"/><circle cx="68" cy="54" r="2"/></g>`]
};
const S=window.FIABE;
const KEY='grimm-avvento-2026-aperte';
let opened=[];try{opened=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(opened))}catch(e){}};
const preview=()=>location.hash==='#anteprima';
const isOpenable=n=>{if(preview())return true;const d=new Date(),m=d.getMonth(),y=d.getFullYear();if(y>2026||(y===2026&&m===11&&d.getDate()>=n))return true;return false;};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const grid=document.getElementById('grid');
const render=()=>{grid.innerHTML=S.map(s=>{const n=s.n,[bg,svg]=I[n],ok=isOpenable(n),op=ok&&opened.includes(n);const nc=bg===C?W:C;
return `<div class="cell${ok?'':' locked'}${op?' open':''}" data-n="${n}" style="--t:${bg};--s:${shade[bg]};--nc:${nc}"><div class="turn">
<button class="face front" type="button" aria-label="Casella ${n}${ok?'':', si apre il '+n+' dicembre'}" ${op?'tabindex="-1"':''}><span class="num">${n}</span><svg class="ico" viewBox="0 0 100 100" aria-hidden="true">${svg}</svg><span class="lock">Si apre il ${n} dicembre</span></button>
<span class="side l"></span><span class="side r"></span><span class="side t"></span><span class="side b"></span>
<div class="face back"${op?'':' inert'}><span class="num">${n}</span><div><small>Fratelli Grimm</small><h2>${esc(s.t)}</h2></div><button class="read" type="button" data-read="${n}">Leggi la fiaba</button></div>
</div></div>`}).join('');};
render();
addEventListener('hashchange',render);
grid.addEventListener('click',e=>{
  const rb=e.target.closest('[data-read]');if(rb){openStory(+rb.dataset.read);return;}
  const cell=e.target.closest('.cell');if(!cell)return;const n=+cell.dataset.n;
  if(cell.classList.contains('locked')){cell.classList.remove('shake');void cell.offsetWidth;cell.classList.add('shake');return;}
  const on=!cell.classList.contains('open');cell.classList.toggle('open',on);
  const back=cell.querySelector('.back'),front=cell.querySelector('.front');
  back.inert=!on;front.tabIndex=on?-1:0;
  opened=on?[...new Set([...opened,n])]:opened.filter(x=>x!==n);save();
  if(on)setTimeout(()=>cell.querySelector('.read').focus({preventScroll:true}),500);
});
grid.addEventListener('animationend',e=>e.target.closest('.cell')?.classList.remove('shake'));
const ov=document.getElementById('ov'),story=document.getElementById('story'),sheet=document.getElementById('sheet');
const pv=document.getElementById('pv'),nx=document.getElementById('nx');
let cur=0,lastFocus=null;
const avail=()=>S.filter(s=>isOpenable(s.n)).map(s=>s.n);
function openStory(n){
  const s=S.find(x=>x.n===n);if(!s)return;cur=n;
  if(!ov.classList.contains('on'))lastFocus=document.activeElement;
  document.getElementById('sk').textContent=`Casella ${n} · ${n} dicembre`;
  story.innerHTML=`<p class="k">Fratelli Grimm</p><h1 id="st">${esc(s.t)}</h1>`+s.p.map(p=>`<p${p.includes('\n')?' class="v"':''}>${esc(p)}</p>`).join('')+`<p class="fin">✦</p>`;
  const a=avail();pv.disabled=!a.some(x=>x<n);nx.disabled=!a.some(x=>x>n);
  ov.classList.add('on');document.body.style.overflow='hidden';sheet.scrollTop=0;
  document.getElementById('cl').focus({preventScroll:true});
}
function closeStory(){ov.classList.remove('on');document.body.style.overflow='';lastFocus?.focus?.({preventScroll:true});}
const step=d=>{const a=avail(),i=d<0?a.filter(x=>x<cur).pop():a.find(x=>x>cur);if(i)openStory(i);};
document.getElementById('cl').onclick=closeStory;pv.onclick=()=>step(-1);nx.onclick=()=>step(1);
ov.addEventListener('click',e=>{if(e.target===ov)closeStory();});
addEventListener('keydown',e=>{if(!ov.classList.contains('on'))return;if(e.key==='Escape')closeStory();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);});
}

// easter egg: mlem (nuvoletta di nuvola)
(function(){
  var NS='http://www.w3.org/2000/svg';
  var defs=document.createElementNS(NS,'svg');
  defs.setAttribute('width','0');defs.setAttribute('height','0');
  defs.setAttribute('aria-hidden','true');
  defs.style.position='absolute';
  defs.innerHTML=
    '<filter id="mlem-cloud" x="-30%" y="-40%" width="160%" height="180%" color-interpolation-filters="sRGB">'+
      // bordi a sbuffi grandi
      '<feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="7" result="n1"/>'+
      '<feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="sa"/>'+
      '<feDisplacementMap in="sa" in2="n1" scale="7" xChannelSelector="R" yChannelSelector="G" result="d1"/>'+
      // peluria fine
      '<feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="2" result="n2"/>'+
      '<feDisplacementMap in="d1" in2="n2" scale="2.5" xChannelSelector="R" yChannelSelector="G" result="d2"/>'+
      '<feComponentTransfer in="d2" result="fuzz"><feFuncR type="linear" slope="0" intercept="1"/><feFuncG type="linear" slope="0" intercept="1"/><feFuncB type="linear" slope="0" intercept="1"/><feFuncA type="linear" slope="4" intercept="-1.4"/></feComponentTransfer>'+
      // volume 3D morbido
      '<feGaussianBlur in="fuzz" stdDeviation="6" result="h0"/>'+
      '<feTurbulence type="fractalNoise" baseFrequency=".12" numOctaves="2" seed="11" result="n3"/>'+
      '<feComposite in="n3" in2="h0" operator="arithmetic" k1="0" k2=".1" k3="1" k4="-.02" result="h"/>'+
      '<feDiffuseLighting in="h" surfaceScale="8" diffuseConstant="1.25" lighting-color="#fff" result="lt">'+
        '<feDistantLight azimuth="250" elevation="48"/></feDiffuseLighting>'+
      '<feColorMatrix in="lt" type="matrix" values=".42 0 0 0 .6  0 .44 0 0 .6  0 0 .4 0 .64  0 0 0 1 0" result="tone"/>'+
      '<feComposite in="tone" in2="fuzz" operator="in" result="body"/>'+
      '<feGaussianBlur in="body" stdDeviation=".7" result="soft"/>'+
      // alone esterno vaporoso + ombra
      '<feGaussianBlur in="fuzz" stdDeviation="3.5" result="haze"/>'+
      '<feColorMatrix in="haze" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0" result="halo"/>'+
      '<feGaussianBlur in="fuzz" stdDeviation="6" result="sh"/>'+
      '<feOffset in="sh" dy="6" result="sho"/>'+
      '<feColorMatrix in="sho" type="matrix" values="0 0 0 0 .35  0 0 0 0 .38  0 0 0 0 .5  0 0 0 .28 0" result="shadow"/>'+
      '<feMerge><feMergeNode in="shadow"/><feMergeNode in="halo"/><feMergeNode in="soft"/></feMerge>'+
    '</filter>';
  document.body.appendChild(defs);

  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ease='cubic-bezier(.22,1,.36,1)';

  document.addEventListener('pointerdown',function(e){
    var s=document.createElementNS(NS,'svg');
    s.setAttribute('class','mlem');
    s.setAttribute('viewBox','0 0 230 120');
    s.setAttribute('aria-hidden','true');
    s.innerHTML='<text x="115" y="84" text-anchor="middle" filter="url(#mlem-cloud)">mlem</text>';
    var x=e.clientX,y=e.clientY,w=Math.random()<.5?-1:1,r=(Math.random()*8-4);
    s.style.left=x+'px';s.style.top=y+'px';
    document.body.appendChild(s);
    var T=function(dx,dy,sc,rot){return 'translate('+dx+'px,'+dy+'px) rotate('+rot+'deg) scale('+sc+')';};
    var anim=reduce
      ? s.animate([{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.6},{opacity:0}],{duration:1000,fill:'forwards'})
      : s.animate([
          {transform:T(0,14,.55,r*2),opacity:0,filter:'blur(10px)',easing:ease},
          {transform:T(0,0,1,r),opacity:1,filter:'blur(0px)',offset:.32,easing:'ease-in-out'},
          {transform:T(6*w,-6,1.02,r),opacity:1,filter:'blur(0px)',offset:.55,easing:'cubic-bezier(.55,0,.75,.35)'},
          {transform:T(70*w,-38,1.22,r+10*w),opacity:0,filter:'blur(14px)'}
        ],{duration:1000,fill:'forwards'});
    anim.onfinish=function(){s.remove();};
    setTimeout(function(){s.remove();},1300);
  },{passive:true});
})();
