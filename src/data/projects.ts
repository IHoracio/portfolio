export type ProjectId = "vehicle" | "routemaster" | "panel" | "gesco" | "orpheus" | "portfolio";

interface ProjectCopy {
  category: string;
  summary: string;
  story: string;
  detail?: string;
  highlights?: { title: string; description: string }[];
  queries?: {
    title: string;
    questions: [kind: "driving" | "maintenance" | "fuel" | "trend" | "comparison" | "savings", question: string][];
  };
}

export interface Project {
  id: ProjectId;
  title: string;
  technologies: string[];
  githubUrl?: string;
  upstreamUrl?: string;
  demoUrl?: string;
  es: ProjectCopy;
  en: ProjectCopy;
}

export const panelProject: Project = {
  id: "panel",
  title: "Mini PC",
  technologies: ["JavaScript", "Canvas 2D", "Python", "Homepage", "Glances", "Docker", "Obsidian"],
  es: {
    category: "Sistemas",
    summary: "Monitorizo mi servidor de casa y uso Atlas para ver qué servicios dependen de cada túnel.",
    story: "Dibujé una réplica interactiva del Mini PC y convertí su tapa en un monitor de recursos.",
    highlights: [
      { title: "Estado del servidor", description: "Consulta la carga de cada núcleo, la memoria, el tráfico de red y el uso de los contenedores." },
      { title: "Actualizaciones de Linux", description: "Un servicio en Python revisa las actualizaciones de Mint y avisa si hace falta reiniciar." },
    ],
  },
  en: {
    category: "Systems",
    summary: "I monitor my home server and use Atlas to see which services rely on each tunnel.",
    story: "I drew an interactive replica of my Mini PC and turned its lid into a resource monitor.",
    highlights: [
      { title: "Server status", description: "Check per-core CPU load, memory, network traffic and container usage." },
      { title: "Linux updates", description: "A Python service checks Mint updates and tells me when a restart is needed." },
    ],
  },
};

