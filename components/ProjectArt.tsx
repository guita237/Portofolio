// Abstract illustrations for the project cards (no real app data).
// All drawings share the Graphite palette: dark panel, thin lines, one accent.

const C = {
  bg: '#15181A',
  panel: '#1A1D20',
  line: '#2C3034',
  dim: '#3A3F44',
  muted: '#6F747A',
  soft: '#A3A6AA',
  accent: '#7FB8A4',
  blue: '#8FA8D6',
};

function Frame({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={`dots-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill={C.line} />
        </pattern>
        <radialGradient id={`glow-${id}`} cx="70%" cy="30%" r="70%">
          <stop offset="0%" stopColor={C.accent} stopOpacity="0.10" />
          <stop offset="100%" stopColor={C.accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill={C.bg} />
      <rect width="640" height="360" fill={`url(#dots-${id})`} />
      <rect width="640" height="360" fill={`url(#glow-${id})`} />
      {children}
    </svg>
  );
}

// Time tracking: weekly hours against a target line, plus a day ring
function MiniHRWorkArt() {
  const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr'];
  const heights = [132, 150, 118, 160, 96];
  return (
    <Frame id="minihrwork">
      <line x1="70" y1="132" x2="400" y2="132" stroke={C.soft} strokeDasharray="4 6" strokeWidth="1" />
      {days.map((day, i) => {
        const x = 90 + i * 64;
        let fill = C.dim;
        if (i === 3) {
          fill = C.accent;
        }
        return (
          <g key={day}>
            <rect x={x} y={268 - heights[i]} width="36" height={heights[i]} rx="6" fill={fill} />
            <text x={x + 18} y="296" textAnchor="middle" fontSize="13" fontFamily="monospace" fill={C.muted}>{day}</text>
          </g>
        );
      })}
      <circle cx="510" cy="180" r="62" fill="none" stroke={C.line} strokeWidth="12" />
      <circle
        cx="510" cy="180" r="62" fill="none" stroke={C.accent} strokeWidth="12" strokeLinecap="round"
        strokeDasharray="290 400" transform="rotate(-90 510 180)"
      />
      <circle cx="510" cy="180" r="4" fill={C.soft} />
      <line x1="510" y1="180" x2="510" y2="146" stroke={C.soft} strokeWidth="3" strokeLinecap="round" />
      <line x1="510" y1="180" x2="532" y2="192" stroke={C.soft} strokeWidth="3" strokeLinecap="round" />
    </Frame>
  );
}

// Fixed costs: treemap of monthly blocks and a "left this month" bar
function FixkostenArt() {
  return (
    <Frame id="fixkosten">
      <rect x="60" y="60" width="250" height="200" rx="14" fill={C.panel} stroke={C.line} />
      <rect x="322" y="60" width="130" height="94" rx="14" fill={C.panel} stroke={C.line} />
      <rect x="322" y="166" width="60" height="94" rx="14" fill={C.dim} />
      <rect x="392" y="166" width="60" height="94" rx="14" fill={C.panel} stroke={C.line} />
      <rect x="80" y="214" width="70" height="10" rx="5" fill={C.soft} opacity="0.7" />
      <rect x="80" y="232" width="40" height="8" rx="4" fill={C.muted} />
      <rect x="338" y="124" width="56" height="10" rx="5" fill={C.soft} opacity="0.7" />
      <rect x="480" y="60" width="100" height="200" rx="14" fill={C.panel} stroke={C.accent} strokeOpacity="0.5" />
      <rect x="500" y="88" width="44" height="12" rx="6" fill={C.muted} />
      <rect x="500" y="118" width="60" height="26" rx="6" fill={C.accent} />
      <rect x="500" y="222" width="60" height="8" rx="4" fill={C.line} />
      <rect x="500" y="222" width="36" height="8" rx="4" fill={C.accent} />
      {[0, 1, 2, 3, 4].map((i) => {
        let fill = C.dim;
        if (i < 3) {
          fill = C.accent;
        }
        return <circle key={i} cx={74 + i * 22} cy="300" r="6" fill={fill} />;
      })}
      <rect x="190" y="294" width="120" height="12" rx="6" fill={C.line} />
    </Frame>
  );
}

// Thesis: requirement text -> embeddings -> generated test cases
function ThesisArt() {
  const points = [
    [262, 120], [292, 150], [252, 176], [300, 206], [276, 236], [318, 128], [330, 178], [248, 224],
  ];
  return (
    <Frame id="thesis">
      <rect x="50" y="80" width="150" height="200" rx="12" fill={C.panel} stroke={C.line} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        let w = 110;
        if (i % 3 === 2) {
          w = 70;
        }
        return <rect key={i} x="70" y={106 + i * 22} width={w} height="8" rx="4" fill={C.dim} />;
      })}
      <path d="M210 180 H236" stroke={C.muted} strokeWidth="2" />
      {points.map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2="290" y2="180" stroke={C.line} />
          <circle cx={x} cy={y} r="6" fill={C.blue} opacity="0.85" />
        </g>
      ))}
      <circle cx="290" cy="180" r="9" fill={C.accent} />
      <path d="M350 180 H382" stroke={C.muted} strokeWidth="2" />
      <path d="M376 174 L384 180 L376 186" stroke={C.muted} strokeWidth="2" fill="none" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="400" y={84 + i * 68} width="190" height="56" rx="10" fill={C.panel} stroke={C.line} />
          <circle cx="424" cy={112 + i * 68} r="10" fill="none" stroke={C.accent} strokeWidth="2" />
          <path
            d={`M419 ${112 + i * 68} l4 4 l7 -8`}
            stroke={C.accent} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"
          />
          <rect x="446" y={104 + i * 68} width="110" height="8" rx="4" fill={C.soft} opacity="0.6" />
          <rect x="446" y={118 + i * 68} width="70" height="6" rx="3" fill={C.dim} />
        </g>
      ))}
    </Frame>
  );
}

