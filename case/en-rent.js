// Экраны на сайте — только по-английски: перевод главной Sintara Rent внутри страницы кейса.
// Идёт раньше общего переводчика en-overlay.js и закрывает надписи, которых тот не знает (иначе он пишет их латиницей).
(function () {
  var P = [
    ['1–4 из 5 · готовы к выдаче · номер и состояние', '1–4 of 5 · ready to hand over · plate and state'],
    ['Выручка по часам: сегодня выше вчерашней на 12%', 'Revenue by hour: today is 12% above yesterday'],
    ['подтвердить бронь на завтра', 'confirm tomorrow’s booking'],
    ['цель — ответ за 15 минут', 'goal — reply within 15 min'],
    ['ждут ответа · самая старая', 'waiting for a reply · oldest'],
    ['пятница, 25 сент. · 17 задач', 'Friday, 25 Sep · 17 tasks'],
    ['5 из 30 машин можно выдать', '5 of 30 cars can go out'],
    ['Поиск: клиент, госномер, бронь', 'Search: client, plate, booking'],
    ['касса и отчёт дня', 'cash desk and day report'],
    ['в среднем за сегодня', 'on average today'],
    ['нужно связаться сейчас', 'call them now'],
    ['Просроченные возвраты', 'Overdue returns'],
    ['Следующая выдача', 'Next handover'],
    ['6 на смене · 1 в пути', '6 on shift · 1 on the road'],
    ['19 из 30 в аренде', '19 of 30 rented'],
    ['Свободно сейчас', 'Free now'],
    ['Выручка сегодня', 'Revenue today'],
    ['Готовы к выдаче', 'Ready to hand over'],
    ['Ответ на заявку', 'Reply to a request'],
    ['продление брони', 'booking extension'],
    ['Начать выдачу', 'Start handover'],
    ['Напомнить о долге', 'Remind about the debt'],
    ['Предыдущие машины', 'Previous cars'],
    ['Следующие машины', 'Next cars'],
    ['Следующая неделя', 'Next week'],
    ['Прошлая неделя', 'Last week'],
    ['Быстрые действия', 'Quick actions'],
    ['Голосовой поиск', 'Voice search'],
    ['Новая бронь', 'New booking'],
    ['мойка, заправка', 'wash, refuel'],
    ['осмотр, топливо', 'inspection, fuel'],
    ['в офисе · заявки, звонки', 'at the office · requests, calls'],
    ['в офисе · выдача в 19:30', 'at the office · handover at 19:30'],
    ['в офисе · касса смены', 'at the office · shift cash'],
    ['на выдаче · Camry до 10:15', 'at a handover · Camry till 10:15'],
    ['в пути · Kia Rio к 11:00', 'on the road · Kia Rio by 11:00'],
    ['сервис · Solaris на ТО', 'service · Solaris in maintenance'],
    ['— в карточке слева', '— in the card on the left'],
    ['Kia Rio — мойка до 14:30', 'Kia Rio — wash till 14:30'],
    ['ООО «Транс+»', 'Trans+ Co.'],
    ['Solaris к утру', 'Solaris for the morning'],
    ['Camry к утру', 'Camry for the morning'],
    ['агент Игорь', 'agent Igor'], ['агент Вика', 'agent Vika'],
    ['Дмитрий Золотарев', 'Dmitry Zolotarev'],
    ['можно выдать', 'can go out'],
    ['Цель дня', 'Daily goal'], ['План дня', 'Day plan'],
    ['под риском', 'at risk'], ['к вчера', 'vs yesterday'],
    ['% · осталось', '% · left'], ['цель', 'goal'],
    ['Выполнено', 'Done'], ['выполнено', 'done'], ['следующая', 'next'],
    ['Подготовка', 'Prep'], ['закрытие', 'closing'], ['Смена', 'Shift'],
    ['Звонок', 'Call'], ['Выдача', 'Handover'], ['Возврат', 'Return'],
    ['напомнить', 'remind'], ['долг', 'debt'], ['дней', 'days'], ['3 клиента', '3 clients'],
    ['Долги', 'Debts'], ['Заявки', 'Requests'], ['заявки', 'requests'], ['Парк', 'Fleet'],
    ['Свободно', 'Free'], ['Бронь', 'Booked'], ['ТО 1 окт.', 'Service 1 Oct'], ['ТО', 'Service'],
    ['Эконом', 'Economy'], ['Комфорт', 'Comfort'], ['Бизнес', 'Business'],
    ['вымыта', 'washed'], ['готова', 'ready'], ['Принять', 'Accept'], ['ждёт', 'waits'], ['сайт', 'site'],
    ['просрочки', 'overdue'], ['просрочка', 'overdue'], ['Ещё', 'More'],
    ['осмотр', 'inspection'], ['мойка', 'wash'],
    ['На дашборд', 'To dashboard'], ['Дашборд', 'Dashboard'], ['Бронирования', 'Bookings'], ['Автопарк', 'Fleet'],
    ['Клиенты', 'Clients'], ['Клиент', 'Client'], ['Договоры', 'Contracts'], ['Финансы', 'Finance'], ['Аналитика', 'Analytics'],
    ['Настройки', 'Settings'], ['Выход', 'Log out'], ['Уведомления', 'Notifications'], ['Открыть', 'Open'],
    ['Позвонить:', 'Call:'], ['Забронировать', 'Book'], ['Поиск', 'Search'], ['Чат', 'Chat'],
    ['Филиал:', 'Branch:'], ['Центр', 'Center'], ['сейчас', 'now'], ['вчера', 'yesterday'], ['сегодня', 'today'],
    ['понедельник', 'Monday'], ['вторник', 'Tuesday'], ['среда', 'Wednesday'], ['четверг', 'Thursday'],
    ['пятница', 'Friday'], ['суббота', 'Saturday'], ['воскресенье', 'Sunday'],
    ['Пн', 'Mo'], ['Вт', 'Tu'], ['Ср', 'We'], ['Чт', 'Th'], ['Пт', 'Fr'], ['Сб', 'Sa'], ['Вс', 'Su'],
    ['сент.', 'Sep'], ['окт.', 'Oct'], [' ч', ' h'], ['мин', 'min'], ['из', 'of'], [', в', ', at'], ['· с', '· from'],
    ['Петров А.', 'Petrov A.'], ['Иванова Е.', 'Ivanova E.'], ['Мария К.', 'Maria K.'], ['Джон Б.', 'John B.'],
    ['Кирилл С.', 'Kirill S.'], ['Анна Н.', 'Anna N.'], ['Игорь П.', 'Igor P.'], ['Олег М.', 'Oleg M.'], ['Вика С.', 'Vika S.'],
    ['Марина Л.', 'Marina L.'], ['Сидоров П.', 'Sidorov P.'], ['Орлова М.', 'Orlova M.'], ['Смирнова О.', 'Smirnova O.'],
    ['Никитин С.', 'Nikitin S.'], ['Кирилл', 'Kirill'], ['Анна', 'Anna'], ['Олег', 'Oleg']
  ];
  // госномера: кириллица → латиница того же вида
  var PL = { 'А': 'A', 'В': 'B', 'Е': 'E', 'К': 'K', 'М': 'M', 'Н': 'H', 'О': 'O', 'Р': 'P', 'С': 'C', 'Т': 'T', 'У': 'Y', 'Х': 'X' };
  function tr(s) {
    if (!/[А-Яа-яЁё]/.test(s)) return s;
    for (var i = 0; i < P.length; i++) if (s.indexOf(P[i][0]) >= 0) s = s.split(P[i][0]).join(P[i][1]);
    s = s.replace(/\b[АВЕКМНОРСТУХ]\d{3}[АВЕКМНОРСТУХ]{2}\b/g, function (m) { return m.replace(/./g, function (c) { return PL[c] || c; }); });
    s = s.replace(/[АВЕКМНОРСТУХ](?=\d{3})|(?<=\d{3})[АВЕКМНОРСТУХ]{1,2}/g, function (c) { return c.replace(/./g, function (x) { return PL[x] || x; }); });
    return s;
  }
  function walk(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { var t = tr(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
    (root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label],[title]') : []).forEach(function (e) {
      ['placeholder', 'aria-label', 'title'].forEach(function (a) { var v = e.getAttribute(a); if (v) { var t = tr(v); if (t !== v) e.setAttribute(a, t); } });
    });
  }
  function go() { walk(document.body); new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') { var t = tr(m.target.nodeValue); if (t !== m.target.nodeValue) m.target.nodeValue = t; } else m.addedNodes.forEach(function (x) { if (x.nodeType === 1) walk(x); else if (x.nodeType === 3) { var t = tr(x.nodeValue); if (t !== x.nodeValue) x.nodeValue = t; } }); }); }).observe(document.body, { childList: true, subtree: true, characterData: true }); }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
