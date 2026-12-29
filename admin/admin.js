/* 샴디자인 사진 올리기. 깃허브 로그인(Cloudflare Worker 중계)으로 portfolio.json과 사진을 저장합니다.
   예전 관리 화면은 /admin/cms/ 에 있습니다. */
(function(){
const REPO='kimyest/psalmsdesign',BRANCH='master',AUTH='https://sveltia-cms-auth.kimyest.workers.dev',API='https://api.github.com';
const RAW='https://raw.githubusercontent.com/'+REPO+'/'+BRANCH+'/';
const $=s=>document.querySelector(s),app=$('#app'),bar=$('#bar'),back=$('#back'),out=$('#out'),pick=$('#pick'),ask=$('#ask');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let token='',data=null,info={},base='',cat=-1,queue=[],list=[],dirty=false,busy=false,local={},tail='';
try{token=localStorage.getItem('psalmsAdmin')||''}catch(e){}
const key=p=>p.replace(/^\//,'');
const name=it=>(it.label||'').split(' / ')[0];
const thumb=p=>local[key(p)]||'../'+key(p);
const say=(t,k)=>{bar.hidden=!t;bar.textContent=t||'';bar.className=k||''};
class Stop extends Error{}
async function gh(path,opt={}){
  let r;try{r=await fetch(API+path,{...opt,cache:'no-store',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+token,...(opt.body?{'Content-Type':'application/json'}:{}),...opt.headers}})}catch(e){throw new Stop('인터넷 연결을 확인하고 다시 눌러 주세요.')}
  if(r.status===401){logout();throw new Stop('다시 로그인해 주세요.')}
  if(!r.ok){const e=new Error('GitHub '+r.status);e.status=r.status;throw e}
  return r.status===204?null:(opt.raw?r.text():r.json())}
function logout(){token='';try{localStorage.removeItem('psalmsAdmin')}catch(e){}data=null}

/* 로그인 */
function login(){const w=open(AUTH+'/auth?provider=github&site_id='+location.hostname+'&scope=repo,user','login','width=600,height=760');
  if(!w){first('로그인 창이 막혔어요. 팝업을 허용하고 다시 눌러 주세요.');return}
  const on=e=>{if(e.origin!==AUTH||typeof e.data!=='string')return;
    if(e.data==='authorizing:github'){e.source.postMessage(e.data,e.origin);return}
    const m=/^authorization:github:(success|error):(.*)$/s.exec(e.data);if(!m)return;removeEventListener('message',on);w.close();
    let v={};try{v=JSON.parse(m[2])}catch(_){}
    if(m[1]==='success'&&v.token){token=v.token;try{localStorage.setItem('psalmsAdmin',token)}catch(_){}start()}else first('로그인하지 못했어요. 다시 눌러 주세요.')};
  addEventListener('message',on)}
function top(b,fn){back.hidden=!b;back.onclick=fn||null;out.hidden=!token;scrollTo(0,0)}
function first(err){top(false);out.hidden=true;app.innerHTML=(err?`<p class="err">${esc(err)}</p>`:'')+'<h1>사진 올리기</h1><p>로그인하면 홈페이지에 작품 사진을 올릴 수 있어요. 깃허브 화면이 나오면 구글 계정으로도 들어갈 수 있어요.</p><button class="main wide" id="go">로그인</button>';$('#go').onclick=login}

async function read(){const ref=await gh(`/repos/${REPO}/git/ref/heads/${BRANCH}`);const sha=ref.object.sha;
  const get=f=>gh(`/repos/${REPO}/contents/${f}?ref=${sha}`,{raw:true,headers:{Accept:'application/vnd.github.raw+json'}});
  const t=await get('portfolio.json');let i={};try{i=JSON.parse(await get('portfolio-info.json'))||{}}catch(e){if(e instanceof Stop)throw e}
  return{sha,data:JSON.parse(t),info:i,tail:t.endsWith('\n')?'\n':''}}
async function load(){const r=await read();base=r.sha;data=r.data;info=r.info;tail=r.tail}
async function start(){
  if(!token)return first();top(false);app.innerHTML='<p>불러오는 중…</p>';
  try{let r=await gh('/repos/'+REPO);
    if(!r.permissions||!r.permissions.push){const inv=(await gh('/user/repository_invitations').catch(()=>[])).find(x=>x.repository&&x.repository.full_name.toLowerCase()===REPO);const me=await gh('/user');
      app.innerHTML=inv?'<h1>초대가 와 있어요</h1><p>수락하면 바로 사진을 올릴 수 있어요.</p><button class="main wide" id="ac">초대 수락</button>':`<h1>아직 권한이 없어요</h1><p>홈페이지 관리자에게 아래 아이디를 알려 주고 초대를 받아 주세요.</p><p><b>${esc(me.login)}</b></p><button class="sub wide" id="ac">다시 확인</button>`;
      $('#ac').onclick=async()=>{if(inv)try{await gh('/user/repository_invitations/'+inv.id,{method:'PATCH'})}catch(e){}start()};return}
    await load();const c=new URLSearchParams(location.search).get('c');if(c!==null&&data.items[+c]&&!start.done){start.done=1;return show(+c)}home()
  }catch(e){fail(e)}}
function fail(e){if(!token)return first(e.message);app.innerHTML=`<p class="err">${esc(e instanceof Stop?e.message:'불러오지 못했어요. 잠시 뒤 다시 눌러 주세요.')}</p><button class="sub wide" id="re">다시 시도</button>`;$('#re').onclick=start}
const pics=()=>app.querySelectorAll('img[data-p]').forEach(m=>{m.onerror=()=>{m.onerror=null;m.src=RAW+m.dataset.p}});

function home(){cat=-1;queue=[];dirty=false;top(false);
  app.innerHTML='<h1>어디에 올릴까요?</h1><p>작품 분야를 골라 주세요.</p><div class="cats">'+data.items.map((it,i)=>`<button data-i="${i}">${it.images[0]?`<img src="${esc(thumb(it.images[0]))}" data-p="${esc(key(it.images[0]))}" alt="" loading="lazy">`:''}<b>${esc(name(it))}</b><span>${it.images.length}장</span></button>`).join('')+'</div>';
  pics();app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>show(+b.dataset.i))}

function show(i){cat=i;queue=[];dirty=false;const it=data.items[i];top(true,home);
  app.innerHTML=`<h1>${esc(name(it))}</h1><p>사진 ${it.images.length}장이 있어요.</p><button class="main wide" id="add">사진 고르기</button><button class="sub wide" id="ed">순서 바꾸기 · 지우기</button><div class="pics">${it.images.map(p=>`<div class="${local[key(p)]?'new':''}"><img src="${esc(thumb(p))}" data-p="${esc(key(p))}" alt="" loading="lazy"></div>`).join('')}</div>`;
  pics();$('#add').onclick=()=>{pick.value='';pick.click()};$('#ed').onclick=edit}

pick.onchange=async()=>{const fs=[...pick.files];if(!fs.length)return;if($('#f-name'))kept=grab();say('사진을 준비하고 있어요…');let bad=0;
  for(const f of fs){try{queue.push(await shrink(f))}catch(e){bad++}}say('');if(bad)say(`${bad}장은 열 수 없는 사진이라 뺐어요.`,'bad');if(queue.length)ready()};
/* 긴 변 2000px로 줄이고 용량을 낮춥니다 (사진 속 위치 정보도 함께 지워집니다) */
async function shrink(f){const u=URL.createObjectURL(f),im=new Image();im.src=u;await im.decode();let w=im.naturalWidth,h=im.naturalHeight;const k=Math.min(1,2000/Math.max(w,h));w=Math.max(1,Math.round(w*k));h=Math.max(1,Math.round(h*k));
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);URL.revokeObjectURL(u);
  const to=(t,q)=>new Promise(r=>c.toBlob(r,t,q));let b=await to('image/webp',.82),ext='webp';if(!b||b.type!=='image/webp'){b=await to('image/jpeg',.86);ext='jpg'}if(!b)throw 0;c.width=c.height=0;return{blob:b,ext,url:URL.createObjectURL(b)}}
