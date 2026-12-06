import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Asterisk, Plus, X, Menu, Sparkles } from 'lucide-react';

const projects = [
  { n: '01', name: 'Soft rebellion', type: 'IDENTITY / ART DIRECTION', year: '2025', tone: 'project-lilac', shape: '✳', desc: 'A little louder. A lot more human.', visual: 'SR' },
  { n: '02', name: 'Good things grow', type: 'CAMPAIGN / DIGITAL', year: '2025', tone: 'project-green', shape: '✿', desc: 'Making room for a brighter kind of everyday.', visual: 'grow' },
  { n: '03', name: 'Off the menu', type: 'STRATEGY / EXPERIENCE', year: '2024', tone: 'project-peach', shape: '◒', desc: 'A fresh take on doing things differently.', visual: 'OTM' }
];

const services = [
  ['01', 'Brand worlds', 'Identity, strategy, art direction, the whole lovely universe.'],
  ['02', 'Digital playgrounds', 'Websites and digital experiences with a pulse.'],
  ['03', 'Campaigns & culture', 'Ideas that travel, connect and stay with people.'],
  ['04', 'Wild cards', 'The wonderfully weird things we haven’t named yet.']
];

function BalloonDog({ className = '' }) {
  const [popped, setPopped] = useState(false);
  return <button className={`balloon-dog ${className} ${popped ? 'dog-popped' : ''}`} aria-label={popped ? 'Balloon dog popped' : 'Make the balloon dog pop'} onClick={() => { setPopped(true); window.setTimeout(() => setPopped(false), 850); }}>
    {!popped ? <svg viewBox="0 0 360 270" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="foilPink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1f8"/><stop offset=".18" stopColor="#ff9acb"/><stop offset=".48" stopColor="#f32991"/><stop offset=".78" stopColor="#a90061"/><stop offset="1" stopColor="#ffb2dc"/></linearGradient>
        <linearGradient id="foilHighlight" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".95"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
        <filter id="foilShadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="5"/></filter>
      </defs>
      <ellipse cx="178" cy="224" rx="112" ry="13" fill="#241333" opacity=".16" filter="url(#foilShadow)"/>
      <g className="dog-tail">
        <path d="M77 143 C47 129 38 105 52 83 C64 65 83 69 84 86" fill="none" stroke="url(#foilPink)" strokeWidth="25" strokeLinecap="round"/>
        <path d="M77 143 C47 129 38 105 52 83" fill="none" stroke="url(#foilHighlight)" strokeWidth="4" strokeLinecap="round" opacity=".75"/>
        <path d="M84 86 Q91 74 101 82" fill="none" stroke="#a90061" strokeWidth="3" strokeLinecap="round"/>
      </g>
      <g fill="none" stroke="url(#foilPink)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M88 145 C111 121 150 121 181 139" strokeWidth="31"/>
        <path d="M104 159 C97 184 91 203 83 216" strokeWidth="24"/>
        <path d="M158 159 C164 183 168 201 177 216" strokeWidth="24"/>
        <path d="M184 140 C206 130 218 109 222 85" strokeWidth="27"/>
        <path d="M220 88 C204 62 211 36 232 32 C252 29 264 52 254 72" strokeWidth="24"/>
        <path d="M248 83 C270 70 293 77 300 91 C307 107 288 117 268 110" strokeWidth="23"/>
        <path d="M233 44 C249 26 271 34 272 53 C274 70 260 80 249 82" strokeWidth="20"/>
      </g>
      <g fill="none" stroke="url(#foilHighlight)" strokeLinecap="round" opacity=".85">
        <path d="M101 135 C126 119 151 126 171 139" strokeWidth="4"/>
        <path d="M111 169 L95 207" strokeWidth="3"/>
        <path d="M165 171 L177 205" strokeWidth="3"/>
        <path d="M197 132 Q218 111 220 91" strokeWidth="3"/>
        <path d="M224 45 Q230 32 243 34" strokeWidth="3"/>
        <path d="M266 88 Q286 82 293 96" strokeWidth="3"/>
      </g>
      <g fill="url(#foilPink)" stroke="#a90061" strokeWidth="2">
        <circle cx="88" cy="145" r="12"/><circle cx="181" cy="139" r="13"/><circle cx="220" cy="85" r="12"/>
        <circle cx="252" cy="77" r="11"/><circle cx="267" cy="110" r="9"/>
        <path d="M77 216 l12 0 -5 12 -9 -4z"/><path d="M171 216 l12 0 3 10 -11 3z"/>
      </g>
      <circle cx="286" cy="93" r="3.5" fill="#241333"/><path d="M294 104 q-7 6 -13 0" fill="none" stroke="#a90061" strokeWidth="2" strokeLinecap="round"/>
      <path d="M226 33 q-8 -9 -15 -4" fill="none" stroke="#a90061" strokeWidth="3" strokeLinecap="round"/>
      <path d="M82 225 q-4 10 5 12" fill="none" stroke="#a90061" strokeWidth="2"/>
    </svg> : <span className="dog-pop-burst">POP!</span>}
    <span className="dog-caption">TAP TO POP</span>
  </button>;
}

