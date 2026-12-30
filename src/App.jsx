import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { CONTENT } from './content.js';
import { INSTAGRAM, PHOTOS, WHATSAPP } from './config.js';

const SECTIONS = ['about', 'services', 'gallery', 'process'];

function initialLang() {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Photo({ src, alt, label, className = '' }) {
  return (
    <div className={`photo ${className}`}>
      {src ? <img src={src} alt={alt} loading="lazy" /> : <span>{label}</span>}
    </div>
  );
}

function Pack({ name, price, features }) {
  return (
    <>
      <h3>{name}</h3>
      <p className="price">{price}</p>
      <ul>
        {features.map((feature) => <li key={feature}>{feature}</li>)}
      </ul>
    </>
  );
}

function External({ href, className, children }) {
  return (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const [open, setOpen] = useState(false);
  const t = CONTENT[lang];

  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t.contact.message)}`;
  const instagramUrl = `https://instagram.com/${INSTAGRAM}`;

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description);
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* private mode: the choice lasts for this visit only */
    }
  }, [lang, t]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#conteudo">{t.skip}</a>

      <header className="nav">
        <div className="wrap nav-row">
          <a href="#top" className="brand">BeautyHair<em>Portugal</em></a>
          <nav id="menu" className={open ? 'links open' : 'links'}>
            {SECTIONS.map((id) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t.nav[id]}</a>
            ))}
            <a href="#contact" className="btn small" onClick={() => setOpen(false)}>{t.nav.book}</a>
          </nav>
          <div className="lang" role="group" aria-label={t.language}>
            {['pt', 'en'].map((code) => (
              <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {t.menu}
          </button>
        </div>
      </header>

      <main id="conteudo">
        <span id="top" />
        <section className="wrap hero">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>{t.hero.title} <em>{t.hero.accent}</em></h1>
            <p className="lead">{t.hero.text}</p>
            <div className="actions">
              <External href={whatsappUrl} className="btn">{t.hero.whatsapp}</External>
              <External href={instagramUrl} className="btn ghost">{t.hero.instagram}</External>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 0.2 }}>
            <Photo src={PHOTOS.hero} alt={t.gallery.alt} label={t.gallery.soon} className="arch tall" />
          </motion.div>
        </section>

        <section id="about" className="wrap split">
          <Reveal>
            <Photo src={PHOTOS.about} alt={t.gallery.alt} label={t.gallery.soon} className="arch olive" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2>{t.about.title}</h2>
            <p>{t.about.text}</p>
            <ul className="points">
              {t.about.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </Reveal>
        </section>

        <section id="services" className="band sand">
          <div className="wrap">
            <Reveal><h2>{t.services.title}</h2></Reveal>
            <div className="cards">
              {t.services.packs.map((pack, i) => (
                <Reveal key={i} delay={i * 0.1} className="card">
                  <Pack {...pack} />
                </Reveal>
              ))}
            </div>
            <Reveal className="card guests">
              <Pack {...t.services.guests} />
            </Reveal>
          </div>
        </section>

        <section id="gallery" className="wrap section">
          <Reveal>
            <h2>{t.gallery.title}</h2>
            <p>{t.gallery.text}</p>
          </Reveal>
          <div className="gallery">
            {PHOTOS.gallery.map((src, i) => (
              <Reveal key={i} delay={(i % 3) * 0.1}>
                <Photo src={src} alt={`${t.gallery.alt} ${i + 1}`} label={t.gallery.soon} className={i % 2 ? 'olive' : ''} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="process" className="band olive-band">
          <div className="wrap">
            <Reveal><h2>{t.process.title}</h2></Reveal>
            <ol className="steps">
              {t.process.steps.map((step, i) => (
                <li key={i}>
                  <Reveal delay={i * 0.1}>
                    <h3>{step.name}</h3>
                    <p>{step.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap section areas">
          <Reveal>
            <h2>{t.areas.title}</h2>
            <p>{t.areas.text}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul>
              {t.areas.places.map((place) => (
                <li key={place.name}>
                  <h3>{place.name}</h3>
                  <span>{place.note}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="contact" className="band terracotta">
          <div className="wrap contact">
            <Reveal>
              <h2>{t.contact.title}</h2>
              <p>{t.contact.text}</p>
              <div className="actions">
                <External href={whatsappUrl} className="btn light">{t.contact.whatsapp}</External>
                <External href={instagramUrl} className="btn outline-light">{t.contact.instagram}</External>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span className="brand">BeautyHair<em>Portugal</em></span>
        <span>{t.footer}</span>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </MotionConfig>
  );
}
