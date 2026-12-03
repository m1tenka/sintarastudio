# Страницы кейсов (Sintara Rent, Sklad.kz): шапка и стили из en.html, живой экран продукта в масштабе превью.
# Переход из карточки работ — анимацией браузера между страницами (рамка crm-shot перелетает).
import pathlib
here = pathlib.Path(__file__).parent
s = (here / 'en.html').read_text(encoding='utf-8')

head0 = s[:s.index('<body>')].replace('<html lang="en" class="typo-a font-1">', '<html lang="en" class="typo-a font-1 nav-on case-doc">')
top = s[s.index('<header class="top">'):s.index('<dialog class="mm"')]
menu = s[s.index('<dialog class="mm"'):s.index('</dialog>') + len('</dialog>')]
for h in ('#podhod', '#system', '#team', '#start', '#contact'):
    top = top.replace(f'href="{h}"', f'href="./{h}"'); menu = menu.replace(f'href="{h}"', f'href="./{h}"')
BACK = './#system'

def facts(d): return ''.join(f'<div><dt>{k}</dt><dd>{v}</dd></div>' for k, v in d)
def table(rows): return ''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for a, b, c in rows)
def steps(rows): return ''.join(f'<li><b>{a}</b><span>{b}</span><i>{c}</i></li>' for a, b, c in rows)

def page(fname, c):
    head = head0.replace('<title>Sintara — a studio for growing systems</title>', f'<title>{c["name"]} — case · Sintara</title>')
    body = f'''<body>
<a class="skip" href="#main">Skip to content</a>
<div class="grain"></div>
{top}{menu}
<main id="main" class="case-page" tabindex="-1">
  <div class="case-in">
    <a class="case-back" href="{BACK}">← Back to work</a>
    <header class="cs-hero">
      <p class="case-meta">{c["meta"]}</p>
      <h1 class="case-title">{c["name"]}</h1>
      <p class="case-lead">{c["lead"]}</p>
    </header>
    {c["shot"]}
    <p class="case-note">{c["note"]}</p>
    <dl class="cs-facts">{facts(c["facts"])}</dl>

    <section class="cs-nc"><div><p class="cs-k">Noticed</p><p class="cs-big">{c["noticed"]}</p></div><div><p class="cs-k">Changed</p><p class="cs-big">{c["changed"]}</p></div></section>

    <section class="cs-res">
      <p class="cs-k">Result</p>
      <p class="cs-num{c.get("num_cls", "")}">{c["num"]}</p>
      <p class="cs-cap">{c["cap"]}</p>
      <div class="cs-res-row">
        <table class="cs-tab"><thead><tr><th></th><th>Before</th><th>After</th></tr></thead><tbody>
          {table(c["table"])}</tbody></table>
        {c["res_img"]}
      </div>
    </section>
{c["blocks"]}
    <section class="cs-blk cs-proc">
      <h2 class="cs-h">How we worked.</h2>
      <ol class="cs-steps">{steps(c["steps"])}</ol>
    </section>

    <a class="cs-next" href="{c["next"][1]}"><p class="cs-k">Next case</p><p class="cs-next-n">{c["next"][0]} →</p><div class="cs-next-img"><img src="{c["next"][2]}" alt="" loading="lazy"></div></a>
    <div class="case-foot"><a class="case-back" href="{BACK}">← Back to work</a><a class="case-talk" href="./#contact">Let’s talk about your business</a></div>
  </div>
</main>
<script src="logo-mark.js?v=2"></script>
{c["scripts"]}<script src="magnet.js?v=9"></script>
<script>
(() => {{
  // шапка как на главной в прокрученном состоянии: меню сразу на месте
  const nav = document.getElementById('topNav'); nav.classList.add('on'); nav.style.left = '0'; nav.style.transform = 'translate(calc(var(--pad) + 88px),22px)';
  const menu = document.getElementById('menu');
  document.getElementById('menuBtn').onclick = () => menu.showModal(); document.getElementById('menuClose').onclick = () => menu.close();
  const back = document.querySelector('.case-back');
  document.querySelectorAll('.case-back').forEach(a => a.addEventListener('click', () => {{ try {{ sessionStorage.setItem('case-back', '{fname}'); }} catch {{}} }}));
  addEventListener('keydown', e => e.key === 'Escape' && !menu.open && back.click());
{c["js"]}
}})();
</script>
</body>
</html>
'''
    (here / f'case-{fname}.html').write_text(head + body, encoding='utf-8')
    print(f'case-{fname}.html', len(head + body))

