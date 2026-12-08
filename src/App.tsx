import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Users,
  FileText,
  Settings2,
  Wand2,
  CheckCircle2,
  Mail,
  ArrowRight,
  Send,
  Zap,
  LayoutGrid,
  ShieldCheck,
  Globe,
  Menu,
  X,
  AlertTriangle,
} from 'lucide-react';
import './styles.css';
import './styles-preis.css';
import './styles-illustrations.css';
import './styles-kontakt.css';
import './styles-hero.css';

type Page = 'home' | 'preis' | 'kontakt' | 'datenschutz' | 'impressum';

// Eigene Adressen je Seite (wichtig für Google): /, /preis, /kontakt, /datenschutz, /impressum
const PAGE_PATH: Record<Page, string> = {
  home: '/',
  preis: '/preis',
  kontakt: '/kontakt',
  datenschutz: '/datenschutz',
  impressum: '/impressum',
};
export const PAGE_TITLE: Record<Page, string> = {
  home: 'HEXE – Eine Software. Unendlich individuell.',
  preis: 'Preise – HEXE Software',
  kontakt: 'Kontakt – HEXE Software',
  datenschutz: 'Datenschutz – HEXE Software',
  impressum: 'Impressum – HEXE Software',
};
export function pageFromPath(path: string): Page {
  if (path.startsWith('/preis')) return 'preis';
  if (path.startsWith('/kontakt')) return 'kontakt';
  if (path.startsWith('/datenschutz')) return 'datenschutz';
  if (path.startsWith('/impressum')) return 'impressum';
  return 'home';
}

type SendStatus = 'idle' | 'sending' | 'success' | 'error';