const fields=(v={})=>`<label>작품 이름<input type="text" id="f-name" maxlength="80" value="${esc(v.name)}"></label><label>고객사<input type="text" id="f-client" maxlength="80" value="${esc(v.client)}"></label><label>연도<input type="text" id="f-year" maxlength="20" inputmode="numeric" value="${esc(v.year)}"></label>`;
const grab=()=>{const v={};['name','client','year'].forEach(k=>{const e=$('#f-'+k);if(e&&e.value.trim())v[k]=e.value.trim()});return v};
let kept={};
function ready(){const it=data.items[cat];top(true,()=>leave(()=>show(cat)));
  app.innerHTML=`<h1>${queue.length}장을 올릴까요?</h1><p>${esc(name(it))}에 추가돼요.</p><div class="pics">${queue.map((q,i)=>`<div><img src="${q.url}" alt=""><button data-x="${i}" aria-label="빼기">×</button></div>`).join('')}</div><button class="sub wide" id="more">사진 더 고르기</button><details ${Object.keys(kept).length?'open':''}><summary>작품 정보 <small>안 써도 돼요</small></summary>${fields(kept)}</details><div class="foot"><div><button class="main" id="up">올리기</button></div></div>`;
  app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{kept=grab();queue.splice(+b.dataset.x,1);queue.length?ready():show(cat)});$('#more').onclick=()=>{kept=grab();pick.value='';pick.click()};$('#up').onclick=upload}
