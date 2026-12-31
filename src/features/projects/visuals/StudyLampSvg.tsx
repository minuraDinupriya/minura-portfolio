import type { CSSProperties } from 'react'

export function StudyLampSvg({ brightness }: { readonly brightness: number }) {
  return (
    <svg
      className="study-lamp"
      viewBox="0 0 600 520"
      aria-hidden="true"
      style={{ '--light': brightness / 100 } as CSSProperties}
    >
      <defs>
        <linearGradient id="lumos-enamel">
          <stop stopColor="#b69c72" />
          <stop offset=".08" stopColor="#fff2cd" />
          <stop offset=".24" stopColor="#fffbe9" />
          <stop offset=".52" stopColor="#dcd6bf" />
          <stop offset=".84" stopColor="#878779" />
          <stop offset=".96" stopColor="#65665e" />
          <stop offset="1" stopColor="#bdbaa6" />
        </linearGradient>
        <linearGradient id="lumos-brass">
          <stop stopColor="#865122" />
          <stop offset=".23" stopColor="#ffdf92" />
          <stop offset=".55" stopColor="#ce9045" />
          <stop offset=".88" stopColor="#704724" />
          <stop offset="1" stopColor="#e7b764" />
        </linearGradient>
        <linearGradient id="lumos-top" x2=".8" y2="1">
          <stop stopColor="#fff5d7" />
          <stop offset="1" stopColor="#89887c" />
        </linearGradient>
        <linearGradient id="lumos-beam" x1=".55" y1="0" x2=".4" y2="1">
          <stop stopColor="#fff9cc" stopOpacity=".93" />
          <stop offset=".36" stopColor="#ffd477" stopOpacity=".38" />
          <stop offset="1" stopColor="#ffd477" stopOpacity=".04" />
        </linearGradient>
        <radialGradient id="lumos-halo">
          <stop stopColor="#fff4bf" />
          <stop offset=".4" stopColor="#ffc45e" stopOpacity=".45" />
          <stop offset="1" stopColor="#ffbb50" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lumos-shadow">
          <stop stopOpacity=".95" />
          <stop offset="1" stopOpacity="0" />
        </radialGradient>
        <filter id="lumos-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
        <g id="lumos-pivot">
          <circle r="23" fill="#171814" stroke="#666153" strokeWidth="2" />
          <circle r="18" fill="url(#lumos-brass)" />
          <circle r="14" fill="#35342e" stroke="#191812" />
          <circle r="7" fill="url(#lumos-top)" />
          <path d="M-3 2L3 -2" stroke="#44423a" strokeWidth="2" />
        </g>
      </defs>

      <g className="lamp-light">
        <path
          d="M183 142L373 189L411 441Q213 499 5 443Z"
          fill="url(#lumos-beam)"
          filter="url(#lumos-soft)"
        />
        <ellipse cx="205" cy="446" rx="258" ry="52" fill="url(#lumos-halo)" />
        <ellipse
          cx="205"
          cy="444"
          rx="153"
          ry="25"
          fill="url(#lumos-halo)"
          opacity=".62"
        />
      </g>

      {/* Weighted foot and the socket for the lower hinge. */}
      <ellipse cx="403" cy="462" rx="186" ry="32" fill="url(#lumos-shadow)" />
      <ellipse cx="375" cy="458" rx="102" ry="20" fill="#131410" />
      <path
        d="M270 442V454A105 22 0 0 0 480 454V442Z"
        fill="url(#lumos-enamel)"
      />
      <ellipse
        cx="375"
        cy="442"
        rx="105"
        ry="22"
        fill="url(#lumos-top)"
        stroke="#ebe0bd"
      />
      <ellipse cx="386" cy="439" rx="55" ry="11" fill="url(#lumos-shadow)" />
      <path
        d="M349 438V412H401V438Q375 447 349 438"
        fill="url(#lumos-enamel)"
      />
      <path
        d="M349 432Q375 440 401 432"
        stroke="#715634"
        strokeWidth="3"
        fill="none"
      />
      <ellipse cx="318" cy="445" rx="10" ry="4" fill="#484537" />
      <ellipse cx="318" cy="444" rx="6" ry="2" fill="#ffdd84" />

      {/* Both segments share the elbow and terminate inside the pivots. */}
      <g fill="none" strokeLinejoin="round">
        <path d="M375 410L463 228L300 72" stroke="#10110f" strokeWidth="26" />
        <path d="M375 410L463 228L300 72" stroke="#494a43" strokeWidth="22" />
        <path d="M369 407L455 230L296 78" stroke="#a5a18b" strokeWidth="5" />
        <path d="M366 406L452 231L293 80" stroke="#ffebbc" strokeWidth="2" />
        <path d="M382 413L472 226L306 66" stroke="#22231f" strokeWidth="6" />
      </g>
      <use href="#lumos-pivot" x="375" y="410" />
      <use href="#lumos-pivot" x="463" y="228" />

      <g transform="translate(275 165) rotate(15)">
        <rect
          x="-22"
          y="-127"
          width="44"
          height="60"
          rx="10"
          fill="url(#lumos-enamel)"
        />
        <rect
          x="-25"
          y="-105"
          width="50"
          height="16"
          rx="4"
          fill="url(#lumos-brass)"
        />
        <path
          d="M-110 0Q-108 -21 -89 -40C-58 -72 -58 -96 -24 -96H24C58 -96 58 -72 89 -40Q108 -21 110 0Z"
          fill="url(#lumos-enamel)"
        />
        <path
          d="M-43 -87Q-62 -57 -85 -30"
          stroke="#fffef0"
          strokeWidth="5"
          strokeLinecap="round"
          opacity=".4"
          fill="none"
        />
        <ellipse
          rx="111"
          ry="23"
          fill="#73522c"
          stroke="url(#lumos-brass)"
          strokeWidth="5"
        />
        <ellipse rx="104" ry="19" fill="#efbc67" />
        <g className="lamp-light">
          <ellipse rx="178" ry="81" fill="url(#lumos-halo)" />
          <ellipse rx="102" ry="18" fill="#fffde5" />
          <ellipse rx="91" ry="15" fill="white" filter="url(#lumos-soft)" />
        </g>
      </g>
    </svg>
  )
}
