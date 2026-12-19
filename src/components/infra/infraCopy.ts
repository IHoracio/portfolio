export const routeIds = ["site", "dashboard", "vehicle"] as const;
export type InfraRoute = typeof routeIds[number];

export type Device = "browser" | "access" | "gateway" | "mini" | "monitor" | "car" | "phone";

type Step = {
  device: Device;
  title: string;
  description: string;
  link?: string;
};

type Route = {
  tab: string;
  scope: string;
  steps: [Step, Step, Step];
};

type InfraCopy = {
  intro: string;
  selector: string;
  trace: string;
  connection: string;
  routes: [Route, Route, Route];
};

export const infraCopy: Record<"es" | "en", InfraCopy> = {
  es: {
    intro: "Esta web, el panel privado y el archivo de viajes comparten el mismo servidor en casa. Cada uno tiene un camino de entrada distinto.",
    selector: "Elegir recorrido",
    trace: "Recorrido",
    connection: "Conexión:",
    routes: [
      {
        tab: "Esta web",
        scope: "Público",
        steps: [
          {
            device: "browser",
            title: "Tu navegador",
            description: "Al abrir esta web, tu navegador resuelve el dominio. Uso Cloudflare solo para DNS.",
            link: "HTTPS",
          },
          {
            device: "gateway",
            title: "VPS en Alemania",
            description: "Caddy recibe la petición en mi VPS de Netcup con un certificado de Let’s Encrypt.",
            link: "Tailscale",
          },
          {
            device: "mini",
            title: "Mini PC en casa",
            description: "Nginx sirve este portfolio (React, Vite y TypeScript) en Docker sobre Linux Mint.",
          },
        ],
      },
      {
        tab: "Panel privado",
        scope: "Acceso con 2FA",
        steps: [
          {
            device: "access",
            title: "Mi navegador",
            description: "Abro mi panel de operaciones cuando quiero revisar el estado del Mini PC.",
            link: "HTTPS",
          },
          {
            device: "gateway",
            title: "VPS en Alemania",
            description: "Caddy recibe mi conexión y Authelia me pide un segundo factor.",
            link: "WireGuard",
          },
          {
            device: "monitor",
            title: "Mini PC en casa",
            description: "HAProxy dirige las peticiones a mi panel y a las herramientas del Mini PC.",
          },
        ],
      },
      {
        tab: "Viajes",
        scope: "Sin pasar por el VPS",
        steps: [
          {
            device: "car",
            title: "Vehículo",
            description: "Leo datos del viaje con un adaptador Vgate en el conector OBD-II.",
            link: "Bluetooth LE",
          },
          {
            device: "phone",
            title: "Mi Android",
            description: "Mi app en Kotlin guarda los viajes sin red y los entrega cuando vuelvo a casa.",
            link: "TLS mutuo",
          },
          {
            device: "mini",
            title: "Archivo en el Mini PC",
            description: "Mi servicio Kotlin/JVM valida los viajes y recalcula el histórico. Lo consulto por categorías con un MCP local de solo lectura.",
          },
        ],
      },
    ],
  },
  en: {
    intro: "This site, my private dashboard and the trip archive share one home server. Each takes a different route to get there.",
    selector: "Choose a route",
    trace: "Route",
    connection: "Connection:",
    routes: [
      {
        tab: "This site",
        scope: "Public",
        steps: [
          {
            device: "browser",
            title: "Your browser",
            description: "When you open this site, your browser resolves the domain. I use Cloudflare only for DNS.",
            link: "HTTPS",
          },
          {
            device: "gateway",
            title: "VPS in Germany",
            description: "Caddy receives the request on my Netcup VPS with a Let’s Encrypt certificate.",
            link: "Tailscale",
          },
          {
            device: "mini",
            title: "Mini PC at home",
            description: "Nginx serves this portfolio (React, Vite and TypeScript) in Docker on Linux Mint.",
          },
        ],
      },
      {
        tab: "Private dashboard",
        scope: "2FA required",
        steps: [
          {
            device: "access",
            title: "My browser",
            description: "I open my operations dashboard when I want to check on the Mini PC.",
            link: "HTTPS",
          },
          {
            device: "gateway",
            title: "VPS in Germany",
            description: "Caddy receives my connection and Authelia asks me for a second factor.",
            link: "WireGuard",
          },
          {
            device: "monitor",
            title: "Mini PC at home",
            description: "HAProxy routes requests to my dashboard and the tools on the Mini PC.",
          },
        ],
      },
      {
        tab: "Trips",
        scope: "Direct to home, no VPS",
        steps: [
          {
            device: "car",
            title: "Vehicle",
            description: "I read trip data with a Vgate adapter plugged into the OBD-II connector.",
            link: "Bluetooth LE",
          },
          {
            device: "phone",
            title: "My Android phone",
            description: "My Kotlin app saves trips offline and sends them over when I get home.",
            link: "Mutual TLS",
          },
          {
            device: "mini",
            title: "Mini PC trip archive",
            description: "My Kotlin/JVM service validates the trips and recalculates the history. I query it by category through a local, read-only MCP.",
          },
        ],
      },
    ],
  },
};