export default function App({ initialPath }: { initialPath?: string }) {
  const [page, setPage] = useState<Page>(() =>
    pageFromPath(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')),
  );

  // Seite wechseln und Adresse im Browser mitführen (in der Kessel-Vorschau wird das sicher übersprungen).
  const navigate = (next: Page) => {
    setPage(next);
    setMenuOpen(false);
    try {
      if (window.location.pathname !== PAGE_PATH[next]) window.history.pushState(null, '', PAGE_PATH[next]);
      document.title = PAGE_TITLE[next];
    } catch {
      /* Vorschau ohne echte Adresse */
    }
  };

  useEffect(() => {
    const onBack = () => setPage(pageFromPath(window.location.pathname));
    window.addEventListener('popstate', onBack);
    return () => window.removeEventListener('popstate', onBack);
  }, []);
  const [scrollToFeatures, setScrollToFeatures] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const featuresRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({ name: '', email: '', nachricht: '', website: '' });
  const [status, setStatus] = useState<SendStatus>('idle');
  // Zeitpunkt, zu dem das Formular geladen wurde – für den versteckten Spam-Schutz
  const loadedAtRef = useRef<number>(Date.now() / 1000);

  useEffect(() => {
    if (page === 'home' && scrollToFeatures && featuresRef.current) {
      featuresRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setScrollToFeatures(false);
    }
  }, [page, scrollToFeatures]);

  const goHome = () => {
    navigate('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goFunktionen = () => {
    setMenuOpen(false);
    if (page !== 'home') {
      navigate('home');
      setScrollToFeatures(true);
    } else if (featuresRef.current) {
      featuresRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const goPreis = () => {
    navigate('preis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goKontakt = () => {
    navigate('kontakt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goDatenschutz = () => {
    navigate('datenschutz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goImpressum = () => {
    navigate('impressum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || status === 'sending') return;

    setStatus('sending');

    try {
      const body = new FormData();
      body.append('name', formData.name);
      body.append('email', formData.email);
      body.append('nachricht', formData.nachricht);
      body.append('website', formData.website);
      body.append('loaded_at', String(loadedAtRef.current));

      const res = await fetch('/kontakt.php', { method: 'POST', body });
      let data: { ok?: boolean } | null = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (res.ok && data && data.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const features = [
    {
      icon: Users,
      title: 'Du sprichst, Hexe baut',
      text: 'Du beschreibst in deinen Worten, was entstehen soll. Hexe macht daraus einen Plan, den du in Ruhe liest und freigibst.',
    },
    {
      icon: FileText,
      title: 'Erst sehen, dann entscheiden',
      text: 'Jede Änderung siehst du als fertige Vorschau. Gefällt dir etwas nicht, sagst du es einfach, und Hexe ändert es.',
    },
    {
      icon: Settings2,
      title: 'Die Grenze bist du',
      text: 'Website, Terminbuchung, Kundenverwaltung, Rechnungen, Lager, Auswertungen. Was du beschreiben kannst, kann Hexe bauen.',
    },
    {
      icon: LayoutGrid,
      title: 'Es gehört dir',
      text: 'Dein Code, deine Daten, dein Hoster. Kein Abo, keine Abhängigkeit, kein Umzug irgendwann.',
    },
  ];

  const benefits = [
    'Weniger Zeitaufwand für Verwaltung',
    'Keine doppelte Dateneingabe mehr',
    'Zugeschnitten auf dein individuelles Geschäft',
    'Wächst mit deinen Anforderungen mit',
  ];

  const pricingWege = [
    {
      icon: Wand2,
      title: 'HEXE vorkonfiguriert – einfach loslegen',
      text: 'Du bekommst HEXE fertig eingerichtet und kannst sofort loslegen. Im Pilot-Preis ist bereits ein Magiekontingent enthalten – die Kraft, die du zum Bauen brauchst. Die Zahl der Pilotplätze ist begrenzt – bewirb dich jetzt.',
      prices: ['Pilotphase: 49 €, einmalig'],
      note: 'Kein Abo, keine Laufzeit.',
      points: [
        'Enthält ein Magiekontingent: die Kraft, die zum Bauen gebraucht wird',
        'Damit baust du direkt los – kleine Webauftritte, eine komplette Website und mehr',
        'Begrenzte Anzahl an Pilotplätzen',
      ],
      highlight: true,
    },
    {
      icon: Globe,
      title: 'Für Fortgeschrittene',
      text: 'Du hast schon Erfahrung mit GitHub und einer eigenen Datenbank und kannst beides selbst anbinden? Sprich mich an – wir finden die passenden Konditionen für dich.',
      prices: [],
      note: '',
      points: [],
      highlight: false,
    },
    {
      icon: ShieldCheck,
      title: 'Online gehen',
      text: 'Das Online-Gehen ist eine eigene, zusätzliche Leistung, die nicht im HEXE-Preis enthalten ist. Beate unterstützt dich persönlich beim Einrichten und greift bei Bedarf auf ihr eigenes IT-Netzwerk mit erfahrenen Fachleuten zurück.',
      prices: [],
      note: '',
      points: [],
      highlight: false,
    },
  ];

  const pricingVorteile = [
    'In kürzester Zeit zu deinem Ergebnis',
    'Effektiv gebaut – ohne Umwege',
    'Alles passt zusammen, statt vieler Einzellösungen',
    'Funktioniert von Anfang an – nicht nur hübsch, sondern nutzbar',
  ];

  const pricingHighlights = [
    'Keine Abos',
    'Keine versteckten Kosten',
    'Keine Überraschungen kurz vor dem Ziel',
  ];

  return (
    <div className="hexe-page">
      {/* Header */}
      <header className="hexe-header">
        <div className="hexe-container hexe-header-inner">
          <button type="button" className="hexe-logo hexe-logo-btn" onClick={goHome}>
            <Wand2 size={22} strokeWidth={2} />
            <span>HEXE</span>
          </button>
          <nav className={`hexe-nav${menuOpen ? ' hexe-nav-open' : ''}`} aria-label="Hauptmenü">
            <a href="/#funktionen" onClick={(e) => { e.preventDefault(); goFunktionen(); }} className="hexe-nav-link">
              Funktionen
            </a>
            <a href="/preis" onClick={(e) => { e.preventDefault(); goPreis(); }} className="hexe-nav-link">
              Preis
            </a>
            <a href="/kontakt" onClick={(e) => { e.preventDefault(); goKontakt(); }} className="hexe-nav-link">
              Kontakt
            </a>
          </nav>
          <div className="hexe-header-actions">
            <button type="button" onClick={goKontakt} className="hexe-btn hexe-btn-small">
              Anfrage senden
            </button>
            <button
              type="button"
              className="hexe-menu-btn"
              aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {page === 'home' && (
        <>
          {/* Hero */}
          <section className="hexe-hero">
            <div className="hexe-container hexe-hero-inner">
              <div className="hexe-badge">
                <Sparkles size={14} />
                <span>Deine eigene Software, in deinen Worten gebaut</span>
              </div>
              <h1 className="hexe-hero-title">
                Eine Software.
                <br />
                Unendlich individuell.
              </h1>
              <p className="hexe-hero-subline">Sag, was du brauchst. Hexe baut es.</p>
              <p className="hexe-hero-sub">
                Eine Website mit Terminbuchung. Eine Kundenverwaltung. Rechnungen, die sich von
                selbst schreiben. Eine Lagerübersicht. Du beschreibst es in deinen Worten, Hexe
                macht daraus einen Plan und zeigt dir das Ergebnis, bevor etwas fest wird.
              </p>
              <div className="hexe-hero-actions">
                <button type="button" onClick={goKontakt} className="hexe-btn hexe-btn-primary">
                  Jetzt unverbindlich anfragen
                  <ArrowRight size={18} />
                </button>
                <button type="button" onClick={goFunktionen} className="hexe-btn hexe-btn-ghost">
                  So läuft es ab
                </button>
              </div>
            </div>
            <div className="hexe-hero-glow" aria-hidden="true" />
          </section>

          {/* Features */}
          <section className="hexe-section" id="funktionen" ref={featuresRef}>
            <div className="hexe-container">
              <div className="hexe-section-head">
                <span className="hexe-eyebrow">Funktionen</span>
                <h2>Alles, was deinen Alltag leichter macht</h2>
                <p>
                  Hexe bündelt die wichtigsten Werkzeuge für dein Tagesgeschäft – individuell
                  konfiguriert für dein Unternehmen.
                </p>
              </div>

              <div className="hexe-features-layout">
                <div className="hexe-feature-grid">
                  {features.map((f) => (
                    <div className="hexe-feature-card" key={f.title}>
                      <div className="hexe-feature-icon">
                        <f.icon size={22} strokeWidth={2} />
                      </div>
                      <h3>{f.title}</h3>
                      <p>{f.text}</p>
                    </div>
                  ))}
                </div>

                <div className="hexe-illustrations" aria-hidden="true">
                  {/* Bild 1: Kundenverwaltung – Kontaktkarte mit Liste */}
                  <div className="hexe-illustration hexe-illustration-a">
                    <span className="hexe-illustration-grid" />
                    <svg
                      className="hexe-illustration-svg"
                      viewBox="0 0 120 120"
                      role="img"
                      aria-label="Kontaktkarte mit Liste als Sinnbild für Kundenverwaltung"
                    >
                      <rect x="18" y="16" width="84" height="88" rx="14" className="hexe-illustration-card" />
                      <circle cx="44" cy="46" r="12" className="hexe-illustration-accent" />
                      <rect x="62" y="38" width="28" height="6" rx="3" className="hexe-illustration-line-el" />
                      <rect x="62" y="50" width="20" height="6" rx="3" className="hexe-illustration-line-el-light" />
                      <rect x="28" y="72" width="64" height="5" rx="2.5" className="hexe-illustration-line-el-light" />
                      <rect x="28" y="83" width="50" height="5" rx="2.5" className="hexe-illustration-line-el-light" />
                      <rect x="28" y="94" width="38" height="5" rx="2.5" className="hexe-illustration-line-el-light" />
                    </svg>
                  </div>
                  {/* Bild 2: Rechnung/Beleg erledigt – Beleg mit Haken */}
                  <div className="hexe-illustration hexe-illustration-b">
                    <span className="hexe-illustration-grid" />
                    <svg
                      className="hexe-illustration-svg"
                      viewBox="0 0 120 120"
                      role="img"
                      aria-label="Beleg mit Haken als Sinnbild für erledigte Rechnungen"
                    >
                      <path
                        d="M32 14 H88 V96 L78 88 L68 96 L58 88 L48 96 L38 88 L32 96 Z"
                        className="hexe-illustration-card"
                      />
                      <rect x="42" y="30" width="36" height="5" rx="2.5" className="hexe-illustration-line-el-light" />
                      <rect x="42" y="41" width="30" height="5" rx="2.5" className="hexe-illustration-line-el-light" />
                      <rect x="42" y="52" width="24" height="5" rx="2.5" className="hexe-illustration-line-el-light" />
                      <circle cx="60" cy="78" r="17" className="hexe-illustration-accent-circle" />
                      <path d="M52 78 L58 84 L70 70" className="hexe-illustration-check" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Hinweis: Hexe ist ein Entwicklungswerkzeug zum direkten Loslegen */}
              <p className="hexe-dev-note">
                Hexe ist eine einfache Entwicklungssoftware, mit der du direkt loslegen kannst.
              </p>

              {/* Echtes Beispielbild aus der Software */}
              <figure className="hexe-screenshot">
                <div className="hexe-screenshot-frame">
                  <img
                    src="/images/screenshot-2026-12-02-183946.png"
                    alt="Beispielansicht aus der Software Hexe"
                    className="hexe-screenshot-img"
                  />
                </div>
                <figcaption className="hexe-screenshot-caption">
                  Beispielansicht aus der Software Hexe
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Du bist nicht allein damit */}
          <section className="hexe-section">
            <div className="hexe-container">
              <div className="hexe-section-head">
                <h2>Du bist nicht allein damit</h2>
                <p>
                  Hexe kommt fertig eingerichtet. Du loggst dich ein und legst los. Wenn du nicht
                  weiterkommst, bin ich da. Ich habe das System gebaut und kenne jede Ecke davon.
                </p>
              </div>
            </div>
          </section>

          {/* Benefits / Individualität */}
          <section className="hexe-section hexe-section-alt">
            <div className="hexe-container hexe-benefits">
              <div className="hexe-benefits-text">
                <span className="hexe-eyebrow">So individuell wie du</span>
                <h2>Zugeschnitten auf dein Business – nicht umgekehrt</h2>
                <p>
                  Egal aus welcher Branche: Hexe wird an deine Prozesse angepasst, statt dich
                  zu zwingen, dich an starre Vorlagen zu halten.
                </p>
                <ul className="hexe-benefit-list">
                  {benefits.map((b) => (
                    <li key={b}>
                      <CheckCircle2 size={18} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hexe-benefits-visual">
                <div className="hexe-visual-card">
                  <Zap size={28} />
                  <span>Automatisiert</span>
                </div>
                <div className="hexe-visual-card">
                  <Users size={28} />
                  <span>Kundennah</span>
                </div>
                <div className="hexe-visual-card">
                  <FileText size={28} />
                  <span>Papierlos</span>
                </div>
              </div>
            </div>
          </section>

          {/* Kurzer Preis-Hinweis mit Link zur Preis-Seite */}
          <section className="hexe-section hexe-pricing">
            <div className="hexe-container hexe-pricing-inner">
              <span className="hexe-eyebrow hexe-eyebrow-light">Preis</span>
              <h2>Ehrlich bauen, ohne Kleingedrucktes</h2>
              <p>
                Keine Abos, keine versteckten Kosten, keine Überraschungen kurz vor dem Ziel.
                Steig jetzt in der Pilotphase ein – für 49 €. Die Zahl der Pilotplätze ist
                begrenzt.
              </p>
              <button type="button" onClick={goPreis} className="hexe-btn hexe-btn-primary">
                Preise ansehen
                <ArrowRight size={18} />
              </button>
            </div>
          </section>
        </>
      )}

      {page === 'preis' && (
        <section className="hexe-section hexe-preis-page">
          <div className="hexe-container">
            <div className="hexe-section-head">
              <span className="hexe-eyebrow">Preis</span>
              <h2>Ehrlich bauen, ohne Kleingedrucktes</h2>
              <p>
                Keine Abos, keine versteckten Kosten, keine Überraschungen kurz vor dem Ziel.
                Bei HEXE weißt du von Anfang an, woran du bist.
              </p>
              <p className="hexe-pilot-badge">
                <Sparkles size={14} /> Pilotphase: Die Zahl der Pilotplätze ist begrenzt – bewirb
                dich jetzt zu einem besonderen Preis (49 €) und sei live dabei, wie hier etwas
                Großes entsteht.
              </p>
              <p className="hexe-tool-note">
                HEXE ist ein Entwicklungswerkzeug: Ich biete die Plattform und den Support – der
                fertige Code und dein System gehören am Ende dir.
              </p>
            </div>

            <div className="hexe-pricing-highlights hexe-pricing-highlights-row">
              {pricingHighlights.map((h) => (
                <div className="hexe-pricing-highlight" key={h}>
                  <CheckCircle2 size={18} />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="hexe-pricing-grid">
              {pricingWege.map((m) => (
                <div className={`hexe-pricing-card${m.highlight ? ' hexe-pricing-card-highlight' : ''}`} key={m.title}>
                  <div className="hexe-feature-icon">
                    <m.icon size={22} strokeWidth={2} />
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  {m.prices.length > 0 && (
                    <div className="hexe-price-list">
                      {m.prices.map((price) => <span className="hexe-price" key={price}>{price}</span>)}
                    </div>
                  )}
                  {m.note && <p className="hexe-price-note">{m.note}</p>}
                  {m.points.length > 0 && (
                    <ul className="hexe-price-points">
                      {m.points.map((point) => (
                        <li key={point}><CheckCircle2 size={16} /><span>{point}</span></li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="hexe-section-head hexe-vorteile-head">
              <h2>Warum HEXE?</h2>
            </div>
            <ul className="hexe-benefit-list hexe-vorteile">
              {pricingVorteile.map((v) => (
                <li key={v}>
                  <CheckCircle2 size={18} />
                  <span>{v}</span>
                </li>
              ))}
            </ul>

            <p className="hexe-pricing-note">
              Die Konditionen für die Zeit danach legen wir gerade gemeinsam mit unseren ersten
              Pilotnutzerinnen und -nutzern fest. Was du vereinbarst, gilt für dich – transparent
              und ohne versteckte Kosten.
              <br />
              Kleinunternehmerin – es fällt keine Umsatzsteuer an.
            </p>

            <div className="hexe-preis-cta">
              <button type="button" onClick={goKontakt} className="hexe-btn hexe-btn-primary">
                Jetzt für einen Pilotplatz bewerben
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
      )}

      {page === 'kontakt' && (
        <section className="hexe-section">
          <div className="hexe-container hexe-contact">
            <div className="hexe-contact-intro">
              <span className="hexe-eyebrow">Kontakt</span>
              <h2>Lust auf einen einfacheren Arbeitsalltag?</h2>
              <p>
                Hinterlasse kurz deine Daten – wir melden uns persönlich bei dir und
                besprechen, wie Hexe zu deinem Unternehmen passt.
              </p>
            </div>

            <div className="hexe-contact-form-wrap">
              {status === 'success' ? (
                <div className="hexe-success">
                  <CheckCircle2 size={32} />
                  <h3>Danke für deine Anfrage!</h3>
                  <p>Wir melden uns so schnell wie möglich bei dir. Du bekommst außerdem gleich eine kurze Bestätigung per E-Mail.</p>
                </div>
              ) : (
                <form className="hexe-form" onSubmit={handleSubmit}>
                  {status === 'error' && (
                    <div className="hexe-form-error">
                      <AlertTriangle size={18} />
                      <span>
                        Leider konnte deine Nachricht gerade nicht verschickt werden. Bitte
                        versuch es noch einmal oder schreib uns direkt an{' '}
                        <a href="mailto:hexe@beatehauk.de">hexe@beatehauk.de</a>.
                      </span>
                    </div>
                  )}
                  <div className="hexe-field">
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Dein Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="hexe-field">
                    <label htmlFor="email">E-Mail</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="deine@email.de"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="hexe-field">
                    <label htmlFor="nachricht">Nachricht</label>
                    <textarea
                      id="nachricht"
                      name="nachricht"
                      rows={4}
                      placeholder="Erzähl uns kurz von deinem Unternehmen..."
                      value={formData.nachricht}
                      onChange={handleChange}
                    />
                  </div>
                  {/* Für Menschen unsichtbares Feld gegen Spam-Roboter */}
                  <div className="hexe-honeypot" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={handleChange}
                    />
                  </div>
                  <button
                    type="submit"
                    className="hexe-btn hexe-btn-primary hexe-btn-full"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? 'Wird gesendet …' : 'Anfrage senden'}
                    {status !== 'sending' && <Send size={18} />}
                  </button>
                  <p className="hexe-privacy-note">
                    Deine Daten werden nur zur Beantwortung deiner Anfrage genutzt. Mehr dazu in
                    der{' '}
                    <a
                      href="/datenschutz"
                      onClick={(e) => {
                        e.preventDefault();
                        goDatenschutz();
                      }}
                    >
                      Datenschutzerklärung
                    </a>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      )}

      {page === 'datenschutz' && (
        <section className="hexe-section">
          <div className="hexe-container hexe-datenschutz">
            <span className="hexe-eyebrow">Datenschutz</span>
            <h2>Datenschutzerklärung</h2>

            <p>
              Verantwortlich für diese Website und die Verarbeitung deiner Daten ist:
              <br />
              Beate Hauk, Uelzener Str. 4, 21406 Melbeck, E-Mail:{' '}
              <a href="mailto:hexe@beatehauk.de">hexe@beatehauk.de</a>.
            </p>

            <p>
              <strong>Kontaktformular:</strong> Wenn du das Kontaktformular nutzt, werden die von
              dir eingegebenen Daten (Name, E-Mail-Adresse, Nachricht) ausschließlich zur
              Bearbeitung deiner Anfrage verwendet und per E-Mail an Hexe übermittelt. Du erhältst
              außerdem automatisch eine kurze Bestätigungs-E-Mail. Rechtsgrundlage ist dein
              Interesse an der Beantwortung deiner Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO).
            </p>

            <p>
              Eine Weitergabe an Dritte findet nicht statt. Die Daten werden nur so lange
              gespeichert, wie es zur Bearbeitung deiner Anfrage erforderlich ist, und danach
              gelöscht.
            </p>

            <p>
              <strong>Deine Rechte:</strong> Du hast das Recht auf Auskunft über die zu deiner
              Person gespeicherten Daten, auf Berichtigung oder Löschung dieser Daten, auf
              Einschränkung der Verarbeitung sowie auf Widerspruch gegen die Verarbeitung. Zudem
              hast du das Recht, dich bei einer Datenschutz-Aufsichtsbehörde über die Verarbeitung
              deiner personenbezogenen Daten zu beschweren.
            </p>

            <p>
              Bei Fragen zum Datenschutz oder um eines dieser Rechte auszuüben, wende dich gerne
              direkt an <a href="mailto:hexe@beatehauk.de">hexe@beatehauk.de</a>.
            </p>

            <div className="hexe-preis-cta">
              <button type="button" onClick={goKontakt} className="hexe-btn hexe-btn-ghost">
                Zurück zum Kontakt
              </button>
            </div>
          </div>
        </section>
      )}

      {page === 'impressum' && (
        <section className="hexe-section">
          <div className="hexe-container hexe-datenschutz">
            <span className="hexe-eyebrow">Impressum</span>
            <h2>Impressum</h2>

            <p>
              Angaben gemäß § 5 DDG:
              <br />
              Beate Hauk
              <br />
              Uelzener Str. 4
              <br />
              21406 Melbeck
            </p>

            <p>
              <strong>Kontakt:</strong>
              <br />
              Telefon: 0173 4609838
              <br />
              E-Mail: <a href="mailto:hexe@beatehauk.de">hexe@beatehauk.de</a>
            </p>

            <p>
              <strong>Haftungshinweis:</strong> Trotz sorgfältiger inhaltlicher Kontrolle
              übernehme ich keine Haftung für die Inhalte externer Links. Für den Inhalt der
              verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.
            </p>

            <div className="hexe-preis-cta">
              <button type="button" onClick={goKontakt} className="hexe-btn hexe-btn-ghost">
                Zurück zum Kontakt
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="hexe-footer">
        <div className="hexe-container hexe-footer-inner">
          <button type="button" className="hexe-logo hexe-logo-small hexe-logo-btn" onClick={goHome}>
            <Wand2 size={18} />
            <span>HEXE</span>
          </button>
          <nav className="hexe-footer-links" aria-label="Rechtliches">
            <a
              href="/impressum"
              onClick={(e) => {
                e.preventDefault();
                goImpressum();
              }}
              className="hexe-footer-link"
            >
              Impressum
            </a>
            <a
              href="/datenschutz"
              onClick={(e) => {
                e.preventDefault();
                goDatenschutz();
              }}
              className="hexe-footer-link"
            >
              Datenschutz
            </a>
          </nav>
          <div className="hexe-footer-contact">
            <Mail size={16} />
            <span>{"hexe@beatehauk.de"}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
