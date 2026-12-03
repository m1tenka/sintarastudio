# Собирает основную (английскую, сетка B) версию из русской ru.html: en.html и index.html — одна и та же страница.
# Русский исходник теперь ru.html (его не трогаем). Запуск: python make-en.py
import re, pathlib
here = pathlib.Path(__file__).parent
s = (here / 'ru.html').read_text(encoding='utf-8')

def rep(old, new, count=1):
    global s
    assert old in s, old[:80]
    s = s.replace(old, new) if count == 0 else s.replace(old, new, count)

NAV_RU = '<a href="#podhod">Наш подход</a><a href="#system">Работы</a><a href="#team">Команда</a><a href="#start">С&nbsp;чего начать</a><a href="#contact">Контакты</a>'
NAV_EN = '<a href="#podhod">Approach</a><a href="#system">Work</a><a href="#team">Team</a><a href="#start">Offers</a><a href="#contact">Contact</a>'
rep(NAV_RU, NAV_EN, 0)
rep('<html lang="ru" class="typo-a font-1">', '<html lang="en" class="typo-a font-1">')
rep('<title>Sintara — студия систем</title>', '<title>Sintara — a studio for growing systems</title>')
rep('К&nbsp;содержанию', 'Skip to content')
rep('aria-label="Разделы"', 'aria-label="Sections"')
rep('>Давайте поговорим<', ">Let’s talk<")
rep('id="menuBtn" aria-haspopup="dialog">Меню<', 'id="menuBtn" aria-haspopup="dialog">Menu<')
rep('aria-label="Меню"><button type="button" class="mbtn" id="menuClose">Закрыть<', 'aria-label="Menu"><button type="button" class="mbtn" id="menuClose">Close<')

# первый экран
s = re.sub(r'<h1 class="slogan">.*?</h1>',
  '<h1 class="slogan"><span class="ln"><span>do you</span></span><span class="ln"><span>see <span style="white-space:nowrap">this<span class="dot" id="dot">?</span></span></span></span></h1>', s, count=1, flags=re.S)
rep('<p class="lead fade">Собираем CRM, интеграции и&nbsp;автоматизацию под&nbsp;ваш бизнес.</p>', '<p class="lead fade">The <span class="v">system</span> behind your business.</p>')
# знак вопроса выезжает вместе со строкой — без отдельного всплытия
rep("  gsap.set('#dot', { display: 'inline-block', scale: 0, transformOrigin: '50% 80%' });\n", '')
rep("    .to('#dot', { scale: 1, duration: .6, ease: 'back.out(3)' }, 1.05)\n", '')
rep("    .fromTo('#dot', { filter: 'brightness(2.2)' }, { filter: 'brightness(1)', duration: .8, ease: 'power2.out' }, 1.1)\n", '')
rep('<span>Наш подход</span></div><a class="m-link" href="#system">Посмотреть работы</a>', '<span>Approach</span></div><a class="m-link" href="#system">See our work</a>')
rep('<p><b>И&nbsp;у&nbsp;каждого языка есть синтаксис</b>Находим правила вашего дела<br>и&nbsp;собираем из&nbsp;них систему</p>',
    '<p><b>Sintara — a studio for growing systems.</b></p><p class="geo">CRM systems · Integrations · AI · Bots · Design</p>')

# подход
rep('<h2>Сначала понять.<br><span>Потом улучшать.</span></h2>', '<h2>Every business is a system.<br><span>And it can be changed.</span></h2>')
for ru, en, cap in [('Смотрим <br>со стороны', 'Step <br>back', 'We see the whole picture.'),
                    ('Изучаем <br>законы', 'Learn <br>the rules', 'We see processes and room to grow.'),
                    ('Развиваем <br>систему', 'Evolve <br>the system', 'We bring the details together.'),
                    ('Остаёмся <br>рядом', 'Stay <br>close', 'Presence changes things.')]:
    s = re.sub(r'<h3>' + re.escape(ru) + r'</h3><p><span>.*?</span></p>', f'<h3>{en}</h3><p><span>{cap}</span></p>', s, count=1)