def sol(title, items, cls=''):
    # решения под живым экраном: снимок блока в масштабе 1:1 слева, текст справа; на телефоне снимок листается вбок
    rows = ''.join(f'<div class="cs-sol-it"><div class="cs-sol-img" tabindex="0" aria-label="{h}" data-focus="{(_ or [0])[0]}"><img src="{im}" width="{w}" height="{hh}" alt="" loading="lazy" style="width:{w}px"></div><div><h3 class="cs-sol-h">{h}</h3><p class="cs-txt">{t}</p></div></div>' for im, w, hh, h, t, *_ in items)
    return f'''
    <section class="cs-blk cs-sol{cls}">
      <h2 class="cs-h">{title}</h2>
      {rows}
    </section>
'''

def live(src, img, alt, card_h, phone=None):
    # card_h — высота рамки телефонной карточки при ширине 344: сама карточка + место под уведомление
    # phone — мобильный экран продукта: на вертикальном телефоне показываем его вместо живой карточки
    ph = f'<img class="sk-phone" src="{phone}" alt="{alt} on the phone" width="390" height="844">' if phone else ''
    return (f'<div class="case-shot sk-shot{" has-phone" if phone else ""}" id="caseShot" style="view-transition-name:crm-shot;--card-h:{card_h}"><img src="{img}" alt="{alt}"><iframe data-src="{src}" title="{alt}, live screen" tabindex="-1"></iframe></div>{ph}'
            f'<a class="case-full" href="{src}">Open the full screen →</a>')
SOL_JS = '''
  // на узком экране снимок решения листается вбок: открываем его на той части, о которой текст
  document.querySelectorAll('.cs-sol-img[data-focus]').forEach(el => { el.scrollLeft = (el.scrollWidth - el.clientWidth) * +el.dataset.focus; });'''
LIVE_JS = SOL_JS + '''  // экран сам подгоняет масштаб под окно (zoom внутри прототипа); на вертикальном телефоне — только живая синяя карточка (?card)
  const f = document.querySelector('#caseShot iframe'), mq = matchMedia('(max-width:767px) and (orientation:portrait)');
  const load = () => { const card = mq.matches; if (card && shot.classList.contains('has-phone')) return; f.classList.remove('ready'); shot.classList.toggle('sk-card', card); f.src = f.dataset.src + (card ? '?card' : ''); };
  const shot = document.getElementById('caseShot');
  f.addEventListener('load', () => setTimeout(() => f.classList.add('ready'), 300));
  load(); mq.addEventListener('change', load);'''

