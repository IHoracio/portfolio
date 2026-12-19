import { FiArrowUpRight, FiGithub, FiLinkedin, FiMapPin, FiMinus, FiPlus } from "react-icons/fi";
import { useLanguage } from "../../contexts/LanguageContext";
import useTranslations from "../hooks/useTranslations";

export default function SobreMi({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const t = useTranslations();
  const { language } = useLanguage();
  const dates = new Intl.DateTimeFormat(language, { month: "short", year: "numeric", timeZone: "UTC" });
  const history = [
    { start: "2026-11", company: "Up Spain", role: "Frontend" },
    { start: "2026-06", company: "Metrica Consulting · Banco Santander", role: "Frontend" },
    { start: "2025-09", company: "Metrica Consulting", role: "Full stack" },
  ];

  return (
    <section id="sobre-mi" className="wrap about" aria-labelledby="about-title">
      <div className="profile-bar">
        <h2 id="about-title">
          <button type="button" aria-expanded={open} aria-controls="profile" onClick={onToggle}>
            {open ? <FiMinus aria-hidden="true" /> : <FiPlus aria-hidden="true" />}{t.about}
          </button>
        </h2>
        <span className="location"><FiMapPin aria-hidden="true" />{t.place}</span>
        <a href="https://github.com/IHoracio" target="_blank" rel="noreferrer">
          <FiGithub aria-hidden="true" /><span>GitHub</span><FiArrowUpRight aria-hidden="true" />
        </a>
        <a href="https://www.linkedin.com/in/mariomartinmorilla/" target="_blank" rel="noreferrer">
          <FiLinkedin aria-hidden="true" /><span>LinkedIn</span><FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <div className="bio" id="profile" hidden={!open}>
        <div>
          <p>{t.bio}</p>
          <p>{t.bio2}</p>
        </div>
        <div>
          <h3 className="eyebrow">{t.career}</h3>
          <ol>
            {history.map(({ start, company, role }, i) => (
              <li key={start}>
                <span>{company}</span>
                <span>{role}</span>
                <span>{dates.format(new Date(start))} — {i === 0 ? t.current : dates.format(new Date(history[i - 1].start))}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