# работы: стопка кейсов (Figma 36:157) — слева стоят заголовок и описание кейса, справа листаются карточки, следующая наезжает на предыдущую
CASES = [('Sintara Rent', 'car rental', 'Phuket', 'img/crm-main.webp?v=3', 'Nobody knew which cars stood idle.', 'The whole fleet on one screen.'),
         ('logistics.kaz', 'logistics', 'Almaty', 'img/case-logistics-live.webp', 'Nobody saw the warehouse until a truck was late.', 'The whole shift on one screen.'),
         ('ZefStar', 'ad network', 'Phuket', 'img/case-zefstar.webp?v=2', 'Advertisers couldn’t see where their ads ran.', 'A live map of every screen.'),
         ('UNICAR', 'car booking', 'Phuket', 'img/case-rent.webp', 'Bookings came by phone and got lost.', 'A car booked in three taps.'),
         ('Sklad.kz', 'inventory system', 'Kazakhstan', 'img/case-sklad-live.webp', 'Stock lived in 1C, Excel and someone’s head.', 'Sales, warehouse and production in one system.')]   # shortcut: тексты Noticed/Changed кроме Sintara Rent — черновики, сверить с Димой
CASE_PAGE = {'Sintara Rent': 'sintara-rent', 'logistics.kaz': 'logistics', 'Sklad.kz': 'sklad'}   # у кейса с отдельной страницей — переход
def card(i, n, kind, where, im, *_):
    extra = f' data-case="{CASE_PAGE[n]}" tabindex="0" role="link" aria-label="{n}, open case"' if n in CASE_PAGE else ''
    return f'<div class="wk-slot"><figure class="wk-card"{extra}><img src="{im}" alt="" decoding="async" draggable="false"><figcaption><b>{n}</b><span>{i + 1} / {len(CASES)}</span></figcaption></figure></div>'
cards = ''.join(card(i, *c) for i, c in enumerate(CASES))
data = ''.join(f'<li data-n="{n}" data-meta="{where} · {kind}" data-a="{a}" data-b="{b}"></li>' for n, kind, where, im, a, b in CASES)
n0, k0, w0, _, a0, b0 = CASES[0]
WORKS = f'''<section class="system works" id="system">
  <div class="wk">
    <div class="wk-l">
      <h2 class="sys-title big" id="sysTitle"><span class="ln"><span>Already noticed.</span></span><span class="ln"><span>Already changed.</span></span></h2>
      <div class="wk-info" aria-live="polite">
        <p class="wk-count"><b>1</b> / {len(CASES)}<span class="wk-bar">{"<i></i>" * len(CASES)}</span></p>
        <p class="wk-n">{n0}</p><p class="wk-meta">{w0} · {k0}</p>
        <p class="wk-k">Noticed</p><p class="wk-a">{a0}</p>
        <p class="wk-k">Changed</p><p class="wk-b">{b0}</p>
      </div>
      <ul class="wk-data" hidden>{data}</ul>
    </div>
    <div class="wk-r">{cards}<a class="wk-all" href="projects.html">All projects →</a></div>
  </div>
</section>'''
s = re.sub(r'<section class="system" id="system">.*?</section>', lambda m: WORKS, s, count=1, flags=re.S)

# команда
rep('<h2 class="sys-title tm-title">Пять человек.<br><span>Один язык с&nbsp;вами.</span></h2><p>Каждый делает свою часть сам и&nbsp;сам за&nbsp;неё отвечает. Говорить будете с&nbsp;ними, а&nbsp;не&nbsp;с&nbsp;посредником.</p>',
    '<h2 class="sys-title tm-title">Who’s behind it.<br><span>Five views, full-depth system.</span></h2>')
TEAM = [('Илья Северин', 'Ilya Severin', 'Арт-директор', 'Art director', 'Отвечаю за&nbsp;то, чтобы системой хотелось пользоваться.', 'I make sure people want to use the system.'),
        ('Анна Левина', 'Anna Levina', 'Системный аналитик', 'Systems analyst', 'Разберу, как&nbsp;у&nbsp;вас идут заявки и&nbsp;где они теряются.', 'I’ll trace how your leads flow and where they get lost.'),
        ('Тимур Ахметов', 'Timur Akhmetov', 'Ведущий разработчик', 'Lead developer', 'Соберу систему и&nbsp;отвечу за&nbsp;то, чтобы она работала.', 'I build the system and answer for it working.'),
        ('Мария Каменская', 'Maria Kamenskaya', 'Продуктовый дизайнер', 'Product designer', 'Нарисую экраны, в&nbsp;которых не&nbsp;нужно искать.', 'I design screens where nothing needs searching.'),
        ('Олег Рябов', 'Oleg Ryabov', 'Менеджер проектов', 'Project manager', 'Всегда знаю, что готово, что нет и&nbsp;почему.', 'I always know what’s done, what isn’t, and why.')]
