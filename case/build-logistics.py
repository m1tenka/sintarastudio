# Живая «Главная склада» (кейс logistics.kaz) по макету Figma w8UvMNixp2NxFeB9ZrYCZY, кадр 557:3 «Главная склада · компьютер EN».
# Каркас, стекло, меню, появление и окна — из уже переведённого прототипа case/sklad (сначала python case/build-sklad.py).
# Запуск: python case/build-logistics.py
import pathlib, re, shutil
here = pathlib.Path(__file__).parent
out = here / 'logistics'
shutil.rmtree(out, ignore_errors=True); (out / 'assets').mkdir(parents=True)
shutil.copy(here / 'sklad' / 'assets' / 'asel.jpg', out / 'assets' / 'asel.jpg')
for f in ('dock', 'truck', 'racks'): shutil.copy(here / 'logistics-src' / f'{f}.png', out / 'assets' / f'{f}.png')
s = (here / 'sklad' / 'index.html').read_text(encoding='utf-8')
cut = lambda a, b: s[s.index(a):s.index(b)]

head = s[:s.index('</style>')].replace('Sklad · Manager home', 'Sklad · Warehouse home')
CSS = '''
/* загрузка ячеек */
.cells{left:96px;top:386px;width:472px;height:330px}
.cells .zn{position:absolute;top:82px;width:124px}
.cells .zn b{display:block;font-size:12px;font-weight:500}
.cells .zn .pc{display:block;font-size:22px;font-weight:300;margin:4px 0 10px;transition:color var(--slow) var(--ease)}
.cells .zn .pc.hot{color:var(--urgent-num)}
.grid{display:grid;grid-template-columns:repeat(10,10px);gap:2.4px}
.grid i{width:10px;height:10px;border-radius:2px;background:#c9d3d6;transition:background 380ms var(--ease),transform 380ms var(--ease)}
.grid i.f{background:#4f79ad}.grid.hot i.f{background:var(--urgent)}
.grid i.go{transform:scale(.4);background:#c9d3d6}
.cells .link{position:absolute;left:24px;top:292px;font-size:13px;color:var(--primary);font-weight:500}
@media (hover:hover) and (pointer:fine){.grid i:hover{transform:scale(1.35)}.cells .link:hover{text-decoration:underline}}
/* задания склада */
.flow{left:584px;top:386px;width:472px;height:330px}
.flow .axis{position:absolute;left:24px;right:24px;top:224px;height:1px;background:rgba(15,36,48,.3)}
.stg{position:absolute;top:110px;width:110px;text-align:center;cursor:default}
.stg b{display:block;font-size:13px;font-weight:500}.stg span{font-size:11px;color:var(--ink-2)}
.stg .stem{position:absolute;left:50%;top:44px;width:1px;height:66px;border-left:1px dashed rgba(15,36,48,.35)}
.stg .dot{position:absolute;left:calc(50% - 9px);top:105px;width:18px;height:18px;border-radius:50%;border:1px dashed rgba(15,36,48,.6);display:grid;place-items:center;background:rgba(255,255,255,.4);transition:transform var(--base) var(--ease)}
.stg .dot::after{content:"";width:6px;height:6px;border-radius:50%;background:var(--ink)}
.stg .n{position:absolute;left:0;right:0;top:136px;font-size:22px;font-weight:300}
.stg.hot b,.stg.hot span{color:var(--urgent-num)}
.stg.hot .dot{border:0;background:var(--urgent);width:22px;height:22px;left:calc(50% - 11px);top:103px;box-shadow:0 0 0 6px rgba(255,94,14,.22)}
.stg.hot .dot::after{background:#fff;width:8px;height:8px}
.stg.hot .dot::before{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid rgba(255,94,14,.45);animation:pulse 1.8s var(--ease) infinite}
@keyframes pulse{from{transform:scale(.8);opacity:1}to{transform:scale(1.9);opacity:0}}
@media (hover:hover) and (pointer:fine){.stg:hover .dot{transform:scale(1.15)}}
.flow .note{position:absolute;left:24px;top:282px;font-size:11px;color:var(--ink-2)}
.flow .link{position:absolute;left:24px;top:300px;font-size:13px;color:var(--primary);font-weight:500}
/* отгружено сегодня */
.ship{left:96px;top:740px;width:368px;height:204px;border-radius:24px;background:var(--navy);color:#fff;overflow:hidden}
.ship .big{position:absolute;left:20px;top:40px;font-size:56px;font-weight:300}
.ship .big small{font-size:13px;font-weight:400;margin-left:10px}
.bars{position:absolute;left:20px;bottom:38px;display:flex;gap:7px;align-items:flex-end;height:40px}
.bars .h{display:flex;flex-direction:column-reverse;gap:3px}
.bars .h i{width:26px;height:6px;border-radius:2px;background:#fff;transform-origin:bottom}
.bars .h.fut i{background:rgba(255,255,255,.3)}
.bars .h.fut:first-of-type{margin-left:30px}
.ship .cap{position:absolute;left:20px;top:178px;font-size:11px;opacity:.8}
/* расхождения */
.disc{left:480px;top:740px;width:576px;height:204px}
.drow{position:absolute;left:12px;width:552px;height:36px;border-radius:12px;padding:0 12px;transition:top var(--slow) var(--ease),background var(--fast) var(--ease),opacity var(--slow) var(--ease),transform var(--slow) var(--ease)}
.drow b{display:block;font-size:13px;font-weight:500;padding-top:2px}.drow span{font-size:11px;color:var(--ink-2)}
.drow .bar{position:absolute;top:8px;height:20px;border-radius:2px;transform-origin:left;transition:transform 600ms var(--ease)}
.drow .bar.neg{background:var(--urgent);transform-origin:right}.drow .bar.pos{background:#3c5677}
.drow .v{position:absolute;top:10px;font-size:13px}
.drow .v.neg{color:var(--urgent-num)}
.drow.gone{opacity:0;transform:translateX(-12px)}
.disc .zero{position:absolute;left:374px;top:64px;width:1px;height:110px;background:rgba(15,36,48,.35)}
@media (hover:hover) and (pointer:fine){.drow:hover{background:rgba(255,255,255,.55)}}
/* требует внимания */
.att{left:1072px;top:452px;width:344px;height:492px}
.arow{position:absolute;left:24px;width:296px;height:42px;display:flex;align-items:center;gap:8px;border-bottom:1px solid rgba(15,36,48,.25);text-align:left;transition:opacity var(--slow) var(--ease),transform var(--slow) var(--ease),top var(--slow) var(--ease),background var(--fast)}
.arow .k{width:66px;font-size:15px;font-weight:300}
.arow .t{flex:1}.arow .t b{display:block;font-size:13px;font-weight:500}.arow .t span{font-size:11px;color:var(--ink-2)}
.arow.first .k{color:var(--urgent-num)}
.arow.gone{opacity:0;transform:translateX(16px);pointer-events:none}
@media (hover:hover) and (pointer:fine){.arow:hover{background:rgba(255,255,255,.55)}}
.att .foot{position:absolute;left:24px;right:24px;top:440px;border-top:1px solid rgba(15,36,48,.2);padding-top:14px;display:flex;justify-content:space-between;font-size:13px;font-weight:500}
/* синяя: решение */
.main{height:314px}
html.card,html.card body{background:transparent;overflow:hidden}
html.card .main{box-shadow:none}
html.card .stage>:not(#main){visibility:hidden}
html.card .toast{white-space:nowrap}
.main .big{position:absolute;left:20px;top:44px;font-size:36px;font-weight:300}
.main .cta{top:254px}
.main .it,.main .big,.main .hs2{transition:opacity var(--slow) var(--ease),transform var(--slow) var(--ease)}
.main.swap .it,.main.swap .big,.main.swap .hs2{opacity:0;transform:translateY(6px)}
.main .hs2{position:absolute;left:20px;top:96px;font-size:12px}
.list{display:flex;flex-direction:column;gap:6px;margin-top:6px}
.list .li{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:16px;background:rgba(202,216,216,.45);font-size:13px}
.list .li small{display:block;font-size:11px;opacity:.7}
.list .li button{height:34px;padding:0 14px;border-radius:999px;background:var(--navy);color:#fff;font-size:12px;font-weight:500}
.list .li.ok button{background:transparent;color:var(--ink);opacity:.6}
'''

