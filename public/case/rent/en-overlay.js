// Recording-only overlay: swaps Russian UI text for English on the fly. Lives only in the sintara-rent-crm-en copy.
(function () {
  var PH = [
    ['должен был вернуть', 'was due back'],
    ['Изменить', 'Edit'],
    ['за что', 'what for'],
    ['ТО и ремонты', 'Service and repairs'],
    ['В сервисе', 'At service'],
    ['Итого по договору', 'Contract total'],
    ['Возврат по договору', 'Return by contract'],
    ['договор от', 'contract from'],
    ['в офисе', 'at the office'],
    ['в аэропорту', 'at the airport'],
    ['Ответить в', 'Reply in'],
    ['Документы и фото', 'Documents and photos'],
    ['Платежи', 'Payments'],
    ['Условия', 'Terms'],
    ['Прошло больше 24 часов с последнего сообщения клиента — мессенджер не даёт написать первым', 'Over 24 hours since the client’s last message — the messenger won’t let you write first'],
    ['Контакт не связан с клиентом CRM. При создании брони карточку можно завести прямо в форме.', 'Not linked to a CRM client yet. You can create the card right in the booking form.'],
    ['Создать бронь из диалога', 'Create booking from chat'],
    ['ещё не клиент', 'not a client yet'],
    ['найден в CRM', 'found in CRM'],
    ['к выполнению', 'to do'],
    ['Ждём вас', 'See you'],
    ['В аренде', 'Rented'],
    ['в работе', 'in progress'],
    ['Мюллер', 'Muller'],
    ['Принять машину', 'Take back the car'],
    ['Ближайшие 14 дней', 'Next 14 days'],
    ['Открыть карточку машины', 'Open car card'],
    ['Госномер, модель, сервис', 'Plate, model, shop'],
    ['Имя, телефон или текст', 'Name, phone or text'],
    ['Клиент, госномер, № аренды', 'Client, plate, rental #'],
    ['Мойка, телефон или задача', 'Car, client, task'],
    ['машина занята на эти даты', 'car is busy on these dates'],
    ['Календарь парка', 'Fleet calendar'],
    ['Просрочен возврат', 'Overdue return'],
    ['Сервис и ремонты', 'Service and repairs'],
    ['Задний бампер', 'Rear bumper'],
    ['Плановое ТО', 'Scheduled service'],
    ['Следующее ТО', 'Next service'],
    ['Закрыть ТО', 'Close service'],
    ['Выберите диалог', 'Choose a chat'],
    ['О клиенте', 'About the client'],
    ['не вернули', 'not returned'],
    ['в среднем', 'on average'],
    ['в сервисе', 'at service'],
    ['В работе', 'In progress'],
    ['На карте', 'On map'],
    ['На ТО', 'To service'],
    ['Новая задача', 'New task'],
    ['Ждем вас', 'See you'],
    ['Если машина не вернётся к 18:00, следующую выдачу этой модели переставим на свободную машину.', 'If the car is not back by 18:00, the next handover of this model moves to a free car.'],
    ['Это авто уже забронировано', 'This car is already booked'],
    ['Цена за день снижается от длины аренды:', 'Daily price drops with rental length:'],
    ['Напомнить ООО «Транс+» о долге', 'Remind Trans+ Co. about the debt'],
    ['Закрытие смены — касса и отчёт', 'Close the shift — cash and report'],
    ['Подготовка Solaris к утру — мойка', 'Prepare Solaris for the morning — wash'],
    ['Подтвердить бронь на завтра — Смирнова', 'Confirm tomorrow’s booking — Smirnova'],
    ['Позвонить Петрову — продление брони', 'Call Petrov — booking extension'],
    ['готовы к выдаче · номер и состояние', 'ready to hand over · plate and state'],
    ['ждут ответа · самая старая', 'waiting for a reply · oldest'],
    ['цель — ответ за 15 минут', 'goal — reply within 15 min'],
    ['Поиск: клиент, госномер, бронь', 'Search: client, plate, booking'],
    ['Топливо при возврате · выдан полным', 'Fuel on return · handed over full'],
    ['Новые царапины, чистота салона', 'New scratches, interior cleanliness'],
    ['Царапины, сколы, что уже было', 'Scratches, chips, what was there'],
    ['Дополнительная информация…', 'Additional information…'],
    ['вычитается из аренды и услуг', 'deducted from rental and services'],
    ['оформление договора аренды', 'rental contract'],
    ['нужно связаться сейчас', 'call them now'],
    ['всё под контролем', 'all under control'],
    ['Все машины вернулись', 'All cars are back'],
    ['Просроченные возвраты', 'Overdue returns'],
    ['Ближайший возврат', 'Next return'],
    ['Завершение аренды', 'Closing the rental'],
    ['Завершить аренду', 'Close rental'],
    ['Залог выдан клиенту', 'Deposit returned to client'],
    ['Залог · возвратный', 'Deposit · refundable'],
    ['Добавить удержание', 'Add deduction'],
    ['Пробег при возврате', 'Mileage on return'],
    ['Пробег при выдаче', 'Mileage at handover'],
    ['Выдан с пробегом', 'Handed over at'],
    ['Состояние при возврате', 'Condition on return'],
    ['Состояние при выдаче', 'Condition at handover'],
    ['Фото возврата', 'Return photos'],
    ['Фото при выдаче', 'Handover photos'],
    ['Автомобиль и клиент', 'Car and client'],
    ['Выберите клиента', 'Choose a client'],
    ['Базовая цена/день', 'Base price/day'],
    ['Дата начала', 'Start date'],
    ['Дата окончания', 'End date'],
    ['Документы проверены', 'Documents checked'],
    ['Кузов осмотрен', 'Body inspected'],
    ['Состояние авто', 'Car condition'],
    ['Уровень топлива', 'Fuel level'],
    ['Способ оплаты', 'Payment method'],
    ['Сроки аренды', 'Rental dates'],
    ['Добавить услугу', 'Add service'],
    ['Доп. услуги', 'Extras'],
    ['Новая аренда', 'New rental'],
    ['Новый клиент', 'New client'],
    ['Создать аренду', 'Create rental'],
    ['Начать выдачу', 'Start handover'],
    ['Следующая выдача', 'Next handover'],
    ['Выдачи сегодня', 'Handovers today'],
    ['Выручка сегодня', 'Revenue today'],
    ['Свободно сейчас', 'Free now'],
    ['Заявки ждут', 'Requests waiting'],
    ['в среднем сейчас', 'average now'],
    ['можно выдать', 'can go out'],
    ['на смене', 'on shift'],
    ['в пути', 'on the way'],
    ['в аренде', 'rented'],
    ['План дня', 'Day plan'],
    ['Цель дня', 'Daily goal'],
    ['в карточке слева', 'in the card on the left'],
    ['под риском', 'at risk'],
    ['к возврату', 'to refund'],
    ['к вчера', 'vs yesterday'],
    ['Заявки на бронь', 'Booking requests'],
    ['Принять оплату', 'Take payment'],
    ['Аренда закрыта', 'Rental closed'],
    ['Машина выдана', 'Car handed over'],
    ['Аренда создана', 'Rental created'],
    ['Аренда обновлена', 'Rental updated'],
    ['Возврат авто', 'Car return'],
    ['Выдача авто', 'Car handover'],
    ['аренда №', 'rental #'],
    ['Филиал:', 'Branch:'],
    ['Центр', 'Center'],
    ['Дмитрий Золотарев', 'Dmitry Zolotarev'],
    ['ООО «Транс+»', 'Trans+ Co.'],
    ['Мюллер Клаус', 'Klaus Muller'],
    ['0–3 дня', '0–3 days'],
    ['7+ дней', '7+ days'],
    ['в срок', 'on time'],
    ['Выполнено', 'Done'],
  ]
  var W = {
    'просрочка': 'overdue', 'просрочки': 'overdue', 'просрочек': 'overdue', 'Позвонить': 'Call', 'позвонить': 'call',
    'Принять': 'Accept', 'Отмена': 'Cancel', 'Ещё': 'More', 'ещё': 'more', 'Залог': 'Deposit', 'Заметка': 'Note',
    'Удержано': 'Withheld', 'внесено': 'paid', 'Оплата': 'Payment', 'Наличные': 'Cash', 'Перевод': 'Transfer', 'Карта': 'Card',
    'Скидка': 'Discount', 'Автомобиль': 'Car', 'Клиент': 'Client', 'Возврат': 'Return', 'Выдача': 'Handover', 'Выдачи': 'Handovers',
    'Звонок': 'Call', 'Подготовка': 'Prep', 'Бронь': 'Booked', 'Свободно': 'Free', 'ТО': 'Service', 'Долги': 'Debts',
    'Заявки': 'Requests', 'заявки': 'requests', 'Парк': 'Fleet', 'Смена': 'Shift', 'Чат': 'Chat', 'Перед': 'Front', 'Зад': 'Rear',
    'Левый': 'Left', 'Правый': 'Right', 'Приборка': 'Dash', 'Эконом': 'Economy', 'Комфорт': 'Comfort', 'Бизнес': 'Business',
    'сегодня': 'today', 'вчера': 'yesterday', 'сейчас': 'now', 'следующая': 'next', 'выполнено': 'done', 'готова': 'ready',
    'вымыта': 'washed', 'напомнить': 'remind', 'ждёт': 'waits', 'сайт': 'site', 'мин': 'min', 'км': 'km', 'из': 'of',
    'вместо': 'instead of', 'впереди': 'ahead', 'машины': 'cars', 'машина': 'car', 'машин': 'cars', 'шт': 'pcs', 'цель': 'goal',
    'клиента': 'clients', 'клиентов': 'clients', 'клиент': 'client', 'задач': 'tasks', 'задачи': 'tasks', 'задача': 'task',
    'осталось': 'left', 'осмотр': 'inspection', 'мойка': 'wash', 'Аренда': 'Rental', 'аренда': 'rental',
    'дн': 'd', 'сут': 'days', 'дней': 'days', 'дня': 'days', 'день': 'day',
    'Пн': 'Mo', 'Вт': 'Tu', 'Ср': 'We', 'Чт': 'Th', 'Пт': 'Fr', 'Сб': 'Sa', 'Вс': 'Su',
    'понедельник': 'Monday', 'вторник': 'Tuesday', 'среда': 'Wednesday', 'четверг': 'Thursday', 'пятница': 'Friday',
    'суббота': 'Saturday', 'воскресенье': 'Sunday',
    'янв': 'Jan', 'февр': 'Feb', 'мар': 'Mar', 'апр': 'Apr', 'мая': 'May', 'июн': 'Jun', 'июл': 'Jul', 'авг': 'Aug',
    'сент': 'Sep', 'окт': 'Oct', 'нояб': 'Nov', 'дек': 'Dec',
    'в': 'at', 'с': 'from', 'и': 'and', 'к': 'to', 'на': 'on', 'по': 'by', 'для': 'for', 'нет': 'no',
    'Напоминание': 'Reminder', 'отправлено': 'sent',
    'часов': 'h', 'часа': 'h', 'час': 'h', 'Сумма': 'Total',
    'просрочены': 'overdue', 'ведёт': 'handled by', 'через': 'in', 'Срок': 'Term', 'принял': 'by', 'оформил': 'by', 'карта': 'card', 'перевод': 'transfer', 'долга': 'debt', 'нет': 'none',
    'Повреждение': 'Damage', 'Опоздание': 'Late return', 'Топливо': 'Fuel', 'Штраф': 'Fine', 'Другое': 'Other', 'свободны': 'free', 'новый': 'new', 'Стадия': 'Stage', 'Успех': 'Won', 'Отказ': 'Lost', 'Ответить': 'Reply', 'Отправить': 'Send',
    'Сегодня': 'Today', 'Календарь': 'Calendar', 'Список': 'List', 'Все': 'All', 'Неделя': 'Week', 'недели': 'weeks', 'Месяц': 'Month', 'Машина': 'Car', 'Машины': 'Cars', 'Завершена': 'Completed', 'Мои': 'Mine', 'Просрочены': 'Overdue', 'Выдать': 'Hand over', 'просрочено': 'late', 'дел': 'tasks', 'пн': 'Mon', 'вт': 'Tue', 'ср': 'Wed', 'чт': 'Thu', 'пт': 'Fri', 'сб': 'Sat', 'вс': 'Sun', 'новых': 'new', 'ждут': 'waiting for', 'ответа': 'a reply', 'Новые': 'New', 'Приняты': 'Accepted', 'Отклонены': 'Declined', 'Выданы': 'Handed over', 'Истекли': 'Expired', 'Пришла': 'Received', 'Подтвердить': 'Confirm', 'Отклонить': 'Decline', 'новая': 'new', 'принята': 'accepted', 'отклонена': 'declined', 'истекла': 'expired', 'сутки': 'day', 'суток': 'days', 'Даты': 'Dates', 'Запланировано': 'Planned', 'запланировано': 'planned', 'Закрыто': 'Closed', 'закрыто': 'closed', 'Ремонт': 'Repair', 'Работы': 'Work', 'Сервис': 'Shop', 'Стоимость': 'Cost', 'Статус': 'Status', 'уже': 'already', 'Тариф': 'Rate', 'Пробег': 'Mileage', 'Забронировать': 'Book', 'Клиенты': 'Clients', 'Команда': 'Team', 'Новый': 'New', 'бронь': 'booked', 'успех': 'won', 'Вы': 'You', 'октября': 'Oct', 'ноября': 'Nov', 'Бронирования': 'Bookings', 'аренд': 'rentals', 'Брони': 'Bookings', 'Завершены': 'Completed', 'Отменены': 'Cancelled', 'оплачено': 'paid', 'частично': 'partly', 'долг': 'debt', 'Продлить': 'Extend', 'выдача': 'handover', 'Показано': 'Shown', 'сверху': 'on top', 'машин': 'cars', 'свободно': 'free', 'машинах': 'cars', 'дня': 'days',
  }
  var TR = { 'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D', 'Е': 'E', 'Ё': 'E', 'Ж': 'Zh', 'З': 'Z', 'И': 'I', 'Й': 'Y', 'К': 'K', 'Л': 'L', 'М': 'M', 'Н': 'N', 'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T', 'У': 'U', 'Ф': 'F', 'Х': 'Kh', 'Ц': 'Ts', 'Ч': 'Ch', 'Ш': 'Sh', 'Щ': 'Sch', 'Ъ': '', 'Ы': 'Y', 'Ь': '', 'Э': 'E', 'Ю': 'Yu', 'Я': 'Ya' }
  function tl(s) {
    return s.replace(/[А-Яа-яЁё]/g, function (c) {
      var u = c.toUpperCase(), r = TR[u]
      if (r === undefined) return c
      return c === u ? r : r.toLowerCase()
    })
  }
  var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') }
  var phr = PH.map(function (p) { return [new RegExp(esc(p[0]), 'g'), p[1]] })
  var word = /(^|[^А-Яа-яЁё])([А-Яа-яЁё]+)/g
  var RU = /[?&]ru\b/.test(location.search) || sessionStorage.getItem('reel-ru') === '1'
  if (RU) sessionStorage.setItem('reel-ru', '1')  // keeps Russian after in-app navigation drops the query
  function tr(s) {
    if (s.indexOf('$') >= 0) s = s.replace(/\$/g, RU ? '฿' : 'THB')  // reels show prices in baht
    if (RU || !/[А-Яа-яЁё]/.test(s)) return s
    var o = s
    o = o.replace(/Ещё (\d+) просроч[а-я]*/g, '$1 more overdue').replace(/Ещё (\d+) заяв[а-я]*/g, '$1 more requests').replace(/Джон/g, 'John').replace(/Мария/g, 'Maria').replace(/^Принять (?=[A-Za-zА-Я])/, 'Return ')
    for (var i = 0; i < phr.length; i++) o = o.replace(phr[i][0], phr[i][1])
    o = o.replace(/(\d+),(\d) ч(?![А-Яа-яЁё])/g, '$1.$2 h').replace(/(\d+) ч(?![А-Яа-яЁё])/g, '$1 h')
    o = o.replace(word, function (m, a, w) { return a + (W[w] !== undefined ? W[w] : tl(w)) })
    return o
  }
  var A = ['placeholder', 'title', 'aria-label']
  function walk(n) {
    if (n.nodeType === 3) { var v = n.nodeValue, t = tr(v); if (t !== v) n.nodeValue = t; return }
    if (n.nodeType !== 1) return
    for (var k = 0; k < A.length; k++) { var a = n.getAttribute(A[k]); if (a) { var b = tr(a); if (b !== a) n.setAttribute(A[k], b) } }
    if (n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return
    for (var c = n.firstChild; c; c = c.nextSibling) walk(c)
  }
  var mo = new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i]
      if (m.type === 'childList') for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j])
      else walk(m.target)
    }
  })
  function start() {
    walk(document.body)
    mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: A })
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start)
  window.__tr = tr
})()