for n, ne, r, re_, say, saye in TEAM:
    rep(f'aria-label="{n}, {r}"', f'aria-label="{ne}, {re_}"')
    rep(f'<span class="tm-say">{say}</span>', f'<span class="tm-say">{saye}</span>')
    rep(f'<b>{n}</b><span>{r}</span>', f'<b>{ne}</b><span>{re_}</span>')

# предложения
rep('<h2 class="pr-title">Начните с&nbsp;малого.</h2>', '<h2 class="pr-title">Change at first sight.</h2>')
rep('aria-label="Объём работы"', 'aria-label="Scope"')
rep('data-price="от 00 000 $" data-term="00 недель">Одна задача', 'data-price="from $700" data-keep="$50" data-term="2 weeks">One task')
rep('data-price="от 00 000 $" data-term="00 недель">Один процесс', 'data-price="from $1,500" data-keep="$150" data-term="1 month">Website')
rep('data-price="от 000 000 $" data-term="00 недель">Вся система', 'data-price="from $4,000" data-keep="$400" data-term="2 months">CRM')
rep('<p class="pr-pane">Снимаем то, что мешает сильнее всего.</p><p class="pr-pane">CRM под&nbsp;то, как работаете вы.</p><p class="pr-pane">Всё, из&nbsp;чего состоит дело, как одно целое.</p>',
    '<p class="pr-pane">We remove what gets in the way most.</p><p class="pr-pane">A website that brings leads and passes them on.</p><p class="pr-pane">A CRM built around how you work.</p>')
rep('<span>Остаёмся рядом<br><em>+ 00 $ в&nbsp;месяц</em></span>', '<span>Stay close<br><em>+ $50 per month</em></span>')
rep('<b>от 00 000 $</b>', '<b>from $700</b>')
rep('<span>Срок</span><span class="pr-term">00 недель</span>', '<span>Timeline</span><span class="pr-term">2 weeks</span>')
rep('<li>Разбор задачи</li><li>Бот, интеграция или&nbsp;отчёт</li><li>Запуск и&nbsp;инструкция</li>', '<li>Task review</li><li>Bot, integration or report</li><li>Launch and guide</li>')
rep('<li>Схема процесса</li><li>Заявки, клиенты и&nbsp;деньги вместе</li><li>Перенос данных и&nbsp;обучение</li>', '<li>Structure and texts</li><li>Design and build</li><li>Forms wired to your CRM</li>')
rep('<li>Схема всего бизнеса</li><li>CRM, сайт и&nbsp;приложение</li><li>Связь с&nbsp;учётом и&nbsp;телефонией</li>', '<li>Process map</li><li>Leads, clients and money together</li><li>Data migration and training</li>')
rep('Обсудить: <span>одна задача</span>', 'Discuss: <span>one task</span>')
rep('<p class="pr-say"><span>Заявка не&nbsp;теряется,</span> <span>становится сделкой,</span> <span>а&nbsp;сделка&nbsp;— оплатой, отчётом и&nbsp;новым клиентом.</span></p>',
    '<p class="pr-say"><span>First step — a call</span> <span>where we look at your business.</span> <span>Then packages and price ranges.</span></p>')
rep('<span>Олег Рябов<br><em>посчитает под&nbsp;вашу задачу</em></span>', '<span>Oleg Ryabov<br><em>will estimate your task</em></span>')

