# Живая главная Sklad.kz для страницы кейса: копия прототипа D:\Project\Coding\Claude\skill\sklad-kz\proto в case/sklad,
# переведённая на английский (экраны на сайте — только по-английски), числа в английской записи: 8.4, 37.6%, 4,820,000.
# Запуск: python case/build-sklad.py
import pathlib, re, shutil
src = pathlib.Path(r'D:\Project\Coding\Claude\skill\sklad-kz\proto')
out = pathlib.Path(__file__).parent / 'sklad'
shutil.rmtree(out, ignore_errors=True); (out / 'assets').mkdir(parents=True)
for f in (src / 'assets').iterdir(): shutil.copy(f, out / 'assets' / f.name)
s = (src / 'index.html').read_text(encoding='utf-8')

T = [
    ('<html lang="ru">', '<html lang="en">'), ('Sklad · Главная менеджера', 'Sklad · Manager home'),
    ('Найти клиента, заказ, Kaspi ID', 'Find client, order, Kaspi ID'),
    ("[['home','Главная'],['msg','Сообщения'],['cart','Продажи'],['users','Клиенты'],['layers','Каталог'],['wh','Склад'],['wallet','Финансы'],['chart','Отчёты'],['tasks','Задачи']]",
     "[['home','Home'],['msg','Messages'],['cart','Sales'],['users','Clients'],['layers','Catalog'],['wh','Warehouse'],['wallet','Finance'],['chart','Reports'],['tasks','Tasks']]"),
    ("['Алматы-Север','Алматы-Юг','Астана','Шымкент']", "['Almaty-North','Almaty-South','Astana','Shymkent']"),
    ('Алматы-Север <svg', 'Almaty-North <svg'), ("'Филиал: '", "'Branch: '"),
    ('<b>Асель</b><span>менеджер</span>', '<b>Daniyar</b><span>head of sales</span>'), ('aria-label="Разделы"', 'aria-label="Sections"'),
    ('Доброе утро, Асель', 'Good morning, Daniyar'), ('пятница, 17 октября · 3 вопроса на сегодня', 'Friday, October 16 · 3 items for today'),
    ('<img src="assets/asel.jpg" alt="">', '<i class="ini" aria-hidden="true">DS</i>'), ('.me img{', '.me .ini{display:grid;place-items:center;font-size:15px;font-weight:500;line-height:1;font-style:normal;background:#1d3557;color:#fff;'),
    ('Новый заказ', 'New order'), ('Новый клиент', 'New client'), ('Сканер', 'Scanner'),
    ('<h4>Дефицит</h4>', '<h4>Shortages</h4>'), ('заказа стоят<br>решить до 14:00', 'orders on hold<br>resolve by 14:00'),
    ('<h4>Обращения</h4>', '<h4>Requests</h4>'), ('ждут ответа<br>', 'awaiting reply<br>'),
    ("'старейшее 31 мин':'старейшее 42 мин'", "'oldest 31 min':'oldest 42 min'"), ('старейшее 42 мин', 'oldest 42 min'),
    ('<h4>Сделки опт</h4>', '<h4>Wholesale deals</h4>'), ('>8,4<', '>8.4<'), ('млн ₸<br>за неделю', 'M ₸<br>this week'),
    ('Главное сегодня', 'Today’s priorities'), ('что решить до обеда', 'to settle before lunch'),
    ('Дефицит при резерве · 3', 'Short on reserve · 3'), ('<span>решить до 14:00</span>', '<span>resolve by 14:00</span>'),
    ('Ответить клиентам · ', 'Reply to clients · '),
    ("'первый — ИП «Береке», 31 мин':'первый — Арман Трейд, 42 мин'", "'first: IE Bereke, 31 min':'first: Arman Trade, 42 min'"),
    ('первый — Арман Трейд, 42 мин', 'first: Arman Trade, 42 min'),
    ("'Ответить ИП «Береке»':'Ответить Арман Трейд'", "'Reply to IE Bereke':'Reply to Arman Trade'"), ('Ответить Арман Трейд', 'Reply to Arman Trade'),
    ('<h3>Продажи</h3>', '<h3>Sales</h3>'), ('в среднем за день', 'daily average'), ('>4 820 000 ₸<', '>4,820,000 ₸<'),
    ('Средний чек', 'Average order'), ('data-suf=" тыс ₸">214 тыс ₸', 'data-suf="K ₸">214K ₸'),
    ('Конверсия', 'Conversion'), ('data-suf=" %">37,6 %', 'data-suf="%">37.6%'), ('Заказов в день', 'Orders per day'),
    ('Повторные', 'Repeat'), ('data-suf=" %">64 %', 'data-suf="%">64%'),
    ('>Филиал <span', '>Branch <span'), ('>Канал <span', '>Channel <span'), ('>Менеджер <span', '>Manager <span'),
    ('эта неделя', 'this week'), ('<i class="d"></i>прошлая', '<i class="d"></i>last week'),
    ('<b>+24 %</b><span>пятница к прошлой · 2,94 млн</span>', '<b>+24%</b><span>Friday vs last · 2.94M</span>'),
    ('>План дня<', '>Daily plan<'), ('2,94 из 7 млн ₸', '2.94 of 7M ₸'), ('осталось 4,06 млн · ~19 заказов', '4.06M to go · ~19 orders'),
    ('Заказы по часам', 'Orders by hour'), ('Kaspi, сайт, менеджеры', 'Kaspi, website, managers'),
    ('<b>+3 заказа</b><span>за последний час · 1 квадрат = 1 заказ</span>', '<b>+3 orders</b><span>last hour · 1 square = 1 order</span>'),
    ('>Расписание<', '>Schedule<'), ('>после обеда<', '>afternoon<'), ('сейчас 11:40', 'now 11:40'),
    ('■ склад', '■ warehouse'), ('● в пути / звонок', '● in transit / call'), ('Всё расписание · ещё 3', 'Full schedule · 3 more'),
    ('aria-label="Ответ клиенту"', 'aria-label="Reply to client"'), ('aria-label="Закрыть"', 'aria-label="Close"'),
    ('<h2>Арман Трейд</h2>', '<h2>Arman Trade</h2>'), ('Kaspi · ждёт 42 мин · заказ ЗК-004835', 'Kaspi · waiting 42 min · order SO-004835'),
    ('Добрый день! Когда будет отгрузка по заказу? Нам нужно 36 паллет до пятницы.', 'Hello! When will the order ship? We need 36 pallets by Friday.'),
    ('Здравствуйте! Отгрузим сегодня до 18:00, 36 паллет зарезервированы. Пришлю номер машины.', 'Hello! We ship today by 18:00, 36 pallets are reserved. I’ll send the truck number.'),
    ("'Отправляем…'", "'Sending…'"), ('Отправить ответ', 'Send reply'), ("'Ответ отправлен · Арман Трейд'", "'Reply sent · Arman Trade'"),
    ('<label>Клиент</label><input value="Арман Трейд">', '<label>Client</label><input value="Arman Trade">'),
    ('<label>Товар</label><input placeholder="Скотч 48 мм, паллеты…">', '<label>Item</label><input placeholder="Tape 48 mm, pallets…">'),
    ('data-ok="Черновик ЗК-004836 создан">Создать черновик', 'data-ok="Draft SO-004836 created">Create draft'),
    ('<label>БИН или телефон</label>', '<label>BIN or phone</label>'), ('data-ok="Клиент добавлен">Добавить', 'data-ok="Client added">Add'),
    ('Наведите камеру на штрихкод или нажмите курок ТСД', 'Point the camera at a barcode or press the scanner trigger'),
    ('>Отменить<', '>Undo<'), ('aria-label="Повторить появление">↻ Повторить', 'aria-label="Replay entrance">↻ Replay'),
    ("e.title=i===31?'по плану к 11:40':'цель на 14:00'", "e.title=i===31?'planned by 11:40':'target for 14:00'"),
    ("['пн','вт','ср','чт','пт','сб','вс']", "['Mon','Tue','Wed','Thu','Fri','Sat','Sun']"),
    ("['понедельник','вторник','среда','четверг','пятница','суббота','воскресенье']", "['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']"),
    ("'впереди'", "'ahead'"), ("dayFull[d]+' · прошлая '+(prev*4.2).toFixed(2).replace('.',',')+' млн'", "dayFull[d]+' · last week '+(prev*4.2).toFixed(2)+'M'"),
    ("(p>=0?'+':'')+p+' %'", "(p>=0?'+':'')+p+'%'"), ("dayFull[d]+' к прошлой · '+(cur*4.2).toFixed(2).replace('.',',')+' млн'", "dayFull[d]+' vs last · '+(cur*4.2).toFixed(2)+'M'"),
    ("'Все филиалы'", "'All branches'"), ("'Филиал'", "'Branch'"),
    ("'прогноз ~'+n:(h===17?'+':'')+n+' '+(n===1?'заказ':n<5?'заказа':'заказов')", "'forecast ~'+n:(h===17?'+':'')+n+' '+(n===1?'order':'orders')"),
    ("'за последний час · 1 квадрат = 1 заказ'", "'last hour · 1 square = 1 order'"), ("':00 · по прошлой пятнице'", "':00 · based on last Friday'"),
    ("['14:00','Сборка дефицита','o',1],['15:00','Машина · Нур Пласт','',0],['15:30','Звонок · ИП «Береке»','g',0],['16:30','Машина · СтройМаркет','',0],['17:00','КП · Nomad Pack','o',1],['18:00','Отчёт руководителю','',0]",
     "['14:00','Picking short items','o',1],['15:00','Truck · Nur Plast','',0],['15:30','Call · IE Bereke','g',0],['16:30','Truck · StroyMarket','',0],['17:00','Quote · Nomad Pack','o',1],['18:00','Report to manager','',0]"),
    # английская запись чисел: точка в дробях, запятая между тысячами
    ("const s=v.toFixed(dec).replace('.',','); return s.replace(/\\B(?=(\\d{3})+(?!\\d))/g,' ');", "const [a,b]=v.toFixed(dec).split('.'); return a.replace(/\\B(?=(\\d{3})+(?!\\d))/g,',')+(b?'.'+b:'');"),
]
for a, b in T:
    if a not in s: raise SystemExit('не найдено: ' + a[:80])
    s = s.replace(a, b)
