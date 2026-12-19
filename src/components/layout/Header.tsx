import { useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { useLanguage } from "../../contexts/LanguageContext";
import useTranslations from "../hooks/useTranslations";

export default function Header({ onAbout }: { onAbout: () => void }) {
  const t = useTranslations();
  const { language, setLanguage } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="masthead"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}
      onKeyDown={event => {
        if (expanded && event.key === "Escape") {
          setExpanded(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap masthead-inner">
        <a href="#inicio" className="monogram" aria-label={`Mario Martín Morilla · ${t.top}`} onClick={() => setExpanded(false)}>
          <img src="/mark.svg" alt="MMM" width="92" height="29" />
        </a>
        <div className="language" role="group" aria-label={t.language}>
          {(["es", "en"] as const).map(lang => (
            <button type="button" key={lang} lang={lang} aria-pressed={lang === language}
              aria-label={lang === "es" ? "ES · Español" : "EN · English"}
              onClick={() => setLanguage(lang)}>
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <button ref={toggle} type="button" className="menu-toggle" aria-label={t.menu}
          aria-controls="primary" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? <FiX /> : <FiMenu />}
        </button>
        <nav id="primary" className="primary-nav" aria-label={t.menu} data-expanded={expanded}>
          <a href="#sobre-mi" onClick={() => { onAbout(); setExpanded(false); }}>{t.about}</a>
          <a href="#proyectos" onClick={() => setExpanded(false)}>{t.projects}</a>
          <a href="#infraestructura" onClick={() => setExpanded(false)}>{t.infra}</a>
        </nav>
        <a className="contact-link" href="#contacto" onClick={() => setExpanded(false)}>
          {t.contact} <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
