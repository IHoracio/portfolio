# Mario Martín Morilla · Portfolio

[mariomartinmorilla.es](https://mariomartinmorilla.es) · React 19, TypeScript, Vite y Tailwind CSS.

El portfolio está en español e inglés. Incluye el panel del Mini PC, Viajes Vehiculo, RouteMaster, Gesco, Orpheus para ZOWIE y la propia web.

## Desarrollo

Con Node.js 24, desde la raíz del repositorio:

```sh
npm ci
npm run dev
```

`npm run lint` ejecuta ESLint. `npm run build` comprueba los tipos y genera `dist/`. `npm run preview` sirve esa compilación en local.

## Contenido y demostraciones

- `src/data/projects.ts`: fichas bilingües y enlaces públicos opcionales. Los textos generales están en `src/translations/`.
- `src/components/mini/`: adaptación del modelo Canvas 2D del panel. Arrastra o usa las flechas para girar, pulsa Inicio para recuperar la vista inicial y haz clic o pulsa Espacio para cambiar la luz.
- `src/components/vehicle/`: esquema de conexión entre el coche, Android y el Mini PC, con un catálogo desplegable de 39 lecturas OBD-II. No contiene registros del vehículo.
- `src/components/art/`: ilustraciones y visor de capturas. Las tres publicaciones de Gesco se recortaron para omitir menciones y mensajes ajenos; en la captura de Orpheus se ocultaron los datos USB y se ajustó el contraste.
- `src/components/infra/`: tres diagramas navegables con teclado, ratón o toque. Describen los recorridos de la web pública, el panel privado y los viajes.

Las imágenes, las fuentes y los ejemplos se sirven con la web. Las demostraciones funcionan sin consultar los sistemas privados ni el coche.

## Alojamiento

Jenkins obtiene el código y ejecuta Docker Compose. La compilación se genera en Node y se sirve con Nginx en el Mini PC. Caddy recibe las peticiones HTTPS en el VPS y llega al contenedor web por Tailscale. Cloudflare se utiliza para DNS.

## Créditos

- Mapa ilustrativo de RouteMaster: recorrido Cercedilla–Rascafría con [OSRM](https://project-osrm.org/) y [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Sombreado y curvas de nivel derivados de [Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). Produced using Copernicus data and information funded by the European Union – EU-DEM layers.
- Archivo e IBM Plex Mono, distribuidas por Fontsource bajo la SIL Open Font License.
