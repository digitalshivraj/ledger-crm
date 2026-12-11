<script>
/* ===== Login canvas: live candlesticks ===== */
(function(){const cv=$('#loginCanvas');if(!cv)return;const ctx=cv.getContext('2d');let W=0,H=0;const C=[];let p=4510;
  const add=()=>{const o=p;const c=o+(Math.random()-.48)*9;const h=Math.max(o,c)+Math.random()*5,l=Math.min(o,c)-Math.random()*5;p=c;C.push({o,c,h,l});if(C.length>90)C.shift()};for(let i=0;i<90;i++)add();
  const size=()=>{const r=cv.getBoundingClientRect();const d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)};
  let t0=0,run=true;const draw=t=>{if(!run)return;if($('#login').classList.contains('hidden')){run=false;return}if(!W)size();if(t-t0>700){add();t0=t}
    ctx.clearRect(0,0,W,H);const mx=Math.max(...C.map(c=>c.h)),mn=Math.min(...C.map(c=>c.l));const pad=H*.18;const y=v=>pad+(H*.62-pad)*(1-(v-mn)/(mx-mn||1));const bw=W/C.length;
    ctx.strokeStyle='rgba(148,163,184,.07)';ctx.lineWidth=1;for(let i=0;i<7;i++){const yy=pad+i*(H*.62-pad)/6;ctx.beginPath();ctx.moveTo(0,yy);ctx.lineTo(W,yy);ctx.stroke()}
    C.forEach((c,i)=>{const x=i*bw+bw/2;const up=c.c>=c.o;const col=up?'rgba(74,222,128,':'rgba(248,113,113,';const a=.25+.75*(i/C.length);ctx.strokeStyle=col+a+')';ctx.fillStyle=col+(a*.85)+')';ctx.beginPath();ctx.moveTo(x,y(c.h));ctx.lineTo(x,y(c.l));ctx.stroke();const top=y(Math.max(c.o,c.c)),bot=y(Math.min(c.o,c.c));ctx.fillRect(x-bw*.32,top,bw*.64,Math.max(1,bot-top))});
    const last=C[C.length-1];const ly=y(last.c);ctx.setLineDash([3,4]);ctx.strokeStyle='rgba(45,212,191,.6)';ctx.beginPath();ctx.moveTo(0,ly);ctx.lineTo(W,ly);ctx.stroke();ctx.setLineDash([]);
    ctx.font='500 11px "Fira Code",monospace';const lb='XAU '+last.c.toFixed(2);const tw=ctx.measureText(lb).width+12;ctx.fillStyle='#2DD4BF';ctx.fillRect(W-tw,ly-10,tw,20);ctx.fillStyle='#03140A';ctx.fillText(lb,W-tw+6,ly+4);
    requestAnimationFrame(draw)};
  addEventListener('resize',()=>{W=0});if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(draw);else{size();run=false}})();

/* ===== Sign in / out ===== */
$('#loginForm').addEventListener('submit',e=>{e.preventDefault();const em=$('#lg-email').value.trim(),pw=$('#lg-pass').value,otp=$('#lg-otp').value.replace(/\s/g,'');const err=$('#lg-err');const errs=[];
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))errs.push({id:'—',msg:'Enter your work email.'});if(!pw)errs.push({id:'—',msg:'Enter your password.'});if(!/^\d{6}$/.test(otp))errs.push(R('R16'));
  if(errs.length){err.innerHTML=`${ic('alert')}<div class="body">${errs.map(x=>(x.id!=='—'?`<span class="rid">Rule ${x.id}</span><br>`:'')+esc(x.msg)).join('<br>')}</div>`;err.classList.remove('hidden');return}
  err.classList.add('hidden');audit('login','admin','—','success, 2FA ok');startApp()});
function startApp(){$('#login').classList.add('hidden');$('#app').classList.remove('hidden');try{setTheme(localStorage.getItem('ledger-theme')||'dark')}catch(e){setTheme('dark')}routeFromHash(true);startLive()}
$('#logoutBtn').onclick=()=>{$('#app').classList.add('hidden');$('#login').classList.remove('hidden');closeSheet();closeCop();closePalette();$('#lg-otp').value='';$('#lg-otp').focus()};

/* ===== Hash routing ===== */
function routeFromHash(first){const h=decodeURIComponent(location.hash.slice(1));const [r,x]=h.split('.');if(!r||!ROUTES[r]){if(first)go('home');return}if(!first&&r===S.route&&(x===undefined||String(S.params.id??S.params.sec)===x))return;
  if(r==='client')go('client',{id:+x});else if(r==='settings'&&x)go('settings',{sec:x});else go(r)}
addEventListener('hashchange',()=>{if(!$('#app').classList.contains('hidden'))routeFromHash(false)});