function Brochure() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const pages = [
    { eyebrow: 'A LITTLE ABOUT US', title: <>We make<br/><em>good things</em><br/>happen.</>, copy: 'MOOD is an independent creative studio for curious people, brave ideas and brands with something to say.', color: 'brochure-cover' },
    { eyebrow: 'OUR POINT OF VIEW', title: <>Feeling is<br/>the <em>strategy.</em></>, copy: 'We believe the best work starts with a feeling. A tiny spark, a big question, an idea that refuses to sit still.', color: 'brochure-inside-lilac' },
    { eyebrow: 'WHAT WE BRING', title: <>A little bit<br/>of <em>everything.</em></>, copy: 'Brand identities, digital experiences, campaigns and unexpected collaborations. Thoughtful by design. Playful by nature.', color: 'brochure-inside-green' },
    { eyebrow: 'THE GOOD PART', title: <>Let’s make<br/><em>something</em><br/>matter.</>, copy: 'Have a half-formed idea? A fully formed dream? We would love to hear about it.', color: 'brochure-back' }
  ];
  const next = () => setPage(p => (p + 1) % pages.length);
  return <div className={`brochure-scene ${open ? 'is-open' : ''}`}>
    <div className="brochure-shadow" />
    <div className="brochure">
      <div className={`brochure-panel brochure-left ${open ? 'visible' : ''}`}>
        <span className="mono tiny">{open ? pages[(page + 3) % 4].eyebrow : 'THE MOOD MANIFESTO'}</span>
        <div className="brochure-left-art">✳</div>
        <p>{open ? pages[(page + 3) % 4].copy : 'Curiosity first. Good energy always. Never boring.'}</p>
        <span className="mono tiny">MOOD® — EST. WITH FEELING</span>
      </div>
      <div className={`brochure-panel brochure-main ${pages[page].color} `}>
        <span className="mono tiny">{pages[page].eyebrow}</span>
        <h3>{pages[page].title}</h3>
        <p>{pages[page].copy}</p>
        <div className="brochure-stamp">M<br/>®</div>
        <div className="brochure-controls">
          <button onClick={next} aria-label="Next brochure panel"><ArrowUpRight size={18}/></button>
          <span className="mono tiny">{String(page + 1).padStart(2, '0')} / 04</span>
        </div>
      </div>
      <button className="brochure-flap" onClick={() => { setOpen(!open); setPage(0); }} aria-label={open ? 'Fold brochure' : 'Unfold brochure'}>
        <span className="mono tiny">CLICK TO {open ? 'FOLD' : 'UNFOLD'}</span>
        <strong>MOOD<span>®</span></strong>
        <span className="flap-star">✳</span>
        <span className="flap-bottom">A CREATIVE STUDIO FOR THE FEELING-LED.</span>
      </button>
    </div>
    <div className="brochure-hint"><span className="hint-dot"/> {open ? 'Explore the panels — tap the arrow' : 'A tiny introduction, folded with love. Open me.'}</div>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const move = e => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return <div className="site-shell">
    <div className="grain" />
    <header className={scrolled ? 'header header-scrolled' : 'header'}>
      <a href="#top" className="wordmark" onClick={closeMenu}>MOOD<span>®</span></a>
      <span className="header-note">INDEPENDENT CREATIVE STUDIO <i>✳</i> AVAILABLE FOR GOOD IDEAS</span>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#about" onClick={closeMenu}>ABOUT</a><a href="#work" onClick={closeMenu}>WORK</a><a href="#services" onClick={closeMenu}>WHAT WE DO</a><a href="#contact" onClick={closeMenu}>SAY HELLO <ArrowUpRight size={13}/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-topline mono"><span>GOOD IDEAS. GOOD ENERGY.</span><span>INDEPENDENT BY NATURE — EVERYWHERE BY DESIGN</span></div>
        <div className="hero-title-wrap">
          <div className="hero-side-note mono">A CREATIVE<br/>STUDIO WITH<br/>A POINT OF VIEW <Asterisk size={20}/></div>
          <h1 className="hero-title"><span className="title-line">MAKE SOME</span><span className="title-line title-second"><em>MOOD</em><span className="registered">®</span><span className="title-period">.</span></span></h1>
          <div className="hero-sticker"><span>IDEAS</span><strong>WITH<br/>FEELING</strong><i>↘</i></div>
        </div>
        <div className="hero-bottom">
          <p>We turn curious thoughts into<br/><em>things worth feeling.</em></p>
          <a className="round-link" href="#about"><ArrowDown size={20}/><span>SCROLL A LITTLE</span></a>
          <div className="hero-coordinate mono">26° / 80°<br/>GOOD VIBRATIONS</div>
        </div>
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <BalloonDog className="balloon-dog-hero"/>
        <div className="hero-spark spark-one">✳</div><div className="hero-spark spark-two">✦</div>
      </section>

      <section className="ticker" aria-label="Studio motto"><div className="ticker-track">{Array.from({length: 6}, (_, i) => <span key={i}>GOOD IDEAS FEEL LIKE SOMETHING <b>✳</b> GOOD IDEAS FEEL LIKE SOMETHING <b>✳</b></span>)}</div></section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker mono"><span>01 / THE INTRODUCTION</span><span>PLEASE, COME ON IN <Asterisk size={16}/></span></div>
        <div className="intro-grid">
          <div className="intro-heading"><span className="scribble">HELLO THERE!</span><h2>Not your<br/>usual <em>creative</em><br/>company.</h2></div>
          <div className="intro-copy"><p className="intro-lead">We're here for the <span>what ifs</span>, the why nots and the ideas that make you stop mid-scroll.</p><p>MOOD is an experimental creative studio mixing strategy, design and a healthy amount of curiosity. We like our thinking thoughtful, our visuals a little unexpected and our collaborations full of good energy.</p><a className="text-link" href="#contact">A LITTLE MORE ABOUT US <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="intro-decoration"><span className="doodle-flower">✿</span><span className="doodle-caption mono">GROW WILD / STAY CURIOUS</span></div>
      </section>

      <section className="brochure-section">
        <div className="section-kicker mono"><span>02 / THE FOLDED EDITION</span><span>OPEN UP A LITTLE <Asterisk size={16}/></span></div>
        <div className="brochure-heading"><h2>A small studio.<br/><em>A big fold-out</em><br/>personality.</h2><p>Some things are better<br/>when you open them.</p></div>
        <Brochure/>
        <div className="brochure-foot mono"><span>FOUR PANELS. MANY FEELINGS.</span><span>INTERACTION IS THE POINT ↗</span></div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-kicker mono"><span>03 / A FEW GOOD THINGS</span><span>SELECTED EXPERIMENTS <Asterisk size={16}/></span></div>
        <div className="work-heading"><h2>Made with<br/><em>intention.</em></h2><p>A peek at the kind of<br/>things we love making.</p></div>
        <div className="project-grid">{projects.map((project, i) => <article className="project-card" key={project.n}>
          <a className={`project-art ${project.tone}`} href="#contact" aria-label={`Discuss a project like ${project.name}`}>
            <span className="project-number mono">{project.n} / 03</span><span className="project-shape">{project.shape}</span><span className={`project-visual project-visual-${i}`}>{project.visual}</span><span className="project-open"><ArrowUpRight/></span>
          </a>
          <div className="project-meta"><div><span className="mono tiny">{project.type}</span><h3>{project.name}</h3><p>{project.desc}</p></div><span className="mono tiny">{project.year}</span></div>
        </article>)}</div>
        <p className="work-note mono">A FEW IMAGINARY CASE STUDIES. REAL CREATIVE ENERGY.</p>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-kicker mono"><span>04 / THE GOOD STUFF</span><span>WHAT WE BRING TO THE TABLE <Asterisk size={16}/></span></div>
        <div className="services-top"><h2>Many hats.<br/><em>One mood.</em></h2><div className="services-aside"><span className="services-flower">✳</span><p>Big-picture thinkers.<br/>Detail-obsessed makers.<br/>Professional idea people.</p></div></div>
        <div className="service-list">{services.map(([n, title, desc]) => <details className="service-item" key={n}><summary><span className="mono tiny">{n}</span><h3>{title}</h3><span className="service-plus"><Plus/></span></summary><p>{desc}</p></details>)}</div>
      </section>

      <section className="manifesto">
        <div className="manifesto-top mono"><span>A FRIENDLY REMINDER</span><span>KEEP IT INTERESTING ✳</span></div>
        <p>Less same-same.<br/>More <em>something else.</em></p>
        <div className="manifesto-bottom"><span>MAKE ROOM FOR THE UNEXPECTED.</span><span>THAT'S WHERE THE GOOD STUFF LIVES ↗</span></div>
        <BalloonDog className="manifesto-dog"/>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="section-kicker mono"><span>05 / YOUR TURN</span><span>DON'T BE A STRANGER <Asterisk size={16}/></span></div>
        <div className="contact-content"><span className="contact-eyebrow mono">GOT A FEELING ABOUT SOMETHING?</span><h2>Let's make<br/><em>some noise.</em></h2><a className="contact-button" href="mailto:hello@mood.studio">TELL US EVERYTHING <ArrowUpRight/></a></div>
        <div className="contact-doodle">☺</div>
      </section>
    </main>

    <footer className="footer"><a href="#top" className="footer-logo">MOOD<span>®</span></a><div className="footer-mid"><span className="mono tiny">INDEPENDENT BY NATURE.<br/>OPTIMISTIC BY DESIGN.</span><a href="#top" className="back-top">BACK TO TOP ↑</a></div><div className="footer-end mono tiny"><span>© MOOD STUDIO 2025</span><span>MADE WITH A LITTLE FEELING ✳</span></div></footer>
    <div className="cursor-spark" style={{ left: cursor.x, top: cursor.y }} aria-hidden="true">✳</div>
  </div>;
}

export default App;