# связь
rep('<h3>Расскажите о&nbsp;деле</h3>', '<h3>Tell us about your business</h3>')
rep('>Что сейчас мешает?<', '>What’s in the way?<')
rep('placeholder="Заявки приходят в&nbsp;пять мест и&nbsp;теряются"', 'placeholder="Leads arrive in five places and get lost"')
rep('>Куда ответить?<', '>Where should we reply?<')
rep('placeholder="Телеграм, почта или&nbsp;телефон"', 'placeholder="Telegram, email or phone"')
rep('<button type="submit">Отправить</button>', '<button type="submit">Show us your business</button>')
rep('<p class="kt-next">Ответит Олег и&nbsp;предложит время для&nbsp;разговора.</p>', '<p class="kt-next">Oleg will reply and suggest a time to talk.</p>')
rep('<p class="kt-done" tabindex="-1">Услышали. Ответим и&nbsp;предложим время для&nbsp;разговора.</p>', '<p class="kt-done" tabindex="-1">Got it. We’ll reply and suggest a time to talk.</p>')
s = re.sub(r'<div class="kt-in">\s*(<form[\s\S]*?</form>)\s*<div class="kt-side"><canvas class="kt-cv" aria-hidden="true"></canvas><h2 class="kt-title">Говорите.<br><span>Мы переведём.</span></h2><p>Пишите как есть, своими словами. Систему из&nbsp;них соберём мы.</p></div>',
           lambda m: '<div class="kt-in"><h2 class="kt-title">You’ve seen it.<br><span>Now let’s talk.</span></h2><div class="kt-row">' + m.group(1) + '<div class="kt-side"><canvas class="kt-cv" aria-hidden="true"></canvas></div></div>', s, count=1)
assert 'kt-row' in s

# подвал
rep('<p class="ft-say"><span>Ваш бизнес уже говорит.</span> Осталось записать правила.</p>', '<p class="ft-say">Sintara.<br><span>See. Synthesize. Change.</span></p>')
rep('aria-label="Разделы внизу"', 'aria-label="Sections"')
rep('<a class="ft-up" href="#">Наверх</a>', '<a class="ft-up" href="#">Back to top</a>')
rep('<span>Студия систем: CRM, интеграции и&nbsp;автоматизация</span>', '<span>A studio for growing systems: CRM, integrations, AI, bots, design</span>')

# скрипты и переключатель вариантов
rep('<script src="portfolio.js?v=17"></script>', '<script src="works.js?v=34"></script><script src="magnet.js?v=9"></script>')
rep('<script src="start.js?v=7"></script>', '<script src="start.js?v=11"></script>')
rep('<script src="contact.js?v=6"></script>', '<script src="contact.js?v=15"></script>')
# варианты работ: таблица и лента (сравнить; потом оставить один)
rep('if (!init) apply[key](v);', 'apply[key](v);')
# подвал без большого слова SINTARA
s = re.sub(r'\s*<p class="ft-word"[^>]*>.*?</p>', '', s, count=1, flags=re.S)
assert 'ft-word' not in s.split('<footer')[1].split('</footer>')[0]
# «First step — a call»: под кнопкой в правой колонке — что будет после нажатия и кто ответит
WHO = '<span class="pr-who"><img src="img/tm-5.webp" alt="" loading="lazy"><span>Oleg Ryabov<br><em>will estimate your task</em></span></span>'
rep('<a class="sg-go" href="#contact">Discuss: <span>one task</span></a></div>',
    '<a class="sg-go" href="#contact">Discuss: <span>one task</span></a><div class="fs"><p>First a call, then packages and price ranges.</p>' + WHO + '</div></div>')
s = re.sub(r'\s*<p class="pr-say">.*?</p>\s*<p class="pr-who">.*?</p>', '', s, count=1, flags=re.S)
# финал (связь + подвал): горизонтальная волна слева, закреплена, пока листается текст справа в колонке «Sintara.» — зеркало блока работ
# (ДНК отложена: ft-dna.js и img/dna-loop.mp4 лежат, не подключены)
rep('<canvas class="kt-cv" aria-hidden="true"></canvas>', '')
rep('<section class="kt" id="contact">', '<div class="endw"><div class="endw-pin" aria-hidden="true"><canvas class="kt-cv"></canvas></div><section class="kt" id="contact">')
rep('</footer>', '</footer></div>')
# команда: без переворота и перетаскивания — просто фото (team.js не подключаем)
rep('<script src="team.js?v=5"></script>', '')
CSS = (here / 'works.css').read_text(encoding='utf-8')
rep('</style>\n</head>', CSS + '\n</style>\n</head>')
(here / 'en.html').write_text(s, encoding='utf-8')
(here / 'index.html').write_text(s, encoding='utf-8')   # главный адрес сайта — выбранная версия
print('en.html = index.html', len(s))

# страница кейса Sintara Rent собирается из готового en.html
import runpy; runpy.run_path(str(here / 'make-case.py')); runpy.run_path(str(here / 'make-projects.py'))