RENT = dict(
    name='Sintara Rent', meta='Phuket · car rental CRM · 2026',
    lead='A CRM for a car rental: the fleet, bookings, handovers and money in one place.',
    facts=[('Client', 'Car rental, Phuket'), ('Role', 'Research, design, development'), ('Timeline', '2 months'), ('Team', '5 people')],
    shot='<div class="case-shot has-phone" id="caseShot" style="view-transition-name:crm-shot"><img src="img/crm-main.webp?v=3" alt="Sintara Rent CRM, main screen"></div><img class="sk-phone" src="img/rent/ph-today.webp?v=2" alt="Sintara Rent on the agent’s phone: today" width="390" height="805">',
    note='<span class="note-d">The live main screen: open a card, scroll the cars, tick tasks in the day plan.</span><span class="note-m">The agent’s day on the phone: what to hand over and return.</span>',
    noticed='Nobody knew which cars stood idle.', changed='The whole fleet on one screen.',
    num='73 <span>→</span> 87%', cap='fleet load over the season after the CRM',
    table=[('Response to a lead', '4 h', '9 min'), ('Lost leads', 'every fifth', 'almost zero'), ('Manual work', '12 h a week', '2 h'), ('Bookings in channels', 'WhatsApp, Excel, 4 chats', 'one window')],
    res_img='<img class="cs-phone" src="img/rent/phone-result.webp" alt="Sintara Rent on the phone: today and the calendar" loading="lazy">',
    blocks='''
    <section class="cs-blk cs-mob">
      <h2 class="cs-h">In the agent’s pocket.<br><span>Handover in five taps.</span></h2>
      <p class="cs-txt">The agent plans the day, hands over a car and takes payment from the phone.</p>
      <div class="cs-phones dup-top">
        <figure><img src="img/rent/ph-today.webp?v=2" alt="" loading="lazy"><figcaption>Today: what to hand over and return</figcaption></figure>
        <figure><img src="img/rent/ph-handover.webp?v=2" alt="" loading="lazy"><figcaption>Handover: photos, mileage, fuel, deposit</figcaption></figure>
        <figure><img src="img/rent/ph-rental-front.webp" alt="" loading="lazy"><figcaption>Rental card with documents</figcaption></figure>
      </div>
    </section>

    <section class="cs-blk cs-cal">
      <div class="cs-cal-t"><h2 class="cs-h">The whole fleet in time.<br><span>Every booking at a glance.</span></h2><p class="cs-txt">Drag a booking to move it. Gaps between rentals show up on their own.</p></div>
      <div class="cs-cal-img"><img src="img/rent/calendar.webp?v=2" alt="Bookings calendar for the whole fleet" loading="lazy"></div>
    </section>

    <section class="cs-blk cs-mkt">
      <h2 class="cs-h">Then we told the island.<br><span>SMM and a promo film.</span></h2>
      <p class="cs-txt">Fifteen posts and a 21-second film, built from the real CRM screens.</p>
      <div class="cs-mkt-row">
        <figure class="cs-film"><video src="img/rent/promo.mp4" poster="img/rent/promo-poster.webp" playsinline preload="none"></video><button class="cs-play" type="button" aria-label="Play the promo film"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button><figcaption>Promo film · 21 s</figcaption></figure>
        <div class="cs-posts"><img src="img/rent/post-keys.webp" alt="" loading="lazy"><img src="img/rent/post-late.webp" alt="" loading="lazy"><img src="img/rent/post-durian.webp" alt="" loading="lazy"><img src="img/rent/post-photos.webp" alt="" loading="lazy"></div>
      </div>
    </section>
''',
    steps=[('Research', 'A week with the agents: every path of a car from booking to return.', '1 week'), ('Prototype', 'Clickable screens tested on real bookings of the season.', '2 weeks'),
           ('Build', 'CRM, the phone flow for agents and links to payments.', '5 weeks'), ('Launch and support', 'We moved the data, trained the team and stay close.', 'ongoing')],
    next=('logistics.kaz', 'case-logistics.html', 'img/case-logistics-live.webp'),
    scripts='<script src="crm-live.js?v=2"></script>\n',
    js='''  // экран того же масштаба, что в превью; живой — без повторной анимации, кнопки CRM не срабатывают
  const shot = document.getElementById('caseShot');
  const f = crmLive.make(true, () => back.click()); shot.append(f);
  const fit = () => { const cs = getComputedStyle(shot.parentElement), w = Math.min(shot.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), (innerHeight - (innerHeight <= 500 && innerWidth > innerHeight ? 72 : 128)) * crmLive.W / crmLive.H); shot.style.width = w + 'px'; shot.style.height = w * crmLive.H / crmLive.W + 'px'; f.style.transform = `scale(${w / crmLive.W})`; };
  fit(); addEventListener('resize', fit);
  const film = document.querySelector('.cs-film video'), play = document.querySelector('.cs-play');
  play.onclick = () => { film.controls = true; film.play(); play.remove(); };''')

# shortcut: цифры результата и тексты Sklad.kz — черновики, сверить с Димой до публикации
SKLAD = dict(
    name='Sklad.kz', meta='Kazakhstan · ERP, CRM and warehouse · 2026',
    lead='Sales for a wholesale company: every order sees the stock behind it, instead of 1C, Excel and chats.',
    facts=[('Client', 'Wholesale packaging, Almaty'), ('For whom', 'Head of sales and 9 managers'), ('Timeline', '4 months'), ('Team', '6 people')],
    shot=live('case/sklad/index.html', 'img/case-sklad-live.webp', 'Sklad.kz, manager home screen', 337),
    note='<span class="note-d">The live home of the head of sales: reply to Arman Trade, open a quick action, switch the branch, point at the charts.</span><span class="note-m">The live priorities card: reply to Arman Trade and watch the queue move. The whole screen opens on a wider display.</span>',
    noticed='Stock lived in 1C, Excel and someone’s head.', changed='Every order shows the stock behind it.',
    num='3 h <span>→</span> 15 min', num_cls=' cs-num-l', cap='to find out whether an order can ship today',
    table=[('Order shortages', 'found at picking', 'seen at booking'), ('Reply to a client', '2 h', '20 min'), ('Stock counts', 'once a quarter', 'every day, by scanner'), ('Where the data lives', '1C, Excel, 6 chats', 'one system')],
    res_img='',
    blocks=sol('What we decided.', [
        ('img/sklad/priorities.webp', 344, 259, 'Two things before lunch', 'The blue card holds only what the manager must settle now: orders short on reserve and clients waiting longest. Reply to Arman Trade and the next client moves up.'),
        ('img/sklad/week.webp', 574, 330, 'This week over the last', 'Bars are hours of sales, the line is the trend, the dashed line is last week. Branch, channel and manager filters sit on the chart, not in a menu.', 1),
        ('img/sklad/sales.webp', 368, 330, 'One big number, four that explain it', 'The daily average is large. Order size, conversion, orders a day and repeat clients stay small, so the eye reads them in that order.'),
        ('img/sklad/hours.webp', 574, 204, 'The day by the hour', 'Every square is an order. Past the orange line the pale squares are the forecast from last Friday, so a slow afternoon shows up while there is still time to call.', 1)], ' dup-top'),
    steps=[('Research', 'Two weeks at the warehouse and in sales: every path of an order from Kaspi to the truck.', '2 weeks'), ('Prototype', 'Clickable home, stock and picking screens tested with managers.', '3 weeks'),
           ('Build', 'ERP, CRM and warehouse modules, the scanner flow and links to Kaspi and 1C.', '7 weeks'), ('Launch and support', 'We moved the catalog and stock, trained the team and stay close.', 'ongoing')],
    next=('Sintara Rent', 'case-sintara-rent.html', 'img/crm-main.webp?v=3'),
    scripts='', js=LIVE_JS)

