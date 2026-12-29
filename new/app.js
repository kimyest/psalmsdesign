/* 색 카드 홈페이지. 포트폴리오는 ../portfolio.json(CMS)을 읽습니다.
   FRONT: 분야별 카드 색(출처는 COLOR_SOURCES.md)과 대표 작품. CUT: 배경을 걷어낸 이미지가 있는 작품.
   CMS로 새로 올린 이미지·분야는 원본 그대로 자동 표시됩니다. */
(function(){
const FRONT={"Artist Goods Design":{"c":"#9acae7","dark":false,"art":[["0_7",618,452,50,1.2,46,4,"images/Portfolio/1goods/1_7.webp"],["0_0",643,547,2,5.0,47,-5,"images/Portfolio/1goods/1_0.webp"],["0_15",369,481,61,45.0,25,6,"images/Portfolio/1goods/1_15.webp"],["0_5",691,641,12,52.5,40,0,"images/Portfolio/1goods/1_5.webp"]]},"Artist Album Design":{"c":"#ea629f","dark":false,"art":[["1_13",569,621,3,3.8,35,-4,"images/Portfolio/2album/2_13.webp"],["1_11",549,547,39,0.0,33,3,"images/Portfolio/2album/2_11.webp"],["1_4",585,590,68,25.0,30,-3,"images/Portfolio/2album/2_4.webp"],["1_16",611,625,12,53.8,32,3,"images/Portfolio/2album/2_16.webp"],["1_9",557,755,45,46.2,27,-2,"images/Portfolio/2album/2_9.webp"],["1_6",573,577,73,67.5,24,5,"images/Portfolio/2album/2_6.webp"]]},"Artist Book Design":{"c":"#1eb35a","dark":false,"art":[["2_9",904,519,1,1.2,53,0,"images/Portfolio/3book/9.webp"],["2_3",880,588,50,13.8,48,3,"images/Portfolio/3book/3.webp"],["2_0",648,391,3,51.2,48,-3,"images/Portfolio/3book/0.webp"],["2_10",966,548,46,58.8,52,2,"images/Portfolio/3book/10.webp"]]},"Poster Design":{"c":"#dccbb2","dark":false,"art":[["3_5",541,743,6,58.8,23,-6,"images/Portfolio/4poster/5.webp"],["3_3",537,742,73,57.5,23,5,"images/Portfolio/4poster/3.webp"],["3_0",524,741,1,3.8,32,-3,"images/Portfolio/4poster/0.webp"],["3_2",526,743,67,1.2,31,3,"images/Portfolio/4poster/2.webp"],["3_1",527,744,30,13.8,41,0,"images/Portfolio/4poster/1.webp"]]},"Exhibition Design":{"c":"#efe940","dark":false,"art":[["4_0",846,757,1,0.0,43,-3,"images/Portfolio/5exibition/5_0.webp"],["4_9",841,621,2,52.5,47,-2,"images/Portfolio/5exibition/5_9.webp"],["4_5",841,623,41,8.8,56,3,"images/Portfolio/5exibition/5_5.webp"],["4_11",841,623,49,56.2,48,1,"images/Portfolio/5exibition/5_11.webp"]]},"Magazine Design":{"c":"#edc4a6","dark":false,"art":[["5_1",803,574,3,62.5,42,-3,"images/Portfolio/6magazine/1.webp"],["5_2",825,573,53,62.5,43,3,"images/Portfolio/6magazine/2.webp"],["5_3",507,735,2,3.8,33,-5,"images/Portfolio/6magazine/3.webp"],["5_5",506,731,65,3.8,33,5,"images/Portfolio/6magazine/5.webp"],["5_4",504,732,33,10.0,35,0,"images/Portfolio/6magazine/4.webp"]]},"Textbook Design":{"c":"#3f4a97","dark":true,"art":[["6b_0",427,285,2,2.5,46,-3,"images/Portfolio/10book2/10_1.webp"],["6b_1",427,285,51,0.0,46,2,"images/Portfolio/10book2/10_2.webp"],["6b_2",427,285,0,35.0,46,2,"images/Portfolio/10book2/10_3.webp"],["6b_3",427,285,50,33.8,47,-2,"images/Portfolio/10book2/10_4.webp"],["6b_4",425,285,4,66.2,45,-2,"images/Portfolio/10book2/10_5.webp"],["6b_6",427,285,52,65.0,45,3,"images/Portfolio/10book2/10_7.webp"]]},"Manual Design":{"c":"#d3721a","dark":false,"art":[["7_8",815,601,0,57.5,42,-3,"images/Portfolio/8manual/8_3.webp"],["7_0",687,471,1,3.8,54,-3,"images/Portfolio/10book2/10_0.webp"],["7_5",487,681,62,0.0,29,4,"images/Portfolio/8manual/8_0.webp"],["7_6",815,601,37,45.0,58,1,"images/Portfolio/8manual/8_1.webp"]]},"Report Design":{"c":"#feec95","dark":false,"art":[["8_1",815,601,36,1.2,60,2,"images/Portfolio/9report/9_1.webp"],["8_2",815,601,38,48.8,58,-1,"images/Portfolio/9report/9_2.webp"],["8_0",489,683,2,17.5,37,-4,"images/Portfolio/9report/9_0.webp"]]}};
const CUT={"images/Portfolio/1goods/1_15.webp":"0_15","images/Portfolio/1goods/1_5.webp":"0_5","images/Portfolio/1goods/1_7.webp":"0_7","images/Portfolio/3book/9.webp":"2_9","images/Portfolio/1goods/1_0.webp":"0_0","images/Portfolio/1goods/1_2.webp":"0_2","images/Portfolio/1goods/1_11.webp":"0_11","images/Portfolio/1goods/1_13.webp":"0_13","images/Portfolio/2album/2_2.webp":"1_2","images/Portfolio/2album/2_4.webp":"1_4","images/Portfolio/2album/2_6.webp":"1_6","images/Portfolio/2album/2_9.webp":"1_9","images/Portfolio/2album/2_10.webp":"1_10","images/Portfolio/2album/2_11.webp":"1_11","images/Portfolio/2album/2_13.webp":"1_13","images/Portfolio/2album/2_16.webp":"1_16","images/Portfolio/2album/2_19.webp":"1_19","images/Portfolio/3book/0.webp":"2_0","images/Portfolio/3book/1.webp":"2_1","images/Portfolio/3book/2.webp":"2_2","images/Portfolio/3book/3.webp":"2_3","images/Portfolio/3book/4.webp":"2_4","images/Portfolio/3book/5.webp":"2_5","images/Portfolio/3book/10.webp":"2_10","images/Portfolio/4poster/0.webp":"3_0","images/Portfolio/4poster/1.webp":"3_1","images/Portfolio/4poster/2.webp":"3_2","images/Portfolio/4poster/3.webp":"3_3","images/Portfolio/4poster/4.webp":"3_4","images/Portfolio/4poster/5.webp":"3_5","images/Portfolio/4poster/6.webp":"3_6","images/Portfolio/5exibition/5_0.webp":"4_0","images/Portfolio/5exibition/5_5.webp":"4_5","images/Portfolio/5exibition/5_6.webp":"4_6","images/Portfolio/5exibition/5_7.webp":"4_7","images/Portfolio/5exibition/5_8.webp":"4_8","images/Portfolio/5exibition/5_9.webp":"4_9","images/Portfolio/5exibition/5_10.webp":"4_10","images/Portfolio/5exibition/5_11.webp":"4_11","images/Portfolio/6magazine/1.webp":"5_1","images/Portfolio/6magazine/2.webp":"5_2","images/Portfolio/6magazine/3.webp":"5_3","images/Portfolio/6magazine/4.webp":"5_4","images/Portfolio/6magazine/5.webp":"5_5","images/Portfolio/7textbook/7-0.webp":"6_7","images/Portfolio/7textbook/7_1.webp":"6_8","images/Portfolio/7textbook/7_2.webp":"6_9","images/Portfolio/7textbook/7_3.webp":"6_10","images/Portfolio/10book2/10_0.webp":"7_0","images/Portfolio/10book2/10_8.webp":"7_1","images/Portfolio/10book2/10_9.webp":"7_2","images/Portfolio/10book2/10_11.webp":"7_4","images/Portfolio/8manual/8_0.webp":"7_5","images/Portfolio/8manual/8_1.webp":"7_6","images/Portfolio/8manual/8_2.webp":"7_7","images/Portfolio/8manual/8_3.webp":"7_8","images/Portfolio/9report/9_0.webp":"8_0","images/Portfolio/9report/9_1.webp":"8_1","images/Portfolio/9report/9_2.webp":"8_2"};
const EXTRA=['#9acae7','#dccbb2','#efe940','#edc4a6','#feec95'];
const NAMES={home:['Psalms Design','A'],brands:['Our Brands','B'],contact:['Contact','@']};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,flat=matchMedia('(max-height:480px)');
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const two=(k,e)=>`<span class="ko">${esc(k)}</span><span class="en">${esc(e)}</span>`;
const scr=$('#scr'),stack=$('.stack'),tabs=$('.tabs'),grid=$('#grid'),view=$('#view');
let items=[],sig='',cards=[],now=-1,strips=[];
const pick=d=>Array.isArray(d)?d:(d&&d.items)||[];
const raw=(it,im)=>{const f=typeof im==='string'?im:(im&&(im.image||im.src))||'';return it.folder&&f&&!f.includes('/')?it.folder+'/'+f:f};
/* 영문 분야 이름은 끝의 Design을 빼고 짧게 보여 줍니다 */
const short=s=>s.replace(/\s+Design$/i,'');
const path=f=>!f||/^(https?:)?\//.test(f)?f:'../'+f;
const color=it=>{const f=FRONT[it.key];return[f?f.c:EXTRA[items.indexOf(it)%EXTRA.length],f&&f.dark?'#fff':'#111']};

/* 옆으로 흐르는 띠 (작품·협력사 로고 공용): 저절로 천천히, 손·마우스로도 */
function strip(box,row,speed,wait){let x=0,v=0,hold=false,on=false,px,py,sx,pt,last=0,start=0,moved=false,cap=false;const auto=calm?0:-speed;
  const put=()=>{const w=row.scrollWidth/(+row.dataset.n||2);if(w>50){while(x<=-w)x+=w;while(x>0)x-=w}row.style.transform=`translate3d(${x.toFixed(2)}px,0,0)`};
  const tick=t=>{if(!on)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!hold){const goal=t<start?0:auto;v+=(goal-v)*Math.min(1,dt*(Math.abs(v)>Math.abs(auto)*2?2.4:1.4));if(Math.abs(v)>.2){x+=v*dt;put()}}requestAnimationFrame(tick)};
  box.addEventListener('pointerdown',e=>{if(e.button)return;hold=true;moved=cap=false;v=0;px=sx=e.clientX;pt=e.timeStamp});
  box.addEventListener('pointermove',e=>{if(!hold)return;if(!moved){if(Math.abs(e.clientX-sx)<6)return;moved=true;px=e.clientX;pt=e.timeStamp;try{box.setPointerCapture(e.pointerId)}catch(_){}return}
    const d=e.clientX-px,dt=Math.max(1,e.timeStamp-pt)/1000;x+=d;v=.7*(d/dt)+.3*v;px=e.clientX;pt=e.timeStamp;put()});
  const up=e=>{if(!hold)return;hold=false;if(e.type==='pointercancel'||e.timeStamp-pt>90)v=0;v=Math.max(-2400,Math.min(2400,v));start=performance.now()+(moved?900:1500)};
  box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);addEventListener('pointerup',up);
  box.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
  box.addEventListener('dragstart',e=>e.preventDefault());
  return{push(d){x+=d;v=0;start=performance.now()+900;put()},run(o){if(o&&!on){on=true;last=performance.now();start=last+wait;v=0;requestAnimationFrame(tick)}else if(!o)on=false}}}