function confirmBox(t,yes){return new Promise(r=>{ask.querySelector('p').textContent=t;const[n,y]=ask.querySelectorAll('button');y.textContent=yes;const end=v=>{ask.onclose=null;ask.close();r(v)};n.onclick=()=>end(false);y.onclick=()=>end(true);ask.onclose=()=>r(false);ask.showModal()})}
async function leave(fn){if(busy)return;if((queue.length||dirty)&&!await confirmBox('아직 저장하지 않았어요.\n나갈까요?','나가기'))return;kept={};fn()}

const b64=b=>new Promise((r,j)=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.onerror=j;f.readAsDataURL(b)});
/* 여러 파일을 한 번에 저장. 그사이 다른 사람이 바꿨으면 최신 내용에 다시 적용합니다 */
async function save(change,files,msg){
  const blobs=[];for(let i=0;i<files.length;i++){say(`올리는 중… ${i+1} / ${files.length}`);const b=await gh(`/repos/${REPO}/git/blobs`,{method:'POST',body:JSON.stringify({content:await b64(files[i].blob),encoding:'base64'})});blobs.push({path:files[i].path,mode:'100644',type:'blob',sha:b.sha})}
  say('저장하는 중…');
  for(let n=0;n<4;n++){const r=await read();change(r.data,r.info,r.sha!==base);
    const text=JSON.stringify(r.data,null,2)+r.tail,js='/* 로컬 미리보기용 폴백 데이터입니다. 실제 편집은 관리 페이지(/admin) 또는 portfolio.json에서 하세요. */\nwindow.PORTFOLIO = '+JSON.stringify(r.data.items)+';\n';
    const c=await gh(`/repos/${REPO}/git/commits/${r.sha}`);
    const tree=await gh(`/repos/${REPO}/git/trees`,{method:'POST',body:JSON.stringify({base_tree:c.tree.sha,tree:[...blobs,{path:'portfolio.json',mode:'100644',type:'blob',content:text},{path:'portfolio.js',mode:'100644',type:'blob',content:js},{path:'portfolio-info.json',mode:'100644',type:'blob',content:JSON.stringify(r.info,null,2)+'\n'}]})});
    const cm=await gh(`/repos/${REPO}/git/commits`,{method:'POST',body:JSON.stringify({message:msg,tree:tree.sha,parents:[r.sha]})});
    try{await gh(`/repos/${REPO}/git/refs/heads/${BRANCH}`,{method:'PATCH',body:JSON.stringify({sha:cm.sha,force:false})})}catch(e){if((e.status===422||e.status===409)&&n<3)continue;throw e}
    base=cm.sha;data=r.data;info=r.info;live(text);return}}
let watch=0;
async function live(text){const id=++watch,want=JSON.stringify(JSON.parse(text)),t0=Date.now();say('저장했어요. 사이트에 반영되는 중이에요 (1~2분). 이 화면을 닫아도 괜찮아요.');
  while(id===watch&&Date.now()-t0<360000){await new Promise(r=>setTimeout(r,6000));try{const r=await fetch('../portfolio.json?t='+Date.now(),{cache:'no-store'});if(r.ok&&JSON.stringify(await r.json())===want){if(id===watch){say('사이트에 반영됐어요.','ok');setTimeout(()=>{if(id===watch)say('')},8000)}return}}catch(e){}}
  if(id===watch)say('저장은 됐어요. 사이트에 보이기까지 조금 더 걸리고 있어요.')}
const label=()=>data.items[cat].label;
const find=(d,l)=>{const it=d.items.find(x=>x.label===l);if(!it)throw new Stop('분야 목록이 바뀌었어요. 처음 화면부터 다시 해 주세요.');return it};
async function run(btn,fn){if(busy)return;busy=true;btn.disabled=true;watch++;try{await fn()}catch(e){console.error(e);say(e instanceof Stop?e.message:'저장하지 못했어요. 사진은 그대로 있으니 다시 눌러 주세요.','bad');if(!token)first(e.message)}finally{busy=false;btn.disabled=false}}
function upload(){run($('#up'),async()=>{const l=label(),v=grab(),d=new Date(),p=n=>String(n).padStart(2,'0'),st=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
  const files=queue.map((q,i)=>({...q,path:`images/Portfolio/uploads/${st}_${i+1}.${q.ext}`}));
  await save((dt,inf)=>{const it=find(dt,l);files.forEach(f=>{it.images.push(f.path);if(Object.keys(v).length)inf[f.path]=v})},files,`사진 ${files.length}장 추가: ${name(data.items[cat])}`);
  files.forEach(f=>local[f.path]=f.url);kept={};queue=[];show(cat)})}

