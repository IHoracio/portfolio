import type { Device } from "./infraCopy";

function Browser({ privateAccess }: { privateAccess: boolean }) {
  return (
    <>
      <rect x="14" y="12" width="172" height="102" rx="6" className="infra-device-face" />
      <path d="M14 31h172M26 23h2m5 0h2m5 0h2" />
      <path d="M78 20h60v6H78zM26 44v56h148V44" className="infra-device-faint" />
      {privateAccess ? (
        <>
          <path d="M100 45l18 7v13c0 11-7 19-18 25-11-6-18-14-18-25V52z" className="infra-device-signal" />
          <rect x="94" y="63" width="12" height="11" rx="2" />
          <path d="M96 63v-4a4 4 0 018 0v4m-4 5v2" />
        </>
      ) : (
        <>
          <path d="M39 54h34m-34 11h65m-65 9h52m-52 15h18" />
          <path d="M117 53h44v39h-44zM118 91l15-16 8 7 11-13 9 10" className="infra-device-faint" />
          <path d="M39 54h34m-34 35h18" className="infra-device-signal" />
          <circle cx="130" cy="64" r="3" className="infra-device-signal" />
        </>
      )}
      <path d="M8 121h184M14 117v8m172-8v8" className="infra-device-faint" />
    </>
  );
}

function Gateway() {
  return (
    <>
      <path d="M31 38l22-18h116v75l-22 18H31z" className="infra-device-face" />
      <path d="M31 38h116l22-18M147 38v75" />
      <path d="M153 47l10-8m-10 15l10-8m-10 15l10-8m-10 15l10-8m-10 15l10-8m-10 15l10-8" className="infra-device-faint" />
      <path d="M41 47h96v16H41zm0 21h96v16H41zm0 21h96v15H41z" />
      <path d="M53 53h27m-27 4h16m-16 17h27m-27 4h16m-16 17h27m-27 4h16m44-44h3m-3 21h3m-3 21h3" className="infra-device-faint" />
      <circle cx="124" cy="55" r="2" className="infra-device-signal" />
      <circle cx="124" cy="76" r="2" className="infra-device-signal" />
      <circle cx="124" cy="97" r="2" className="infra-device-signal" />
      <path d="M25 121h128m-122-4v8m116-8v8M179 22v71m-4-73h8m-8 75h8" className="infra-device-faint" />
    </>
  );
}

function Mini({ dashboard }: { dashboard: boolean }) {
  const logo = "M-97-101h53L5-29l58-72h34L21-6l76 97H43l-53-73-56 73h-33l73-96z";
  const vents = "M22 34l4 7m0-7 4 7m0-7 4 7m0-7 4 7m0-7 4 7m0-7 4 7m0-7 4 7m0-7 4 7m0-7 4 7m0-7 4 7m0-7 4 7";

  return (
    <>
      {/* Graphite chassis, with a bright lid bevel and a darker inset base. */}
      <path d="M11 33v39q0 4 4 7l57 38q5 3 12 1l101-27q4-1 4-6V48z" fill="#303236" stroke="#7c7f84" />
      <path d="M12 34l63 42v41l-60-40q-3-2-3-5z" fill="#414347" stroke="none" />
      <path d="M12 67l61 41q5 3 11 1l104-27v4q0 3-4 4L84 117q-7 2-12-1L15 78q-3-2-3-6z" fill="#202226" stroke="none" />
      <path d="M75 76v39m6-37v38M186 51v34" stroke="#a6a8ab" opacity=".34" />
      <path d="M13 35q-4-3 2-5L117 5q6-2 10 1l60 39q5 4-2 6L84 78q-7 2-12-1z" fill="#16181b" stroke="#c1c1be" strokeWidth="1.7" />
      <path d="M17 33L118 7q4-1 7 1l-16 17-44 17-25 9z" fill="#2f3237" stroke="none" />
      <path d="M17 33l57 41q4 3 10 1l100-27" stroke="#696c72" />
      <path d="M16 31L117 5q6-2 10 1" stroke="#f3f2ef" opacity=".68" />

      {/* Logo and monitor share the same projection as the lid. */}
      <g transform="matrix(.362 -.092 .217 .141 100 41.5)">
        <g transform={dashboard ? "translate(-71 0) scale(.63)" : undefined}>
          <path d={logo} transform="translate(0 8)" fill="#391d18" stroke="#0f1012" strokeWidth="5" />
          <path d={logo} fill="#ff692e" stroke="#7e301c" strokeWidth="3" />
          <path d="M-91-98h45L4-25l60-73h25M-93 87l71-92m45 3 69 89" stroke="#ffd0a5" strokeWidth="4" />
        </g>
        {dashboard && (
          <>
            <rect x="1" y="-116" width="130" height="232" rx="9" fill="#101214" stroke="#777b80" strokeWidth="4" />
            <path d="M17-35h98M17 24h98M17 82h98" stroke="#51555a" strokeWidth="3" />
            <path d="M17 67l18-13 14 8 18-105 15 83 14 9 19-30" className="infra-device-signal" strokeWidth="7" />
          </>
        )}
        {!dashboard && (
          <text y="124" textAnchor="middle" fill="#c1c1be" stroke="none" fontSize="16" fontWeight="800" letterSpacing="2">
            AIOEXPC
          </text>
        )}
      </g>

      <g transform="skewY(34)">
        <path d={vents} stroke="#151619" strokeWidth="3.3" />
        <path d={vents} stroke="#d97853" strokeWidth="1.35" />
        <path d="M21 48h11v7H21zm16 0h11v7H37zm16 0h11v7H53z" fill="#0c0e11" stroke="#a2a3a5" />
        <path d="M23 52h7m9 0h7m9 0h7" stroke="#789db9" strokeWidth="1.6" />
      </g>
      <g transform="translate(110 93) rotate(-23)">
        <ellipse rx="7" ry="6" fill="#1a1b1f" stroke="#a6a8ad" />
        <ellipse rx="3.7" ry="3.15" className="infra-device-signal" strokeWidth="1.6" />
      </g>
      <path d="M8 84l63 42m15 0 105-28M10 80l-4 7m67 36-4 6m16-6 2 6M190 95l2 6" className="infra-device-faint" />
    </>
  );
}

