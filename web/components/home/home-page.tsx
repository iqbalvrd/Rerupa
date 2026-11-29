/* eslint-disable @next/next/no-img-element -- static files; links out of this page are plain <a>,
   a full page load across the two root layouts on purpose. */
import { FramedArt } from "@/components/gallery/framed-art";
import {
  HOME_ACTIONS,
  HOME_ARTWORKS,
  HOME_CLOSE,
  HOME_COLLECTION_HEAD,
  HOME_HERO,
  HOME_HERO_SLUG,
  HOME_STEPS,
  HOME_STEPS_HEAD,
  HOME_STORY,
  HOME_TEAM,
  HOME_TEAM_HEAD,
} from "@/lib/home";
import styles from "./home.module.css";
import { KawungBand, TumpalRow } from "./motifs";
import { StepsStepper } from "./steps-stepper";

/*
 * Rerupa home page, built on the taste-skill kit (public/assets/taste).
 * kind: software · hero: product (the painting in Sheva's frame) · moment: pinned-chapters (#cara-kerja)
 * nav-centre · footer-statement · close-word · rhythm: dark-band (#koleksi on the navy ground)
 * buttons: solid · mark: the Rerupa logo · colours: Rerupa's own (start.mjs brand)
 * Copy: docs/landing/copy.md · plan: docs/superpowers/plans/2026-11-27-landing-page.md
 */

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const Logo = () => <img className={styles.logo} src="/landing/home/rerupa-logo-64.webp" alt="Rerupa" width={212} height={64} />;

const NAV = [
  { href: "#cara-kerja", label: "Cara kerja" },
  { href: "#koleksi", label: "Koleksi" },
  { href: "#kisah", label: "Kisah" },
  { href: "#tim", label: "Tim" },
];

export function HomePage() {
  const hero = HOME_ARTWORKS.find((a) => a.slug === HOME_HERO_SLUG)!;
  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Langsung ke isi
          </a>
          <a className="nav__logo" href="#top">
            <Logo />
          </a>
          <nav className="nav__links" aria-label="Utama">
            {NAV.map((n) => (
              <div className="nav__item" key={n.href}>
                <a className="nav__link" href={n.href}>
                  {n.label}
                </a>
              </div>
            ))}
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href={HOME_ACTIONS.primary.href}>
              {HOME_ACTIONS.primary.label}
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className={`hero hero--product ${styles.hero}`} data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div className="hero__head">
                <div>
                  <h1 id="hero-h">{HOME_HERO.title}</h1>
                  <p className="hero__lead">{HOME_HERO.lead}</p>
                </div>
                <div className="btn-row">
                  <a className="btn btn--primary btn--xl" href={HOME_ACTIONS.primary.href}>
                    {HOME_ACTIONS.primary.label}
                    <Arrow />
                  </a>
                </div>
              </div>
              <div className={`hero__stage ${styles.stage}`}>
                <FramedArt
                  src={hero.imageLarge}
                  alt={`${hero.title}, lukisan ${hero.artist}: lembah dengan sawah berundak di bawah gunung`}
                  width={hero.width}
                  height={hero.height}
                  maxWidth="var(--hero-art-w)"
                  maxHeight="var(--hero-art-h)"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <section
          className={`section ${styles.twoOnPhone}`}
          id="cara-kerja"
          style={{ "--h": 2 } as React.CSSProperties}
          data-moment="pinned-chapters"
          aria-labelledby="cara-kerja-h"
        >
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="cara-kerja-h">{HOME_STEPS_HEAD.title}</h2>
              <p className="t-lead">{HOME_STEPS_HEAD.lead}</p>
              <StepsStepper steps={HOME_STEPS} />
              <ol className="mo-pc__steps">
                {HOME_STEPS.map((s) => (
                  <li className="mo-pc__step" key={s.key}>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                    <figure className="mo-pc__visual">
                      <img src={s.image} alt={s.alt} width={1000} height={709} loading="lazy" />
                    </figure>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mo-pc__visuals frame" />
          </div>
        </section>

        <section className={`section ground-inverse ${styles.twoOnPhone} ${styles.grow}`} id="koleksi" aria-labelledby="koleksi-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="koleksi-h">{HOME_COLLECTION_HEAD.title}</h2>
              <p>{HOME_COLLECTION_HEAD.lead}</p>
            </div>
            <ul className={styles.collection}>
              {HOME_ARTWORKS.map((a) => (
                <li key={a.slug} className={styles.work}>
                  <span className={styles.workPicture}>
                    <img
                      src={a.image}
                      alt={`${a.title}, ${a.artist}`}
                      width={800}
                      height={Math.round((800 * a.height) / a.width)}
                      loading="lazy"
                    />
                  </span>
                  <span className={styles.workTitle}>{a.title}</span>
                  <span className={styles.workArtist}>{a.artist}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`section ${styles.twoOnPhone} ${styles.grow}`} id="kisah" aria-labelledby="kisah-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="kisah-h">{HOME_STORY.title}</h2>
              <p>{HOME_STORY.lead}</p>
            </div>
            <ol className={`grid ${styles.story}`}>
              {HOME_STORY.panels.map((p) => (
                <li key={p.image} className={`span-4 ${styles.panel}`}>
                  <span className={styles.panelPicture}>
                    <img src={p.image} alt={p.alt} width={720} height={600} loading="lazy" />
                    <span className={styles.panelLabel}>{p.label}</span>
                  </span>
                  <p className={styles.claim}>{p.claim.text}</p>
                  <a className={styles.source} href={p.claim.sourceUrl} rel="noopener noreferrer" target="_blank">
                    Sumber: {p.claim.sourceTitle}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`section ${styles.grow}`} id="tim" aria-labelledby="tim-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="tim-h">{HOME_TEAM_HEAD.title}</h2>
              <p>{HOME_TEAM_HEAD.lead}</p>
            </div>
            <ul className={`grid ${styles.team}`}>
              {HOME_TEAM.map((p) => (
                <li key={p.name} className={`span-4 ${styles.person}`}>
                  <span className={styles.initial} aria-hidden="true">
                    {p.initial}
                  </span>
                  <h3>{p.name}</h3>
                  <p>{p.role}</p>
                </li>
              ))}
            </ul>
            <TumpalRow className={styles.teamRule} />
          </div>
        </section>
      </main>

      <footer className="footer closing footer--statement" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--word">
            <KawungBand className={styles.closeBand} />
            <div className="section-head--split">
              <div>
                <h2 id="close-h">{HOME_CLOSE.title}</h2>
                <p className="t-lead">{HOME_CLOSE.line}</p>
              </div>
              <a className="btn btn--primary" href={HOME_ACTIONS.primary.href}>
                {HOME_ACTIONS.primary.label}
                <Arrow />
              </a>
            </div>
            <p className={`close__word ${styles.closeWord}`} aria-hidden="true">
              Rerupa
            </p>
          </div>
          <div className="closing__links">
            <div className="footer__legal">
              <span>&copy; 2026 {HOME_CLOSE.footer}</span>
              <span className="credits">{HOME_CLOSE.credits}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
