import sierra from "../../assets/images/sierra.webp";
import useTranslations from "../hooks/useTranslations";

export default function RoutePreview() {
  const t = useTranslations();
  return (
    <figure className="route-map">
      <img src={sierra} width="1440" height="840" alt={t.routeAlt} />
      <svg viewBox="0 0 720 420" fill="currentColor" aria-hidden="true">
        <g textAnchor="middle" fontSize="21" fontWeight="600" className="map-labels">
          <text x="118" y="265">Cercedilla</text>
          <text x="494" y="102">Rascafría</text>
        </g>
        <g fill="#e1e2df" textAnchor="middle" fontWeight="500" fontSize="16" className="map-labels">
          <text x="340" y="138">Puerto de Cotos</text>
          <text x="363" y="328">Pto. de Navacerrada</text>
        </g>
        <g fill="none" stroke="#f3f2ef" strokeWidth="1.5" opacity=".8">
          <path d="M365 211v-40l-18-18M259 251v41l18 18" />
          <circle cx="118" cy="301" r="24" opacity=".6" />
        </g>
        <g stroke="#f3f2ef" strokeWidth="4" fill="#202224">
          <circle cx="118" cy="301" r="12" strokeWidth="6" />
          <circle cx="365" cy="211" r="6" />
          <circle cx="259" cy="251" r="6" />
        </g>
        <g transform="translate(602 118)" className="map-pin">
          <path d="M0 0Q-32-37-32-55a32 32 0 1 1 64 0Q32-37 0 0" fill="#ff692e" />
          <circle cy="-54" r="12" fill="#262728" />
        </g>
        <g transform="translate(446 235) rotate(118)" className="map-pin">
          <path d="M0-38 25 25 0 14-25 25Z" fill="#f3f2ef" stroke="#f3f2ef" strokeWidth="5" strokeLinejoin="round" />
          <path d="M0-38 25 25 0 14Z" fill="#c6c6c4" />
        </g>
        <g transform="translate(57 52) rotate(30)" fontSize="14" fontWeight="600">
          <text y="-15" textAnchor="middle">N</text>
          <path d="M0-7 9 18 0 13-9 18Z" />
        </g>
      </svg>
      <figcaption>© OpenStreetMap · OSRM · EU-DEM</figcaption>
    </figure>
  );
}