function build(list){
  const s=JSON.stringify(list);if(!list.length||s===sig)return;sig=s;const keep=cards[now]&&cards[now].dataset.id;
  items=list.map(it=>{const p=(it.label||it.title||'').split(' / '),r=(it.images||[]).map(i=>raw(it,i)).filter(Boolean);return{ko:p[0],en:short(p.slice(1).join(' / ')||p[0]),key:p.slice(1).join(' / ')||p[0],raw:r.map(f=>f.replace(/^\//,'')),imgs:r.map(path)}});
  $$('.cd.work').forEach(x=>x.remove());strips.forEach(x=>x&&x.run(false));
  const html=items.map((it,i)=>{const f=FRONT[it.key],[c,t]=color(it);
    const cover=f?`<div class="art">${f.art.map((a,n)=>`<img data-src="img/${a[0]}.webp" width="${a[1]}" height="${a[2]}" alt="" data-v="${i},${Math.max(0,it.raw.indexOf(a[7]))}" style="left:${a[3]}%;top:${a[4]}%;width:${a[5]}%;--r:${a[6]}deg;--d:${n*60}ms">`).join('')}</div>`
      :`<div class="art plainart">${it.imgs.slice(0,2).map((p,n)=>`<img data-src="${esc(p)}" alt="" data-v="${i},${n}" style="--r:${n?3:-3}deg;--d:${n*60}ms">`).join('')}</div>`;
    const set=`<div class="s first">${cover}</div>`+it.imgs.map((p,n)=>{const k=CUT[it.raw[n]];return `<div class="s"><button tabindex="-1" data-v="${i},${n}" aria-label="${esc(it.ko)} ${n+1}"><img class="${k?'cut':'pic'}" data-src="${k?'img/'+k+'.webp':esc(p)}" alt=""></button></div>`}).join('');
    const n=it.imgs.length<5?3:2;
    return `<section class="cd work wait" data-id="w${i}" style="--c:${c};--f:${t}"><div class="meta"><span>${String(i+1).padStart(2,'0')}</span><button data-open="${i}">${two('전체','All')} ${it.imgs.length}</button></div><h2>${two(it.ko,it.en)}</h2><div class="st"><div class="row" data-n="${n}">${set.repeat(n)}</div></div></section>`}).join('');
  $('.cd.last').insertAdjacentHTML('beforebegin',html);
  cards=$$('.cd');$$('.snap').forEach(x=>x.remove());
  cards.forEach((c,i)=>{const a=document.createElement('i');a.className='snap';a.style.top=`calc(${i}*100cqh)`;stack.append(a)});
  strips=cards.map(c=>{const b=$('.st',c);return b?strip(b,b.firstElementChild,26,1500):c.dataset.id==='contact'?(logo=logo||strip($('.mq'),$('.mq>div'),32,600)):null});
  tabs.innerHTML=cards.map((c,i)=>{const id=c.dataset.id,w=/^w(\d+)/.exec(id),m=NAMES[id];const nm=w?two(items[w[1]].ko,items[w[1]].en):`<span class="a">${m[0]}</span>`;
    const mark=w?`<i>${String(+w[1]+1).padStart(2,'0')}</i>`:id==='home'?'<img class="mk1" src="img/symbol.svg" alt="">':`<i class="mk1">${m[1]}</i>`;
    return `<button data-card="${id}" aria-label="${w?esc(items[w[1]].ko):m[0]}" style="--c:${c.style.getPropertyValue('--c')};--f:${c.style.getPropertyValue('--f')}">${mark}${nm}</button>`}).join('');
  now=-1;if(keep)go(keep,false);sync();
}
let logo=null;
/* Psalms Design 카드: 소개 4장 옆으로 넘기기 */
const hz=$('.hz'),pns=$$('.pn'),ixs=$$('.ix button');let pn=0;
const px=k=>Math.min(pns[k].offsetLeft-pns[0].offsetLeft,hz.scrollWidth-hz.clientWidth);
function panel(){const x=hz.scrollLeft+hz.clientWidth/2;pn=Math.max(0,pns.findIndex((p,k)=>k===pns.length-1||x<pns[k+1].offsetLeft-pns[0].offsetLeft));
  const c=pns[pn].style.getPropertyValue('--c'),f=pns[pn].style.getPropertyValue('--f'),t=tabs.children[0];cards[0].style.setProperty('--f',f);if(t){t.style.setProperty('--c',c);t.style.setProperty('--f',f);t.classList.toggle('inv',f==='#fff')}
  ixs.forEach((b,k)=>b.classList.toggle('on',k===pn));document.body.classList.toggle('at-home',now===0&&pn===0)}
const page=k=>{if(k>=0&&k<pns.length)hz.scrollTo({left:px(k),behavior:calm?'instant':'smooth'})};
hz.addEventListener('scroll',()=>requestAnimationFrame(panel),{passive:true});
ixs.forEach((b,k)=>b.onclick=()=>page(k));
/* 저절로 넘기기: 첫 장 4초, 글이 있는 장 8초. 손을 대거나 직접 넘기면 10초 쉬었다가 다시 */
let due=Infinity,seen=-1,held=false;const rest=ms=>{due=performance.now()+ms};
hz.addEventListener('touchstart',()=>{held=true},{passive:true});['touchend','touchcancel'].forEach(n=>hz.addEventListener(n,()=>{held=false;rest(10000)},{passive:true}));
['pointerdown','wheel'].forEach(n=>cards0().addEventListener(n,()=>rest(10000),{passive:true}));addEventListener('keydown',()=>rest(10000));
function cards0(){return $('.home')}
if(!calm)setInterval(()=>{const t=performance.now(),ok=now===0&&!document.hidden&&!grid.open&&!view.open;if(held)return;if(!ok){seen=-1;return}
  if(seen!==pn){const first=seen===-1;seen=pn;const need=t+(pn===0?4000:8000);due=first||due===Infinity?need:Math.max(need,due);return}
  if(t>=due){due=0;page((pn+1)%pns.length)}},250);
{let s0=null,l0;hz.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;s0=e.clientX;l0=hz.scrollLeft;hz.classList.add('grab')});addEventListener('pointermove',e=>{if(s0!==null)hz.scrollLeft=l0+s0-e.clientX});addEventListener('pointerup',e=>{if(s0===null)return;const d=s0-e.clientX,k=pns.findIndex((p,n)=>Math.abs(px(n)-l0)<40);s0=null;page(Math.max(0,Math.min(pns.length-1,(k<0?pn:k)+(d>60?1:d<-60?-1:0))));setTimeout(()=>hz.classList.remove('grab'),500)});hz.addEventListener('dragstart',e=>e.preventDefault())}
/* 화면에 있는 카드와 바로 옆 카드의 이미지만 불러오고, 보이는 띠만 움직입니다 */
const load=c=>c&&$$('img[data-src]',c).forEach(m=>{m.src=m.dataset.src;m.removeAttribute('data-src')});
const topOf=i=>flat.matches?cards[i].offsetTop:i*scr.clientHeight;
function sync(){let i=0;if(flat.matches){cards.forEach((c,k)=>{if(c.offsetTop<=scr.scrollTop+80)i=k})}else i=Math.max(0,Math.min(cards.length-1,Math.round(scr.scrollTop/(scr.clientHeight||1))));
  if(!flat.matches){const n=Math.ceil(scr.scrollTop/(scr.clientHeight||1)-.12);if(cards[n]){load(cards[n]);cards[n].classList.remove("wait")}}
  /* 첫 카드가 완전히 가려지면 소개를 처음 장으로 되돌립니다 */
  if(scr.scrollTop>=scr.clientHeight*.97&&hz.scrollLeft>0)hz.scrollTo({left:0,behavior:'instant'});
  if(i===now)return;now=i;[i,i+1,i-1,i+2,i-2].forEach(k=>load(cards[k]));cards[i].classList.remove('wait');
  strips.forEach((s,k)=>s&&s.run(k===i&&!view.open));[...tabs.children].forEach((t,k)=>{t.classList.toggle('on',k===i);k===i?t.setAttribute('aria-current','true'):t.removeAttribute('aria-current')});panel()}
let rq;scr.addEventListener('scroll',()=>{cancelAnimationFrame(rq);rq=requestAnimationFrame(sync)},{passive:true});
function go(id,smooth){const i=typeof id==='number'?id:cards.findIndex(c=>c.dataset.id===id);if(i<0||i>=cards.length)return;load(cards[i]);const far=Math.abs(i-now)>1;scr.scrollTo({top:topOf(i),behavior:smooth&&!calm&&!far?'smooth':'instant'})}
let h0=scr.clientHeight;addEventListener('resize',()=>{if(scr.clientHeight!==h0){h0=scr.clientHeight;if(!flat.matches&&now>=0)scr.scrollTo({top:topOf(now),behavior:'instant'})}hz.scrollTo({left:px(pn),behavior:'instant'})});
/* 마우스 휠·키보드도 한 번에 한 장 (폰은 style.css의 .snap). 계속 굴리면 계속 넘어갑니다 */
let lock=0,quiet=0,ld=0,tgt=0;const step=d=>{const t=performance.now();if(t>lock)tgt=now;tgt=Math.max(0,Math.min(cards.length-1,tgt+d));lock=t+420;load(cards[tgt]);load(cards[tgt+d]);scr.scrollTo({top:topOf(tgt),behavior:calm?'instant':'smooth'})};
scr.addEventListener('wheel',e=>{if(e.ctrlKey||flat.matches)return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){const s=strips[now];if(s){e.preventDefault();s.push(-e.deltaX)}return}
  e.preventDefault();const t=performance.now(),d=Math.abs(e.deltaY),fresh=t-quiet>120||d>ld*1.5+6||d>=90;quiet=t;ld=d;if(d<4||t<lock||!fresh)return;step(e.deltaY>0?1:-1)},{passive:false});
addEventListener('keydown',e=>{if(grid.open||view.open||flat.matches)return;const k={PageDown:1,PageUp:-1,ArrowDown:1,ArrowUp:-1}[e.key];if(k){e.preventDefault();step(k)}else if(now===0&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();page(pn+(e.key==='ArrowRight'?1:-1))}else if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:cards.length-1)}});

