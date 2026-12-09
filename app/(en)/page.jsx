// Разметка перенесена из ../site/index.html генератором tools/port.py
import Image from 'next/image';
import { BASE } from '@/lib';
import Boot from '@/components/Boot';

export const metadata = { title: "Sintara — a studio for growing systems" };

export default function Page() {
  return (<>
    {"\n"}
    <a className="skip" href="#main">Skip to content</a>{"\n"}
    <div className="grain"></div>{"\n\n"}
    <header className="top">
      <div className="wrap" style={{"justifyContent": "flex-end"}}>{"\n  "}
        <nav className="hnav tnav" id="topNav" aria-label="Sections">
          <a href="#podhod">Approach</a>
          <a href="#system">Work</a>
          <a href="#team">Team</a>
          <a href="#start">Offers</a>
          <a href="#contact">Contact</a></nav>{"\n  "}
        <a className="cta-top" href="#contact">Let’s talk</a>{"\n  "}
        <button type="button" className="mbtn" id="menuBtn" aria-haspopup="dialog">Menu</button>{"\n"}</div></header>{"\n"}
    <div className="rail">{"\n  "}
      <a className="logo" href="#" aria-label="Sintara">
        <svg className="logo-mark" id="logoMark" viewBox="-100 -100 200 200" aria-hidden="true"></svg><span className="logo-word" id="logoWord"><span id="logoWordIn" style={{"display": "inline-block"}}>Sintara</span></span></a>{"\n"}</div>{"\n\n"}
    <dialog className="mm" id="menu" aria-label="Menu">
      <button type="button" className="mbtn" id="menuClose">Close</button>
      <nav>
        <a href="#podhod">Approach</a>
        <a href="#system">Work</a>
        <a href="#team">Team</a>
        <a href="#start">Offers</a>
        <a href="#contact">Contact</a></nav></dialog>{"\n"}
    <main id="main" tabIndex="-1">{"\n"}
      <div className="scene" id="scene">
        <div className="stage">{"\n"}
          <section className="hero" id="hero">{"\n  "}
            <div className="eye-layer" id="eyeLayer">
              <canvas className="eye-canvas" id="eyeCanvas" aria-hidden="true"></canvas>{"\n  "}
              <div className="eye-shade"></div></div>{"\n  "}
            <div className="wrap">{"\n    "}
              <div className="slogan-box" style={{"alignSelf": "center"}}>{"\n      "}
                <h1 className="slogan"><span className="ln"><span>do you</span></span><span className="ln"><span>{"see "}<span style={{"whiteSpace": "nowrap"}}>this<span className="dot" id="dot">?</span></span></span></span></h1>{"\n      "}
                <p className="lead fade">{"The "}<span className="v">system</span>{" behind your business."}</p>{"\n      "}
                <div className="hero-act">
                  <div className="hnav" id="heroNav" aria-hidden="true"><span>Approach</span></div>
                  <a className="m-link" href="#system">See our work</a></div>{"\n    "}</div>{"\n    "}
              <div className="hero-foot fade">{"\n      "}
                <p><b>Sintara — a studio for growing systems.</b></p>
                <p className="geo">CRM systems · Integrations · AI · Bots · Design</p>{"\n    "}</div>{"\n  "}</div>{"\n"}</section>{"\n\n\n"}
          <section className="sv sv-c on" id="podhod">{"\n  "}
            <h2>Every business is a system.<br /><span>And it can be changed.</span></h2>{"\n  "}
            <div className="row">{"\n    "}
              <div className="fc" data-m="water" data-vio=".04" tabIndex="0">
                <canvas></canvas><span className="n">1</span>
                <h3>{"Step "}<br />back</h3>
                <p><span>We see the whole picture.</span></p></div>{"\n    "}
              <div className="fc" data-m="links" data-vio=".2" tabIndex="0">
                <canvas></canvas><span className="n">2</span>
                <h3>{"Learn "}<br />the rules</h3>
                <p><span>We see processes and room to grow.</span></p></div>{"\n    "}
              <div className="fc" data-m="druse" data-vio=".6" tabIndex="0">
                <canvas></canvas><span className="n">3</span>
                <h3>{"Evolve "}<br />the system</h3>
                <p><span>We bring the details together.</span></p></div>{"\n    "}
              <div className="fc" data-m="eye" data-vio="1" tabIndex="0">
                <canvas></canvas><span className="n">4</span>
                <h3>{"Stay "}<br />close</h3>
                <p><span>Presence changes things.</span></p></div>{"\n  "}</div>{"\n"}</section>{"\n\n\n"}</div></div>{"\n\n\n"}
      <canvas className="bridge-canvas" id="bridgeCanvas" aria-hidden="true"></canvas>{"\n"}
      <canvas className="sys-canvas" id="sysCanvas" aria-hidden="true"></canvas>{"\n\n"}
      <section className="system works" id="system">{"\n  "}
        <div className="wk">{"\n    "}
          <div className="wk-l">{"\n      "}
            <h2 className="sys-title big" id="sysTitle"><span className="ln"><span>Already noticed.</span></span><span className="ln"><span>Already changed.</span></span></h2>{"\n      "}
            <div className="wk-info" aria-live="polite">{"\n        "}
              <p className="wk-count"><b>1</b>{" / 5"}<span className="wk-bar"><i></i><i></i><i></i><i></i><i></i></span></p>{"\n        "}
              <p className="wk-n">Sintara Rent</p>
              <p className="wk-meta">Phuket · car rental</p>{"\n        "}
              <p className="wk-k">Noticed</p>
              <p className="wk-a">Nobody knew which cars stood idle.</p>{"\n        "}
              <p className="wk-k">Changed</p>
              <p className="wk-b">The whole fleet on one screen.</p>{"\n      "}</div>{"\n      "}
            <ul className="wk-data" hidden>
              <li data-n="Sintara Rent" data-meta="Phuket · car rental" data-a="Nobody knew which cars stood idle." data-b="The whole fleet on one screen."></li>
              <li data-n="logistics.kaz" data-meta="Almaty · logistics" data-a="Nobody saw the warehouse until a truck was late." data-b="The whole shift on one screen."></li>
              <li data-n="ZefStar" data-meta="Phuket · ad network" data-a="Advertisers couldn’t see where their ads ran." data-b="A live map of every screen."></li>
              <li data-n="UNICAR" data-meta="Phuket · car booking" data-a="Bookings came by phone and got lost." data-b="A car booked in three taps."></li>
              <li data-n="Sklad.kz" data-meta="Kazakhstan · inventory system" data-a="Stock lived in 1C, Excel and someone’s head." data-b="Sales, warehouse and production in one system."></li></ul>{"\n    "}</div>{"\n    "}
          <div className="wk-r">
            <div className="wk-slot">
              <figure className="wk-card" data-case="sintara-rent" tabIndex="0" role="link" aria-label="Sintara Rent, open case">
                <Image alt="" draggable="false" src={BASE + "/img/crm-main.webp?v=3"} width={1678} height={1162} data-sz decoding="async" /><figcaption><b>Sintara Rent</b><span>1 / 5</span></figcaption></figure></div>
            <div className="wk-slot">
              <figure className="wk-card" data-case="logistics" tabIndex="0" role="link" aria-label="logistics.kaz, open case">
                <Image alt="" draggable="false" src={BASE + "/img/case-logistics-live.webp"} width={1440} height={960} data-sz decoding="async" /><figcaption><b>logistics.kaz</b><span>2 / 5</span></figcaption></figure></div>
            <div className="wk-slot">
              <figure className="wk-card">
                <Image alt="" draggable="false" src={BASE + "/img/case-zefstar.webp?v=2"} width={900} height={900} data-sz decoding="async" /><figcaption><b>ZefStar</b><span>3 / 5</span></figcaption></figure></div>
            <div className="wk-slot">
              <figure className="wk-card">
                <Image alt="" draggable="false" src={BASE + "/img/case-rent.webp"} width={1200} height={805} data-sz decoding="async" /><figcaption><b>UNICAR</b><span>4 / 5</span></figcaption></figure></div>
            <div className="wk-slot">
              <figure className="wk-card" data-case="sklad" tabIndex="0" role="link" aria-label="Sklad.kz, open case">
                <Image alt="" draggable="false" src={BASE + "/img/case-sklad-live.webp"} width={1440} height={960} data-sz decoding="async" /><figcaption><b>Sklad.kz</b><span>5 / 5</span></figcaption></figure></div>
            <a className="wk-all" href="projects.html">All projects →</a></div>{"\n  "}</div>{"\n"}</section>{"\n\n"}
      <section className="team" id="team">{"\n  "}
        <div className="tm-head">
          <h2 className="sys-title tm-title">Who’s behind it.<br /><span>Five views, full-depth system.</span></h2></div>{"\n  "}
        <div className="tm-row">{"\n    "}
          <div className="tm-it">
            <button type="button" className="tm-card" aria-label="Ilya Severin, Art director"><span className="tm-in">{"\n      "}<span className="tm-face tm-front">
              <Image className="tm-bg" alt="" draggable="false" src={BASE + "/img/tm-1-bg.webp"} width={320} height={427} data-sz /><span className="tm-dig" aria-hidden="true"></span>
              <Image className="tm-p" alt="" draggable="false" src={BASE + "/img/tm-1.webp"} width={640} height={854} data-sz /></span>{"\n      "}<span className="tm-face tm-back" aria-hidden="true"><span className="tm-say">I make sure people want to use the system.</span></span>{"\n    "}</span></button>
            <p className="tm-cp"><b>Ilya Severin</b><span>Art director</span></p></div>{"\n    "}
          <div className="tm-it">
            <button type="button" className="tm-card" aria-label="Anna Levina, Systems analyst"><span className="tm-in">{"\n      "}<span className="tm-face tm-front">
              <Image className="tm-bg" alt="" draggable="false" src={BASE + "/img/tm-2-bg.webp"} width={320} height={427} data-sz /><span className="tm-dig" aria-hidden="true"></span>
              <Image className="tm-p" alt="" draggable="false" src={BASE + "/img/tm-2.webp"} width={640} height={854} data-sz /></span>{"\n      "}<span className="tm-face tm-back" aria-hidden="true"><span className="tm-say">I’ll trace how your leads flow and where they get lost.</span></span>{"\n    "}</span></button>
            <p className="tm-cp"><b>Anna Levina</b><span>Systems analyst</span></p></div>{"\n    "}
          <div className="tm-it">
            <button type="button" className="tm-card" aria-label="Timur Akhmetov, Lead developer"><span className="tm-in">{"\n      "}<span className="tm-face tm-front">
              <Image className="tm-bg" alt="" draggable="false" src={BASE + "/img/tm-3-bg.webp"} width={320} height={427} data-sz /><span className="tm-dig" aria-hidden="true"></span>
              <Image className="tm-p" alt="" draggable="false" src={BASE + "/img/tm-3.webp"} width={640} height={854} data-sz /></span>{"\n      "}<span className="tm-face tm-back" aria-hidden="true"><span className="tm-say">I build the system and answer for it working.</span></span>{"\n    "}</span></button>
            <p className="tm-cp"><b>Timur Akhmetov</b><span>Lead developer</span></p></div>{"\n    "}
          <div className="tm-it">
            <button type="button" className="tm-card" aria-label="Maria Kamenskaya, Product designer"><span className="tm-in">{"\n      "}<span className="tm-face tm-front">
              <Image className="tm-bg" alt="" draggable="false" src={BASE + "/img/tm-4-bg.webp"} width={320} height={427} data-sz /><span className="tm-dig" aria-hidden="true"></span>
              <Image className="tm-p" alt="" draggable="false" src={BASE + "/img/tm-4.webp"} width={640} height={854} data-sz /></span>{"\n      "}<span className="tm-face tm-back" aria-hidden="true"><span className="tm-say">I design screens where nothing needs searching.</span></span>{"\n    "}</span></button>
            <p className="tm-cp"><b>Maria Kamenskaya</b><span>Product designer</span></p></div>{"\n    "}
          <div className="tm-it">
            <button type="button" className="tm-card" aria-label="Oleg Ryabov, Project manager"><span className="tm-in">{"\n      "}<span className="tm-face tm-front">
              <Image className="tm-bg" alt="" draggable="false" src={BASE + "/img/tm-5-bg.webp"} width={320} height={427} data-sz /><span className="tm-dig" aria-hidden="true"></span>
              <Image className="tm-p" alt="" draggable="false" src={BASE + "/img/tm-5.webp"} width={640} height={854} data-sz /></span>{"\n      "}<span className="tm-face tm-back" aria-hidden="true"><span className="tm-say">I always know what’s done, what isn’t, and why.</span></span>{"\n    "}</span></button>
            <p className="tm-cp"><b>Oleg Ryabov</b><span>Project manager</span></p></div>{"\n  "}</div>{"\n"}</section>{"\n\n"}
      <p className="vh" id="tmLive" aria-live="polite"></p>{"\n"}
      <section className="sg" id="start">{"\n  "}
        <div className="pr">{"\n    "}
          <h2 className="pr-title">Change at first sight.</h2>{"\n    "}
          <div className="pr-tabs" role="tablist" aria-label="Scope">
            <button type="button" className="pr-tab" role="tab" id="prT0" aria-controls="prP0" data-price="from $700" data-keep="$50" data-term="2 weeks">One task</button>
            <button type="button" className="pr-tab" role="tab" id="prT1" aria-controls="prP1" data-price="from $1,500" data-keep="$150" data-term="1 month">Website</button>
            <button type="button" className="pr-tab" role="tab" id="prT2" aria-controls="prP2" data-price="from $4,000" data-keep="$400" data-term="2 months">CRM</button></div>{"\n    "}
          <div className="pr-card">{"\n      "}
            <div className="pr-l">
              <div className="pr-stack">
                <p className="pr-pane">We remove what gets in the way most.</p>
                <p className="pr-pane">A website that brings leads and passes them on.</p>
                <p className="pr-pane">A CRM built around how you work.</p></div>
              <label className="pr-sw">
                <input type="checkbox" id="prKeep" role="switch" /><i aria-hidden="true"></i><span>Stay close<br /><em>+ $50 per month</em></span></label></div>{"\n      "}
            <div className="pr-m">
              <p className="pr-price"><b>from $700</b></p>
              <p className="pr-b"><span>Timeline</span><span className="pr-term">2 weeks</span></p></div>{"\n      "}
            <div className="pr-r">
              <div className="pr-stack">
                <ul className="pr-pane" role="tabpanel" id="prP0" aria-labelledby="prT0">
                  <li>Task review</li>
                  <li>Bot, integration or report</li>
                  <li>Launch and guide</li></ul>
                <ul className="pr-pane" role="tabpanel" id="prP1" aria-labelledby="prT1">
                  <li>Structure and texts</li>
                  <li>Design and build</li>
                  <li>Forms wired to your CRM</li></ul>
                <ul className="pr-pane" role="tabpanel" id="prP2" aria-labelledby="prT2">
                  <li>Process map</li>
                  <li>Leads, clients and money together</li>
                  <li>Data migration and training</li></ul></div>
              <a className="sg-go" href="#contact">{"Discuss: "}<span>one task</span></a>
              <div className="fs">
                <p>First a call, then packages and price ranges.</p><span className="pr-who">
                <Image alt="" src={BASE + "/img/tm-5.webp"} width={640} height={854} data-sz /><span>Oleg Ryabov<br /><em>will estimate your task</em></span></span></div></div>{"\n    "}</div>{"\n  "}</div>{"\n"}</section>{"\n\n"}
      <div className="endw">
        <div className="endw-pin" aria-hidden="true">
          <canvas className="kt-cv"></canvas></div>
        <section className="kt" id="contact">{"\n  "}
          <div className="kt-in">
            <h2 className="kt-title">You’ve seen it.<br /><span>Now let’s talk.</span></h2>
            <div className="kt-row">
              <form className="kt-form" method="post" noValidate>{"\n      "}
                <div className="kt-body">{"\n        "}
                  <h3>Tell us about your business</h3>{"\n        "}
                  <label htmlFor="ktText">What’s in the way?</label>{"\n        "}
                  <textarea id="ktText" name="text" rows="3" required data-lenis-prevent placeholder="Leads arrive in five places and get lost" aria-describedby="ktNote"></textarea>{"\n        "}
                  <label htmlFor="ktWho">Where should we reply?</label>{"\n        "}
                  <input id="ktWho" name="who" type="text" autoComplete="email" required placeholder="Telegram, email or phone" aria-describedby="ktNote" />{"\n        "}
                  <button type="submit">Show us your business</button>
                  <p className="kt-note" id="ktNote" role="alert"></p>{"\n        "}
                  <p className="kt-next">Oleg will reply and suggest a time to talk.</p>{"\n      "}</div>{"\n      "}
                <p className="kt-done" tabIndex="-1">Got it. We’ll reply and suggest a time to talk.</p>{"\n    "}</form>
              <div className="kt-side"></div></div>{"\n  "}</div>{"\n"}</section>{"\n\n"}
        <footer className="ft">{"\n  "}
          <div className="ft-top">{"\n    "}
            <p className="ft-say">Sintara.<br /><span>See. Synthesize. Change.</span></p>{"\n    "}
            <nav className="ft-n" aria-label="Sections">
              <a href="#podhod">Approach</a>
              <a href="#system">Work</a>
              <a href="#team">Team</a>
              <a href="#start">Offers</a>
              <a href="#contact">Contact</a></nav>{"\n    "}
            <a className="ft-up" href="#">Back to top</a>{"\n  "}</div>{"\n  "}
          <div className="ft-b"><span>© 2026 Sintara</span><span>A studio for growing systems: CRM, integrations, AI, bots, design</span></div>{"\n"}</footer></div>{"\n"}</main>{"\n\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}{"\n\n"}
    <div className="variants-wrap" id="variants">{"\n"}</div>{"\n"}{"\n"}{"\n"}{"\n"}{"\n\n"}{"\n"}{"\n"}{"\n"}
    <Boot page="en" />
</>);
}