# на сайте кнопка «Replay» не нужна
s = s.replace('</style>', '.presets{display:none!important}\n'
              'html.card,html.card body{background:transparent;overflow:hidden}html.card .main{box-shadow:none}'
              'html.card .stage>:not(#main){visibility:hidden}html.card .toast{white-space:nowrap}</style>', 1)
CARD_JS = ("const CARD=new URLSearchParams(location.search).has('card'); if(CARD) document.documentElement.classList.add('card');\n"
           "$('#reply').onclick=()=>{if(!CARD) return open($('#drawer')); if(replied){answered(false); hideToast();} else $('#send').click();};\n"
           "function cardFit(){const s=innerWidth/344, st=$('#stage'); st.style.zoom=s; st.style.left='-1071px'; st.style.top='-107px';}\n"
           "if(CARD){addEventListener('resize',cardFit); cardFit();}\n")
assert s.count('\nplay();') == 1
s = s.replace('\nplay();', '\n' + CARD_JS + 'play();')
(out / 'index.html').write_text(s, encoding='utf-8')
# проверка: кириллица осталась только в комментариях и в раскладке клавиш (т/с/ы = n/c/s)
left = [l for l in re.sub(r'/\*.*?\*/|<!--.*?-->|//[^\n]*', '', s, flags=re.S).splitlines() if re.search('[А-Яа-яЁё]', l) and "k==='т'" not in l]
assert not left, left
print('case/sklad ok')