# shortcut: цифры и тексты logistics.kaz — черновики, сверить с Димой до публикации
LOGISTICS = dict(
    name='logistics.kaz', meta='Almaty · warehouse and logistics · 2026',
    lead='A warehouse system for a logistics company: receiving, cells, picking and trucks on one screen for the shift manager.',
    facts=[('Client', 'Logistics and storage, Almaty'), ('Role', 'Research, design, development'), ('Timeline', '3 months'), ('Team', '5 people')],
    shot=live('case/logistics/index.html', 'img/case-logistics-live.webp', 'logistics.kaz, warehouse home', 392, 'img/logistics/ph-home.webp'),
    note='<span class="note-d">The live warehouse screen: sign the act, move pallets out of zone A, open picking, close what needs attention.</span><span class="note-m">The warehouse home on the shift manager’s phone.</span>',
    noticed='Nobody saw the warehouse until a truck was late.', changed='The whole shift on one screen.',
    num='4 <span>→</span> 1', cap='trucks a week leaving late after the first month',
    table=[('Lost pallets', 'found at inventory', 'seen at receiving'), ('Overfilled zones', 'noticed by the crew', 'flagged at 90%'), ('Acts for shortages', 'paper, days later', 'signed in a minute'), ('Scanners offline', 'nobody knew', 'on the home screen')],
    res_img='',
    blocks=sol('What we decided.', [
        ('img/logistics/decision.webp', 344, 314, 'One decision at a time', 'The blue card shows the only thing the manager has to decide now: sign the act, post a surplus. When it is done, the next one slides in.'),
        ('img/logistics/cells.webp', 472, 330, 'Every cell is a square', 'Ninety squares a zone. Over the 90% limit the zone turns orange, and the fix is one link: move 38 pallets to zone C.', 1),
        ('img/logistics/flow.webp', 472, 330, 'The bottleneck pulses', 'Four stages of the day on one line. Only the late stage gets colour, so the eye lands on picking, not on the stages that are fine.', .5),
        ('img/logistics/disc.webp', 576, 204, 'Shortage left, surplus right', 'Discrepancies are bars from zero. The size of a problem is clear before you read the numbers.', .5)]) + '''
    <section class="cs-blk cs-mob">
      <h2 class="cs-h">On the floor, from the phone.</h2>
      <p class="cs-txt">The shift manager walks the warehouse. The same decisions fit in one hand, one main action at the bottom.</p>
      <div class="cs-phones cs-phones-flat dup-top">
        <figure><img src="img/logistics/ph-home.webp" alt="" loading="lazy" width="390" height="844"><figcaption>Home: what needs a decision now</figcaption></figure>
        <figure><img src="img/logistics/ph-receiving.webp" alt="" loading="lazy" width="390" height="844"><figcaption>Receiving: discrepancies before posting</figcaption></figure>
        <figure><img src="img/logistics/ph-discrepancy.webp" alt="" loading="lazy" width="390" height="844"><figcaption>Discrepancy: blind recounts by two people</figcaption></figure>
      </div>
    </section>
''',
    steps=[('Research', 'A week on the warehouse floor with the shift manager, storekeepers and drivers.', '1 week'), ('Prototype', 'The home screen and the scanner flow, tested on real shifts.', '3 weeks'),
           ('Build', 'Cells, receiving, picking, acts and the scanner app, linked to 1C.', '8 weeks'), ('Launch and support', 'We moved the cell map, trained the crew and stay close.', 'ongoing')],
    next=('Sintara Rent', 'case-sintara-rent.html', 'img/crm-main.webp?v=3'),
    scripts='', js=LIVE_JS)

page('sintara-rent', RENT)
page('logistics', LOGISTICS)
page('sklad', SKLAD)
