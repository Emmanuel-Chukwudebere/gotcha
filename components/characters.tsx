interface CharProps {
  className?: string
  style?: React.CSSProperties
}

export function MaleCharacter({ className = "", style }: CharProps) {
  return (
    <svg
      viewBox="0 0 100 180"
      width="100"
      height="180"
      className={className}
      style={style}
    >
      {/* Hair — messy spikes */}
      <line x1="35" y1="16" x2="28" y2="2" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="12" x2="48" y2="-2" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <line x1="65" y1="16" x2="72" y2="2" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <line x1="76" y1="22" x2="85" y2="12" stroke="#333" strokeWidth="3" strokeLinecap="round" />

      {/* Head */}
      <circle cx="50" cy="42" r="30" fill="#FFD93D" stroke="#333" strokeWidth="2.5" />

      {/* Eyes */}
      <circle cx="39" cy="37" r="6" fill="white" />
      <circle cx="61" cy="37" r="6" fill="white" />
      <circle cx="41" cy="38" r="3" fill="#333" />
      <circle cx="63" cy="38" r="3" fill="#333" />
      {/* Eye shine */}
      <circle cx="43" cy="36" r="1.2" fill="white" />
      <circle cx="65" cy="36" r="1.2" fill="white" />

      {/* Big goofy grin */}
      <path
        d="M34 54 Q50 70 66 54"
        stroke="#333"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Tongue sticking out */}
      <ellipse cx="50" cy="60" rx="6" ry="4" fill="#FF6B6B" />

      {/* Body */}
      <line x1="50" y1="72" x2="50" y2="120" stroke="#333" strokeWidth="3.5" strokeLinecap="round" />

      {/* T-shirt hint */}
      <rect x="38" y="74" width="24" height="20" rx="4" fill="#4F8EF7" stroke="#333" strokeWidth="1.5" />

      {/* Arms */}
      <line x1="38" y1="78" x2="15" y2="105" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <line x1="62" y1="78" x2="85" y2="105" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      {/* Hands */}
      <circle cx="13" cy="107" r="4" fill="#FFD93D" stroke="#333" strokeWidth="1.5" />
      <circle cx="87" cy="107" r="4" fill="#FFD93D" stroke="#333" strokeWidth="1.5" />

      {/* Legs */}
      <line x1="50" y1="120" x2="32" y2="158" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="120" x2="68" y2="158" stroke="#333" strokeWidth="3" strokeLinecap="round" />

      {/* Shoes */}
      <ellipse cx="29" cy="162" rx="11" ry="6" fill="#333" />
      <ellipse cx="71" cy="162" rx="11" ry="6" fill="#333" />
    </svg>
  )
}

export function FemaleCharacter({ className = "", style }: CharProps) {
  return (
    <svg
      viewBox="0 0 100 180"
      width="100"
      height="180"
      className={className}
      style={style}
    >
      {/* Hair — long wavy */}
      <path
        d="M20 42 Q20 6 50 6 Q80 6 80 42 L82 68 Q78 75 76 65 L76 42
           Q76 16 50 16 Q24 16 24 42 L24 65 Q22 75 18 68 Z"
        fill="#8B4513"
        stroke="#333"
        strokeWidth="1.5"
      />
      {/* Hair wave detail */}
      <path d="M22 55 Q18 65 22 72" stroke="#6B3410" strokeWidth="1.5" fill="none" />
      <path d="M78 55 Q82 65 78 72" stroke="#6B3410" strokeWidth="1.5" fill="none" />

      {/* Head */}
      <circle cx="50" cy="42" r="28" fill="#FFD93D" stroke="#333" strokeWidth="2.5" />

      {/* Eyes */}
      <circle cx="40" cy="38" r="5" fill="white" />
      <circle cx="60" cy="38" r="5" fill="white" />
      <circle cx="41" cy="39" r="2.5" fill="#333" />
      <circle cx="61" cy="39" r="2.5" fill="#333" />
      {/* Eye shine */}
      <circle cx="43" cy="37" r="1" fill="white" />
      <circle cx="63" cy="37" r="1" fill="white" />

      {/* Eyelashes */}
      <line x1="35" y1="34" x2="33" y2="30" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="39" y1="33" x2="39" y2="29" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="57" y1="34" x2="57" y2="29" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="61" y1="33" x2="63" y2="29" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />

      {/* Blush */}
      <circle cx="31" cy="45" r="4.5" fill="#FFB6C1" opacity="0.5" />
      <circle cx="69" cy="45" r="4.5" fill="#FFB6C1" opacity="0.5" />

      {/* Cute smile */}
      <path
        d="M40 52 Q50 60 60 52"
        stroke="#333"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Body */}
      <line x1="50" y1="70" x2="50" y2="100" stroke="#333" strokeWidth="3" strokeLinecap="round" />

      {/* Dress */}
      <path d="M50 92 L30 140 L70 140 Z" fill="#FF69B4" stroke="#333" strokeWidth="2" />
      {/* Dress detail */}
      <path d="M42 110 Q50 105 58 110" stroke="#E0559D" strokeWidth="1.5" fill="none" />

      {/* Arms */}
      <line x1="50" y1="82" x2="24" y2="108" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="82" x2="76" y2="108" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      {/* Hands */}
      <circle cx="22" cy="110" r="3.5" fill="#FFD93D" stroke="#333" strokeWidth="1.5" />
      <circle cx="78" cy="110" r="3.5" fill="#FFD93D" stroke="#333" strokeWidth="1.5" />

      {/* Legs */}
      <line x1="42" y1="140" x2="36" y2="160" stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <line x1="58" y1="140" x2="64" y2="160" stroke="#333" strokeWidth="3" strokeLinecap="round" />

      {/* Shoes */}
      <ellipse cx="34" cy="164" rx="9" ry="5" fill="#FF69B4" stroke="#333" strokeWidth="1" />
      <ellipse cx="66" cy="164" rx="9" ry="5" fill="#FF69B4" stroke="#333" strokeWidth="1" />

      {/* Hair bow */}
      <path d="M72 20 L78 14 L82 22 L78 18 Z" fill="#FF69B4" stroke="#333" strokeWidth="1" />
    </svg>
  )
}

export function getCharacter(gender: "m" | "f") {
  return gender === "m" ? MaleCharacter : FemaleCharacter
}