export const projectsData: Project[] = [
  panelProject,
  {
    id: "vehicle",
    title: "Viajes Vehiculo",
    technologies: ["Kotlin", "Jetpack Compose", "OBD-II", "Bluetooth LE", "mTLS", "MCP"],
    es: {
      category: "Android",
      summary: "Registro viajes y repostajes en Android y uso IA para consultar mi histórico a través de un MCP local.",
      story: "Registro los datos del motor, estimo el coste de cada viaje y contrasto el consumo con los repostajes reales.",
      queries: {
        title: "Qué puedo preguntar a la IA con el MCP local",
        questions: [
          ["driving", "¿Qué hábito al volante me cuesta más dinero y cómo puedo corregirlo?"],
          ["maintenance", "¿Hay algún cambio en la temperatura del motor que convenga revisar?"],
          ["fuel", "¿Cómo puedo gastar menos sin alargar mis viajes diarios?"],
          ["driving", "¿Suelo revolucionar demasiado el motor cuando aún está frío?"],
          ["maintenance", "¿Se repite algún código de avería pendiente? ¿En qué condiciones aparece?"],
          ["fuel", "En viajes parecidos, ¿cuánto combustible ahorro si bajo de 120 a 110 km/h?"],
          ["driving", "¿Cuánto tiempo paso al ralentí y cuánto combustible gasto mientras espero?"],
          ["maintenance", "A la misma velocidad y carga, ¿el motor consume más que hace seis meses?"],
          ["comparison", "¿Qué hice distinto en mis cinco viajes más eficientes?"],
          ["trend", "¿Cuánto sube el consumo en trayectos cortos cuando hace frío?"],
          ["savings", "¿Cuánto me cuesta recorrer 100 km según mis últimos repostajes?"],
          ["comparison", "¿Entre qué repostajes se desvió más el consumo estimado del real?"],
        ],
      },
    },
    en: {
      category: "Android",
      summary: "I log trips and fill-ups on Android and use AI to explore my driving history through a local MCP server.",
      story: "I log engine data on each drive, estimate the cost of the trip and compare fuel consumption estimates with actual fill-ups.",
      queries: {
        title: "What I can ask AI through my local MCP server",
        questions: [
          ["driving", "Which driving habit costs me the most, and how can I break it?"],
          ["maintenance", "Has my engine temperature changed in a way worth checking out?"],
          ["fuel", "How can I save fuel without making my daily trips longer?"],
          ["driving", "Do I tend to rev the engine too high while it’s still cold?"],
          ["maintenance", "Do any pending fault codes keep coming back? Under what conditions?"],
          ["fuel", "On similar trips, how much fuel do I save by slowing from 120 to 110 km/h?"],
          ["driving", "How long do I spend idling and how much fuel do I use while I wait?"],
          ["maintenance", "At the same speed and load, am I using more fuel than six months ago?"],
          ["comparison", "What did I do differently on my five most efficient trips?"],
          ["trend", "How much more fuel do I use on short trips in cold weather?"],
          ["savings", "How much does it cost me to drive 100 km based on my latest fill-ups?"],
          ["comparison", "Between which fill-ups was the gap between estimated and actual fuel use largest?"],
        ],
      },
    },
  },
  {
    id: "routemaster",
    title: "RouteMaster",
    technologies: ["Angular", "Google Maps", "Java", "Spring Boot", "MySQL", "Docker"],
    githubUrl: "https://github.com/IHoracio/TFG-RouteMaster",
    demoUrl: "https://routemaster.mariomartinmorilla.es",
    es: {
      category: "Web · TFG",
      summary: "Planifica rutas con paradas, precios de combustible y previsión del tiempo.",
      story: "Planificador web de viajes por carretera que desarrollé como mi TFG.",
      highlights: [
        { title: "Planifica la ruta", description: "Añade paradas y consulta precios de combustible y previsión del tiempo durante el viaje." },
        { title: "Guarda y comparte", description: "Conserva tus rutas favoritas y compártelas para organizar el viaje con otras personas." },
      ],
      detail: "Primero lo desplegué en AWS; ahora funciona en casa con Docker y Jenkins, detrás de un VPS.",
    },
    en: {
      category: "Web · Final Project",
      summary: "Plan driving routes with stops, fuel prices and weather forecasts.",
      story: "A web-based road trip planner I built as my final degree project.",
      highlights: [
        { title: "Plan your route", description: "Add stops and check fuel prices and weather forecasts along the way." },
        { title: "Save and share", description: "Keep favourite routes and share them to plan a trip with others." },
      ],
      detail: "It started on AWS and now runs at home with Docker and Jenkins, behind a VPS.",
    },
  },
  {
    id: "gesco",
    title: "Bot de Discord - GESCO",
    technologies: ["Node.js", "TypeScript", "discord.js", "SQLite", "Docker"],
    es: {
      category: "Bot de Discord",
      summary: "Avisa en Discord de Twitch Drops, juegos gratis, Pick’em y reinicios de límites de IA.",
      story: "Gesco reúne en Discord avisos de juegos, torneos y servicios de IA.",
      highlights: [
        { title: "Avisos a medida", description: "Twitch Drops, juegos gratis de Epic, Pick’em y reinicios de límites de IA. Cada persona configura menciones y juegos." },
        { title: "Torneos y plazos", description: "Actualiza el mensaje al cambiar de fase y entiende fechas en español e inglés. Solo avisa del cierre cuando conoce el día." },
      ],
    },
    en: {
      category: "Discord Bot",
      summary: "Posts Discord alerts for Twitch Drops, free games, Pick’em and AI usage limit resets.",
      story: "Gesco brings alerts for games, tournaments and AI services together in Discord.",
      highlights: [
        { title: "Personalised alerts", description: "Twitch Drops, Epic giveaways, Pick’em and AI usage limit resets. Members choose mentions and filter games." },
        { title: "Tournaments and deadlines", description: "Updates its message when a tournament stage changes and reads dates in English or Spanish. Closing reminders go out only when the date is known." },
      ],
    },
  },
  {
    id: "orpheus",
    title: "Orpheus - ZOWIE",
    technologies: ["Rust", "Windows API", "USB HID"],
    githubUrl: "https://github.com/IHoracio/orpheus-zowie-ec2cw",
    upstreamUrl: "https://github.com/lindestad/orpheus",
    es: {
      category: "Windows",
      summary: "Proyecto personal para recordar cambiar los Hz de mi ratón ZOWIE EC2-CW según esté jugando o no.",
      story: "Un fork de Orpheus para mi ZOWIE EC2-CW. Como el ratón no tiene software de configuración, el programa me recuerda cambiar los Hz manualmente.",
      highlights: [
        { title: "125 Hz", description: "Cuando no juego" },
        { title: "1000 Hz", description: "Al abrir un juego" },
      ],
      detail: "El cambio se hace con el botón del ratón. La app detecta los juegos, incluso si cambio de ventana con Alt+Tab, y me recuerda volver a 125 Hz al cerrar el último.",
    },
    en: {
      category: "Windows",
      summary: "A personal project that reminds me to change my ZOWIE EC2-CW’s polling rate depending on whether I’m gaming.",
      story: "A fork of Orpheus for my ZOWIE EC2-CW. Since the mouse has no configuration software, the app reminds me to change the polling rate manually.",
      highlights: [
        { title: "125 Hz", description: "When I’m not gaming" },
        { title: "1000 Hz", description: "When I open a game" },
      ],
      detail: "I switch rates with the mouse button. The app detects games even if I Alt+Tab away, and reminds me to return to 125 Hz when I close the last one.",
    },
  },
  {
    id: "portfolio",
    title: "Portfolio",
    technologies: ["React", "Vite", "TypeScript", "Canvas 2D", "Nginx", "Docker"],
    githubUrl: "https://github.com/IHoracio/portfolio",
    es: {
      category: "Web personal",
      summary: "Esta web, desde el modelo en Canvas hasta el despliegue en casa.",
      story: "Mi web personal, con un modelo interactivo dibujado en Canvas y desplegada en casa.",
      highlights: [
        { title: "Modelo interactivo", description: "Gira el Mini PC arrastrándolo. Está dibujado en Canvas, sin motor 3D." },
        { title: "Despliegue propio", description: "React y Vite empaquetados con Docker y servidos con Nginx desde casa." },
      ],
    },
    en: {
      category: "Personal Site",
      summary: "This site, from the Canvas model to deployment on my home server.",
      story: "My personal site, featuring an interactive Canvas model and hosted at home.",
      highlights: [
        { title: "Interactive model", description: "Rotate the Mini PC by dragging. It’s drawn in Canvas, without a 3D engine." },
        { title: "Self-hosted", description: "React and Vite, packaged with Docker and served with Nginx from home." },
      ],
    },
  },
];