// Party game: players connected in real time to a room
function NhieArt() {
  const players = [
    [130, 110], [130, 250], [510, 110], [510, 250], [320, 64],
  ];
  return (
    <Frame id="nhie">
      {players.map(([x, y], i) => (
        <line key={`l${i}`} x1={x} y1={y} x2="320" y2="190" stroke={C.line} strokeWidth="2" strokeDasharray="2 6" />
      ))}
      <rect x="250" y="150" width="140" height="80" rx="16" fill={C.panel} stroke={C.accent} strokeOpacity="0.6" />
      <rect x="272" y="172" width="96" height="8" rx="4" fill={C.soft} opacity="0.7" />
      <rect x="272" y="188" width="70" height="8" rx="4" fill={C.dim} />
      <rect x="272" y="206" width="44" height="12" rx="6" fill={C.accent} />
      <rect x="324" y="206" width="44" height="12" rx="6" fill={C.dim} />
      {players.map(([x, y], i) => {
        let ring = C.dim;
        if (i === 2) {
          ring = C.accent;
        }
        return (
          <g key={`p${i}`}>
            <circle cx={x} cy={y} r="26" fill={C.panel} stroke={ring} strokeWidth="2" />
            <circle cx={x} cy={y - 6} r="8" fill={C.muted} />
            <path d={`M${x - 13} ${y + 15} a13 11 0 0 1 26 0`} fill={C.muted} />
          </g>
        );
      })}
      <path d="M548 84 h44 a8 8 0 0 1 8 8 v18 a8 8 0 0 1 -8 8 h-30 l-10 10 v-10 h-4 a8 8 0 0 1 -8 -8 v-18 a8 8 0 0 1 8 -8z" fill={C.accent} opacity="0.9" />
    </Frame>
  );
}

