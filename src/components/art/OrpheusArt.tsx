import { useId } from 'react'

export default function OrpheusArt() {
  const id = useId()
  const ref = (name: string) => `url(#${id}-${name})`
  const shell = 'M -12 -162 C -36 -160 -61 -155 -74 -143 C -88 -131 -84 -105 -81 -86 C -77 -64 -71 -44 -70 -23 C -69 12 -82 48 -84 78 C -88 114 -76 138 -50 151 C -31 161 -13 166 7 164 C 37 162 62 146 76 123 C 91 98 89 66 83 32 C 78 2 76 -16 78 -43 C 79 -70 88 -95 85 -119 C 83 -142 64 -153 38 -158 C 22 -162 6 -163 -12 -162 Z'

  return (
    <svg viewBox="0 0 720 420" width="100%" height="100%" role="presentation" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-graphite`} cx=".32" cy=".35" r=".8">
          <stop stopColor="#383a3d" />
          <stop offset=".52" stopColor="#292a2d" />
          <stop offset="1" stopColor="#191a1c" />
        </radialGradient>
        <filter id={`${id}-grain`} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".67" numOctaves="3" seed="12" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <filter id={`${id}-ambient-shadow`} x="-45%" y="-25%" width="200%" height="160%">
          <feGaussianBlur stdDeviation="17" />
        </filter>
        <filter id={`${id}-contact-shadow`} x="-20%" y="-15%" width="145%" height="135%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <linearGradient id={`${id}-base`} x1="0" x2="1" y1=".4" y2=".6">
          <stop stopColor="#222427" />
          <stop offset=".27" stopColor="#0d0e10" />
          <stop offset=".83" stopColor="#080809" />
          <stop offset="1" stopColor="#161719" />
        </linearGradient>
        <linearGradient id={`${id}-plastic`} x1="0" x2="1" y1=".3" y2=".58">
          <stop stopColor="#35373a" />
          <stop offset=".17" stopColor="#2b2d30" />
          <stop offset=".42" stopColor="#27282a" />
          <stop offset=".68" stopColor="#18191b" />
          <stop offset=".9" stopColor="#0b0c0d" />
          <stop offset="1" stopColor="#222326" />
        </linearGradient>
        <radialGradient id={`${id}-crown`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(-28 -23) rotate(6) scale(75 155)">
          <stop stopColor="#8c8d8f" stopOpacity=".33" />
          <stop offset=".46" stopColor="#717376" stopOpacity=".16" />
          <stop offset="1" stopColor="#5c5e62" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-palm-falloff`} x1=".45" x2=".62" y1="0" y2="1">
          <stop offset=".38" stopColor="#09090a" stopOpacity="0" />
          <stop offset=".86" stopColor="#101113" stopOpacity=".12" />
          <stop offset="1" stopColor="#0b0c0e" stopOpacity=".8" />
        </linearGradient>
        <linearGradient id={`${id}-thumb-wall`} x1="0" x2="1" y1=".29" y2=".49">
          <stop stopColor="#414346" />
          <stop offset=".4" stopColor="#2a2c2f" />
          <stop offset=".8" stopColor="#141518" />
          <stop offset="1" stopColor="#1f2022" />
        </linearGradient>
        <linearGradient id={`${id}-outer-wall`} x1="0" x2="1" y1=".2" y2=".53">
          <stop stopColor="#111214" />
          <stop offset=".65" stopColor="#08090a" />
          <stop offset="1" stopColor="#2b2c2e" />
        </linearGradient>
        <linearGradient id={`${id}-front-light`} x1=".15" x2=".48" y1="0" y2="1">
          <stop stopColor="#a5a6a8" stopOpacity=".7" />
          <stop offset=".2" stopColor="#76787c" stopOpacity=".23" />
          <stop offset=".65" stopColor="#76787c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-wheel-bridge`} x1="0" x2=".9" y1="0" y2="1">
          <stop stopColor="#505154" />
          <stop offset=".25" stopColor="#262729" />
          <stop offset=".72" stopColor="#333537" />
          <stop offset="1" stopColor="#1b1c1e" />
        </linearGradient>
        <linearGradient id={`${id}-rubber`} x1="0" x2="1" y1="0" y2=".38">
          <stop stopColor="#17181a" />
          <stop offset=".27" stopColor="#4a4b4d" />
          <stop offset=".59" stopColor="#303133" />
          <stop offset="1" stopColor="#121315" />
        </linearGradient>
        <linearGradient id={`${id}-thumb-buttons`} x1=".2" x2=".62" y1="0" y2="1">
          <stop stopColor="#535559" />
          <stop offset=".4" stopColor="#303135" />
          <stop offset="1" stopColor="#17181b" />
        </linearGradient>
        <clipPath id={`${id}-shell-clip`}>
          <path d={shell} />
        </clipPath>
      </defs>

      <path d="M0 0h720v420H0z" fill={ref('graphite')} />
      <path d="M0 0h720v420H0z" filter={ref('grain')} opacity=".1" style={{ mixBlendMode: 'soft-light' }} />

      <g fill="none" stroke="#dedbd6" strokeOpacity=".2">
        <path d="M34 61V33h28m596 0h28v28M34 359v28h28m596 0h28v-28" />
        <path d="M445 105H663M445 216H663M445 315H663" />
        <path d="M445 178H663m-218 100H663" strokeDasharray="1 4" />
      </g>

      <g transform="translate(243 204) rotate(25)">
        <path d={shell} transform="translate(23 16)" fill="#080809" opacity=".8" filter={ref('ambient-shadow')} />
        <path d={shell} transform="translate(9 9)" fill="#080809" opacity=".85" filter={ref('contact-shadow')} />
        <path d={shell} transform="translate(1 5)" fill={ref('base')} stroke="#0c0d0f" strokeWidth="1.5" />
        <path d={shell} fill={ref('plastic')} />
        <g clipPath={ref('shell-clip')}>
          <path d={shell} fill={ref('crown')} />
          <path d={shell} fill={ref('palm-falloff')} />
          <path
            d="M -86 -140 Q -75 -140 -72 -117 C -69 -88 -63 -55 -58 -29 C -51 16 -59 76 -66 105 C -68 120 -71 131 -75 137 L -107 132 Z"
            fill={ref('thumb-wall')}
          />
          <path
            d="M 75 -140 C 80 -116 73 -83 68 -54 C 61 -15 60 17 64 48 C 67 83 74 105 80 119 L 106 130 L 107 -142 Z"
            fill={ref('outer-wall')}
          />
          <path
            d="M -74 -138 C -84 -120 -82 -106 -77 -72 C -74 -52 -67 -28 -67 -7 C -66 23 -73 49 -77 76"
            fill="none"
            stroke="#929398"
            strokeOpacity=".15"
            strokeWidth="4"
          />
          <path d={shell} fill={ref('front-light')} />
          <path d="M-89-165H91V166H-89z" filter={ref('grain')} opacity=".09" style={{ mixBlendMode: 'soft-light' }} />
        </g>
        <path
          d="M -74 -139 C -71 -111 -64 -66 -59 -33 C -51 15 -56 80 -72 129 M 78 -137 C 79 -111 72 -80 67 -49 C 59 -5 60 32 65 66 C 69 88 74 106 77 117"
          fill="none"
          stroke="#090a0b"
          strokeWidth="1.35"
        />
        <path
          d="M -80 -130 C -74 -150 -47 -157 -21 -160 M 18 -160 C 43 -159 64 -154 77 -140 M -67 137 C -50 156 -21 164 5 163"
          fill="none"
          stroke="#bdbfc3"
          strokeOpacity=".25"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path d="M -56 146 C -31 165 12 171 43 154 C 58 147 69 136 78 122" fill="none" stroke="#8f9296" strokeOpacity=".12" />

        {/* The EC2-CW has a recessed wheel bridge and a narrow status-light slit. */}
        <path
          d="M -19 -162 L -18 -80 C -18 -67 -11 -60 -1 -59 C 10 -58 18 -67 18 -79 L 19 -161"
          fill="none"
          stroke="#0b0c0d"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M -16 -161 L -15 -80 C -15 -70 -10 -63 -1 -62 C 8 -61 15 -68 15 -79 L 16 -161 C 5 -162 -4 -162 -16 -161 Z"
          fill={ref('wheel-bridge')}
        />
        <path d="M -14 -160 Q 1 -162 15 -160 M -14 -80 C -14 -70 -9 -64 -2 -64" fill="none" stroke="#828489" strokeOpacity=".37" strokeWidth="1.5" />
        <path d="M -1 -59 L -1 8" stroke="#101113" strokeWidth="2" strokeLinecap="round" />
        <path d="M .2 -55 L .2 7" stroke="#787a7e" strokeOpacity=".3" strokeWidth=".7" />
        <path d="M -1 -16v5m0 7v3" stroke="#4c4e51" strokeWidth="1.25" />

        <path d="M -13 -134 C -13 -147 13 -147 13 -134 L 13 -102 C 13 -88 -13 -88 -13 -102 Z" fill="#08090a" stroke="#131416" strokeWidth="1.3" />
        <path d="M -10.5 -134 C -10.5 -144 10 -144 10 -135 L 10 -103 C 10 -93 -10.5 -93 -10.5 -103 Z" fill={ref('rubber')} />
        {[-136, -131, -126, -121, -116, -111, -106, -101].map((y) => (
          <g key={y} transform={`translate(0 ${y})`} fill="none" strokeLinecap="round">
            <path d="M-8 0Q0-2 8 0" stroke="#0c0d0f" strokeWidth="1.65" />
            <path d="M-8 1.4Q-2-.1 6 1.1" stroke="#8e8f91" strokeOpacity=".37" strokeWidth=".8" />
          </g>
        ))}
        <path d="M -8 -135 Q -6 -139 -2 -139 M -9 -131v24" fill="none" stroke="#9c9ea0" strokeOpacity=".3" strokeWidth="1" />

        <path
          d="M -75 -66 C -71 -67 -69 -60 -68 -53 L -65 -33 C -64 -29 -65 -26 -67 -24 C -64 -23 -64 -20 -64 -16 L -64 15 C -64 20 -68 24 -71 19 L -72 -16 C -72 -20 -71 -23 -70 -25 C -73 -27 -74 -31 -74 -35 L -78 -58 C -79 -61 -78 -65 -75 -66 Z"
          fill="#0c0d0e"
        />
        <path
          d="M -75 -63 Q -72 -64 -71 -56 L -67 -33 Q -67 -29 -69 -28 Q -72 -29 -72 -35 L -76 -58 Q -77 -62 -75 -63 Z M -69 -21 Q -66 -22 -66 -16 L -66 15 Q -67 20 -69 17 L -70 -16 Q -71 -20 -69 -21 Z"
          fill={ref('thumb-buttons')}
        />
        <path d="M -76 -60l4 24m2 19 1 31" fill="none" stroke="#808287" strokeOpacity=".45" strokeWidth=".75" />

        <path
          d="M -11 115 H 6 C 14 115 15 122 8 124 C 4 125 0 125 -3 125 M 5 119 H -1 C -7 119 -11 121 -11 125 C -11 129 -7 131 0 131 H 12"
          fill="none"
          stroke="#b22629"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </g>

      <g fontFamily="ui-monospace, SFMono-Regular, Consolas, monospace">
        <text x="54" y="58" fill="#b0adab" fontSize="13" letterSpacing="2">ZOWIE</text>
        <text x="54" y="369" fill="#e1dfdc" fontSize="19" letterSpacing="1.25">EC2-CW</text>
        <text x="445" y="88" fill="#cac7c4" fontSize="15" letterSpacing="1.5">USB / POLLING RATE</text>

        <g fill="#f3efeb" fontSize="27" letterSpacing="-.7">
          <text x="445" y="143">125 Hz</text>
          <text x="445" y="244">1000 Hz</text>
        </g>
        <g fill="#bbb7b4" fontSize="17" textAnchor="end">
          <text x="663" y="142">8 ms</text>
          <text x="663" y="243">1 ms</text>
        </g>
        <g stroke="#ff692e" strokeWidth="2.5">
          {[{ y: 168, intervals: 2 }, { y: 268, intervals: 16 }].map(({ y, intervals }) => (
            <path
              key={y}
              d={Array.from({ length: intervals + 1 }, (_, index) => `M${447 + (216 / intervals) * index} ${y}v20`).join(' ')}
            />
          ))}
        </g>
      </g>
    </svg>
  )
}