BODY = '''</style>
</head>
<body class="p-cascade">
<div class="stage" id="stage">
  <div class="abs logo" aria-label="Sklad"><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <label class="abs search enter" data-o="0"><svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="q" placeholder="Find client, order, Kaspi ID"><span class="kbd">Ctrl K</span></label>
  <button class="abs branch press enter" data-o="0" id="branch" aria-expanded="false">Almaty-North <svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button>
  <div class="dd" id="branchDd" style="left:1100px;top:72px;position:absolute"></div>
  <div class="abs me enter" data-o="0"><img src="assets/asel.jpg" alt=""><div><b>Asel</b><span>manager</span></div></div>
  <nav class="abs menu enter" data-o="1" id="menu" aria-label="Sections"><div class="pillbg" id="pillbg"></div></nav>

  <div class="abs hello enter" data-o="1">Good morning, Asel</div>
  <div class="abs sub enter" data-o="1" id="sub">Tuesday, October 20 · Almaty-North · shift 08:00–20:00</div>
  <button class="abs qa glass press enter" data-o="2" style="left:968px" data-act="scan" aria-label="Scanner"><svg class="i" viewBox="0 0 24 24"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 9v6M11 9v6M14 9v6M17 9v6"/></svg><span class="tip">Scanner<kbd>S</kbd></span></button>
  <button class="abs qa glass press enter" data-o="2" style="left:1016px" data-act="task" aria-label="New task"><svg class="i" viewBox="0 0 24 24"><path d="M9 4h6v3H9zM15 5h3a1 1 0 0 1 1 1v6M9 5H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6M17 15v6M14 18h6"/></svg><span class="tip">New task<kbd>T</kbd></span></button>

  <button class="abs tile glass sk enter" data-o="3" style="left:96px">
    <div class="pic" style="left:81px;top:27px;width:258px"><img src="assets/dock.png" alt=""></div>
    <h4>Receipts</h4><div class="num urg" data-count="6">6</div><p>today<br><span id="recNote">1 with discrepancy</span></p>
    <svg class="i arr" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg><div class="scale urg"><i></i></div>
  </button>
  <button class="abs tile glass sk enter" data-o="4" style="left:421px">
    <div class="pic" style="left:90px;top:34px;width:240px"><img src="assets/truck.png" alt=""></div>
    <h4>Shipments</h4><div class="num" data-count="11" id="shipNum">11</div><p>of 14<br>by 18:00</p>
    <svg class="i arr" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg><div class="scale"><i></i></div>
  </button>
  <button class="abs tile glass sk enter" data-o="5" style="left:746px">
    <div class="pic" style="left:90px;top:34px;width:240px"><img src="assets/racks.png" alt=""></div>
    <h4>Cells</h4><div class="num" data-count="78" data-suf="%" id="cellNum">78%</div><p>occupied<br><span id="cellNote">zone A: 94%</span></p>
    <svg class="i arr" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg><div class="scale"><i></i></div>
  </button>

  <section class="abs main sk enter" data-o="2" id="main">
    <svg class="motif" id="motif" viewBox="0 0 220 230"></svg>
    <div class="h">Needs your decision</div>
    <div class="big" id="decBig">−4 pcs</div>
    <div class="hs2" id="decSub">shortage · PT-000315 · IE Ibrayev</div>
    <div class="ln" style="top:122px"></div>
    <div class="it" style="top:134px"><b id="decA">Stretch film 500 mm</b><span id="decAs">received 44 of 48 rolls</span></div>
    <div class="ln" style="top:182px"></div>
    <div class="it" style="top:194px"><b id="decB">Supplier</b><span id="decBs">2 discrepancies this month</span></div>
    <button class="cta press" id="sign"><svg class="i" viewBox="0 0 24 24"><path d="M9 11l2.5 2.5L16 9M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/></svg><span id="signLbl">Sign the act</span></button>
  </section>

  <section class="abs card glass cells sk enter" data-o="6" id="cells">
    <div class="abs" style="left:24px;top:20px;font-size:17px">Cell load</div>
    <div class="abs t12 muted" style="left:24px;top:46px">1,240 cells · limit 90%</div>
    <svg class="i cardarr" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>
    <div class="zn" style="left:24px"><b>A · racks</b><span class="pc hot" id="pcA">94%</span><div class="grid hot" id="gA"></div></div>
    <div class="zn" style="left:166px"><b>B · racks</b><span class="pc" id="pcB">81%</span><div class="grid" id="gB"></div></div>
    <div class="zn" style="left:308px"><b>C · pallets</b><span class="pc" id="pcC">66%</span><div class="grid" id="gC"></div></div>
    <button class="link" id="move">Zone A: move 38 pallets to C →</button>
    <div class="ttip" id="ctip" style="opacity:0"><b>A-02-03</b><span>pallet · 96%</span></div>
  </section>

  <section class="abs card glass flow sk enter" data-o="7" id="flow">
    <div class="abs" style="left:24px;top:20px;font-size:17px">Warehouse tasks</div>
    <div class="abs t12 muted" style="left:24px;top:46px">today · 23 documents · bottleneck: <span id="neck">picking</span></div>
    <div class="axis"></div>
    <div id="stages"></div>
    <div class="note">3 transfers in transit · arriving 18:00</div>
    <button class="link" id="openPick">Open picking →</button>
  </section>

  <section class="abs ship sk enter" data-o="8">
    <div class="abs" style="left:20px;top:18px;font-size:14px">Shipped today</div>
    <div class="abs" style="left:262px;top:18px;font-size:12px;font-weight:500">plan 14</div>
    <svg class="i abs" style="right:20px;top:18px" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>
    <div class="big"><span data-count="11" id="shipBig">11</span><small>of 14</small></div>
    <div class="bars" id="bars"></div>
    <div class="cap">trucks by hour · faded: still expected by 18:00</div>
  </section>

  <section class="abs card glass disc sk enter" data-o="9" id="disc">
    <div class="abs" style="left:24px;top:20px;font-size:17px">Discrepancies</div>
    <div class="abs t12 muted" style="left:24px;top:46px"><span id="discN">5</span> open · shortages left, surplus right</div>
    <svg class="i cardarr" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>
    <div class="zero"></div>
    <div id="drows"></div>
  </section>

  <section class="abs card glass att sk enter" data-o="4" id="att">
    <div class="abs" style="left:24px;top:20px;font-size:17px">Needs attention</div>
    <div class="abs t12 muted" style="left:24px;top:46px">Scanners &amp; tasks</div>
    <svg class="i cardarr" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>
    <div id="arows"></div>
    <button class="foot press" style="text-align:left"><span>All tasks · <span id="moreN">18</span> more</span><span>→</span></button>
  </section>
</div>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drAct" aria-label="Receiving act">
  <button class="x press" data-close aria-label="Close"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
  <h2>Act PT-000315</h2>
  <div class="t12 muted">IE Ibrayev · receiving 09:00 · gate 2</div>
  <div class="list"><div class="li"><span>Stretch film 500 mm<small>ordered 48 rolls</small></span><span>44</span></div><div class="li"><span>Shortage<small>photo attached by Daniyar E.</small></span><span style="color:var(--urgent-num)">−4</span></div></div>
  <div class="msg">The supplier agrees to send 4 rolls with the next delivery on Thursday.<small>IE Ibrayev · 10:12</small></div>
  <button class="btn press" id="signDo" style="margin-top:auto">Sign and notify the supplier</button>
</aside>
<aside class="drawer" id="drPick" aria-label="Picking">
  <button class="x press" data-close aria-label="Close"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
  <h2>Picking · 3 overdue</h2>
  <div class="t12 muted">free pickers: Madina T., Ruslan K.</div>
  <div class="list" id="pickList"></div>
</aside>
<div class="modal" id="mTask" role="dialog" aria-label="New task">
  <button class="x press" data-close aria-label="Close"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
  <h2>New task</h2>
  <div class="fld"><label>What to do</label><input value="Recount cells A-02-03 … A-02-09"></div>
  <div class="fld"><label>Assignee</label><input value="Sergey V. · TSD-07"></div>
  <button class="btn press" data-ok="Task sent to TSD-07">Send to scanner</button>
</div>
<div class="modal" id="mScan" role="dialog" aria-label="Scanner">
  <button class="x press" data-close aria-label="Close"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
  <h2>Scanner</h2>
  <div class="scan"><div class="frame"></div><div class="beam"></div></div>
  <div class="t12 muted">Point the camera at a cell or pallet barcode</div>
</div>
<div class="toast" id="toast"><span id="toastT"></span><button id="undo">Undo</button></div>
'''

