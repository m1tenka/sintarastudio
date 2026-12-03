# Страница «All projects»: шапка и стили из en.html, список всех работ открытыми строками; Sintara Rent ведёт на свой кейс.
import pathlib
here = pathlib.Path(__file__).parent
s = (here / 'en.html').read_text(encoding='utf-8')

head = s[:s.index('<body>')]
head = head.replace('<title>Sintara — a studio for growing systems</title>', '<title>All projects · Sintara</title>')
head = head.replace('<html lang="en" class="typo-a font-1">', '<html lang="en" class="typo-a font-1 nav-on case-doc">')
top = s[s.index('<header class="top">'):s.index('<dialog class="mm"')]
menu = s[s.index('<dialog class="mm"'):s.index('</dialog>') + len('</dialog>')]
for h in ('#podhod', '#system', '#team', '#start', '#contact'):
    top = top.replace(f'href="{h}"', f'href="./{h}"'); menu = menu.replace(f'href="{h}"', f'href="./{h}"')

# пять работ галереей в две колонки: картинка сверху, подпись снизу; правая колонка чуть ниже (Figma 96:31)
PROJECTS = [('Sintara Rent', 'CRM for car rental · Phuket', 'img/crm-main.webp?v=3', 'case-sintara-rent.html'),
            ('logistics.kaz', 'Warehouse system · Almaty', 'img/case-logistics-live.webp', 'case-logistics.html'),
            ('ZefStar', 'Ad network website · Phuket', 'img/case-zefstar.webp?v=2', ''),
            ('UNICAR', 'Booking website · Phuket', 'img/case-rent.webp', ''),
            ('Sklad.kz', 'Inventory system: ERP, CRM and warehouse · Kazakhstan', 'img/case-sklad-live.webp', 'case-sklad.html')]
def item(n, d, im, u):
    pic = f'<div class="pj-img"><img src="{im}" alt="{n}" loading="lazy" decoding="async"></div><p class="pj-n">{n}{" →" if u else ""}</p><p class="pj-d">{d}</p>'
    return f'<a class="pj-it" href="{u}">{pic}</a>' if u else f'<div class="pj-it">{pic}</div>'
left = ''.join(item(*PROJECTS[i]) for i in (0, 2, 4)); right = ''.join(item(*PROJECTS[i]) for i in (1, 3))
body = f'''<body>
<a class="skip" href="#main">Skip to content</a>
<div class="grain"></div>
{top}{menu}
<main id="main" class="case-page pj-page" tabindex="-1">
  <div class="case-in">
    <a class="case-back" href="./#system">← Back to work</a>
    <h1 class="pj-title">All projects.<br><span>Five systems we helped grow.</span></h1>
    <div class="pj-grid"><div class="pj-col">{left}</div><div class="pj-col pj-col-r">{right}</div></div>
    <div class="case-foot"><a class="case-back" href="./#system">← Back to work</a><a class="case-talk" href="./#contact">Let’s talk about your business</a></div>
  </div>
</main>
<script src="logo-mark.js?v=2"></script>
<script src="magnet.js?v=9"></script>
<script>
(() => {{
  const nav = document.getElementById('topNav'); nav.classList.add('on'); nav.style.left = '0'; nav.style.transform = 'translate(calc(var(--pad) + 88px),22px)';
  const menu = document.getElementById('menu');
  document.getElementById('menuBtn').onclick = () => menu.showModal(); document.getElementById('menuClose').onclick = () => menu.close();
}})();
</script>
</body>
</html>
'''
(here / 'projects.html').write_text(head + body, encoding='utf-8')
print('projects.html', len(head + body))
