import { FiArrowDown, FiDownload } from "react-icons/fi";
import cv from "../../assets/documents/CV-MarioMartinMorilla.pdf";
import portrait from "../../assets/images/mario.webp";
import useTranslations from "../hooks/useTranslations";

export default function Inicio() {
  const t = useTranslations();
  return (
    <section className="hero" aria-labelledby="name">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{t.role}</p>
          <h1 id="name">Mario Martín<br />Morilla<span>.</span></h1>
          <div className="hero-actions">
            <a className="action" href="#proyectos">{t.viewProjects}<FiArrowDown aria-hidden="true" /></a>
            <a className="text-link" href={cv} download="CV-MarioMartinMorilla.pdf">{t.cv}<FiDownload aria-hidden="true" /></a>
          </div>
        </div>
        <div className="portrait">
          <svg className="portrait-mark" aria-hidden="true" viewBox="0 0 550 358" fill="currentColor">
            <path d="M124 0h119L119 358H0zM277 0h119L272 358H153zM430 0h119L425 358H306z" />
          </svg>
          <img src={portrait} width="920" height="902" alt="Mario Martín Morilla" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
