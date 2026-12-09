// Разметка перенесена из ../site/ru.html генератором tools/port.py
import Image from 'next/image';
import { BASE } from '@/lib';
import Boot from '@/components/Boot';

export const metadata = { title: "Sintara — студия систем" };

export default function Page() {
  return (<>
    {"\n"}
    <a className="skip" href="#main">К содержанию</a>{"\n"}
    <div className="grain"></div>{"\n\n"}
    <header className="top">
      <div className="wrap" style={{"justifyContent": "flex-end"}}>{"\n  "}
        <nav className="hnav tnav" id="topNav" aria-label="Разделы">
          <a href="#podhod">Наш подход</a>
          <a href="#system">Работы</a>
          <a href="#team">Команда</a>
          <a href="#start">С чего начать</a>
          <a href="#contact">Контакты</a></nav>{"\n  "}
        <a className="cta-top" href="#contact">Давайте поговорим</a>{"\n  "}
        <button type="button" className="mbtn" id="menuBtn" aria-haspopup="dialog">Меню</button>{"\n"}</div></header>{"\n"}
    <div className="rail">{"\n  "}
      <a className="logo" href="#" aria-label="Sintara">
        <svg className="logo-mark" id="logoMark" viewBox="-100 -100 200 200" aria-hidden="true"></svg><span className="logo-word" id="logoWord"><span id="logoWordIn" style={{"display": "inline-block"}}>Sintara</span></span></a>{"\n"}</div>{"\n\n"}
    <dialog className="mm" id="menu" aria-label="Меню">
      <button type="button" className="mbtn" id="menuClose">Закрыть</button>
      <nav>
        <a href="#podhod">Наш подход</a>
        <a href="#system">Работы</a>
        <a href="#team">Команда</a>
        <a href="#start">С чего начать</a>
        <a href="#contact">Контакты</a></nav></dialog>{"\n"}
    <main id="main" tabIndex="-1">{"\n"}
      <div className="scene" id="scene">
        <div className="stage">{"\n"}
          <section className="hero" id="hero">{"\n  "}
            <div className="eye-layer" id="eyeLayer">
              <canvas className="eye-canvas" id="eyeCanvas" aria-hidden="true"></canvas>{"\n  "}
              <div className="eye-shade"></div></div>{"\n  "}
            <div className="wrap">{"\n    "}
              <div className="slogan-box" style={{"alignSelf": "center"}}>{"\n      "}
                <h1 className="slogan"><span className="ln"><span><span className="syn s1" data-t="подлежащее">Ваш бизнес</span>{" "}<span className="syn s2" data-t="сказуемое">говорит</span></span></span><span className="ln"><span>{"на своём "}<span style={{"whiteSpace": "nowrap"}}><span className="syn s3" data-t="обстоятельство">языке</span><span className="dot" id="dot">.</span></span></span></span></h1>{"\n      "}
                <p className="lead fade">Собираем CRM, интеграции и автоматизацию под ваш бизнес.</p>{"\n      "}
                <div className="hero-act">
                  <div className="hnav" id="heroNav" aria-hidden="true"><span>Наш подход</span></div>
                  <a className="m-link" href="#system">Посмотреть работы</a></div>{"\n    "}</div>{"\n    "}
              <div className="hero-foot fade">{"\n      "}
                <p><b>И у каждого языка есть синтаксис</b>Находим правила вашего дела<br />и собираем из них систему</p>{"\n    "}</div>{"\n  "}</div>{"\n"}</section>{"\n\n\n"}
          <section className="sv sv-c on" id="podhod">{"\n  "}
            <h2>Сначала понять.<br /><span>Потом улучшать.</span></h2>{"\n  "}
            <div className="row">{"\n    "}
              <div className="fc" data-m="water" data-vio=".04" tabIndex="0">
                <canvas></canvas><span className="n">1</span>
                <h3>{"Смотрим "}<br />со стороны</h3>
                <p><span>Видим, где теряются заявки и время.</span></p></div>{"\n    "}
              <div className="fc" data-m="links" data-vio=".2" tabIndex="0">
                <canvas></canvas><span className="n">2</span>
                <h3>{"Изучаем "}<br />законы</h3>
                <p><span>Рисуем схему: кто, что и когда делает.</span></p></div>{"\n    "}
              <div className="fc" data-m="druse" data-vio=".6" tabIndex="0">
                <canvas></canvas><span className="n">3</span>
                <h3>{"Развиваем "}<br />систему</h3>
                <p><span>Собираем CRM и связи по этой схеме.</span></p></div>{"\n    "}
              <div className="fc" data-m="eye" data-vio="1" tabIndex="0">
                <canvas></canvas><span className="n">4</span>
                <h3>{"Остаёмся "}<br />рядом</h3>
                <p><span>Меняем систему вместе с бизнесом.</span></p></div>{"\n  "}</div>{"\n"}</section>{"\n\n\n"}</div></div>{"\n\n\n"}
      <canvas className="bridge-canvas" id="bridgeCanvas" aria-hidden="true"></canvas>{"\n"}
      <canvas className="sys-canvas" id="sysCanvas" aria-hidden="true"></canvas>{"\n\n"}
      <section className="system" id="system">{"\n  "}
        <div className="sys-in">{"\n    "}
          <h2 className="sys-title big" id="sysTitle"><span className="ln"><span>Ваш бизнес — одна система.</span></span><span className="ln"><span>И мы знаем правила.</span></span></h2>{"\n    "}
          <div className="pf" id="pf">{"\n      "}
            <div className="pf-base" role="list">{"\n      "}
              <div className="pf-row" role="listitem" tabIndex="0" style={{"--bg-c": "#c3cf3a", "--fg-c": "#14160a"}}><span className="pf-n">Sintara Rent</span>{" "}<span className="pf-f"><b>Весь парк</b><i>загрузка и просрочки на одном экране</i></span><span className="pf-s">прокат машин</span>
                <Image className="pf-m" alt="" src={BASE + "/img/pf-load.webp"} width={758} height={200} data-sz /></div>{"\n      "}
              <div className="pf-row" role="listitem" tabIndex="0" style={{"--bg-c": "#9cc3d1", "--fg-c": "#0d1a20"}}><span className="pf-n">logistics.kaz</span>{" "}<span className="pf-f"><b>Одна цепочка</b><i>от заявки до оплаты без таблиц</i></span><span className="pf-s">логистика</span></div>{"\n      "}
              <div className="pf-row" role="listitem" tabIndex="0" style={{"--bg-c": "#6747b5", "--fg-c": "#fff"}}><span className="pf-n">ZefStar</span>{" "}<span className="pf-f"><b>Весь остров</b><i>рекламные точки на одной карте</i></span><span className="pf-s">наружная реклама</span>
                <Image className="pf-m" alt="" src={BASE + "/img/pf-map.webp"} width={355} height={328} data-sz /></div>{"\n      "}
              <div className="pf-row" role="listitem" tabIndex="0" style={{"--bg-c": "#ef4b3e", "--fg-c": "#1a0907"}}><span className="pf-n">UNICAR</span>{" "}<span className="pf-f"><b>Без звонков</b><i>машину выбирают и бронируют на сайте</i></span><span className="pf-s">прокат, Пхукет</span></div>{"\n      "}
              <div className="pf-row" role="listitem" tabIndex="0" style={{"--bg-c": "#d8d5cf", "--fg-c": "#121213"}}><span className="pf-n">Общий чат</span>{" "}<span className="pf-f"><b>1 окно</b><i>для всех мессенджеров сразу</i></span><span className="pf-s">связь с клиентами</span></div>{"\n      "}</div>{"\n      "}
            <div className="pf-band" aria-hidden="true">{"\n      "}
              <div className="pf-row" style={{"--bg-c": "#c3cf3a", "--fg-c": "#14160a"}}><span className="pf-n">Sintara Rent</span>{" "}<span className="pf-f"><b>Весь парк</b><i>загрузка и просрочки на одном экране</i></span></div>{"\n      "}
              <div className="pf-row" style={{"--bg-c": "#9cc3d1", "--fg-c": "#0d1a20"}}><span className="pf-n">logistics.kaz</span>{" "}<span className="pf-f"><b>Одна цепочка</b><i>от заявки до оплаты без таблиц</i></span></div>{"\n      "}
              <div className="pf-row" style={{"--bg-c": "#6747b5", "--fg-c": "#fff"}}><span className="pf-n">ZefStar</span>{" "}<span className="pf-f"><b>Весь остров</b><i>рекламные точки на одной карте</i></span></div>{"\n      "}
              <div className="pf-row" style={{"--bg-c": "#ef4b3e", "--fg-c": "#1a0907"}}><span className="pf-n">UNICAR</span>{" "}<span className="pf-f"><b>Без звонков</b><i>машину выбирают и бронируют на сайте</i></span></div>{"\n      "}
              <div className="pf-row" style={{"--bg-c": "#d8d5cf", "--fg-c": "#121213"}}><span className="pf-n">Общий чат</span>{" "}<span className="pf-f"><b>1 окно</b><i>для всех мессенджеров сразу</i></span></div>{"\n      "}</div>{"\n      "}
            <div className="pf-over" aria-hidden="true">{"\n      "}
              <div className="pf-ui" style={{"--i": "0"}}>
                <Image className="pf-load" alt="" src={BASE + "/img/pf-load.webp"} width={758} height={200} data-sz /></div>{"\n      "}
              <div className="pf-ui" style={{"--i": "1"}}></div>{"\n      "}
              <div className="pf-ui" style={{"--i": "2"}}>
                <Image className="pf-map" alt="" src={BASE + "/img/pf-map.webp"} width={355} height={325} data-sz /></div>{"\n      "}
              <div className="pf-ui" style={{"--i": "3"}}></div>{"\n      "}
              <div className="pf-ui" style={{"--i": "4"}}></div>{"\n      "}</div>{"\n    "}</div>{"\n    "}
          <button type="button" className="pf-all" id="pfAll" aria-expanded="false" aria-controls="pfMore">Все проекты</button>{"\n    "}
          <div className="pf-more" id="pfMore" inert>
            <ul>
              <li><span>Дням и Чисами</span><span>Сайт деревянных игрушек</span></li>
              <li><span>Allo Nanny</span><span>Продукт и дизайн-система</span></li>
              <li><span>FIX BOX</span><span>Ребрендинг, Бали</span></li>
              <li><span>Sklad.kz</span><span>Система учёта</span></li>
              <li><span>Aethel</span><span>Сайт и айдентика</span></li></ul></div>{"\n  "}</div>{"\n"}</section>{"\n\n"}
      <section className="team" id="team">{"\n  "}
        <div className="tm-head">
          <h2 className="sys-title tm-title">Пять человек.<br /><span>Один язык с вами.</span></h2>
          <p>Каждый делает свою часть сам и сам за неё отвечает. Говорить будете с ними, а не с посредником.</p></div>{"\n  "}
        <div className="tm-row">{"\n    "}
          <div className="tm-it">
            <button type="button" className="tm-card" aria-label="Илья Северин, Арт-директор"><span className="tm-in">{"\n      "}<span className="tm-face tm-front">
              <Image className="tm-bg" alt="" draggable="false" src={BASE + "/img/tm-1-bg.webp"} width={320} height={427} data-sz /><span className="tm-dig" aria-hidden="true"></span>
              <Image className="tm-p" alt="" draggable="false" src={BASE + "/img/tm-1.webp"} width={640} height={854} data-sz /></span>{"\n      "}<span className="tm-face tm-back" aria-hidden="true"><span className="tm-say">Отвечаю за то, чтобы системой хотелось пользоваться.</span></span>{"\n    "}</span></button>
            <p className="tm-cp"><b>Илья Северин</b><span>Арт-директор</span></p></div>{"\n    "}
          <div className="tm-it">
            <button type="button" className="tm-card" aria-label="Анна Левина, Системный аналитик"><span className="tm-in">{"\n      "}<span className="tm-face tm-front">
              <Image className="tm-bg" alt="" draggable="false" src={BASE + "/img/tm-2-bg.webp"} width={320} height={427} data-sz /><span className="tm-dig" aria-hidden="true"></span>
              <Image className="tm-p" alt="" draggable="false" src={BASE + "/img/tm-2.webp"} width={640} height={854} data-sz /></span>{"\n      "}<span className="tm-face tm-back" aria-hidden="true"><span className="tm-say">Разберу, как у вас идут заявки и где они теряются.</span></span>{"\n    "}</span></button>
            <p className="tm-cp"><b>Анна Левина</b><span>Системный аналитик</span></p></div>{"\n    "}
          <div className="tm-it">
            <button type="button" className="tm-card" aria-label="Тимур Ахметов, Ведущий разработчик"><span className="tm-in">{"\n      "}<span className="tm-face tm-front">
              <Image className="tm-bg" alt="" draggable="false" src={BASE + "/img/tm-3-bg.webp"} width={320} height={427} data-sz /><span className="tm-dig" aria-hidden="true"></span>
              <Image className="tm-p" alt="" draggable="false" src={BASE + "/img/tm-3.webp"} width={640} height={854} data-sz /></span>{"\n      "}<span className="tm-face tm-back" aria-hidden="true"><span className="tm-say">Соберу систему и отвечу за то, чтобы она работала.</span></span>{"\n    "}</span></button>
            <p className="tm-cp"><b>Тимур Ахметов</b><span>Ведущий разработчик</span></p></div>{"\n    "}
          <div className="tm-it">
            <button type="button" className="tm-card" aria-label="Мария Каменская, Продуктовый дизайнер"><span className="tm-in">{"\n      "}<span className="tm-face tm-front">
              <Image className="tm-bg" alt="" draggable="false" src={BASE + "/img/tm-4-bg.webp"} width={320} height={427} data-sz /><span className="tm-dig" aria-hidden="true"></span>
              <Image className="tm-p" alt="" draggable="false" src={BASE + "/img/tm-4.webp"} width={640} height={854} data-sz /></span>{"\n      "}<span className="tm-face tm-back" aria-hidden="true"><span className="tm-say">Нарисую экраны, в которых не нужно искать.</span></span>{"\n    "}</span></button>
            <p className="tm-cp"><b>Мария Каменская</b><span>Продуктовый дизайнер</span></p></div>{"\n    "}
          <div className="tm-it">
            <button type="button" className="tm-card" aria-label="Олег Рябов, Менеджер проектов"><span className="tm-in">{"\n      "}<span className="tm-face tm-front">
              <Image className="tm-bg" alt="" draggable="false" src={BASE + "/img/tm-5-bg.webp"} width={320} height={427} data-sz /><span className="tm-dig" aria-hidden="true"></span>
              <Image className="tm-p" alt="" draggable="false" src={BASE + "/img/tm-5.webp"} width={640} height={854} data-sz /></span>{"\n      "}<span className="tm-face tm-back" aria-hidden="true"><span className="tm-say">Всегда знаю, что готово, что нет и почему.</span></span>{"\n    "}</span></button>
            <p className="tm-cp"><b>Олег Рябов</b><span>Менеджер проектов</span></p></div>{"\n  "}</div>{"\n"}</section>{"\n\n"}
      <p className="vh" id="tmLive" aria-live="polite"></p>{"\n"}
      <section className="sg" id="start">{"\n  "}
        <div className="pr">{"\n    "}
          <h2 className="pr-title">Начните с малого.</h2>{"\n    "}
          <div className="pr-tabs" role="tablist" aria-label="Объём работы">
            <button type="button" className="pr-tab" role="tab" id="prT0" aria-controls="prP0" data-price="от 00 000 $" data-term="00 недель">Одна задача</button>
            <button type="button" className="pr-tab" role="tab" id="prT1" aria-controls="prP1" data-price="от 00 000 $" data-term="00 недель">Один процесс</button>
            <button type="button" className="pr-tab" role="tab" id="prT2" aria-controls="prP2" data-price="от 000 000 $" data-term="00 недель">Вся система</button></div>{"\n    "}
          <div className="pr-card">{"\n      "}
            <div className="pr-l">
              <div className="pr-stack">
                <p className="pr-pane">Снимаем то, что мешает сильнее всего.</p>
                <p className="pr-pane">CRM под то, как работаете вы.</p>
                <p className="pr-pane">Всё, из чего состоит дело, как одно целое.</p></div>
              <label className="pr-sw">
                <input type="checkbox" id="prKeep" role="switch" /><i aria-hidden="true"></i><span>Остаёмся рядом<br /><em>+ 00 $ в месяц</em></span></label></div>{"\n      "}
            <div className="pr-m">
              <p className="pr-price"><b>от 00 000 $</b></p>
              <p className="pr-b"><span>Срок</span><span className="pr-term">00 недель</span></p></div>{"\n      "}
            <div className="pr-r">
              <div className="pr-stack">
                <ul className="pr-pane" role="tabpanel" id="prP0" aria-labelledby="prT0">
                  <li>Разбор задачи</li>
                  <li>Бот, интеграция или отчёт</li>
                  <li>Запуск и инструкция</li></ul>
                <ul className="pr-pane" role="tabpanel" id="prP1" aria-labelledby="prT1">
                  <li>Схема процесса</li>
                  <li>Заявки, клиенты и деньги вместе</li>
                  <li>Перенос данных и обучение</li></ul>
                <ul className="pr-pane" role="tabpanel" id="prP2" aria-labelledby="prT2">
                  <li>Схема всего бизнеса</li>
                  <li>CRM, сайт и приложение</li>
                  <li>Связь с учётом и телефонией</li></ul></div>
              <a className="sg-go" href="#contact">{"Обсудить: "}<span>одна задача</span></a></div>{"\n    "}</div>{"\n    "}
          <p className="pr-say"><span>Заявка не теряется,</span>{" "}<span>становится сделкой,</span>{" "}<span>а сделка — оплатой, отчётом и новым клиентом.</span></p>{"\n    "}
          <p className="pr-who">
            <Image alt="" src={BASE + "/img/tm-5.webp"} width={640} height={854} data-sz /><span>Олег Рябов<br /><em>посчитает под вашу задачу</em></span></p>{"\n  "}</div>{"\n"}</section>{"\n\n"}
      <section className="kt" id="contact">{"\n  "}
        <div className="kt-in">{"\n    "}
          <form className="kt-form" method="post" noValidate>{"\n      "}
            <div className="kt-body">{"\n        "}
              <h3>Расскажите о деле</h3>{"\n        "}
              <label htmlFor="ktText">Что сейчас мешает?</label>{"\n        "}
              <textarea id="ktText" name="text" rows="3" required data-lenis-prevent placeholder="Заявки приходят в пять мест и теряются" aria-describedby="ktNote"></textarea>{"\n        "}
              <label htmlFor="ktWho">Куда ответить?</label>{"\n        "}
              <input id="ktWho" name="who" type="text" autoComplete="email" required placeholder="Телеграм, почта или телефон" aria-describedby="ktNote" />{"\n        "}
              <button type="submit">Отправить</button>
              <p className="kt-note" id="ktNote" role="alert"></p>{"\n        "}
              <p className="kt-next">Ответит Олег и предложит время для разговора.</p>{"\n      "}</div>{"\n      "}
            <p className="kt-done" tabIndex="-1">Услышали. Ответим и предложим время для разговора.</p>{"\n    "}</form>{"\n    "}
          <div className="kt-side">
            <canvas className="kt-cv" aria-hidden="true"></canvas>
            <h2 className="kt-title">Говорите.<br /><span>Мы переведём.</span></h2>
            <p>Пишите как есть, своими словами. Систему из них соберём мы.</p></div>{"\n  "}</div>{"\n"}</section>{"\n\n"}
      <footer className="ft">{"\n  "}
        <div className="ft-top">{"\n    "}
          <p className="ft-say"><span>Ваш бизнес уже говорит.</span>{" Осталось записать правила."}</p>{"\n    "}
          <nav className="ft-n" aria-label="Разделы внизу">
            <a href="#podhod">Наш подход</a>
            <a href="#system">Работы</a>
            <a href="#team">Команда</a>
            <a href="#start">С чего начать</a>
            <a href="#contact">Контакты</a></nav>{"\n    "}
          <a className="ft-up" href="#">Наверх</a>{"\n  "}</div>{"\n  "}
        <p className="ft-word" aria-label="Sintara"><span aria-hidden="true">S</span><span aria-hidden="true">I</span><span aria-hidden="true">N</span><span aria-hidden="true">T</span><span aria-hidden="true">A</span><span aria-hidden="true">R</span><span aria-hidden="true">A</span></p>{"\n  "}
        <div className="ft-b"><span>© 2026 Sintara</span><span>Студия систем: CRM, интеграции и автоматизация</span></div>{"\n"}</footer>{"\n"}</main>{"\n\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n\n"}
    <div className="variants-wrap" id="variants">{"\n"}</div>{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}
    <Boot page="ru" />
</>);
}