/* 순서 바꾸기 · 지우기 */
let texts={};
function edit(){list=data.items[cat].images.slice();texts={};dirty=false;draw()}
function draw(){top(true,()=>leave(()=>show(cat)));const nm=p=>{const v=texts[key(p)]||info[key(p)]||{};return v.name||''};
  app.innerHTML=`<h1>${esc(name(data.items[cat]))} 정리</h1><p>≡ 를 잡고 끌면 순서가 바뀌어요. 이름을 누르면 작품 정보를 쓸 수 있어요.</p><ul class="list">${list.map((p,i)=>`<li data-n="${i}"><img src="${esc(thumb(p))}" data-p="${esc(key(p))}" alt="" loading="lazy"><button class="nm ${nm(p)?'':'none'}">${esc(nm(p)||'이름 없음')}</button><button class="del">지우기</button><button class="grip" aria-label="순서 바꾸기. 위아래 화살표 키로도 옮길 수 있어요">≡</button></li>`).join('')}</ul><div class="foot"><div><button class="main" id="sv" ${dirty?'':'disabled'}>저장</button></div></div>`;
  pics();$('#sv').onclick=store;
  app.querySelectorAll('.list li').forEach(li=>{const n=+li.dataset.n;
    li.querySelector('.del').onclick=async()=>{if(list.length<2){say('마지막 한 장은 지울 수 없어요.','bad');setTimeout(()=>say(''),3000);return}if(await confirmBox('이 사진을 목록에서 지울까요?\n저장을 눌러야 사이트에서 사라져요.','지우기')){list.splice(n,1);dirty=true;const y=scrollY;draw();scrollTo(0,y)}};
    li.querySelector('.nm').onclick=()=>detail(n);const g=li.querySelector('.grip');g.onpointerdown=e=>drag(e,li);
    g.onkeydown=e=>{const d=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0;if(!d||n+d<0||n+d>=list.length)return;e.preventDefault();list.splice(n+d,0,list.splice(n,1)[0]);dirty=true;draw();app.querySelectorAll('.grip')[n+d].focus()}})}
function drag(e,li){e.preventDefault();const ul=li.parentNode,H=li.offsetHeight+8,g=e.currentTarget;g.setPointerCapture(e.pointerId);let y0=e.pageY,from=+li.dataset.n,to=from,cy=e.clientY,run=true;li.classList.add('drag');
  const upd=()=>{const dy=cy+scrollY-y0;li.style.transform=`translateY(${dy}px)`;to=Math.max(0,Math.min(list.length-1,from+Math.round(dy/H)));[...ul.children].forEach((x,k)=>{if(x!==li)x.style.transform=k>from&&k<=to?`translateY(${-H}px)`:k<from&&k>=to?`translateY(${H}px)`:''})};
  const roll=()=>{if(!run)return;const s=cy<110?-9:cy>innerHeight-130?9:0;if(s){scrollBy(0,s);upd()}requestAnimationFrame(roll)};roll();
  g.onpointermove=m=>{cy=m.clientY;upd()};const end=()=>{run=false;g.onpointermove=g.onpointerup=g.onpointercancel=null;if(to!==from){list.splice(to,0,list.splice(from,1)[0]);dirty=true}const y=scrollY;draw();scrollTo(0,y)};g.onpointerup=end;g.onpointercancel=end}
function detail(n){const p=key(list[n]),y=scrollY;top(true,()=>{draw();scrollTo(0,y)});app.innerHTML=`<h1>작품 정보</h1><p>빈칸으로 두어도 돼요. 쓰면 사진을 크게 볼 때 나와요.</p><img src="${esc(thumb(p))}" data-p="${esc(p)}" alt="" style="max-height:38vh;margin:0 auto">${fields(texts[p]||info[p]||{})}<button class="main wide" id="ok" style="margin-top:22px">확인</button>`;pics();$('#ok').onclick=()=>{texts[p]=grab();dirty=true;draw();scrollTo(0,y)}}
function store(){run($('#sv'),async()=>{const l=label(),before=data.items[cat].images.slice(),want=list.slice(),tx={...texts};
  await save((dt,inf)=>{const it=find(dt,l);const added=it.images.filter(x=>!before.includes(x));it.images=want.filter(x=>it.images.includes(x)).concat(added);Object.keys(tx).forEach(k=>{if(Object.keys(tx[k]).length)inf[k]=tx[k];else delete inf[k]});before.filter(x=>!want.includes(x)).forEach(x=>delete inf[key(x)])},[],`사진 정리: ${name(data.items[cat])}`);
  dirty=false;show(cat)})}
out.onclick=async()=>{if(await confirmBox('로그아웃할까요?','로그아웃')){logout();say('');first()}};
addEventListener('beforeunload',e=>{if(queue.length||dirty||busy){e.preventDefault();e.returnValue=''}});
start();
})();