# общие куски скрипта прототипа: помощники, масштаб под окно, меню, филиалы, изометрия, мотив синей карточки, докрутка чисел
JS_SHARED = cut('<script>', '/* конвейер */') + cut('/* мотив «Стеллаж» */', '/* график недели */') + cut('/* докрутка чисел */', '/* появление */')
JS = r'''
/* загрузка ячеек: 90 квадратов на зону, заполнено по проценту */
const zones={A:94,B:81,C:66};
function grid(z){const g=$('#g'+z), n=Math.round(zones[z]*.9); g.innerHTML=Array.from({length:90},(_,i)=>`<i class="${i<n?'f':''}" data-i="${i}"></i>`).join('');}
['A','B','C'].forEach(grid);
$$('.grid').forEach(g=>{g.onmouseover=e=>{const q=e.target.closest('i'); if(!q) return; const z=g.id[1], i=+q.dataset.i, t=$('#ctip');
 t.querySelector('b').textContent=`${z}-0${1+Math.floor(i/30)}-${String(1+i%30).padStart(2,'0')}`; t.querySelector('span').textContent=q.classList.contains('f')?'occupied · '+(z==='C'?'pallet':'rack'):'free';
 const r=q.getBoundingClientRect(), c=$('#cells').getBoundingClientRect(), s=$('#stage').style.zoom||1; t.style.opacity=1; t.style.left='0'; t.style.top='0'; t.style.transform=`translate(${Math.min((r.left-c.left)/s+14,330)}px,${(r.top-c.top)/s-56}px)`;};
 g.onmouseleave=()=>$('#ctip').style.opacity=0;});
let moved=false;
function setZones(a,c){zones.A=a; zones.C=c; $('#pcA').textContent=a+'%'; $('#pcC').textContent=c+'%'; $('#pcA').classList.toggle('hot',a>90); $('#gA').classList.toggle('hot',a>90);
 $('#cellNote').textContent='zone A: '+a+'%'; $('#move').textContent=a>90?'Zone A: move 38 pallets to C →':'All zones under the limit ✓';}
function move(on){if(on===moved) return; moved=on; const A=[...$$('#gA i.f')], C=[...$$('#gC i:not(.f)')];
 if(on){const k=8; A.slice(-k).forEach((q,i)=>setTimeout(()=>q.classList.add('go'),RM?0:i*45)); setTimeout(()=>{A.slice(-k).forEach(q=>q.classList.remove('f','go')); C.slice(0,k).forEach((q,i)=>setTimeout(()=>q.classList.add('f'),RM?0:i*45)); setZones(85,76);},RM?0:420);}
 else{grid('A'); grid('C'); zones.A=94; zones.C=66; grid('A'); grid('C'); setZones(94,66);}}
$('#move').onclick=()=>{if(moved) return; move(true); toast('Task sent: 38 pallets A → C · Sergey V.',true,()=>move(false));};

/* задания склада: этапы на оси, узкое место пульсирует */
const stages=[['Receiving','on time',6,0],['Putaway','on time',4,0],['Picking','3 overdue',9,1],['Shipping','trucks by 18:00',14,0]];
function drawStages(){$('#stages').innerHTML=stages.map(([b,s,n,h],i)=>`<div class="stg${h?' hot':''}" style="left:${24+i*108-6}px;top:${[118,138,96,138][i]}px"><b>${b}</b><span>${s}</span><div class="stem" style="height:${[66,46,88,46][i]}px"></div><div class="dot" style="top:${[105,85,127,85][i]}px"></div><div class="n" style="top:${[136,116,158,116][i]}px" data-n="${n}">${n}</div></div>`).join('');}
drawStages();
const picks=[['OT-001207','Nomad Pack · 3 of 12 lines','Madina T.'],['OT-001211','StroyMarket · 0 of 6','Ruslan K.'],['OT-001214','Kaspi · 0 of 2','Madina T.']];
function pickList(){$('#pickList').innerHTML=picks.map(([id,s,who],i)=>`<div class="li${picks[i].done?' ok':''}"><span>${id}<small>${s}</small></span><button data-i="${i}">${picks[i].done?'Assigned · '+who:'Assign to '+who}</button></div>`).join('');
 $$('#pickList button').forEach(b=>b.onclick=()=>{const p=picks[+b.dataset.i]; if(p.done) return; p.done=1; pickList(); const left=picks.filter(x=>!x.done).length; stages[2][1]=left?left+' overdue':'on track'; stages[2][3]=left?1:0; drawStages(); $('#neck').textContent=left?'picking':'none';
  if(!left){setTimeout(()=>{closeAll(); toast('Picking is back on track',false);},500);}});}
$('#openPick').onclick=()=>{pickList(); open($('#drPick'));};

/* отгружено сегодня: машины по часам, бледные — ещё ждём */
const hrs=[1,2,1,2,2,1,2,0,1,2];
$('#bars').innerHTML=hrs.map((n,i)=>`<div class="h${i>=8?' fut':''}">${Array.from({length:n||1},()=>'<i></i>').join('')}</div>`).join('');
$$('#bars .h')[7].style.visibility='hidden';

/* расхождения: недостача влево, излишек вправо от нуля */
const disc=[['PT-000315 · shortage','Stretch film 500 mm',-4],['A-02-03 · surplus','Box 60×40×40',10],['OT-001198 · mis-sort','Tape 48 mm · act not signed',-2]];
function drawDisc(){$('#drows').innerHTML=disc.map(([b,s,v],i)=>{const w=Math.abs(v)*13, neg=v<0; return `<div class="drow" style="top:${66+i*40}px" data-i="${i}"><b>${b}</b><span>${s}</span><div class="bar ${neg?'neg':'pos'}" style="${neg?`left:${362-w}px`:'left:363px'};width:${w}px"></div><div class="v ${neg?'neg':''}" style="${neg?`left:${362-w-26}px`:`left:${369+w}px`}">${neg?'−':'+'}${Math.abs(v)}</div></div>`;}).join('');}
drawDisc();

/* требует внимания: строка закрывается нажатием, остальные подтягиваются */
const att=[['TSD-07','Offline 12 min','Sergey V. · 4 actions queued'],['09:00','PT-000315 · receiving','overdue · discrepancy'],['A-02','Cells overfilled','A-02-03 … A-02-09 · relocate'],['TSD-03','Receiving PT-000312','Daniyar E. · 31 of 48'],['TSD-05','Picking OT-001207','Madina T. · 2 of 3']];
let attOpen=att.map((_,i)=>i), more=18;
function drawAtt(){$('#arows').innerHTML=att.map(([k,b,s],i)=>`<button class="arow${i===attOpen[0]?' first':''}${attOpen.includes(i)?'':' gone'}" style="top:${80+Math.max(0,attOpen.indexOf(i))*42}px" data-i="${i}"><span class="k">${k}</span><span class="t"><b>${b}</b><span>${s}</span></span><span>→</span></button>`).join('');
 $$('.arow').forEach(r=>r.onclick=()=>closeAtt(+r.dataset.i,true)); $('#moreN').textContent=more;}
function closeAtt(i,ask){if(!attOpen.includes(i)) return; const before=[...attOpen]; attOpen=attOpen.filter(x=>x!==i); drawAtt();
 if(ask) toast('Done: '+att[i][1],true,()=>{attOpen=before; drawAtt();});}
drawAtt();

/* синяя карточка: подписать акт → следующее решение */
const decs=[{big:'−4 pcs',sub:'shortage · PT-000315 · IE Ibrayev',a:'Stretch film 500 mm',as:'received 44 of 48 rolls',b:'Supplier',bs:'2 discrepancies this month',cta:'Sign the act'},
 {big:'+10 pcs',sub:'surplus · A-02-03 · Box 60×40×40',a:'Found at recount',as:'Sergey V. · 10:40',b:'Likely cause',bs:'mis-sort with OT-001198',cta:'Post to stock'},
 {big:'All clear',sub:'no decisions waiting',a:'Next check',as:'shift report at 19:30',b:'Discrepancies',bs:'2 open, both with acts',cta:''}];
let dec=0;
function showDec(i,anim=true){dec=i; const d=decs[i], m=$('#main'); const put=()=>{$('#decBig').textContent=d.big; $('#decSub').textContent=d.sub; $('#decA').textContent=d.a; $('#decAs').textContent=d.as; $('#decB').textContent=d.b; $('#decBs').textContent=d.bs; $('#signLbl').textContent=d.cta; $('#sign').style.display=d.cta?'':'none'; m.classList.remove('swap');};
 if(!anim||RM) return put(); m.classList.add('swap'); setTimeout(put,260);}
function resolveDisc(i){const row=$(`.drow[data-i="${i}"]`); row&&row.classList.add('gone'); $$('.drow:not(.gone)').forEach((r,k)=>r.style.top=(66+k*40)+'px'); $('#discN').textContent=$$('.drow:not(.gone)').length+2;}
const CARD=new URLSearchParams(location.search).has('card');
if(CARD){document.documentElement.classList.add('card'); decs[2].cta='Start over';}
$('#sign').onclick=()=>{if(dec===0){CARD?$('#signDo').click():open($('#drAct'));} else if(dec===1){resolveDisc(1); showDec(2); toast('Surplus posted · A-02-03',false);} else if(CARD){showDec(0); drawDisc();}};
$('#signDo').onclick=()=>{const b=$('#signDo'); b.disabled=true; b.textContent='Signing…'; setTimeout(()=>{closeAll(); b.disabled=false; b.textContent='Sign and notify the supplier';
 resolveDisc(0); $('#recNote').textContent='discrepancy closed'; closeAtt(1,false); showDec(1); toast('Act signed · IE Ibrayev notified',true,()=>{showDec(0); drawDisc(); $('#discN').textContent=5; $('#recNote').textContent='1 with discrepancy'; attOpen=[...new Set([...attOpen,1])].sort((a,b)=>a-b); drawAtt();});},450);};

/* окна, панели, уведомление с отменой */
let openEl=null, undoFn=null, tt;
function open(elm){closeAll(); $('#scrim').classList.add('open'); elm.classList.add('open'); openEl=elm;}
function closeAll(){if(!openEl) return; const e=openEl; e.classList.add('closing'); e.classList.remove('open'); $('#scrim').classList.remove('open'); setTimeout(()=>e.classList.remove('closing'),240); openEl=null;}
function toast(t,undo,fn){$('#toastT').textContent=t; undoFn=fn||null; $('#undo').style.display=undo?'':'none'; $('#toast').classList.add('open'); clearTimeout(tt); tt=setTimeout(hideToast,4000);}
function hideToast(){$('#toast').classList.remove('open');}
$('#undo').onclick=()=>{undoFn&&undoFn(); undoFn=null; hideToast();};
$('#scrim').onclick=closeAll; $$('[data-close]').forEach(b=>b.onclick=closeAll);
$$('.qa').forEach(b=>b.onclick=()=>open({scan:$('#mScan'),task:$('#mTask')}[b.dataset.act]));
$$('[data-ok]').forEach(b=>b.onclick=()=>{closeAll(); toast(b.dataset.ok,false);});
addEventListener('keydown',e=>{const typing=/INPUT|TEXTAREA/.test(document.activeElement.tagName);
 if(e.key==='Escape'){closeAll(); closeDd(); document.activeElement.blur(); return;}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault(); $('#q').focus(); return;}
 if(typing||e.ctrlKey||e.metaKey||e.altKey) return;
 const k=e.key.toLowerCase(); if(k==='s') open($('#mScan')); if(k==='t') open($('#mTask'));});

/* появление: скелетоны → каскад блоков → числа докручиваются, ячейки, столбцы и полосы вырастают */
function play(){const st=$('#stage'); document.body.classList.add('loading'); const items=$$('.enter');
 items.forEach(e=>{e.classList.add('noanim'); e.classList.remove('in');}); void st.offsetWidth; items.forEach(e=>e.classList.remove('noanim'));
 setTimeout(()=>{document.body.classList.remove('loading');
  items.forEach(e=>{e.style.transitionDelay=(+e.dataset.o*50)+'ms'; requestAnimationFrame(()=>e.classList.add('in'));});
  setTimeout(()=>items.forEach(e=>e.style.transitionDelay=''),1400);
  $$('[data-count]').forEach(e=>countUp(e,(+(e.closest('.enter').dataset.o))*50+180));
  if(RM) return;
  const grow=(els,base,step,from,dur=420)=>els.forEach((q,i)=>{q.style.transition='none'; q.style.transform=from; requestAnimationFrame(()=>requestAnimationFrame(()=>{q.style.transition=`transform ${dur}ms cubic-bezier(.23,1,.32,1) ${base+i*step}ms`; q.style.transform='';}));});
  grow($$('.grid i'),400,3,'scale(0)',300);
  grow($$('#bars i'),600,25,'scaleY(0)');
  grow($$('.drow .bar'),700,90,'scaleX(0)',600);
  grow($$('.tile .scale i'),400,80,'scaleX(0)',600);
  $$('.stg').forEach((s,i)=>{s.style.opacity=0; s.style.transform='translateY(8px)'; s.style.transition=`opacity 300ms ease ${500+i*90}ms, transform 420ms cubic-bezier(.23,1,.32,1) ${500+i*90}ms`; requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.opacity=''; s.style.transform='';}));});
  $$('.arow').forEach((r,i)=>{r.style.opacity=0; r.style.transform='translateX(-6px)'; setTimeout(()=>{r.style.opacity=''; r.style.transform='';},450+i*55);});
 },550);}
// в режиме карточки рамка показывает только синюю карточку (left 1071, top 107, 344 в ширину)
function cardFit(){const s=innerWidth/344, st=$('#stage'); st.style.zoom=s; st.style.left='-1071px'; st.style.top='-107px';}
if(CARD){addEventListener('resize',cardFit); cardFit();}
play();
</script>
</body>
</html>
'''
html = head + CSS + BODY + JS_SHARED + JS
(out / 'index.html').write_text(html, encoding='utf-8')
left = [l for l in re.sub(r'/\*.*?\*/|<!--.*?-->|//[^\n]*', '', html, flags=re.S).splitlines() if re.search('[А-Яа-яЁё]', l)]
assert not left, left
print('case/logistics ok', len(html))
