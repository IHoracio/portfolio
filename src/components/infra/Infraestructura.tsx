import { useId, useRef } from "react";
import type { KeyboardEvent } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import InfraDevice from "./InfraDevice";
import { infraCopy, routeIds, type InfraRoute } from "./infraCopy";
import "./infraestructura.css";

interface InfraProps {
  activeRoute: InfraRoute;
  setActiveRoute: (route: InfraRoute) => void;
}

export default function Infraestructura({ activeRoute, setActiveRoute }: InfraProps) {
  const { language } = useLanguage();
  const copy = infraCopy[language];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = routeIds.length - 1;
    let next: number;

    switch (event.key) {
      case "ArrowRight":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveRoute(routeIds[next]);
    tabs.current[next]?.focus();
  }

  return (
    <div className="infra" lang={language}>
      <p className="infra-intro">{copy.intro}</p>

      <div className="infra-tabs" role="tablist" aria-label={copy.selector}>
        {copy.routes.map((route, index) => (
          <button
            key={routeIds[index]}
            ref={(button) => { tabs.current[index] = button; }}
            className="infra-tab"
            type="button"
            role="tab"
            id={`${id}-tab-${routeIds[index]}`}
            aria-selected={activeRoute === routeIds[index]}
            aria-controls={`${id}-panel-${routeIds[index]}`}
            tabIndex={activeRoute === routeIds[index] ? 0 : -1}
            onClick={() => setActiveRoute(routeIds[index])}
            onKeyDown={(event) => handleTabKey(event, index)}
          >
            <span className="infra-tab-number" aria-hidden="true">0{index + 1}</span>
            <span>{route.tab}</span>
          </button>
        ))}
      </div>

      {copy.routes.map((route, index) => (
        <div
          key={routeIds[index]}
          className="infra-board"
          id={`${id}-panel-${routeIds[index]}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${routeIds[index]}`}
          tabIndex={0}
          hidden={activeRoute !== routeIds[index]}
        >
          <div className="infra-board-meta">
            <span>{copy.trace} 0{index + 1} / 0{routeIds.length}</span>
            <span className="infra-scope">{route.scope}</span>
          </div>
          <ol className="infra-steps" role="list">
            {route.steps.map((step, stepIndex) => (
              <li key={step.device} className="infra-step">
                <div className="infra-step-art">
                  <InfraDevice device={step.device} />
                </div>
                <div className="infra-step-copy">
                  <span className="infra-step-number" aria-hidden="true">0{stepIndex + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                {step.link && (
                  <div className="infra-connection">
                    <span className="infra-sr-only">{copy.connection} </span>
                    <span className="infra-connection-label">{step.link}</span>
                    <span className="infra-connection-line" aria-hidden="true" />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      ))}

    </div>
  );
}