function lang(en){document.body.classList.toggle('lang-en',en);document.documentElement.lang=en?'en':'ko';$('[data-lang]').textContent=en?'KO':'EN';try{localStorage.setItem('siteLang',en?'en':'ko')}catch(e){}}
/* 크게 보기 */
function at(sl){return Math.round(sl.scrollLeft/(sl.clientWidth||1))}
const sl=$('.sl'),to=(n,s)=>sl.scrollTo({left:n*sl.clientWidth,behavior:s&&!calm?'smooth':'instant'});
const count=()=>{const n=at(sl),N=sl.children.length,b=$$('[data-step]',view);b[0].disabled=n===0;b[1].disabled=n===N-1;$('output',view).textContent=(n+1)+' / '+N};
sl.addEventListener('scroll',()=>requestAnimationFrame(count),{passive:true});$$('[data-step]',view).forEach(b=>b.onclick=()=>to(at(sl)+ +b.dataset.step,true));
const show=d=>{d.showModal();d.focus({preventScroll:true})};
function big(i,n){const it=items[i],[c,t]=color(it);view.style.setProperty('--c',c);view.style.setProperty('--f',t);$('b',view).innerHTML=two(it.ko,it.en);sl.innerHTML=it.imgs.map((p,k)=>`<div class="s"><img src="${esc(p)}" alt="${esc(it.ko)} ${k+1}"${Math.abs(k-n)<2?'':' loading="lazy"'}></div>`).join('');strips.forEach(s=>s&&s.run(false));show(view);to(n);count()}
view.addEventListener('close',()=>{const s=strips[now];s&&s.run(true)});
view.addEventListener('keydown',e=>{const s=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(s){e.preventDefault();to(at(sl)+s,true)}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-card],[data-lang],[data-open],[data-close],[data-v]');
  if(!t){if(e.target===grid)grid.close();else if(view.open&&e.target.matches('#view .s'))view.close();return}
  if(t.dataset.card){e.preventDefault();if(t.dataset.card==='home')page(0);go(t.dataset.card,true)}
  else if(t.hasAttribute('data-lang'))lang(!document.body.classList.contains('lang-en'));
  else if(t.hasAttribute('data-close'))t.closest('dialog').close();
  else if(t.dataset.v)big(...t.dataset.v.split(',').map(Number));
  else{const i=+t.dataset.open,it=items[i];$('header b',grid).innerHTML=two(it.ko,it.en);$('div',grid).innerHTML=it.imgs.map((p,n)=>`<button data-v="${i},${n}"><img src="${esc(p)}" alt="${esc(it.ko)} ${n+1}" loading="lazy"></button>`).join('');show(grid);grid.scrollTop=0}});
let en=false;try{en=localStorage.getItem('siteLang')==='en'}catch(e){}lang(en);
build(pick(window.PORTFOLIO));
fetch('../portfolio.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>build(pick(d))).catch(()=>{});
})();