function Car() {
  return (
    <>
      <path d="M10 80l4-13 22-6 28-22c5-4 13-6 21-6h42c10 0 20 4 29 10l22 17 10 3 4 15v14h-19a17 17 0 00-34 0H63a17 17 0 00-34 0H13z" className="infra-device-face" />
      <path d="M43 61l25-18c4-3 10-4 17-4h39c11 0 21 5 29 11l13 11zM90 39l-2 22m39-21l8 21m-43 5l-2 19m48-19l-1 13M74 70h10m44 0h8M16 73l13-3m145-2l14 3" />
      <circle cx="46" cy="93" r="14" className="infra-device-face" />
      <circle cx="156" cy="93" r="14" className="infra-device-face" />
      <circle cx="46" cy="93" r="7" />
      <circle cx="156" cy="93" r="7" />
      <path d="M120 15h20l-3 10h-14zm7 4h1m4 0h1m-3 6v5l-17 19v27H99" className="infra-device-signal" />
      <circle cx="98" cy="76" r="2" className="infra-device-signal" />
      <path d="M12 117h180m-178-5v10m176-10v10" className="infra-device-faint" />
    </>
  );
}

function Phone() {
  return (
    <>
      <path d="M30 46h24m-24 0v58h24m92-58h24v58h-24M30 61h14m-14 14h10m-10 14h14m126-28h-14m14 14h-10m10 14h-14" className="infra-device-faint" />
      <rect x="65" y="8" width="70" height="116" rx="9" className="infra-device-face" />
      <path d="M70 27h60m-60 79h60M93 18h14m-15 97h16" />
      <path d="M78 34h44v60H78zM78 53h44M78 73h44M92 34v60m15-60v60" className="infra-device-faint" />
      <path d="M84 82h15V66h16V45H96" className="infra-device-signal" />
      <circle cx="84" cy="82" r="3" className="infra-device-signal infra-device-face" />
      <circle cx="96" cy="45" r="3" className="infra-device-signal infra-device-face" />
    </>
  );
}

const illustrations = {
  browser: <Browser privateAccess={false} />,
  access: <Browser privateAccess />,
  gateway: <Gateway />,
  mini: <Mini dashboard={false} />,
  monitor: <Mini dashboard />,
  car: <Car />,
  phone: <Phone />,
};

export default function InfraDevice({ device }: { device: Device }) {
  return (
    <svg
      className="infra-device"
      viewBox="0 0 200 132"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {illustrations[device]}
    </svg>
  );
}