// Events: month calendar with highlighted dates and a location pin
function EventsArt() {
  const highlighted = [9, 17, 25];
  const cells = Array.from({ length: 35 }, (_, i) => i);
  return (
    <Frame id="events">
      <rect x="70" y="50" width="330" height="270" rx="14" fill={C.panel} stroke={C.line} />
      <rect x="94" y="72" width="90" height="10" rx="5" fill={C.soft} opacity="0.7" />
      {cells.map((i) => {
        const col = i % 7;
        const row = Math.floor(i / 7);
        let fill = C.bg;
        let stroke = C.line;
        if (highlighted.includes(i)) {
          fill = C.accent;
          stroke = C.accent;
        }
        return (
          <rect key={i} x={94 + col * 42} y={102 + row * 40} width="32" height="30" rx="6" fill={fill} stroke={stroke} />
        );
      })}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="430" y={78 + i * 72} width="160" height="56" rx="10" fill={C.panel} stroke={C.line} />
          <rect x="446" y={92 + i * 72} width="28" height="28" rx="6" fill={C.dim} />
          <rect x="486" y={96 + i * 72} width="84" height="8" rx="4" fill={C.soft} opacity="0.6" />
          <rect x="486" y={110 + i * 72} width="54" height="6" rx="3" fill={C.dim} />
        </g>
      ))}
      <path d="M560 296 c0 -14 -10 -24 -22 -24 s-22 10 -22 24 c0 16 22 34 22 34 s22 -18 22 -34z" fill={C.accent} />
      <circle cx="538" cy="296" r="7" fill={C.bg} />
    </Frame>
  );
}

// Quiz: question card with options, one chosen, progress dots
function QuizArt() {
  return (
    <Frame id="quiz">
      <rect x="150" y="44" width="340" height="272" rx="18" fill={C.panel} stroke={C.line} />
      <rect x="182" y="72" width="60" height="8" rx="4" fill={C.muted} />
      <rect x="182" y="94" width="240" height="12" rx="6" fill={C.soft} opacity="0.75" />
      <rect x="182" y="114" width="170" height="12" rx="6" fill={C.soft} opacity="0.75" />
      {[0, 1, 2, 3].map((i) => {
        let stroke = C.line;
        let dot = C.dim;
        if (i === 1) {
          stroke = C.accent;
          dot = C.accent;
        }
        return (
          <g key={i}>
            <rect x="182" y={146 + i * 36} width="276" height="28" rx="8" fill={C.bg} stroke={stroke} />
            <circle cx="200" cy={160 + i * 36} r="6" fill={dot} />
            <rect x="216" y={156 + i * 36} width={120 - i * 14} height="8" rx="4" fill={C.dim} />
          </g>
        );
      })}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        let fill = C.dim;
        if (i < 3) {
          fill = C.accent;
        }
        return <rect key={i} x={250 + i * 24} y="300" width="16" height="4" rx="2" fill={fill} />;
      })}
      <text x="540" y="120" fontSize="64" fontFamily="monospace" fill={C.dim}>?</text>
      <text x="80" y="290" fontSize="44" fontFamily="monospace" fill={C.dim}>!</text>
    </Frame>
  );
}

// Association: members in a circle, rotating contribution cycle, one beneficiary
function UtgArt() {
  const count = 10;
  const members = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    return [320 + Math.cos(angle) * 120, 180 + Math.sin(angle) * 120];
  });
  return (
    <Frame id="utg">
      <g className="utg-ring" style={{ transformOrigin: '320px 180px' }}>
        <circle cx="320" cy="180" r="120" fill="none" stroke={C.line} strokeWidth="2" strokeDasharray="6 10" />
        <path d="M320 60 A120 120 0 0 1 424 120" fill="none" stroke={C.accent} strokeWidth="3" strokeLinecap="round" />
        <path d="M416 108 L425 121 L410 124" fill="none" stroke={C.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {members.map(([x, y], i) => {
        let ring = C.dim;
        let fill = C.panel;
        if (i === 2) {
          ring = C.accent;
          fill = C.accent;
        }
        return <circle key={i} cx={x} cy={y} r="14" fill={fill} stroke={ring} strokeWidth="2" />;
      })}
      <circle cx="320" cy="180" r="44" fill={C.panel} stroke={C.line} />
      <circle cx="320" cy="168" r="10" fill={C.muted} />
      <path d="M302 198 a18 14 0 0 1 36 0" fill={C.muted} />
      <rect x="490" y="70" width="110" height="40" rx="10" fill={C.panel} stroke={C.line} />
      <rect x="504" y="86" width="60" height="8" rx="4" fill={C.soft} opacity="0.6" />
      <rect x="490" y="250" width="110" height="40" rx="10" fill={C.panel} stroke={C.line} />
      <rect x="504" y="266" width="44" height="8" rx="4" fill={C.accent} />
      <rect x="40" y="160" width="110" height="40" rx="10" fill={C.panel} stroke={C.line} />
      <rect x="54" y="176" width="70" height="8" rx="4" fill={C.dim} />
    </Frame>
  );
}

