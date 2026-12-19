import { useEffect, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiBarChart2, FiPause, FiPlay, FiTrendingUp } from "react-icons/fi";
import { TbCoinEuro, TbEngine, TbGasStation, TbSteeringWheel } from "react-icons/tb";
import { useLanguage } from "../../contexts/LanguageContext";
import type { Project } from "../../data/projects";

const icons = {
  driving: TbSteeringWheel,
  maintenance: TbEngine,
  fuel: TbGasStation,
  trend: FiTrendingUp,
  comparison: FiBarChart2,
  savings: TbCoinEuro,
};

const pageSize = 3;

export default function TripQueries({ queries }: { queries: NonNullable<Project["es"]["queries"]> }) {
  const es = useLanguage().language === "es";
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);
  const count = Math.ceil(queries.questions.length / pageSize);
  const rotating = !paused && !hovered;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => setPage(current => (current + 1) % count), 10000);
    return () => window.clearInterval(timer);
  }, [rotating, count, page]);

  const move = (offset: number) => {
    setPage(current => (current + offset + count) % count);
  };
  const toggleLabel = paused
    ? (es ? "Reanudar rotación" : "Resume rotation")
    : (es ? "Pausar rotación" : "Pause rotation");

  return (
    <section className="trip-queries" aria-labelledby="trip-query-title"
      onPointerEnter={event => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      onFocus={event => { if (event.target.matches(":focus-visible")) setPaused(true); }}>
      <h3 id="trip-query-title">{queries.title}</h3>
      <div className="trip-controls">
        <button type="button" aria-label={toggleLabel} title={toggleLabel} onClick={() => setPaused(!paused)}>
          {paused ? <FiPlay /> : <FiPause />}
        </button>
        <button type="button" aria-label={es ? "Preguntas anteriores" : "Previous questions"} onClick={() => move(-1)}>
          <FiArrowLeft />
        </button>
        <span>{page + 1}/{count}</span>
        <button type="button" aria-label={es ? "Preguntas siguientes" : "Next questions"} onClick={() => move(1)}>
          <FiArrowRight />
        </button>
      </div>
      <div className="trip-pages" aria-live={rotating ? "off" : "polite"}>
        {Array.from({ length: count }, (_, index) => (
          <ul role="list" key={index} aria-hidden={page !== index}>
            {queries.questions.slice(index * pageSize, (index + 1) * pageSize).map(([kind, question]) => {
              const Icon = icons[kind];
              return <li key={question}><Icon aria-hidden="true" />{question}</li>;
            })}
          </ul>
        ))}
      </div>
    </section>
  );
}
