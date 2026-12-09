// Разметка перенесена из ../site/projects.html генератором tools/port.py
import Image from 'next/image';
import { BASE } from '@/lib';
import Boot from '@/components/Boot';

export const metadata = { title: "All projects · Sintara" };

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
    <main id="main" className="case-page pj-page" tabIndex="-1">{"\n  "}
      <div className="case-in">{"\n    "}
        <a className="case-back" href="./#system">← Back to work</a>{"\n    "}
        <h1 className="pj-title">All projects.<br /><span>Five systems we helped grow.</span></h1>{"\n    "}
        <div className="pj-grid">
          <div className="pj-col">
            <a className="pj-it" href="case-sintara-rent.html">
              <div className="pj-img">
                <Image alt="Sintara Rent" src={BASE + "/img/crm-main.webp?v=3"} width={1678} height={1162} data-sz priority /></div>
              <p className="pj-n">Sintara Rent →</p>
              <p className="pj-d">CRM for car rental · Phuket</p></a>
            <div className="pj-it">
              <div className="pj-img">
                <Image alt="ZefStar" src={BASE + "/img/case-zefstar.webp?v=2"} width={900} height={900} data-sz decoding="async" /></div>
              <p className="pj-n">ZefStar</p>
              <p className="pj-d">Ad network website · Phuket</p></div>
            <a className="pj-it" href="case-sklad.html">
              <div className="pj-img">
                <Image alt="Sklad.kz" src={BASE + "/img/case-sklad-live.webp"} width={1440} height={960} data-sz decoding="async" /></div>
              <p className="pj-n">Sklad.kz →</p>
              <p className="pj-d">Inventory system: ERP, CRM and warehouse · Kazakhstan</p></a></div>
          <div className="pj-col pj-col-r">
            <a className="pj-it" href="case-logistics.html">
              <div className="pj-img">
                <Image alt="logistics.kaz" src={BASE + "/img/case-logistics-live.webp"} width={1440} height={960} data-sz decoding="async" /></div>
              <p className="pj-n">logistics.kaz →</p>
              <p className="pj-d">Warehouse system · Almaty</p></a>
            <div className="pj-it">
              <div className="pj-img">
                <Image alt="UNICAR" src={BASE + "/img/case-rent.webp"} width={1200} height={805} data-sz decoding="async" /></div>
              <p className="pj-n">UNICAR</p>
              <p className="pj-d">Booking website · Phuket</p></div></div></div>{"\n    "}
        <div className="case-foot">
          <a className="case-back" href="./#system">← Back to work</a>
          <a className="case-talk" href="./#contact">Let’s talk about your business</a></div>{"\n  "}</div>{"\n"}</main>{"\n"}{"\n"}{"\n"}{"\n"}
    <Boot page="projects" />
</>);
}