// C++ demos: one browser window, four panels (3D cube, gesture, histogram, route)
function CppDemosArt() {
  const bars = [18, 30, 52, 74, 96, 82, 60, 44, 28, 16];
  return (
    <Frame id="cppdemos">
      <rect x="96" y="34" width="448" height="292" rx="14" fill={C.panel} stroke={C.line} />
      <circle cx="118" cy="54" r="5" fill={C.dim} />
      <circle cx="136" cy="54" r="5" fill={C.dim} />
      <circle cx="154" cy="54" r="5" fill={C.dim} />
      <rect x="186" y="47" width="200" height="14" rx="7" fill={C.bg} stroke={C.line} />
      <text x="470" y="59" fontSize="12" fontFamily="monospace" fill={C.accent}>.wasm</text>

      <rect x="116" y="76" width="198" height="114" rx="8" fill={C.bg} stroke={C.line} />
      <g fill="none" stroke={C.soft} strokeWidth="2" strokeLinejoin="round">
        <path d="M190 108 L230 96 L262 110 L222 122 Z" />
        <path d="M190 108 L190 152 L222 166 L222 122" />
        <path d="M222 166 L262 154 L262 110" />
      </g>
      <path d="M222 122 L262 110 L262 154 L222 166 Z" fill={C.accent} opacity="0.35" />

      <rect x="326" y="76" width="198" height="114" rx="8" fill={C.bg} stroke={C.line} />
      <path d="M376 166 L425 98 L474 166 Z" fill="none" stroke={C.accent} strokeWidth="3" strokeLinejoin="round" strokeDasharray="7 6" />
      <circle cx="474" cy="166" r="9" fill={C.accent} opacity="0.5" />
      <circle cx="474" cy="166" r="4" fill={C.accent} />

      <rect x="116" y="200" width="198" height="110" rx="8" fill={C.bg} stroke={C.line} />
      {bars.map((h, i) => {
        let fill = C.dim;
        if (i === 4) {
          fill = C.accent;
        }
        return <rect key={i} x={134 + i * 17} y={296 - h} width="11" height={h} rx="2" fill={fill} />;
      })}

      <rect x="326" y="200" width="198" height="110" rx="8" fill={C.bg} stroke={C.line} />
      <path d="M352 290 L392 250 L440 262 L494 218" fill="none" stroke={C.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[[352, 290], [392, 250], [440, 262], [494, 218], [470, 286], [372, 222]].map(([x, y], i) => {
        let fill = C.soft;
        if (i > 3) {
          fill = C.dim;
        }
        return <circle key={i} cx={x} cy={y} r="5" fill={fill} />;
      })}

      <text x="44" y="190" fontSize="40" fontFamily="monospace" fill={C.dim}>{'{'}</text>
      <text x="574" y="190" fontSize="40" fontFamily="monospace" fill={C.dim}>{'}'}</text>
    </Frame>
  );
}

export default function ProjectArt({ projectKey }: { projectKey: string }) {
  if (projectKey === 'minihrwork') {
    return <MiniHRWorkArt />;
  } else if (projectKey === 'fixkosten') {
    return <FixkostenArt />;
  } else if (projectKey === 'thesis') {
    return <ThesisArt />;
  } else if (projectKey === 'nhie') {
    return <NhieArt />;
  } else if (projectKey === 'events') {
    return <EventsArt />;
  } else if (projectKey === 'quiz') {
    return <QuizArt />;
  } else if (projectKey === 'utg') {
    return <UtgArt />;
  } else if (projectKey === 'cppdemos') {
    return <CppDemosArt />;
  }
  return <Frame id={projectKey}>{null}</Frame>;
}
