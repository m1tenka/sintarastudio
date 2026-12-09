// Разметка перенесена из ../site/case-sklad.html генератором tools/port.py
import Image from 'next/image';
import { BASE } from '@/lib';
import Boot from '@/components/Boot';

export const metadata = { title: "Sklad.kz — case · Sintara" };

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
          <p className="case-meta">Kazakhstan · ERP, CRM and warehouse · 2026</p>{"\n      "}
          <h1 className="case-title">Sklad.kz</h1>{"\n      "}
          <p className="case-lead">Sales for a wholesale company: every order sees the stock behind it, instead of 1C, Excel and chats.</p>{"\n    "}</header>{"\n    "}
        <div className="case-shot sk-shot" id="caseShot" style={{"viewTransitionName": "crm-shot", "--card-h": "337"}}>
          <Image alt="Sklad.kz, manager home screen" src={BASE + "/img/case-sklad-live.webp"} width={1440} height={960} data-sz priority />
          <iframe data-src="case/sklad/index.html" title="Sklad.kz, manager home screen, live screen" tabIndex="-1"></iframe></div>
        <a className="case-full" href="case/sklad/index.html">Open the full screen →</a>{"\n    "}
        <p className="case-note"><span className="note-d">The live home of the head of sales: reply to Arman Trade, open a quick action, switch the branch, point at the charts.</span><span className="note-m">The live priorities card: reply to Arman Trade and watch the queue move. The whole screen opens on a wider display.</span></p>{"\n    "}
        <dl className="cs-facts">
          <div>
            <dt>Client</dt>
            <dd>Wholesale packaging, Almaty</dd></div>
          <div>
            <dt>For whom</dt>
            <dd>Head of sales and 9 managers</dd></div>
          <div>
            <dt>Timeline</dt>
            <dd>4 months</dd></div>
          <div>
            <dt>Team</dt>
            <dd>6 people</dd></div></dl>{"\n\n    "}
        <section className="cs-nc">
          <div>
            <p className="cs-k">Noticed</p>
            <p className="cs-big">Stock lived in 1C, Excel and someone’s head.</p></div>
          <div>
            <p className="cs-k">Changed</p>
            <p className="cs-big">Every order shows the stock behind it.</p></div></section>{"\n\n    "}
        <section className="cs-res">{"\n      "}
          <p className="cs-k">Result</p>{"\n      "}
          <p className="cs-num cs-num-l">{"3 h "}<span>→</span>{" 15 min"}</p>{"\n      "}
          <p className="cs-cap">to find out whether an order can ship today</p>{"\n      "}
          <div className="cs-res-row">{"\n        "}
            <table className="cs-tab">
              <thead>
                <tr><th></th><th>Before</th><th>After</th></tr></thead>
              <tbody>{"\n          "}
                <tr><td>Order shortages</td><td>found at picking</td><td>seen at booking</td></tr>
                <tr><td>Reply to a client</td><td>2 h</td><td>20 min</td></tr>
                <tr><td>Stock counts</td><td>once a quarter</td><td>every day, by scanner</td></tr>
                <tr><td>Where the data lives</td><td>1C, Excel, 6 chats</td><td>one system</td></tr></tbody></table>{"\n        \n      "}</div>{"\n    "}</section>{"\n\n    "}
        <section className="cs-blk cs-sol dup-top">{"\n      "}
          <h2 className="cs-h">What we decided.</h2>{"\n      "}
          <div className="cs-sol-it">
            <div className="cs-sol-img" tabIndex="0" aria-label="Two things before lunch" data-focus="0">
              <Image alt="" style={{"width": "344px"}} src={BASE + "/img/sklad/priorities.webp"} width={344} height={259} data-sz /></div>
            <div>
              <h3 className="cs-sol-h">Two things before lunch</h3>
              <p className="cs-txt">The blue card holds only what the manager must settle now: orders short on reserve and clients waiting longest. Reply to Arman Trade and the next client moves up.</p></div></div>
          <div className="cs-sol-it">
            <div className="cs-sol-img" tabIndex="0" aria-label="This week over the last" data-focus="1">
              <Image alt="" style={{"width": "574px"}} src={BASE + "/img/sklad/week.webp"} width={574} height={330} data-sz /></div>
            <div>
              <h3 className="cs-sol-h">This week over the last</h3>
              <p className="cs-txt">Bars are hours of sales, the line is the trend, the dashed line is last week. Branch, channel and manager filters sit on the chart, not in a menu.</p></div></div>
          <div className="cs-sol-it">
            <div className="cs-sol-img" tabIndex="0" aria-label="One big number, four that explain it" data-focus="0">
              <Image alt="" style={{"width": "368px"}} src={BASE + "/img/sklad/sales.webp"} width={368} height={330} data-sz /></div>
            <div>
              <h3 className="cs-sol-h">One big number, four that explain it</h3>
              <p className="cs-txt">The daily average is large. Order size, conversion, orders a day and repeat clients stay small, so the eye reads them in that order.</p></div></div>
          <div className="cs-sol-it">
            <div className="cs-sol-img" tabIndex="0" aria-label="The day by the hour" data-focus="1">
              <Image alt="" style={{"width": "574px"}} src={BASE + "/img/sklad/hours.webp"} width={574} height={204} data-sz /></div>
            <div>
              <h3 className="cs-sol-h">The day by the hour</h3>
              <p className="cs-txt">Every square is an order. Past the orange line the pale squares are the forecast from last Friday, so a slow afternoon shows up while there is still time to call.</p></div></div>{"\n    "}</section>{"\n\n    "}
        <section className="cs-blk cs-proc">{"\n      "}
          <h2 className="cs-h">How we worked.</h2>{"\n      "}
          <ol className="cs-steps">
            <li><b>Research</b><span>Two weeks at the warehouse and in sales: every path of an order from Kaspi to the truck.</span><i>2 weeks</i></li>
            <li><b>Prototype</b><span>Clickable home, stock and picking screens tested with managers.</span><i>3 weeks</i></li>
            <li><b>Build</b><span>ERP, CRM and warehouse modules, the scanner flow and links to Kaspi and 1C.</span><i>7 weeks</i></li>
            <li><b>Launch and support</b><span>We moved the catalog and stock, trained the team and stay close.</span><i>ongoing</i></li></ol>{"\n    "}</section>{"\n\n    "}
        <a className="cs-next" href="case-sintara-rent.html">
          <p className="cs-k">Next case</p>
          <p className="cs-next-n">Sintara Rent →</p>
          <div className="cs-next-img">
            <Image alt="" src={BASE + "/img/crm-main.webp?v=3"} width={1678} height={1162} data-sz /></div></a>{"\n    "}
        <div className="case-foot">
          <a className="case-back" href="./#system">← Back to work</a>
          <a className="case-talk" href="./#contact">Let’s talk about your business</a></div>{"\n  "}</div>{"\n"}</main>{"\n"}{"\n"}{"\n"}{"\n"}
    <Boot page="case-sklad" />
</>);
}
