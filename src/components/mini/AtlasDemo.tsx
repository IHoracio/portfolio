import { useRef, useState } from "react";
import { FiBox, FiCheckCircle, FiLink2, FiMousePointer, FiRotateCcw, FiShare2, FiSlash, FiXCircle } from "react-icons/fi";
import { useLanguage } from "../../contexts/LanguageContext";
import InfraDevice from "../infra/InfraDevice";
import "./AtlasDemo.css";

// Static, simplified view of the routes described in the Infrastructure section.
// The portfolio never loads the private dashboard's index.
const tunnels = ["WireGuard", "Tailscale"] as const;
type Tunnel = typeof tunnels[number];
const services = [
  { tunnel: "WireGuard", es: "Panel", en: "Dashboard" },
  { tunnel: "Tailscale", es: "Esta web", en: "This site" },
  { tunnel: "Tailscale", es: "RouteMaster", en: "RouteMaster" },
] as const;

const copy = {
  es: {
    intro: "Con Python convierto mis notas de Obsidian en un mapa. En Atlas sigo la ruta hasta cada servicio y veo si su contenedor de Docker está en marcha.",
    sample: "Simulación",
    group: "Túneles entre el VPS y el Mini PC",
    list: "Servicios",
    hint: "Mi VPS llega al Mini PC por dos túneles. Pulsa uno para simular una caída.",
    fail: "Simular caída de",
    restore: "Restablecer",
    local: "Solo en casa",
    online: "Accesible desde fuera",
    WireGuard: "El panel sigue en marcha, pero solo podría abrirlo desde casa.",
    Tailscale: "Esta web y RouteMaster siguen en marcha, pero solo se podrían abrir desde mi casa: no estarías leyendo esto.",
  },
  en: {
    intro: "I use Python to turn my Obsidian notes into a network map. Atlas lets me trace the route to each service and check whether its Docker container is running.",
    sample: "Simulation",
    group: "Tunnels between the VPS and the Mini PC",
    list: "Services",
    hint: "My VPS reaches the Mini PC through two tunnels. Select one to simulate an outage.",
    fail: "Simulate an outage on",
    restore: "Restore",
    local: "Home network only",
    online: "Accessible remotely",
    WireGuard: "The dashboard keeps running, but I could only open it from home.",
    Tailscale: "This site and RouteMaster keep running, but they could only be opened from my home network, so you wouldn't be reading this.",
  },
};

export default function AtlasDemo() {
  const { language } = useLanguage();
  const t = copy[language];
  const [outage, setOutage] = useState<Tunnel | null>(null);
  const affected = useRef<HTMLButtonElement>(null);

  function restore() {
    affected.current?.focus({ preventScroll: true });
    setOutage(null);
  }

  return (
    <section className="atlas-demo" aria-labelledby="atlas-title">
      <div className="atlas-heading">
        <h3 id="atlas-title"><FiShare2 aria-hidden="true" />Atlas</h3>
        <span>{t.sample}</span>
      </div>
      <p>{t.intro}</p>
      <div className="atlas-map infra">
        <div className="atlas-host"><InfraDevice device="gateway" /><span>VPS</span></div>
        <div className="atlas-tunnels" role="group" aria-label={t.group}>
          {tunnels.map(tunnel => {
            const down = outage === tunnel;
            return (
              <button key={tunnel} ref={down ? affected : null} type="button" aria-pressed={down}
                aria-label={`${t.fail} ${tunnel}`} onClick={() => setOutage(down ? null : tunnel)}>
                {down ? <FiSlash aria-hidden="true" /> : <FiLink2 aria-hidden="true" />}
                {tunnel}
              </button>
            );
          })}
        </div>
        <div className="atlas-host"><InfraDevice device="mini" /><span>Mini PC</span></div>
      </div>
      <ul className="atlas-services" aria-label={t.list}>
        {services.map(service => {
          const local = outage === service.tunnel;
          return (
            <li key={service.en} data-local={local}>
              {local ? <FiXCircle aria-hidden="true" /> : <FiCheckCircle aria-hidden="true" />}
              {service[language]}<span className="sr-only">: {local ? t.local : t.online}</span>
            </li>
          );
        })}
      </ul>
      <div className="atlas-impact">
        {outage ? <FiBox aria-hidden="true" /> : <FiMousePointer aria-hidden="true" />}
        <span role="status">{outage ? t[outage] : t.hint}</span>
        {outage && (
          <button type="button" aria-label={t.restore} title={t.restore} onClick={restore}>
            <FiRotateCcw aria-hidden="true" /><span>{t.restore}</span>
          </button>
        )}
      </div>
    </section>
  );
}
