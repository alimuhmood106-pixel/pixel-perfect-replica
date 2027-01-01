import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { copy, type Language } from '../lib/club-copy';
import { clubWhatsApp, telegramMessage, whatsappUrl } from '../lib/booking';
import spring from '../assets/spring.webp.asset.json';
import winter from '../assets/winter.webp.asset.json';
import rider from '../assets/rider.webp.asset.json';
import trail from '../assets/trail.webp.asset.json';
import club from '../assets/club.webp.asset.json';
import heroSunset from '../assets/hero-sunset.webp';
import springRoad from '../assets/spring-road.webp';
import firstRide from '../assets/first-ride.webp';
import openTrail from '../assets/open-trail.webp';
import groupSunset from '../assets/group-sunset.webp';
import logo from '../assets/club-logo.png.asset.json';

export const Route = createFileRoute('/')({
 head: () => ({ meta: [ {title:'Aspswar · Karzan Equestrian Club'}, {name:'description',content:'Real horses, open skies and Kurdish hospitality. Discover Karzan Equestrian Club and request a ride in Kurdistan.'}, {property:'og:title',content:'Aspswar · Karzan Equestrian Club'}, {property:'og:description',content:'A day in the saddle, in our corner of Kurdistan.'}, {property:'og:type',content:'website'}, {name:'twitter:card',content:'summary_large_image'} ] }),
 component: ClubPage,
});
const anchors = ['seasons','rides','gallery','visit'];
const photos = [rider,spring,trail,club];

const MAPS = 'https://www.google.com/maps/place/Karzan+Horse+Riding/@35.5015957,45.4217273,16z';
const INSTA = 'https://www.instagram.com/karzanhorseriding/';

function ClubPage() {
  const [language, setLanguage] = useState<Language>('en');
  const t = copy[language];
  const rtl = language !== 'en';
  const [menu, setMenu] = useState(false);
  const [winterOn, setWinter] = useState(false);
  const [ride, setRide] = useState('');
  const [open, setOpen] = useState<number | null>(null);
  const [notice, setNotice] = useState('');
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = language === 'ku' ? 'ckb' : language;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  }, [language, rtl]);

  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    el.classList.add('animate');
    const seen = new IntersectionObserver((items) => items.forEach((i) => {
      if (i.isIntersecting) { i.target.classList.add('in'); seen.unobserve(i.target); }
    }), { threshold: 0.12 });
    el.querySelectorAll('.reveal').forEach((n) => seen.observe(n));
    const onScroll = () => {
      el.classList.toggle('scrolled', window.scrollY > 40);
      el.style.setProperty('--shift', `${Math.min(window.scrollY, 800) * 0.25}px`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { seen.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? '');
    const url = whatsappUrl(clubWhatsApp, telegramMessage({ name: get('name'), phone: get('phone'), date: get('date'), riders: get('riders'), experience: get('experience'), ride }, t));
    if (!url) { setNotice(t.missing); return; }
    setNotice(t.note);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return <div className="club-site" ref={root} dir={rtl ? 'rtl' : 'ltr'}>
    <header className={menu ? 'bar open' : 'bar'}>
      <a href="#home" className="brand">Aspswar</a>
      <nav>{anchors.map((id, i) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{t.nav[i]}</a>)}</nav>
      <div className="languages">{(['en', 'ku', 'ar'] as Language[]).map((l) => <button key={l} aria-pressed={language === l} onClick={() => setLanguage(l)}>{l === 'en' ? 'EN' : l === 'ku' ? 'کوردی' : 'عربي'}</button>)}</div>
      <button className="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? t.close : t.menu}</button>
    </header>
    <main>
      <section className="hero" id="home">
        <img src={heroSunset} alt={t.title} fetchPriority="high" />
        <div className="hero-text" key={language}><h1>{t.title}</h1><p>{t.intro}</p><a className="button light" href="#booking">{t.book}</a></div>
      </section>

      <section className="wrap" id="seasons">
        <h2 className="reveal">{t.seasonsTitle}</h2>
        <div className="season reveal">
          <img src={springRoad} alt={t.spring} loading="lazy" />
          <img className={winterOn ? 'winter on' : 'winter'} src={winter.url} alt={t.winter} loading="lazy" />
        </div>
        <div className="tabs">{[t.spring, t.winter].map((s, i) => <button key={s} aria-pressed={winterOn === (i === 1)} onClick={() => setWinter(i === 1)}>{s}</button>)}</div>
      </section>

      <section className="wrap" id="rides">
        <h2 className="reveal">{t.ridesTitle}</h2>
        <div className="rides">{[firstRide, openTrail, groupSunset].map((p, i) => <a className="ride reveal" key={p} href="#booking" onClick={() => setRide(t.rides[i] ?? '')}>
          <div><img src={p} alt="" loading="lazy" /></div>
          <h3>{t.rides[i]}</h3><p>{t.details[i]}</p><span>{t.ask}</span>
        </a>)}</div>
      </section>

      <section className="wrap" id="gallery">
        <h2 className="reveal">{t.galleryTitle}</h2>
        <div className="grid">{photos.map((p, i) => <button className="reveal" key={p.asset_id} onClick={() => setOpen(i)}><img src={p.url} alt={t.captions[i]} loading="lazy" /></button>)}</div>
      </section>
      {open !== null && <button className="lightbox" onClick={() => setOpen(null)} aria-label={t.close}><img src={photos[open]?.url} alt={t.captions[open]} /></button>}

      <section className="booking" id="booking">
        <h2 className="reveal">{t.bookingTitle}</h2>
        <form className="reveal" onSubmit={submit}>
          <label>{t.name}<input name="name" required autoComplete="name" maxLength={100} /></label>
          <label>{t.phone}<input name="phone" type="tel" required autoComplete="tel" dir="ltr" maxLength={30} /></label>
          <label>{t.date}<input name="date" type="date" required /></label>
          <label>{t.riders}<input name="riders" type="number" min="1" defaultValue="1" required /></label>
          <label className="full">{t.experience}<select name="experience">{t.levels.map((l) => <option key={l}>{l}</option>)}</select></label>
          {ride && <button type="button" className="full chosen" onClick={() => setRide('')}>{ride} ×</button>}
          <button className="button light full" type="submit">{t.send}</button>
          {notice && <p className="full" role="status">{notice}</p>}
        </form>
      </section>

      <section className="wrap visit" id="visit">
        <div className="reveal">
          <h2>{t.visit}</h2>
          <a href="tel:07707147676" dir="ltr">0770 714 7676</a>
          <a href={MAPS} target="_blank" rel="noopener noreferrer">{t.map}</a>
          <a href={INSTA} target="_blank" rel="noopener noreferrer">{t.instagram} @karzanhorseriding</a>
        </div>
        <iframe className="reveal" title={t.map} loading="lazy" src="https://maps.google.com/maps?q=35.5015957,45.4217273&z=14&output=embed" />
      </section>
    </main>
    <footer><img src={logo.url} alt="Aspswar" /><p>{t.club}</p></footer>
  </div>;
}
