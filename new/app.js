/* 색 카드 홈페이지. 포트폴리오는 ../portfolio.json(CMS)을 읽습니다.
   FRONT: 분야별 카드 색과 앞면 대표 작품(배경을 걷어낸 이미지, img/ 폴더).
   목록에 없는 새 분야는 업로드된 이미지로 앞면이 자동으로 만들어집니다. */
(function(){
const FRONT={"Artist Goods Design":{"c":"#ffb3cb","dark":false,"art":[["0_7",636,467,50,1.2,46,4],["0_0",643,547,2,5.0,47,-5],["0_15",377,489,61,45.0,25,6],["0_5",700,651,12,52.5,40,0]]},"Artist Album Design":{"c":"#c8b8ff","dark":false,"art":[["1_13",569,621,3,3.8,35,-4],["1_11",549,547,39,0.0,33,3],["1_4",585,590,68,25.0,30,-3],["1_16",611,625,12,53.8,32,3],["1_9",557,755,45,46.2,27,-2],["1_6",573,577,73,67.5,24,5]]},"Artist Book Design":{"c":"#9ed8f0","dark":false,"art":[["2_9",906,537,1,1.2,53,0],["2_3",880,588,50,13.8,48,3],["2_0",648,391,3,51.2,48,-3],["2_10",966,548,46,58.8,52,2]]},"Poster Design":{"c":"#17171a","dark":true,"art":[["3_5",541,743,6,58.8,23,-6],["3_3",537,742,73,57.5,23,5],["3_0",524,741,1,3.8,32,-3],["3_2",526,743,67,1.2,31,3],["3_1",527,744,30,13.8,41,0]]},"Exhibition Design":{"c":"#ecf04a","dark":false,"art":[["4_0",846,757,1,0.0,43,-3],["4_9",841,621,2,52.5,47,-2],["4_5",841,623,41,8.8,56,3],["4_11",841,623,49,56.2,48,1]]},"Magazine Design":{"c":"#ff8a3d","dark":false,"art":[["5_1",803,574,3,62.5,42,-3],["5_2",825,573,53,62.5,43,3],["5_3",507,735,2,3.8,33,-5],["5_5",506,731,65,3.8,33,5],["5_4",504,732,33,10.0,35,0]]},"Textbook Design":{"c":"#3a2bd0","dark":true,"art":[["6b_0",427,285,2,2.5,46,-3],["6b_1",427,285,51,0.0,46,2],["6b_2",427,285,0,35.0,46,2],["6b_3",427,285,50,33.8,47,-2],["6b_4",425,285,4,66.2,45,-2],["6b_6",427,285,52,65.0,45,3]]},"Manual Design":{"c":"#bfe8cf","dark":false,"art":[["7_8",815,601,0,57.5,42,-3],["7_0",687,471,1,3.8,54,-3],["7_5",487,681,62,0.0,29,4],["7_6",815,601,37,45.0,58,1]]},"Report Design":{"c":"#0f6e5c","dark":true,"art":[["8_1",815,601,36,1.2,60,2],["8_2",815,601,38,48.8,58,-1],["8_0",489,683,2,17.5,37,-4]]}};
const EXTRA=['#ffb3cb','#c8b8ff','#9ed8f0','#ecf04a','#ff8a3d','#bfe8cf'];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,flat=matchMedia('(max-height:520px)');
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const two=(k,e)=>`<span class="ko">${esc(k)}</span><span class="en">${esc(e)}</span>`;
const stack=$('.stack'),dlg=$('dialog');let items=[],sig='',io;
const pick=d=>Array.isArray(d)?d:(d&&d.items)||[];
const path=(it,im)=>{let f=typeof im==='string'?im:(im&&(im.image||im.src))||'';if(it.folder&&f&&!f.includes('/'))f=it.folder+'/'+f;return !f||/^(https?:)?\//.test(f)?f:'../'+f};
function build(list){
  const s=JSON.stringify(list);if(!list.length||s===sig)return;sig=s;
  items=list.map(it=>{const p=(it.label||it.title||'').split(' / ');return{ko:p[0],en:p.slice(1).join(' / ')||p[0],desc:it.description,imgs:(it.images||[]).map(i=>path(it,i)).filter(Boolean)}});
  $$('.cd.work').forEach(x=>x.remove());
  const html=items.map((it,i)=>{const f=FRONT[it.en],no=String(i+1).padStart(2,'0');
    const art=f?`<div class="art">${f.art.map((a,n)=>`<img src="img/${a[0]}.webp" width="${a[1]}" height="${a[2]}" alt="" loading="lazy" style="left:${a[3]}%;top:${a[4]}%;width:${a[5]}%;--r:${a[6]}deg;--d:${n*70}ms">`).join('')}</div>`
      :`<div class="art plainart">${it.imgs.slice(0,2).map((p,n)=>`<img src="${esc(p)}" alt="" loading="lazy" style="--r:${n?3:-3}deg;--d:${n*70}ms">`).join('')}</div>`;
    return `<section class="cd rv work" data-id="w${i}" style="--c:${f?f.c:EXTRA[i%EXTRA.length]};--f:${f&&f.dark?'#fff':'#111'}"><button class="tab" data-card="w${i}" aria-label="${esc(it.ko)}"><em>${no}</em><span>${two(it.ko,it.en)}</span></button><div class="bd"><div class="wk"><div class="tx"><i>${no}</i><h2>${two(it.ko,it.en)}</h2><p>${esc(it.desc)}</p><button class="more" data-open="${i}">${two('모두 보기','View all')} <b>${it.imgs.length}</b></button></div><div class="ab">${art}</div></div></div></section>`}).join('');
  $('.cd.last').insertAdjacentHTML('beforebegin',html);
  const cs=$$('.cd');document.documentElement.style.setProperty('--n',cs.length);cs.forEach((c,i)=>c.style.setProperty('--i',i));
  drag();reveal();
}
function reveal(){if(calm||!('IntersectionObserver'in window))return;io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(x=>{if(x.getBoundingClientRect().top>innerHeight)x.classList.add('wait');io.observe(x)})}
let z=5;function drag(){$$('.ab img').forEach(im=>{im.draggable=false;let ox=0,oy=0;im.onpointerdown=e=>{if(e.pointerType!=='mouse'||e.button)return;e.preventDefault();const x=e.clientX-ox,y=e.clientY-oy;im.setPointerCapture(e.pointerId);im.style.zIndex=++z;im.style.transition='none';im.onpointermove=m=>{ox=m.clientX-x;oy=m.clientY-y;im.style.translate=ox+'px '+oy+'px'};im.onpointerup=im.onpointercancel=()=>{im.onpointermove=null}}})}
function go(id,smooth){const cs=$$('.cd'),i=cs.findIndex(c=>c.dataset.id===id);if(i<0)return;
  const top=flat.matches?cs[i].getBoundingClientRect().top+scrollY-56:stack.offsetTop-56+i*cs[0].offsetHeight;scrollTo({top,behavior:smooth&&!calm?'smooth':'auto'})}
function lang(en){document.body.classList.toggle('lang-en',en);document.documentElement.lang=en?'en':'ko';$('[data-lang]').textContent=en?'KO':'EN';try{localStorage.setItem('siteLang',en?'en':'ko')}catch(e){}}
function shut(){dlg.close()}
dlg.addEventListener('close',()=>document.body.classList.remove('lock'));
document.addEventListener('click',e=>{if(e.target===dlg)return shut();const t=e.target.closest('[data-card],[data-lang],[data-open],[data-close]');if(!t)return;
  if(t.dataset.card){e.preventDefault();go(t.dataset.card,true)}
  else if(t.hasAttribute('data-lang'))lang(!document.body.classList.contains('lang-en'));
  else if(t.hasAttribute('data-close'))shut();
  else{const it=items[+t.dataset.open];$('header b',dlg).innerHTML=two(it.ko,it.en);$('div',dlg).innerHTML=it.imgs.map(p=>`<img src="${esc(p)}" alt="${esc(it.ko)}" loading="lazy">`).join('');document.body.classList.add('lock');dlg.showModal();dlg.scrollTop=0}});
let en=false;try{en=localStorage.getItem('siteLang')==='en'}catch(e){}lang(en);
$$('.cd').forEach((c,i)=>c.style.setProperty('--i',i));
build(pick(window.PORTFOLIO));
fetch('../portfolio.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>build(pick(d))).catch(()=>{});
})();
