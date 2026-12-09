// Разметка перенесена из ../site/case-logistics.html генератором tools/port.py
import Image from 'next/image';
import { BASE } from '@/lib';
import Boot from '@/components/Boot';

export const metadata = { title: "logistics.kaz — case · Sintara" };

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
          <p className="case-meta">Almaty · warehouse and logistics · 2026</p>{"\n      "}
          <h1 className="case-title">logistics.kaz</h1>{"\n      "}
          <p className="case-lead">A warehouse system for a logistics company: receiving, cells, picking and trucks on one screen for the shift manager.</p>{"\n    "}</header>{"\n    "}
        <div className="case-shot sk-shot has-phone" id="caseShot" style={{"viewTransitionName": "crm-shot", "--card-h": "392"}}>
          <Image alt="logistics.kaz, warehouse home" src={BASE + "/img/case-logistics-live.webp"} width={1440} height={960} data-sz priority />
          <iframe data-src="case/logistics/index.html" title="logistics.kaz, warehouse home, live screen" tabIndex="-1"></iframe></div>
        <Image className="sk-phone" alt="logistics.kaz, warehouse home on the phone" src={BASE + "/img/logistics/ph-home.webp"} width={390} height={844} data-sz />
        <a className="case-full" href="case/logistics/index.html">Open the full screen →</a>{"\n    "}
        <p className="case-note"><span className="note-d">The live warehouse screen: sign the act, move pallets out of zone A, open picking, close what needs attention.</span><span className="note-m">The warehouse home on the shift manager’s phone.</span></p>{"\n    "}
        <dl className="cs-facts">
          <div>
            <dt>Client</dt>
            <dd>Logistics and storage, Almaty</dd></div>
          <div>
            <dt>Role</dt>
            <dd>Research, design, development</dd></div>
          <div>
            <dt>Timeline</dt>
            <dd>3 months</dd></div>
          <div>
            <dt>Team</dt>
            <dd>5 people</dd></div></dl>{"\n\n    "}
        <section className="cs-nc">
          <div>
            <p className="cs-k">Noticed</p>
            <p className="cs-big">Nobody saw the warehouse until a truck was late.</p></div>
          <div>
            <p className="cs-k">Changed</p>
            <p className="cs-big">The whole shift on one screen.</p></div></section>{"\n\n    "}
        <section className="cs-res">{"\n      "}
          <p className="cs-k">Result</p>{"\n      "}
          <p className="cs-num">{"4 "}<span>→</span>{" 1"}</p>{"\n      "}
          <p className="cs-cap">trucks a week leaving late after the first month</p>{"\n      "}
          <div className="cs-res-row">{"\n        "}
            <table className="cs-tab">
              <thead>
                <tr><th></th><th>Before</th><th>After</th></tr></thead>
              <tbody>{"\n          "}
                <tr><td>Lost pallets</td><td>found at inventory</td><td>seen at receiving</td></tr>
                <tr><td>Overfilled zones</td><td>noticed by the crew</td><td>flagged at 90%</td></tr>
                <tr><td>Acts for shortages</td><td>paper, days later</td><td>signed in a minute</td></tr>
                <tr><td>Scanners offline</td><td>nobody knew</td><td>on the home screen</td></tr></tbody></table>{"\n        \n      "}</div>{"\n    "}</section>{"\n\n    "}
        <section className="cs-blk cs-sol">{"\n      "}
          <h2 className="cs-h">What we decided.</h2>{"\n      "}
          <div className="cs-sol-it">
            <div className="cs-sol-img" tabIndex="0" aria-label="One decision at a time" data-focus="0">
              <Image alt="" style={{"width": "344px"}} src={BASE + "/img/logistics/decision.webp"} width={344} height={314} data-sz /></div>
            <div>
              <h3 className="cs-sol-h">One decision at a time</h3>
              <p className="cs-txt">The blue card shows the only thing the manager has to decide now: sign the act, post a surplus. When it is done, the next one slides in.</p></div></div>
          <div className="cs-sol-it">
            <div className="cs-sol-img" tabIndex="0" aria-label="Every cell is a square" data-focus="1">
              <Image alt="" style={{"width": "472px"}} src={BASE + "/img/logistics/cells.webp"} width={472} height={330} data-sz /></div>
            <div>
              <h3 className="cs-sol-h">Every cell is a square</h3>
              <p className="cs-txt">Ninety squares a zone. Over the 90% limit the zone turns orange, and the fix is one link: move 38 pallets to zone C.</p></div></div>
          <div className="cs-sol-it">
            <div className="cs-sol-img" tabIndex="0" aria-label="The bottleneck pulses" data-focus="0.5">
              <Image alt="" style={{"width": "472px"}} src={BASE + "/img/logistics/flow.webp"} width={472} height={330} data-sz /></div>
            <div>
              <h3 className="cs-sol-h">The bottleneck pulses</h3>
              <p className="cs-txt">Four stages of the day on one line. Only the late stage gets colour, so the eye lands on picking, not on the stages that are fine.</p></div></div>
          <div className="cs-sol-it">
            <div className="cs-sol-img" tabIndex="0" aria-label="Shortage left, surplus right" data-focus="0.5">
              <Image alt="" style={{"width": "576px"}} src={BASE + "/img/logistics/disc.webp"} width={576} height={204} data-sz /></div>
            <div>
              <h3 className="cs-sol-h">Shortage left, surplus right</h3>
              <p className="cs-txt">Discrepancies are bars from zero. The size of a problem is clear before you read the numbers.</p></div></div>{"\n    "}</section>{"\n\n    "}
        <section className="cs-blk cs-mob">{"\n      "}
          <h2 className="cs-h">On the floor, from the phone.</h2>{"\n      "}
          <p className="cs-txt">The shift manager walks the warehouse. The same decisions fit in one hand, one main action at the bottom.</p>{"\n      "}
          <div className="cs-phones cs-phones-flat dup-top">{"\n        "}
            <figure>
              <Image alt="" src={BASE + "/img/logistics/ph-home.webp"} width={390} height={844} data-sz /><figcaption>Home: what needs a decision now</figcaption></figure>{"\n        "}
            <figure>
              <Image alt="" src={BASE + "/img/logistics/ph-receiving.webp"} width={390} height={844} data-sz /><figcaption>Receiving: discrepancies before posting</figcaption></figure>{"\n        "}
            <figure>
              <Image alt="" src={BASE + "/img/logistics/ph-discrepancy.webp"} width={390} height={844} data-sz /><figcaption>Discrepancy: blind recounts by two people</figcaption></figure>{"\n      "}</div>{"\n    "}</section>{"\n\n    "}
        <section className="cs-blk cs-proc">{"\n      "}
          <h2 className="cs-h">How we worked.</h2>{"\n      "}
          <ol className="cs-steps">
            <li><b>Research</b><span>A week on the warehouse floor with the shift manager, storekeepers and drivers.</span><i>1 week</i></li>
            <li><b>Prototype</b><span>The home screen and the scanner flow, tested on real shifts.</span><i>3 weeks</i></li>
            <li><b>Build</b><span>Cells, receiving, picking, acts and the scanner app, linked to 1C.</span><i>8 weeks</i></li>
            <li><b>Launch and support</b><span>We moved the cell map, trained the crew and stay close.</span><i>ongoing</i></li></ol>{"\n    "}</section>{"\n\n    "}
        <a className="cs-next" href="case-sintara-rent.html">
          <p className="cs-k">Next case</p>
          <p className="cs-next-n">Sintara Rent →</p>
          <div className="cs-next-img">
            <Image alt="" src={BASE + "/img/crm-main.webp?v=3"} width={1678} height={1162} data-sz /></div></a>{"\n    "}
        <div className="case-foot">
          <a className="case-back" href="./#system">← Back to work</a>
          <a className="case-talk" href="./#contact">Let’s talk about your business</a></div>{"\n  "}</div>{"\n"}</main>{"\n"}{"\n"}{"\n"}{"\n"}
    <Boot page="case-logistics" />
</>);
}
