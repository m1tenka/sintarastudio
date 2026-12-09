// Разметка перенесена из ../site/case-sintara-rent.html генератором tools/port.py
import Image from 'next/image';
import { BASE } from '@/lib';
import Boot from '@/components/Boot';

export const metadata = { title: "Sintara Rent — case · Sintara" };

export default function Page() {
  return (<>
    {"\n"}
    <a className="skip" href="#main">Skip to content</a>{"\n"}
    <div className="grain"></div>{"\n"}
    <header className="top">
      <div className="wrap" style={{"justifyContent": "flex-end"}}>{"\n  "}
        <nav className="hnav tnav" id="topNav" aria-label="Sections">
          <a href="./#podhod">Approach</a>
          <a href="./#system">Work</a>
          <a href="./#team">Team</a>
          <a href="./#start">Offers</a>
          <a href="./#contact">Contact</a></nav>{"\n  "}
        <a className="cta-top" href="./#contact">Let’s talk</a>{"\n  "}
        <button type="button" className="mbtn" id="menuBtn" aria-haspopup="dialog">Menu</button>{"\n"}</div></header>{"\n"}
    <div className="rail">{"\n  "}
      <a className="logo" href="#" aria-label="Sintara">
        <svg className="logo-mark" id="logoMark" viewBox="-100 -100 200 200" aria-hidden="true"></svg><span className="logo-word" id="logoWord"><span id="logoWordIn" style={{"display": "inline-block"}}>Sintara</span></span></a>{"\n"}</div>{"\n\n"}
    <dialog className="mm" id="menu" aria-label="Menu">
      <button type="button" className="mbtn" id="menuClose">Close</button>
      <nav>
        <a href="./#podhod">Approach</a>
        <a href="./#system">Work</a>
        <a href="./#team">Team</a>
        <a href="./#start">Offers</a>
        <a href="./#contact">Contact</a></nav></dialog>{"\n"}
    <main id="main" className="case-page" tabIndex="-1">{"\n  "}
      <div className="case-in">{"\n    "}
        <a className="case-back" href="./#system">← Back to work</a>{"\n    "}
        <header className="cs-hero">{"\n      "}
          <p className="case-meta">Phuket · car rental CRM · 2026</p>{"\n      "}
          <h1 className="case-title">Sintara Rent</h1>{"\n      "}
          <p className="case-lead">A CRM for a car rental: the fleet, bookings, handovers and money in one place.</p>{"\n    "}</header>{"\n    "}
        <div className="case-shot has-phone" id="caseShot" style={{"viewTransitionName": "crm-shot"}}>
          <Image alt="Sintara Rent CRM, main screen" src={BASE + "/img/crm-main.webp?v=3"} width={1678} height={1162} data-sz priority /></div>
        <Image className="sk-phone" alt="Sintara Rent on the agent’s phone: today" src={BASE + "/img/rent/ph-today.webp?v=2"} width={390} height={805} data-sz />{"\n    "}
        <p className="case-note"><span className="note-d">The live main screen: open a card, scroll the cars, tick tasks in the day plan.</span><span className="note-m">The agent’s day on the phone: what to hand over and return.</span></p>{"\n    "}
        <dl className="cs-facts">
          <div>
            <dt>Client</dt>
            <dd>Car rental, Phuket</dd></div>
          <div>
            <dt>Role</dt>
            <dd>Research, design, development</dd></div>
          <div>
            <dt>Timeline</dt>
            <dd>2 months</dd></div>
          <div>
            <dt>Team</dt>
            <dd>5 people</dd></div></dl>{"\n\n    "}
        <section className="cs-nc">
          <div>
            <p className="cs-k">Noticed</p>
            <p className="cs-big">Nobody knew which cars stood idle.</p></div>
          <div>
            <p className="cs-k">Changed</p>
            <p className="cs-big">The whole fleet on one screen.</p></div></section>{"\n\n    "}
        <section className="cs-res">{"\n      "}
          <p className="cs-k">Result</p>{"\n      "}
          <p className="cs-num">{"73 "}<span>→</span>{" 87%"}</p>{"\n      "}
          <p className="cs-cap">fleet load over the season after the CRM</p>{"\n      "}
          <div className="cs-res-row">{"\n        "}
            <table className="cs-tab">
              <thead>
                <tr><th></th><th>Before</th><th>After</th></tr></thead>
              <tbody>{"\n          "}
                <tr><td>Response to a lead</td><td>4 h</td><td>9 min</td></tr>
                <tr><td>Lost leads</td><td>every fifth</td><td>almost zero</td></tr>
                <tr><td>Manual work</td><td>12 h a week</td><td>2 h</td></tr>
                <tr><td>Bookings in channels</td><td>WhatsApp, Excel, 4 chats</td><td>one window</td></tr></tbody></table>{"\n        "}
            <Image className="cs-phone" alt="Sintara Rent on the phone: today and the calendar" src={BASE + "/img/rent/phone-result.webp"} width={1160} height={1237} data-sz />{"\n      "}</div>{"\n    "}</section>{"\n\n    "}
        <section className="cs-blk cs-mob">{"\n      "}
          <h2 className="cs-h">In the agent’s pocket.<br /><span>Handover in five taps.</span></h2>{"\n      "}
          <p className="cs-txt">The agent plans the day, hands over a car and takes payment from the phone.</p>{"\n      "}
          <div className="cs-phones dup-top">{"\n        "}
            <figure>
              <Image alt="" src={BASE + "/img/rent/ph-today.webp?v=2"} width={900} height={1858} data-sz /><figcaption>Today: what to hand over and return</figcaption></figure>{"\n        "}
            <figure>
              <Image alt="" src={BASE + "/img/rent/ph-handover.webp?v=2"} width={900} height={1858} data-sz /><figcaption>Handover: photos, mileage, fuel, deposit</figcaption></figure>{"\n        "}
            <figure>
              <Image alt="" src={BASE + "/img/rent/ph-rental-front.webp"} width={900} height={1858} data-sz /><figcaption>Rental card with documents</figcaption></figure>{"\n      "}</div>{"\n    "}</section>{"\n\n    "}
        <section className="cs-blk cs-cal">{"\n      "}
          <div className="cs-cal-t">
            <h2 className="cs-h">The whole fleet in time.<br /><span>Every booking at a glance.</span></h2>
            <p className="cs-txt">Drag a booking to move it. Gaps between rentals show up on their own.</p></div>{"\n      "}
          <div className="cs-cal-img">
            <Image alt="Bookings calendar for the whole fleet" src={BASE + "/img/rent/calendar.webp?v=2"} width={2000} height={1250} data-sz /></div>{"\n    "}</section>{"\n\n    "}
        <section className="cs-blk cs-mkt">{"\n      "}
          <h2 className="cs-h">Then we told the island.<br /><span>SMM and a promo film.</span></h2>{"\n      "}
          <p className="cs-txt">Fifteen posts and a 21-second film, built from the real CRM screens.</p>{"\n      "}
          <div className="cs-mkt-row">{"\n        "}
            <figure className="cs-film">
              <video src="img/rent/promo.mp4" poster="img/rent/promo-poster.webp" playsInline preload="none"></video>
              <button className="cs-play" type="button" aria-label="Play the promo film">
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></button><figcaption>Promo film · 21 s</figcaption></figure>{"\n        "}
            <div className="cs-posts">
              <Image alt="" src={BASE + "/img/rent/post-keys.webp"} width={800} height={1000} data-sz />
              <Image alt="" src={BASE + "/img/rent/post-late.webp"} width={800} height={1000} data-sz />
              <Image alt="" src={BASE + "/img/rent/post-durian.webp"} width={800} height={1000} data-sz />
              <Image alt="" src={BASE + "/img/rent/post-photos.webp"} width={800} height={1000} data-sz /></div>{"\n      "}</div>{"\n    "}</section>{"\n\n    "}
        <section className="cs-blk cs-proc">{"\n      "}
          <h2 className="cs-h">How we worked.</h2>{"\n      "}
          <ol className="cs-steps">
            <li><b>Research</b><span>A week with the agents: every path of a car from booking to return.</span><i>1 week</i></li>
            <li><b>Prototype</b><span>Clickable screens tested on real bookings of the season.</span><i>2 weeks</i></li>
            <li><b>Build</b><span>CRM, the phone flow for agents and links to payments.</span><i>5 weeks</i></li>
            <li><b>Launch and support</b><span>We moved the data, trained the team and stay close.</span><i>ongoing</i></li></ol>{"\n    "}</section>{"\n\n    "}
        <a className="cs-next" href="case-logistics.html">
          <p className="cs-k">Next case</p>
          <p className="cs-next-n">logistics.kaz →</p>
          <div className="cs-next-img">
            <Image alt="" src={BASE + "/img/case-logistics-live.webp"} width={1440} height={960} data-sz /></div></a>{"\n    "}
        <div className="case-foot">
          <a className="case-back" href="./#system">← Back to work</a>
          <a className="case-talk" href="./#contact">Let’s talk about your business</a></div>{"\n  "}</div>{"\n"}</main>{"\n"}{"\n"}{"\n"}{"\n"}{"\n"}
    <Boot page="case-rent" />
</>);
}
