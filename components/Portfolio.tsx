import Image from "next/image";
import { content, EMAIL, GITHUB, LINKEDIN, type Lang } from "@/lib/content";
import Bow from "./Bow";
import CopyEmail from "./CopyEmail";
import { Reveal, Rise } from "./Reveal";
import Ribbon from "./Ribbon";
import Screens from "./Screens";

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <svg className="arrow" viewBox="0 0 12 12" aria-hidden="true">
        <path d="M3 9 9 3M4 3h5v5" />
      </svg>
    </a>
  );
}

export default function Portfolio({ lang }: { lang: Lang }) {
  const t = content[lang];
  const w = t.wishly;

  return (
    <div className="page">
      <a className="skip" href="#contenido">{t.skip}</a>
      <Ribbon />

      <header className="nav wrap">
        <a className="brand" href={lang === "es" ? "/" : "/en"}>Emma Seo</a>
        <nav>
          <a href="#proyectos">{t.nav.projects}</a>
          <a href="#experiencia">{t.nav.experience}</a>
          <a href="#contacto">{t.nav.contact}</a>
          <a className="lang" href={t.other.href} hrefLang={lang === "es" ? "en" : "es"} aria-label={t.other.label}>{t.other.short}</a>
        </nav>
      </header>

      <main id="contenido">
        <section className="hero wrap">
          <div>
            <Rise text={t.hero.title} />
            <Reveal delay={0.35}>
              <p className="lead">{t.hero.text}</p>
              <div className="actions">
                <a className="button" href="#proyectos">{t.hero.projects}</a>
                <a className="button button-soft" href={t.hero.cvHref} download>{t.hero.cv}</a>
              </div>
            </Reveal>
          </div>
          <div className="hero-bow">
            <i data-ribbon className="rib-start" />
            <Bow label={t.hero.bow} />
          </div>
          <i data-ribbon className="rib-side rib-hero-top" />
          <i data-ribbon className="rib-side rib-hero-end" />
        </section>

        <section id="proyectos" className="projects wrap">
          <i data-ribbon="loop" className="rib-loop" />
          <Reveal><h2>{t.projects.title}</h2></Reveal>

          <article className="wishly">
            <i data-ribbon className="rib-side rib-top" />
            <Reveal className="wishly-head">
              <div>
                <h3>{w.name}</h3>
                <p className="kind">{w.kind}</p>
              </div>
              <div>
                <p>{w.text}</p>
                <Out href={w.href}>{t.projects.demo}</Out>
              </div>
            </Reveal>
            <div className="screens-box">
              <i data-ribbon className="rib-side rib-panel-top" />
              <Reveal><Screens label={w.tabsLabel} tabs={w.tabs} /></Reveal>
              <i data-ribbon className="rib-other rib-panel-end" />
            </div>
            <Reveal>
              <dl className="details">
                {w.details.map((d) => (
                  <div key={d.title}>
                    <dt>{d.title}</dt>
                    <dd>{d.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="stack">{w.stack}</p>
            </Reveal>
          </article>

          <div className="more">
            {t.more.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <article className="card">
                  <a className="card-shot" href={p.demo ?? p.code} target="_blank" rel="noopener noreferrer" aria-label={p.name}>
                    <Image src={p.image} alt={p.alt} width={1800} height={1209} sizes="(max-width: 800px) 92vw, 560px" />
                  </a>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <p className="stack">{p.stack}</p>
                  <div className="links">
                    {p.demo && <Out href={p.demo}>{t.projects.demo}</Out>}
                    <Out href={p.code}>{t.projects.code}</Out>
                  </div>
                </article>
              </Reveal>
            ))}
            <i data-ribbon className="rib-other rib-bottom" />
          </div>
        </section>

        <section id="experiencia" className="experience wrap">
          <i data-ribbon="loop" className="rib-loop" />
          <Reveal><h2>{t.experience.title}</h2></Reveal>
          <i data-ribbon className="rib-side rib-jobs" />
          <ol className="jobs">
            {t.experience.jobs.map((j) => (
              <li key={j.role}>
                <Reveal className="job">
                  <p className="when">{j.when}</p>
                  <div>
                    <h3>{j.role}</h3>
                    <p className="where">{j.where}</p>
                  </div>
                  <p>{j.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="skills-box">
            <i data-ribbon className="rib-side rib-top" />
            <Reveal className="skills">
              <h3>{t.experience.skillsTitle}</h3>
              <dl>
                {t.experience.skills.map((s) => (
                  <div key={s.name}>
                    <dt>{s.name}</dt>
                    <dd>{s.list}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <i data-ribbon className="rib-center" />
          </div>
        </section>

        <section id="contacto" className="contact wrap">
          <div className="contact-bow">
            <i data-ribbon className="rib-end" />
            <Bow />
          </div>
          <Reveal>
            <h2>{t.contact.title}</h2>
            <p className="lead">{t.contact.text}</p>
            <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="actions">
              <CopyEmail copy={t.contact.copy} copied={t.contact.copied} />
              <Out href={LINKEDIN}>LinkedIn</Out>
              <Out href={GITHUB}>GitHub</Out>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="wrap">Emma Jazmín Seo, Buenos Aires</footer>
    </div>
  );
}
