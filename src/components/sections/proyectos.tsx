import { useLayoutEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiGithub, FiGrid, FiList, FiPlus, FiX } from "react-icons/fi";
import TripQueries from "../vehicle/TripQueries";
import panel from "../../assets/images/panel.webp";
import routeShot from "../../assets/images/routemaster.webp";
import orpheus from "../../assets/images/orpheus.webp";
import { useLanguage } from "../../contexts/LanguageContext";
import { projectsData, type Project, type ProjectId } from "../../data/projects";
import useTranslations from "../hooks/useTranslations";
import type { InfraRoute } from "../infra/infraCopy";
import AtlasDemo from "../mini/AtlasDemo";
import Machine from "../mini/Machine";
import VehicleReadings from "../vehicle/VehicleReadings";
import VehicleArt from "../art/VehicleArt";
import OrpheusArt from "../art/OrpheusArt";
import GescoGallery, { GescoCover } from "../art/GescoGallery";
import Screenshot from "../art/Screenshot";
import RoutePreview from "./RoutePreview";
import "../../styles/projects.css";

const routes: Partial<Record<ProjectId, InfraRoute>> = { portfolio: "site", panel: "dashboard", vehicle: "vehicle" };

function Cover({ id }: { id: ProjectId }) {
  switch (id) {
    case "vehicle": return <VehicleArt />;
    case "routemaster": return <RoutePreview />;
    case "orpheus": return <OrpheusArt />;
    case "gesco": return <GescoCover />;
    default: return null;
  }
}

interface RouteLinkProps {
  onFollowRoute: (route: InfraRoute) => void;
}

function ProjectDetail({ project, onFollowRoute }: { project: Project } & RouteLinkProps) {
  const t = useTranslations();
  const { language } = useLanguage();
  const copy = project[language];
  const route = routes[project.id];
  return (
    <>
      <div className="project-copy">
        <p className="eyebrow">{copy.category}</p>
        <h2 id="project-name">{project.title}</h2>
        <p>{copy.story}</p>
        {copy.highlights && (
          <ul className="project-highlights">
            {copy.highlights.map(({ title, description }) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{description}</span>
              </li>
            ))}
          </ul>
        )}
        {copy.detail && <p>{copy.detail}</p>}
        {project.id === "panel" && <AtlasDemo />}
        {copy.queries && <TripQueries queries={copy.queries} />}
        <ul className="tools" aria-label={t.tools}>
          {project.technologies.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        {(project.demoUrl || project.githubUrl || project.upstreamUrl || route !== undefined) && (
          <div className="case-links">
            {project.demoUrl && <a className="action" href={project.demoUrl} target="_blank" rel="noreferrer">{t.demo}<FiArrowUpRight /></a>}
            {project.githubUrl && <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer"><FiGithub />{t.source}</a>}
            {project.upstreamUrl && <a className="text-link" href={project.upstreamUrl} target="_blank" rel="noreferrer"><FiGithub />{t.upstream}</a>}
            {route !== undefined && (
              <a className="text-link" href="#infraestructura" onClick={() => onFollowRoute(route)}>
                {t.followRoute[route]}<FiArrowDown aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
      {project.id === "vehicle" && <VehicleReadings />}
      {project.id === "panel" && <Screenshot className="case-shot" src={panel} alt={t.panelAlt} />}
      {project.id === "gesco" && <GescoGallery />}
      {project.id === "orpheus" && <Screenshot className="case-shot mouse-shot" src={orpheus} alt={t.mouseAlt} />}
      {project.id === "portfolio" && <Screenshot className="case-shot" src="/portfolio.jpg" alt="Mario Martín Morilla" />}
      {project.id === "routemaster" && (
        <>
          <Screenshot className="case-shot" src={routeShot} alt={t.routeShot} />
          <p className="map-sources">
            {t.routeAlt} · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a> · OSRM · Mapzen.
            {" "}<span lang="en">Produced using Copernicus data and information funded by the European Union – EU-DEM layers.</span>
          </p>
        </>
      )}
    </>
  );
}

export default function Proyectos({ onFollowRoute }: RouteLinkProps) {
  const t = useTranslations();
  const { language } = useLanguage();
  const [selected, setSelected] = useState<number | null>(null);
  const [list, setList] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const next = ((selected ?? 0) + 1) % projectsData.length;

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element || selected === null) return;
    if (!element.open) element.showModal();
    close.current?.focus({ preventScroll: true });
    element.scrollTop = 0;
  }, [selected]);

  return (
    <section className="wrap section work" id="proyectos" aria-labelledby="projects-title">
      <div className="work-heading">
        <h2 id="projects-title">{t.projects}<sup>{String(projectsData.length).padStart(2, "0")}</sup></h2>
        <div className="view-switch" role="group" aria-label={t.view}>
          <button type="button" onClick={() => setList(false)} aria-pressed={!list} aria-label={t.gallery} title={t.gallery}><FiGrid /></button>
          <button type="button" onClick={() => setList(true)} aria-pressed={list} aria-label={t.list} title={t.list}><FiList /></button>
        </div>
      </div>
      <div className="work-grid">
        {projectsData.map((project, index) => {
          const { id, title } = project;
          const { category, summary } = project[language];
          if (!list && id === "panel") return (
            <article key={id} className="server-project">
              <div className="server-description">
                <span className="eyebrow">AIOEXPC · Intel N100</span>
                <h3>{title}</h3>
                <p>{summary}</p>
                <button className="contact-link" type="button" onClick={() => setSelected(index)} aria-haspopup="dialog">
                  {t.dashboard}<FiArrowUpRight aria-hidden="true" />
                </button>
              </div>
              <Machine />
            </article>
          );
          const featured = !list && id !== "portfolio";
          return (
            <article key={id} className={featured ? "featured" : "work-row"}>
              {featured && (
                <div className="work-art">
                  <Cover id={id} />
                </div>
              )}
              {!featured && (id === "portfolio" ? <img src="/mark.svg" alt="" className="work-icon" /> :
                <span className="work-icon" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>)}
              <h3>
                <button type="button" onClick={() => setSelected(index)} aria-haspopup="dialog">
                  <span className="sr-only">{t.show}: </span>{title}
                </button>
              </h3>
              <p>{summary}</p>
              <span className="work-category">{category}</span>
              {featured ? <FiArrowUpRight className="open-project" aria-hidden="true" /> : <FiPlus className="open-project" aria-hidden="true" />}
            </article>
          );
        })}
      </div>
      <dialog ref={dialog} className="project-dialog" aria-labelledby="project-name"
        onClose={event => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}>
        <div className="case-body">
          <button ref={close} className="close" type="button" aria-label={t.close} onClick={() => dialog.current?.close()}>
            <FiX aria-hidden="true" />
          </button>
          {selected !== null && (
            <ProjectDetail project={projectsData[selected]} onFollowRoute={route => {
              dialog.current?.close();
              onFollowRoute(route);
            }} />
          )}
          <button className="next" type="button" onClick={() => setSelected(next)}>
            <span>{t.next}</span>{projectsData[next].title} <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </section>
  );
}
