import { useId } from "react";

// Diagram of the standard 16-pin OBD-II connector, independent of the vehicle.
export default function VehicleArt() {
  const id = useId();
  const paint = (part: string) => `url(#${id}-${part})`;
  const outline = "M-215-93H215Q245-93 237-63L205 72Q200 93 178 93H-178Q-200 93-205 72L-237-63Q-245-93-215-93Z";
  return (
    <svg viewBox="0 0 720 420" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-base`} cx=".45" cy=".35" r=".75">
          <stop stopColor="#383a3c" /><stop offset="1" stopColor="#191b1d" />
        </radialGradient>
        <linearGradient id={`${id}-edge`} x1="0" x2=".28" y1="0" y2="1">
          <stop stopColor="#afafac" /><stop offset=".25" stopColor="#75767a" />
          <stop offset=".68" stopColor="#34363a" /><stop offset="1" stopColor="#88898c" />
        </linearGradient>
        <linearGradient id={`${id}-metal`}>
          <stop stopColor="#583717" /><stop offset=".18" stopColor="#ffdc90" />
          <stop offset=".45" stopColor="#f4b24f" /><stop offset=".9" stopColor="#855420" />
          <stop offset="1" stopColor="#ffde9e" />
        </linearGradient>
        <linearGradient id={`${id}-shell`} x1=".2" y1="0" x2=".8" y2="1">
          <stop stopColor="#52545a" /><stop offset=".55" stopColor="#1f2024" /><stop offset="1" stopColor="#0c0d0e" />
        </linearGradient>
        <pattern id={`${id}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M1 0v24M0 1h24" stroke="#fff" opacity=".045" />
        </pattern>
        <filter id={`${id}-shadow`} x="-45%" y="-70%" width="190%" height="260%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>
      <rect width="720" height="420" fill={paint("base")} />
      <rect width="720" height="420" fill={paint("grid")} />
      <g transform="translate(360 202)">
        <path d={outline} fill="#000" transform="translate(0 26) scale(1.05)" filter={paint("shadow")} />
        <path d={outline} stroke="#08090a" strokeWidth="17" fill="#060608" transform="translate(0 12)" />
        <path d={outline} stroke={paint("edge")} strokeWidth="2" fill={paint("shell")} transform="scale(1.04 1.1)" />
        <path d={outline} stroke="#0b0c0f" fill="#08090b" />
        <path d={outline} stroke="#414246" fill={paint("shell")} transform="scale(.915 .84)" />
        <path d="M-199 3H199" stroke="#0c0c10" strokeWidth="10" />
        <path d="M-199 8H199" stroke="#57595d" />
        {Array.from({ length: 16 }, (_, index) => (
          <g key={index} transform={`translate(${(index % 8 - 3.5) * 47} ${index < 8 ? -37 : 37})`}>
            <rect x="-18" y="-25" width="36" height="50" rx="3" stroke="#67686b" fill="#08090b" />
            <path d="M-17 10h34v14h-34z" fill="#151619" />
            <rect x="-5" y="-16" width="10" height="32" fill={paint("metal")} rx="1" />
            <path d="M-4-16h8" stroke="#fff4dd" strokeWidth="2" />
          </g>
        ))}
        <g fill="none" stroke="#ff733c" strokeWidth="2">
          <path d="M-166-65v-65l-22-22h-75M166 64v65l23 24h74" />
          <circle cx="-165" cy="-65" r="4" fill="#ff733c" />
          <circle cx="165" cy="65" r="4" fill="#ff733c" />
        </g>
        <g fill="#e1e2e4" fontFamily="var(--mono)" letterSpacing="2">
          <text x="-278" y="-145" textAnchor="end" fontSize="18">01</text>
          <text x="278" y="160" fontSize="18">16</text>
          <text x="-295" y="162" fontSize="28" fill="#f3f2ef">OBD-II</text>
          <text x="295" y="-143" fontSize="19" textAnchor="end">Bluetooth LE</text>
        </g>
        <path d="M89-160l20 18-10 9v-36l10 9-20 18" fill="none" stroke="#ff733c" strokeWidth="3" />
      </g>
    </svg>
  );
}
