export type ProjectId = "vehicle" | "routemaster" | "panel" | "gesco" | "orpheus" | "portfolio";

interface ProjectCopy {
  category: string;
  summary: string;
  story: string;
  detail?: string;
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
  demoUrl?: string;
  es: ProjectCopy;
  en: ProjectCopy;
}

export const panelProject: Project = {
  id: "panel",
  title: "Mini PC",
  technologies: ["JavaScript", "Canvas 2D", "Python", "Homepage", "Glances", "Docker"],
  es: {
    category: "Sistemas",
    summary: "Mi panel de control para el servidor de casa. Desde la tapa puedo consultar la carga de cada núcleo, la memoria y el tráfico de red.",
    story: "Quería saber de un vistazo si el equipo estaba al límite y qué contenedor tenía la culpa. Sobre Homepage dibujé una réplica del Mini PC: puedo girarla, cambiar las luces y convertir la tapa en un monitor de CPU, memoria y tráfico.",
    detail: "Me faltaba una vista de las actualizaciones de Linux Mint. Escribí un servicio en Python que lee las listas locales de APT y compara el núcleo instalado con el que está en uso para saber si toca reiniciar.",
  },
  en: {
    category: "Systems",
    summary: "My custom dashboard for the home server. The lid of the model shows per-core CPU load, memory and network traffic.",
    story: "I wanted to see at a glance when the machine was struggling and which container was responsible. I built a replica of my Mini PC on top of Homepage. I can rotate the model, change the lights and turn the lid into a CPU, memory and traffic monitor.",
    detail: "I still needed a view of Linux Mint updates, so I wrote a Python service that reads the local APT lists and compares the installed kernel with the running one to tell when a restart is due.",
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
      story: "En mi TFG hice un planificador para organizar un viaje por carretera desde el mapa. Añadí paradas, precios de gasolineras según el combustible elegido y previsión del tiempo, además de opciones para guardar rutas favoritas y compartirlas.",
      detail: "Lo desplegué primero en AWS y después lo trasladé a casa. Ahora Jenkins se encarga del despliegue con Docker y un VPS recibe el tráfico público.",
    },
    en: {
      category: "Web · Final Project",
      summary: "Plan driving routes with stops, fuel prices and weather forecasts.",
      story: "For my degree project, I built a map-based road trip planner. I added stops, station prices for the fuel you choose, and weather forecasts, along with options to save favourite routes and share them.",
      detail: "I first deployed it on AWS, then moved it to my home server. Jenkins now handles deployment with Docker, and a VPS receives public traffic.",
    },
  },
  {
    id: "gesco",
    title: "Bot de Discord - GESCO",
    technologies: ["Node.js", "TypeScript", "discord.js", "SQLite", "Docker"],
    es: {
      category: "Bot de Discord",
      summary: "Avisa en Discord de Twitch Drops, juegos gratis, Pick’em y reinicios de límites de IA.",
      story: "Gesco reúne Twitch Drops, promociones de Epic, Pick’em y reinicios de límites de IA. Cada persona elige las menciones con /avisos y filtra por juego con /drops.",
      detail: "Si empieza otra fase de un torneo, el bot actualiza el mensaje original. Interpreta plazos en inglés y español, indica las fechas aproximadas y solo recuerda el cierre si conoce el día.",
    },
    en: {
      category: "Discord Bot",
      summary: "Posts Discord alerts for Twitch Drops, free games, Pick’em and AI usage limit resets.",
      story: "I run Gesco on my Mini PC to track Twitch Drops, Epic giveaways, Pick’em deadlines and one-off AI usage limit resets. Each Discord member can opt into mentions with /avisos and filter games with /drops.",
      detail: "When a tournament moves to a new stage, the bot updates the original message. It reads deadlines in English and Spanish, marks estimates and only sends a reminder if the closing date is known.",
    },
  },
  {
    id: "orpheus",
    title: "Orpheus · ZOWIE",
    technologies: ["Rust", "Windows API", "USB HID"],
    es: {
      category: "Windows",
      summary: "Detecta juegos y recuerda cambiar a mano los Hz del ZOWIE EC2-CW.",
      story: "Adapté un fork de Orpheus para mi ZOWIE EC2-CW. Cuando el programa detecta un juego en primer plano, me avisa para pasar de 125 a 1000 Hz con el botón del ratón, y me recuerda volver a 125 Hz al cerrar el último juego.",
      detail: "Mantengo el seguimiento aunque cambie de ventana con Alt+Tab. Como no pude verificar un cambio por software en este modelo, el panel distingue los Hz que sugiere de los que confirmo mirando el LED del ratón.",
    },
    en: {
      category: "Windows",
      summary: "Detects games and reminds you to switch the ZOWIE EC2-CW’s rate manually.",
      story: "I adapted an Orpheus fork for my ZOWIE EC2-CW. When it detects a game in the foreground, it reminds me to use the mouse button to switch from 125 to 1000 Hz, then switch back when the last game closes.",
      detail: "I keep tracking the game even if I Alt+Tab away. Since I couldn’t verify a way to change the rate in software on this model, the panel shows the suggested rate separately from the one I confirm by checking the mouse’s LED.",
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
      story: "El modelo interactivo del Mini PC nació en mi panel privado. Para traerlo aquí separé el dibujo de los datos del servidor: un lienzo pinta el aluminio y el cristal, y otro se ocupa de la luz.",
      detail: "Al arrastrar, el navegador proyecta cada cara según el ángulo de giro. Cuando sueltas el modelo deja de dibujar. El resultado funciona sin motor 3D y sin consultar el servidor.",
    },
    en: {
      category: "Personal Site",
      summary: "This site, from the Canvas model to deployment on my home server.",
      story: "The interactive Mini PC started out on my private dashboard. I separated the drawing from the server data: one canvas paints the aluminium and glass, while another handles the lighting.",
      detail: "As you drag, the browser projects each face according to its angle. When you let go, it stops drawing. That way the model runs without a 3D engine or calls to my server.",
    },
  },
];
