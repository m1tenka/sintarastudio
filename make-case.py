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
      <dl class="cs-facts">{facts(c["facts"])}</dl>
    </header>
    {c["shot"]}
    <p class="case-note">{c["note"]}</p>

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

RENT = dict(
    name='Sintara Rent', meta='Phuket · car rental CRM · 2025',
    lead='A CRM for a car rental: the fleet, bookings, handovers and money in one place.',
    facts=[('Client', 'Car rental, Phuket'), ('Role', 'Research, design, development'), ('Timeline', '2 months'), ('Team', '5 people')],
    shot='<div class="case-shot" id="caseShot" style="view-transition-name:crm-shot"><img src="img/crm-main.webp?v=3" alt="Sintara Rent CRM, main screen"></div>',
    note='The live main screen: hover the cards, scroll the cars, tick tasks in the day plan.',
    noticed='Nobody knew which cars stood idle.', changed='The whole fleet on one screen.',
    num='73 <span>→</span> 87%', cap='fleet load over the season after the CRM',
    table=[('Response to a lead', '4 h', '9 min'), ('Lost leads', 'every fifth', 'almost zero'), ('Manual work', '12 h a week', '2 h'), ('Bookings in channels', 'WhatsApp, Excel, 4 chats', 'one window')],
    res_img='<img class="cs-phone" src="img/rent/phone-result.webp" alt="Sintara Rent on the phone: today and the calendar" loading="lazy">',
    blocks='''
    <section class="cs-blk cs-mob">
      <h2 class="cs-h">In the agent’s pocket.<br><span>Handover in five taps.</span></h2>
      <p class="cs-txt">The agent plans the day, hands over a car and takes payment from the phone.</p>
      <div class="cs-phones">
        <figure><img src="img/rent/ph-today.webp?v=2" alt="" loading="lazy"><figcaption>Today: what to hand over and return</figcaption></figure>
        <figure><img src="img/rent/ph-handover.webp?v=2" alt="" loading="lazy"><figcaption>Handover: photos, mileage, fuel, deposit</figcaption></figure>
        <figure><img src="img/rent/ph-rental.webp?v=2" alt="" loading="lazy"><figcaption>Rental card with documents</figcaption></figure>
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
        <figure class="cs-film"><video src="img/rent/promo.mp4" poster="img/rent/promo-poster.webp" playsinline preload="none" controls></video><figcaption>Promo film · 21 s</figcaption></figure>
        <div class="cs-posts"><img src="img/rent/post-keys.webp" alt="" loading="lazy"><img src="img/rent/post-late.webp" alt="" loading="lazy"><img src="img/rent/post-durian.webp" alt="" loading="lazy"><img src="img/rent/post-photos.webp" alt="" loading="lazy"></div>
      </div>
    </section>
''',
    steps=[('Research', 'A week with the agents: every path of a car from booking to return.', '1 week'), ('Prototype', 'Clickable screens tested on real bookings of the season.', '2 weeks'),
           ('Build', 'CRM, the phone flow for agents and links to payments.', '5 weeks'), ('Launch and support', 'We moved the data, trained the team and stay close.', 'ongoing')],
    next=('Sklad.kz', 'case-sklad.html', 'img/case-sklad-live.webp'),
    scripts='<script src="crm-live.js?v=2"></script>\n',
    js='''  // экран того же масштаба, что в превью; живой — без повторной анимации, кнопки CRM не срабатывают
  const shot = document.getElementById('caseShot');
  const f = crmLive.make(true, () => back.click()); shot.append(f);
  const fit = () => { const cs = getComputedStyle(shot.parentElement), w = Math.min(shot.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), crmLive.frameH() * crmLive.W / crmLive.H); shot.style.width = w + 'px'; shot.style.height = w * crmLive.H / crmLive.W + 'px'; f.style.transform = `scale(${w / crmLive.W})`; };
  fit(); addEventListener('resize', fit);''')

# shortcut: цифры результата и тексты Sklad.kz — черновики, сверить с Димой до публикации
SKLAD = dict(
    name='Sklad.kz', meta='Kazakhstan · ERP, CRM and warehouse · 2026',
    lead='One system for a wholesale company: sales, stock, warehouse and production instead of 1C, Excel and chats.',
    facts=[('Client', 'Wholesale packaging, Almaty'), ('Role', 'Research, design, development'), ('Timeline', '3 months'), ('Team', '5 people')],
    shot='<div class="case-shot sk-shot" id="caseShot" style="view-transition-name:crm-shot"><img src="img/case-sklad-live.webp" alt="Sklad.kz, manager home screen"><iframe src="case/sklad/index.html" title="Sklad.kz, live manager home screen" tabindex="-1"></iframe></div>',
    note='The live home screen: reply to Arman Trade, open a quick action, switch the branch, hover the charts.',
    noticed='Stock lived in 1C, Excel and someone’s head.', changed='Sales, warehouse and production in one system.',
    num='3 h <span>→</span> 15 min', num_cls=' cs-num-l', cap='to find out whether an order can ship today',
    table=[('Order shortages', 'found at picking', 'seen at booking'), ('Reply to a client', '2 h', '20 min'), ('Stock counts', 'once a quarter', 'every day, by scanner'), ('Where the data lives', '1C, Excel, 6 chats', 'one system')],
    res_img='',
    blocks='',
    steps=[('Research', 'Two weeks at the warehouse and in sales: every path of an order from Kaspi to the truck.', '2 weeks'), ('Prototype', 'Clickable home, stock and picking screens tested with managers.', '3 weeks'),
           ('Build', 'ERP, CRM and warehouse modules, the scanner flow and links to Kaspi and 1C.', '7 weeks'), ('Launch and support', 'We moved the catalog and stock, trained the team and stay close.', 'ongoing')],
    next=('Sintara Rent', 'case-sintara-rent.html', 'img/crm-main.webp?v=3'),
    scripts='',
    js='''  // экран сам подгоняет масштаб под окно (zoom внутри прототипа): рамке нужно только соотношение 1440×960
  const f = document.querySelector('#caseShot iframe');
  f.addEventListener('load', () => setTimeout(() => f.classList.add('ready'), 300));''')

page('sintara-rent', RENT)
page('sklad', SKLAD)