/* ===== Top bar, sidebar ===== */
$('#navBtn').onclick=e=>{e.stopPropagation();$('#app').classList.toggle('nav-open')};
document.addEventListener('click',e=>{const a=$('#app');if(a.classList.contains('nav-open')&&!e.target.closest('#sb')&&!e.target.closest('#navBtn'))a.classList.remove('nav-open')});
$('#sbSearch').onclick=()=>openPalette();
$('#aiBtn').onclick=()=>openCop();$('#copClose').onclick=closeCop;$('#sheetClose').onclick=closeSheet;
$('#scrim').onclick=()=>{if($('#modal').classList.contains('on'))closeModal();else{closeSheet();closeCop()}};
$('#bellBtn').onclick=e=>openNotifs(e.currentTarget);
$('#themeBtn').onclick=toggleTheme;
$('#wsBtn').onclick=e=>openMenu(e.currentTarget,[{head:'Brands'},...BRANDS.map(b=>({label:b.name+(b.master?' (master)':''),icon:'building',run:()=>{$('#wsSub').textContent=b.master?'Master workspace':b.name;toast(b.master?'Showing all brands.':`Showing ${esc(b.name)} only. Sample data stays the same in this demo.`)}})),'sep',{label:'White-label settings',icon:'settings',run:()=>go('settings',{sec:'brands'})}],{align:'left'});
const NEW_ITEMS=()=>[{head:'Money'},{label:'Deposit',icon:'down',run:()=>ACTIONS.newTx('deposit')},{label:'Withdrawal',icon:'up',run:()=>ACTIONS.newTx('withdraw')},{label:'Internal transfer',icon:'swap',run:()=>ACTIONS.newTx('transfer')},{label:'IB payout',icon:'coins',run:()=>ACTIONS.newTx('ib')},{label:'Bonus',icon:'gift',run:()=>ACTIONS.newTx('bonus')},'sep',{head:'People'},{label:'Client',icon:'userplus',run:()=>ACTIONS.newClient()},{label:'MT5 account',icon:'layers',run:()=>ACTIONS.newMT5()},{label:'Promote to IB',icon:'network',run:()=>ACTIONS.promotePick()},'sep',{label:'Email campaign',icon:'mail',run:()=>go('engage',{tab:'email'})},{label:'News post',icon:'news',run:()=>ACTIONS.newsSheet()}];
$('#newBtn').onclick=e=>openMenu(e.currentTarget,NEW_ITEMS());

/* ===== Keyboard ===== */
document.addEventListener('keydown',e=>{if($('#app').classList.contains('hidden'))return;const mod=e.metaKey||e.ctrlKey;const k=e.key.toLowerCase();
  if(mod&&k==='k'){e.preventDefault();$('#palette').classList.contains('on')?closePalette():openPalette();return}
  if(mod&&k==='j'){e.preventDefault();$('#cop').classList.contains('on')?closeCop():openCop();return}
  if(e.key==='Escape'){if($('#palette').classList.contains('on'))closePalette();else if(menuOpen)closeMenu();else if($('#modal').classList.contains('on'))closeModal();else if($('#sheet').classList.contains('on'))closeSheet();else if($('#cop').classList.contains('on'))closeCop();else $('#app').classList.remove('nav-open');return}
  if(mod||e.altKey||e.target.closest('input,textarea,select')||$('#sheet.on,#modal.on,#palette.on,#cop.on,#menu.on'))return;
  if(e.key==='?'){e.preventDefault();ACTIONS.keys()}else if(k==='n'){e.preventDefault();openMenu($('#newBtn'),NEW_ITEMS())}});

/* ===== Live: market, arrivals, ages ===== */
function onFeed(e){if(e.fresh)FRESH[e.fresh]=Date.now();renderNav();
  if(S.route==='home'){const f=$('#homeFeed');if(f){f.insertAdjacentHTML('afterbegin',feedRow({...e,isNew:true}));while(f.children.length>9)f.lastElementChild.remove();bindCommon(f)}}
  else if(S.route==='inbox'&&e.fresh&&!$('#sheet.on,#modal.on')){rrInbox()}
  if(e.fresh&&S.route!=='inbox'&&!$('#app').classList.contains('hidden')){toast(`${e.html} <a href="#" data-new-req="${e.fresh}" style="margin-left:4px">Review</a>`,'info');const a=$(`[data-new-req="${e.fresh}"]`);if(a)a.onclick=ev=>{ev.preventDefault();go('inbox',{sel:e.fresh})}}}
let liveOn=false;
function startLive(){if(liveOn)return;liveOn=true;
  setInterval(()=>{if(document.hidden||$('#app').classList.contains('hidden'))return;MARKET.forEach((m,i)=>{const prev=m.p;m.p=+(m.p+(Math.random()-.5)*m.v).toFixed(m.d);const px=$(`[data-tk="${i}"]`),ch=$(`[data-tkc="${i}"]`);if(px){px.textContent=m.p.toFixed(m.d);px.className='px '+(m.p>=prev?'up':'dn')}if(ch){const c=(m.p-m.o)/m.o*100;ch.textContent=(c>=0?'+':'')+c.toFixed(2)+'%';ch.className='ch '+(c>=0?'pos':'neg')}})},2200);
  setInterval(()=>{if(document.hidden||$('#app').classList.contains('hidden'))return;liveTick()},12000);
  setInterval(()=>{$$('[data-ts]').forEach(el=>el.textContent=ageLabel(+el.dataset.ts))},30000)}

/* ===== Boot ===== */
try{setTheme(localStorage.getItem('ledger-theme')||'dark')}catch(e){setTheme('dark')}
if(new URLSearchParams(location.search).has('demo'))startApp();
</script>
