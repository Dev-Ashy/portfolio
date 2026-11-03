const ink = "#0a0a0b";
const paper = "#f4f2ec";
const muted = "#9b9a93";
const line = "#26262a";
const accent = "#d6ff3f";

const mono = {
  fontFamily: "var(--font-geist-mono), monospace",
  letterSpacing: "0.08em",
};

function Label({
  x,
  y,
  children,
  fill = muted,
  size = 7.5,
  anchor = "start" as "start" | "middle" | "end",
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  fill?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontSize={size <= 8.5 ? size + 1.8 : size}
      textAnchor={anchor}
      style={mono}
    >
      {children}
    </text>
  );
}

function Bar({
  x,
  y,
  w,
  h = 4,
  fill = "#3c3c42",
  fillOpacity = 1,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  fill?: string;
  fillOpacity?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={h / 2}
      fill={fill}
      fillOpacity={fillOpacity}
    />
  );
}

function Panel({
  x,
  y,
  w,
  h,
  rx = 10,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={rx}
      fill="#0d0d0f"
      stroke={line}
      strokeWidth={1}
    />
  );
}

function Portfolio() {
  return (
    <g>
      <Panel x={44} y={34} w={312} h={172} />
      <circle cx={62} cy={50} r={3} fill="#3c3c42" />
      <circle cx={74} cy={50} r={3} fill="#3c3c42" />
      <circle cx={86} cy={50} r={3} fill="#3c3c42" />
      <line x1={44} y1={62} x2={356} y2={62} stroke={line} />
      <Bar x={70} y={88} w={120} h={9} fill={paper} />
      <Bar x={70} y={104} w={88} h={9} fill="#4a4a50" />
      <rect x={70} y={128} width={62} height={18} rx={9} fill={accent} />
      <rect x={140} y={128} width={54} height={18} rx={9} stroke={line} fill="none" />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={228 + i * 40}
          y={88}
          width={32}
          height={92}
          rx={6}
          fill="#151518"
          stroke={line}
        />
      ))}
      <Bar x={70} y={170} w={140} h={4} />
      <Bar x={70} y={182} w={104} h={4} />
    </g>
  );
}

function TrinityClinic() {
  return (
    <g>
      <Panel x={36} y={26} w={328} h={188} rx={12} />
      <circle cx={54} cy={42} r={2.6} fill="#3c3c42" />
      <circle cx={64} cy={42} r={2.6} fill="#3c3c42" />
      <circle cx={74} cy={42} r={2.6} fill="#3c3c42" />
      <rect x={92} y={35} width={150} height={14} rx={7} fill="#151518" stroke={line} />
      <Label x={167} y={45} anchor="middle">
        clinic site
      </Label>
      <line x1={36} y1={58} x2={364} y2={58} stroke={line} />

      <Bar x={58} y={84} w={96} h={8} fill={paper} />
      <Bar x={58} y={100} w={72} h={8} fill={paper} />
      <Bar x={58} y={120} w={120} h={4} />
      <Bar x={58} y={131} w={96} h={4} />
      <rect x={58} y={148} width={72} height={17} rx={8.5} fill={accent} />
      <rect x={138} y={148} width={60} height={17} rx={8.5} stroke={line} fill="none" />

      <circle cx={302} cy={110} r={30} stroke={accent} strokeWidth={1.4} fill="none" />
      <rect x={297} y={96} width={10} height={28} rx={2} fill={accent} />
      <rect x={288} y={105} width={28} height={10} rx={2} fill={accent} />

      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={58 + i * 96}
            y={180}
            width={82}
            height={20}
            rx={5}
            fill="#151518"
            stroke={line}
          />
          <Bar x={65 + i * 96} y={187} w={40} h={3} />
        </g>
      ))}
      <Label x={58} y={216}>
        CLIENT BUILD · IN PROGRESS
      </Label>
    </g>
  );
}

function TradingBot() {
  const candles = [
    [72, 96, 40, accent],
    [104, 108, 34, "#4a4a50"],
    [136, 88, 46, accent],
    [168, 100, 30, "#4a4a50"],
    [200, 74, 52, accent],
    [232, 86, 36, accent],
    [264, 96, 30, "#4a4a50"],
  ] as const;

  return (
    <g>
      <Label x={48} y={36}>
        XAU / USD
      </Label>
      <Label x={352} y={36} anchor="end" fill={accent}>
        LDN · NY
      </Label>

      {[70, 110, 150, 190].map((y) => (
        <line key={y} x1={48} y1={y} x2={352} y2={y} stroke="#1b1b1f" />
      ))}

      {candles.map(([x, y, h, colour], i) => (
        <g key={i}>
          <line x1={x} y1={y - 12} x2={x} y2={y + h + 12} stroke={colour} strokeWidth={1} />
          <rect
            x={x - 7}
            y={y}
            width={14}
            height={h}
            rx={2}
            fill={colour}
            opacity={colour === accent ? 0.85 : 0.5}
          />
        </g>
      ))}

      <circle cx={200} cy={74} r={5} fill="none" stroke={accent} strokeWidth={1.5} />
      <line x1={200} y1={60} x2={200} y2={40} stroke={accent} strokeWidth={1} />
      <Label x={204} y={52} fill={accent}>
        ENTRY
      </Label>

      <line x1={264} y1={126} x2={318} y2={126} stroke={accent} strokeWidth={1} />
      <circle cx={264} cy={126} r={4} fill={accent} />
      <Label x={322} y={128} fill={accent}>
        EXIT
      </Label>

      <line x1={48} y1={196} x2={352} y2={196} stroke={line} />
      <Label x={48} y={214}>
        AUTOMATED · VPS
      </Label>
      <Label x={352} y={214} anchor="end">
        24H SESSIONS
      </Label>
    </g>
  );
}

function Todo() {
  const rows = [
    { y: 74, w: 120, done: true },
    { y: 104, w: 152, done: true },
    { y: 134, w: 96, done: false },
    { y: 164, w: 132, done: false },
  ];

  return (
    <g>
      <Panel x={64} y={34} w={272} h={172} rx={12} />
      <Label x={84} y={58} fill={paper} size={9}>
        TODAY
      </Label>
      <Label x={316} y={58} anchor="end" fill={accent}>
        2 / 4
      </Label>
      <line x1={64} y1={68} x2={336} y2={68} stroke={line} />

      {rows.map((row, i) => (
        <g key={i}>
          <rect
            x={84}
            y={row.y}
            width={15}
            height={15}
            rx={4}
            fill={row.done ? accent : "none"}
            stroke={row.done ? accent : "#3c3c42"}
          />
          {row.done ? (
            <path
              d={`M88 ${row.y + 7.5} l3 3 l6 -6`}
              stroke={ink}
              strokeWidth={1.8}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
          <Bar
            x={112}
            y={row.y + 5}
            w={row.w}
            h={5}
            fill={row.done ? "#4a4a50" : "#6a6a70"}
          />
          {row.done ? (
            <line
              x1={112}
              y1={row.y + 7.5}
              x2={112 + row.w}
              y2={row.y + 7.5}
              stroke="#4a4a50"
            />
          ) : null}
        </g>
      ))}

      <rect x={84} y={186} width={228} height={0.5} fill={line} />
      <Label x={84} y={198} fill={accent}>
        + ADD TASK
      </Label>
    </g>
  );
}

function Calculator() {
  const keys = [
    ["7", "8", "9", "/"],
    ["4", "5", "6", "*"],
    ["1", "2", "3", "-"],
    ["0", ".", "=", "+"],
  ];

  return (
    <g>
      <Panel x={116} y={22} w={168} h={196} rx={16} />
      <rect x={132} y={38} width={136} height={46} rx={8} fill="#151518" stroke={line} />
      <Label x={256} y={55} anchor="end" fill={muted} size={6.5}>
        CALC
      </Label>
      <Label x={256} y={80} anchor="end" fill={paper} size={17}>
        1,240.50
      </Label>

      {keys.map((row, rowIndex) =>
        row.map((key, colIndex) => {
          const isEquals = key === "=";
          const isOperator = ["/", "*", "-", "+"].includes(key);
          return (
            <g key={`${rowIndex}-${colIndex}`}>
              <rect
                x={132 + colIndex * 35}
                y={100 + rowIndex * 28}
                width={29}
                height={22}
                rx={5}
                fill={isEquals ? accent : isOperator ? "#1b1b1f" : "#151518"}
                stroke={isEquals ? accent : line}
              />
              <Label
                x={146.5 + colIndex * 35}
                y={114.5 + rowIndex * 28}
                anchor="middle"
                fill={isEquals ? ink : isOperator ? accent : paper}
                size={9}
              >
                {key}
              </Label>
            </g>
          );
        }),
      )}

      <Label x={200} y={228} anchor="middle">
        KEYBOARD FIRST
      </Label>
    </g>
  );
}

function QrGenerator() {
  const modules = [
    [4, 0], [5, 1], [4, 2], [3, 3], [5, 3], [6, 4], [4, 5], [3, 6],
    [6, 6], [7, 5], [8, 4], [5, 7], [6, 8], [8, 8], [9, 7], [7, 9],
    [9, 9], [10, 8], [8, 10], [10, 10], [9, 10], [10, 9],
  ];

  return (
    <g>
      <rect x={32} y={82} width={146} height={46} rx={10} fill="#151518" stroke={line} />
      <circle cx={50} cy={98} r={4} fill="none" stroke={accent} />
      <line x1={50} y1={102} x2={50} y2={106} stroke={accent} />
      <line x1={46} y1={106} x2={54} y2={106} stroke={accent} />
      <Bar x={64} y={100} w={92} h={4} fill={paper} />
      <Bar x={64} y={110} w={58} h={3} />

      <path d="M188 105 h20" stroke={accent} strokeWidth={1.4} />
      <path d="M202 99 l7 6 l-7 6" fill="none" stroke={accent} strokeWidth={1.4} />

      <rect x={224} y={40} width={144} height={144} rx={6} fill={paper} />
      {[[234, 50], [330, 50], [234, 146]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width={28} height={28} fill="none" stroke={ink} strokeWidth={4} />
          <rect x={x + 9} y={y + 9} width={10} height={10} fill={ink} />
        </g>
      ))}
      {modules.map(([col, row], i) => (
        <rect
          key={i}
          x={236 + col * 8}
          y={52 + row * 8}
          width={7}
          height={7}
          fill={ink}
        />
      ))}
      <Label x={224} y={202}>
        URL IN
      </Label>
      <Label x={368} y={202} anchor="end" fill={accent}>
        QR OUT
      </Label>
    </g>
  );
}

function Finance() {
  const bars = [38, 54, 30, 66, 48, 78, 60, 88];
  return (
    <g>
      <Label x={44} y={40}>
        THIS MONTH
      </Label>
      <Label x={200} y={40} anchor="end" fill={accent}>
        +2,140
      </Label>

      {[60, 96, 132].map((y) => (
        <line key={y} x1={44} y1={y} x2={196} y2={y} stroke="#1b1b1f" />
      ))}
      <line x1={44} y1={168} x2={196} y2={168} stroke={line} />

      {bars.map((h, i) => (
        <rect
          key={i}
          x={50 + i * 18}
          y={168 - h}
          width={12}
          height={h}
          rx={2}
          fill={i > 5 ? accent : "#3c3c42"}
        />
      ))}

      <circle cx={306} cy={104} r={36} stroke="#2a2a2f" strokeWidth={10} fill="none" />
      <circle
        cx={306}
        cy={104}
        r={36}
        stroke={accent}
        strokeWidth={10}
        fill="none"
        strokeDasharray="102 226"
        transform="rotate(-90 306 104)"
      />
      <circle
        cx={306}
        cy={104}
        r={36}
        stroke="#5a5a60"
        strokeWidth={10}
        fill="none"
        strokeDasharray="52 226"
        strokeDashoffset="-102"
        transform="rotate(-90 306 104)"
      />
      <Label x={306} y={101} anchor="middle" fill={paper} size={11}>
        $
      </Label>
      <Label x={306} y={114} anchor="middle" size={6.5}>
        CATEGORIES
      </Label>

      <Label x={44} y={196}>
        INCOME
      </Label>
      <Label x={108} y={196} fill={accent}>
        EXPENSE
      </Label>
      <Label x={196} y={196} anchor="end">
        REPORTS
      </Label>
    </g>
  );
}

function Chat() {
  return (
    <g>
      <Label x={44} y={38}>
        ROOM · BUILD
      </Label>
      <Label x={356} y={38} anchor="end" fill={accent}>
        ● LIVE
      </Label>

      <rect x={44} y={54} width={176} height={44} rx={10} fill="#17171a" stroke={line} />
      <Bar x={58} y={68} w={126} h={4} fill="#6a6a70" />
      <Bar x={58} y={78} w={90} h={4} />
      <Label x={44} y={110} size={6.5}>
        09:41
      </Label>

      <rect x={180} y={120} width={176} height={44} rx={10} fill={accent} fillOpacity={0.1} stroke={accent} strokeOpacity={0.45} />
      <Bar x={194} y={134} w={132} h={4} fill={accent} />
      <Bar x={194} y={144} w={70} h={4} fill={accent} fillOpacity={0.5} />
      <Label x={356} y={176} anchor="end" size={6.5}>
        09:42
      </Label>

      <rect x={44} y={186} width={104} height={30} rx={9} fill="#17171a" stroke={line} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={62 + i * 12} cy={201} r={2.4} fill={i === 0 ? accent : "#5a5a60"} />
      ))}
      <Label x={164} y={205} fill={accent}>
        TYPING
      </Label>

      <path d="M330 84 v14 h-10" stroke={line} fill="none" />
    </g>
  );
}

function AlgorithmVisualizer() {
  const bars = [54, 92, 70, 118, 46, 134, 84, 106, 62, 96];
  return (
    <g>
      <Label x={40} y={38}>
        SORT
      </Label>
      <Label x={360} y={38} anchor="end" fill={accent}>
        STEP 04
      </Label>

      <line x1={40} y1={176} x2={360} y2={176} stroke={line} />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={48 + i * 30}
          y={176 - h}
          width={20}
          height={h}
          rx={3}
          fill={i === 4 || i === 5 ? accent : "#33333a"}
          opacity={i === 4 || i === 5 ? 0.95 : 1}
        />
      ))}

      <path d="M66 158 h44" stroke={accent} strokeWidth={1} strokeDasharray="3 3" />
      <path d="M110 158 l-5 -4 v8 z" fill={accent} />
      <Label x={66} y={152} fill={accent} size={6.5}>
        SWAP
      </Label>

      <Label x={40} y={198}>
        COMPARE
      </Label>
      <Label x={360} y={198} anchor="end">
        n = 10
      </Label>
      <Label x={40} y={216} size={6.5}>
        SORTING · SEARCHING · PATHFINDING
      </Label>
    </g>
  );
}

function Editor() {
  return (
    <g>
      <Panel x={36} y={30} w={328} h={180} rx={10} />
      <line x1={36} y1={52} x2={364} y2={52} stroke={line} />
      <Label x={48} y={44} fill={accent}>
        MARKDOWN
      </Label>
      <Label x={212} y={44}>PREVIEW</Label>
      <line x1={200} y1={52} x2={200} y2={210} stroke={line} />

      <Label x={50} y={76} fill={accent} size={8}>#</Label>
      <Bar x={62} y={70} w={84} h={6} fill={paper} />
      <Label x={50} y={98} fill={muted} size={8}>-</Label>
      <Bar x={62} y={93} w={104} h={4} />
      <Label x={50} y={120} fill={muted} size={8}>**</Label>
      <Bar x={62} y={115} w={72} h={4} />
      <Label x={50} y={142} fill={muted} size={8}>[]</Label>
      <Bar x={62} y={137} w={88} h={4} />
      <rect x={62} y={156} width={1.6} height={12} fill={accent} />
      <Bar x={68} y={160} w={54} h={4} />

      <Bar x={216} y={72} w={104} h={7} fill={paper} />
      <Bar x={216} y={88} w={72} h={7} fill={paper} />
      <circle cx={220} cy={114} r={2} fill={accent} />
      <Bar x={230} y={112} w={92} h={4} />
      <circle cx={220} cy={130} r={2} fill={accent} />
      <Bar x={230} y={128} w={72} h={4} />
      <Bar x={216} y={150} w={82} h={4} />
      <Bar x={216} y={162} w={106} h={4} />
      <Bar x={216} y={182} w={64} h={4} fill={accent} />

      <Label x={36} y={228}>
        LIVE PREVIEW
      </Label>
    </g>
  );
}

function AiCompanion() {
  return (
    <g>
      <Label x={40} y={34}>
        MEMORY · ON
      </Label>
      <Label x={360} y={34} anchor="end" fill={accent}>
        ● LISTENING
      </Label>

      <circle cx={76} cy={96} r={24} fill="none" stroke={accent} strokeWidth={1.3} />
      <circle cx={68} cy={92} r={2.4} fill={accent} />
      <circle cx={84} cy={92} r={2.4} fill={accent} />
      <path d="M68 104 q8 6 16 0" stroke={accent} fill="none" strokeWidth={1.3} />

      <rect x={116} y={56} width={208} height={40} rx={10} fill="#17171a" stroke={line} />
      <Bar x={130} y={70} w={150} h={4} fill="#6a6a70" />
      <Bar x={130} y={80} w={104} h={4} />
      <rect x={116} y={106} width={190} height={40} rx={10} fill={accent} fillOpacity={0.1} stroke={accent} strokeOpacity={0.4} />
      <Bar x={130} y={120} w={130} h={4} fill={accent} />
      <Bar x={130} y={130} w={80} h={4} fill={accent} fillOpacity={0.5} />

      <Label x={40} y={172}>
        REMEMBERS
      </Label>
      {["NAME", "TONE", "LAST TOPIC"].map((tag, i) => (
        <g key={tag}>
          <rect x={40 + i * 104} y={182} width={94} height={22} rx={11} stroke={line} fill="#151518" />
          <Label x={87 + i * 104} y={196} anchor="middle" fill={i === 0 ? accent : muted} size={6.5}>
            {tag}
          </Label>
        </g>
      ))}
    </g>
  );
}

function MultiPlatformBot() {
  const nodes = [
    { x: 70, y: 62, letter: "D", label: "DISCORD" },
    { x: 70, y: 178, letter: "T", label: "TELEGRAM" },
    { x: 330, y: 120, letter: "W", label: "WHATSAPP" },
  ];

  return (
    <g>
      <rect x={162} y={92} width={76} height={56} rx={12} fill="#151518" stroke={accent} strokeOpacity={0.6} />
      <Label x={200} y={116} anchor="middle" fill={accent} size={10}>
        BOT
      </Label>
      <Label x={200} y={132} anchor="middle" size={6}>
        ONE CORE
      </Label>

      {nodes.map((node) => (
        <g key={node.letter}>
          <line
            x1={node.x}
            y1={node.y}
            x2={200}
            y2={120}
            stroke={line}
            strokeDasharray="3 4"
          />
          <circle cx={node.x} cy={node.y} r={22} fill="#151518" stroke={line} />
          <Label x={node.x} y={node.y + 3} anchor="middle" fill={paper} size={10}>
            {node.letter}
          </Label>
          <Label
            x={node.x}
            y={node.y + 36}
            anchor="middle"
            size={6.5}
            fill={muted}
          >
            {node.label}
          </Label>
        </g>
      ))}

      <Label x={200} y={214} anchor="middle" fill={accent}>
        ONE LOGIC · THREE CHANNELS
      </Label>
    </g>
  );
}

function MyGit() {
  return (
    <g>
      <Label x={40} y={34}>
        COMMIT GRAPH
      </Label>
      <Label x={360} y={34} anchor="end" fill={accent}>
        HEAD → main
      </Label>

      <line x1={44} y1={150} x2={356} y2={150} stroke="#3c3c42" strokeWidth={1.4} />
      <path
        d="M128 150 C 160 150, 160 92, 196 92 H 268 C 300 92, 300 150, 332 150"
        stroke={accent}
        strokeWidth={1.4}
        fill="none"
      />

      {[76, 128, 196, 268, 332].map((x, i) => (
        <g key={x}>
          <circle
            cx={x}
            cy={150}
            r={i === 2 || i === 3 ? 0 : 6}
            fill={ink}
            stroke={i === 2 || i === 3 ? "none" : "#6a6a70"}
            strokeWidth={1.4}
          />
        </g>
      ))}
      {[196, 268].map((x) => (
        <circle key={x} cx={x} cy={92} r={6} fill={ink} stroke={accent} strokeWidth={1.4} />
      ))}
      <circle cx={128} cy={150} r={6} fill={ink} stroke="#6a6a70" strokeWidth={1.4} />
      <circle cx={332} cy={150} r={6} fill={accent} stroke={accent} />

      <Label x={196} y={72} anchor="middle" fill={accent}>
        feature
      </Label>
      <Label x={356} y={172} anchor="end">
        main
      </Label>

      {[
        ["a1f9c", 76],
        ["7d2e0", 128],
        ["c40b8", 196],
        ["9e6a1", 268],
        ["3f7d4", 332],
      ].map(([hash, x]) => (
        <Label key={hash} x={Number(x)} y={186} anchor="middle" size={6.5}>
          {hash}
        </Label>
      ))}

      <Label x={40} y={218} size={6.5}>
        INIT · ADD · COMMIT · LOG · CHECKOUT
      </Label>
    </g>
  );
}

function MyRedis() {
  const rows = [
    ["user:1", "ashraf"],
    ["count", "42"],
    ["session", "a91f…"],
  ];

  return (
    <g>
      <Label x={40} y={34}>
        KEY → VALUE
      </Label>
      <Label x={360} y={34} anchor="end" fill={accent}>
        IN MEMORY
      </Label>

      <Panel x={40} y={48} w={212} h={138} rx={8} />
      {rows.map(([key, value], i) => (
        <g key={key}>
          <Label x={56} y={78 + i * 40} fill={accent} size={7.5}>
            {key}
          </Label>
          <Label x={236} y={78 + i * 40} anchor="end" fill={paper} size={7.5}>
            {value}
          </Label>
          {i < rows.length - 1 ? (
            <line x1={52} y1={90 + i * 40} x2={240} y2={90 + i * 40} stroke={line} />
          ) : null}
        </g>
      ))}
      <Label x={56} y={172} size={6.5}>
        GET · SET · DEL
      </Label>

      <circle cx={306} cy={88} r={30} stroke="#2a2a2f" strokeWidth={7} fill="none" />
      <circle
        cx={306}
        cy={88}
        r={30}
        stroke={accent}
        strokeWidth={7}
        fill="none"
        strokeDasharray="141 188"
        transform="rotate(-90 306 88)"
      />
      <Label x={306} y={91} anchor="middle" fill={paper} size={10}>
        60s
      </Label>
      <Label x={306} y={134} anchor="middle" size={6.5}>
        TTL
      </Label>

      <Label x={40} y={214} size={6.5}>
        EXPIRY · PERSISTENCE
      </Label>
    </g>
  );
}

function HttpServer() {
  return (
    <g>
      <Label x={40} y={34}>
        REQUEST
      </Label>
      <Panel x={40} y={44} w={210} h={38} rx={6} />
      <Label x={54} y={68} fill={paper} size={8}>
        GET /index.html
      </Label>
      <Label x={236} y={68} anchor="end" size={6}>
        HTTP/1.1
      </Label>

      <path d="M145 86 v22" stroke={accent} strokeWidth={1.2} />
      <path d="M139 102 l6 7 l6 -7" fill="none" stroke={accent} strokeWidth={1.2} />

      <rect x={40} y={114} width={210} height={50} rx={7} fill="#151518" stroke={line} />
      <Label x={56} y={136} fill={paper} size={8}>
        SERVER
      </Label>
      <Bar x={56} y={144} w={88} h={3} />
      <rect x={210} y={128} width={24} height={8} rx={4} fill={accent} />

      <path d="M254 139 h22" stroke={accent} strokeWidth={1.2} />
      <path d="M270 133 l7 6 l-7 6" fill="none" stroke={accent} strokeWidth={1.2} />

      <Panel x={286} y={114} w={74} h={50} rx={7} />
      <Label x={323} y={136} anchor="middle" fill={accent} size={8}>
        200 OK
      </Label>
      <Label x={323} y={150} anchor="middle" size={6}>
        12ms
      </Label>

      <Label x={40} y={188}>
        STATIC FILES
      </Label>
      {["index.html", "app.css", "main.js"].map((file, i) => (
        <g key={file}>
          <circle cx={44} cy={202 + i * 14} r={1.8} fill={i === 0 ? accent : "#5a5a60"} />
          <Label x={54} y={205 + i * 14} size={6.5}>
            {file}
          </Label>
        </g>
      ))}
      <Label x={200} y={202} fill={muted}>
        ROUTING
      </Label>
      <Label x={200} y={216} fill={muted}>
        NO FRAMEWORK
      </Label>
    </g>
  );
}

function BitTorrent() {
  const peers = [
    [70, 56],
    [330, 56],
    [70, 180],
    [330, 180],
  ];
  return (
    <g>
      <Label x={40} y={34}>
        PEERS
      </Label>
      <Label x={360} y={34} anchor="end" fill={accent}>
        ↓ 64%
      </Label>

      {peers.map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={200} y2={120} stroke={line} strokeDasharray="3 4" />
          <circle cx={x} cy={y} r={18} fill="#151518" stroke={line} />
          <Label x={x} y={y + 3} anchor="middle" size={7}>
            P{i + 1}
          </Label>
        </g>
      ))}

      <rect x={172} y={92} width={56} height={56} rx={8} fill="#151518" stroke={accent} strokeOpacity={0.6} />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={180 + (i % 2) * 22}
          y={100 + Math.floor(i / 2) * 22}
          width={16}
          height={16}
          rx={2}
          fill={i < 3 ? accent : "#2a2a2f"}
        />
      ))}

      <rect x={112} y={196} width={176} height={6} rx={3} fill="#2a2a2f" />
      <rect x={112} y={196} width={113} height={6} rx={3} fill={accent} />
      <Label x={112} y={188} size={6.5}>
        CHUNKS
      </Label>
      <Label x={288} y={188} anchor="end" size={6.5}>
        64%
      </Label>

      <Label x={40} y={224} size={6.5}>
        PIECE EXCHANGE · NO SERVER
      </Label>
    </g>
  );
}

function NeuralNetwork() {
  const layers = [
    { x: 88, ys: [74, 106, 138, 170] },
    { x: 200, ys: [62, 94, 126, 158, 190] },
    { x: 312, ys: [92, 126, 160] },
  ];
  return (
    <g>
      <Label x={40} y={34}>
        FROM SCRATCH
      </Label>
      <Label x={360} y={34} anchor="end" fill={accent}>
        TRAINED
      </Label>

      {layers[0].ys.map((y1) =>
        layers[1].ys.map((y2) => (
          <line
            key={`a-${y1}-${y2}`}
            x1={layers[0].x}
            y1={y1}
            x2={layers[1].x}
            y2={y2}
            stroke="#1e1e22"
          />
        )),
      )}
      {layers[1].ys.map((y1) =>
        layers[2].ys.map((y2) => (
          <line
            key={`b-${y1}-${y2}`}
            x1={layers[1].x}
            y1={y1}
            x2={layers[2].x}
            y2={y2}
            stroke={y1 === 126 ? "rgba(214,255,63,0.35)" : "#1e1e22"}
          />
        )),
      )}

      {layers.map((layer, index) => (
        <g key={index}>
          {layer.ys.map((y) => (
            <circle
              key={y}
              cx={layer.x}
              cy={y}
              r={7}
              fill="#151518"
              stroke={index === 1 && y === 126 ? accent : "#4a4a50"}
              strokeWidth={1.3}
            />
          ))}
          <Label x={layer.x} y={214} anchor="middle" size={6}>
            {["INPUT", "HIDDEN", "OUTPUT"][index]}
          </Label>
        </g>
      ))}

      <path d="M60 52 h28" stroke={accent} strokeWidth={2} />
      <Label x={44} y={55} size={6}>
        LOSS
      </Label>
    </g>
  );
}

function CodeReview() {
  const lines = [56, 88, 70, 112, 94, 60, 104, 78];
  return (
    <g>
      <Label x={36} y={30}>
        DIFF
      </Label>
      <Panel x={36} y={40} w={246} h={172} rx={8} />

      {lines.map((w, i) => (
        <g key={i}>
          <Label x={48} y={62 + i * 18} size={6}>
            {i + 1}
          </Label>
          <rect
            x={64}
            y={55 + i * 18}
            width={Math.min(w, 156)}
            height={5}
            rx={2.5}
            fill={i === 4 ? accent : i % 3 === 0 ? "#5a5a60" : "#33333a"}
          />
          {i === 4 ? (
            <rect x={36} y={48 + i * 18} width={246} height={14} fill={accent} fillOpacity={0.08} />
          ) : null}
        </g>
      ))}

      <Label x={64} y={143} fill={accent} size={6.5}>
        ▲ null check missing
      </Label>

      <circle cx={330} cy={92} r={36} stroke="#2a2a2f" strokeWidth={6} fill="none" />
      <circle
        cx={330}
        cy={92}
        r={36}
        stroke={accent}
        strokeWidth={6}
        fill="none"
        strokeDasharray="181 226"
        transform="rotate(-90 330 92)"
      />
      <Label x={330} y={92} anchor="middle" fill={paper} size={13}>
        8
      </Label>
      <Label x={330} y={106} anchor="middle" size={6}>
        / 10
      </Label>

      <Label x={330} y={152} anchor="middle" fill={accent} size={6.5}>
        BUGS
      </Label>
      <Label x={330} y={166} anchor="middle" size={6.5}>
        VULNS
      </Label>
      <Label x={330} y={180} anchor="middle" size={6.5}>
        AI PATTERNS
      </Label>

      <Label x={36} y={228} size={6.5}>
        GRADED · WHAT TO FIX FIRST
      </Label>
    </g>
  );
}

function SystemMonitor() {
  const gauges = [
    { x: 84, label: "CPU", value: 0.62 },
    { x: 200, label: "RAM", value: 0.48 },
    { x: 316, label: "DISK", value: 0.74 },
  ];
  return (
    <g>
      <Label x={40} y={34}>
        LIVE TELEMETRY
      </Label>
      <Label x={360} y={34} anchor="end" fill={accent}>
        ● REC
      </Label>

      {gauges.map((gauge) => (
        <g key={gauge.label}>
          <circle cx={gauge.x} cy={96} r={30} stroke="#2a2a2f" strokeWidth={6} fill="none" />
          <circle
            cx={gauge.x}
            cy={96}
            r={30}
            stroke={gauge.value > 0.7 ? accent : "#7d8a3a"}
            strokeWidth={6}
            fill="none"
            strokeDasharray={`${gauge.value * 188} 188`}
            transform={`rotate(-90 ${gauge.x} 96)`}
          />
          <Label x={gauge.x} y={100} anchor="middle" fill={paper} size={9}>
            {Math.round(gauge.value * 100)}%
          </Label>
          <Label x={gauge.x} y={146} anchor="middle" size={6.5}>
            {gauge.label}
          </Label>
        </g>
      ))}

      <line x1={40} y1={170} x2={360} y2={170} stroke={line} />
      <polyline
        points="48,204 76,198 104,206 132,190 160,194 188,184 216,188 244,178"
        fill="none"
        stroke="#6a6a70"
        strokeWidth={1.4}
      />
      <polyline
        points="244,178 272,172 300,158 328,150 352,138"
        fill="none"
        stroke={accent}
        strokeWidth={1.4}
        strokeDasharray="4 4"
      />
      <circle cx={352} cy={138} r={4} fill={accent} />
      <Label x={352} y={126} anchor="end" fill={accent} size={6.5}>
        PREDICTED
      </Label>
      <Label x={40} y={224} size={6.5}>
        CPU · RAM · DISK · PROCESSES
      </Label>
    </g>
  );
}

function DocGenerator() {
  return (
    <g>
      <Label x={38} y={36}>
        REPO
      </Label>
      <Panel x={38} y={46} w={126} h={132} rx={8} />
      {["README.md", "install.md", "usage.md"].map((file, i) => (
        <g key={file}>
          <rect
            x={50}
            y={62 + i * 34}
            width={102}
            height={24}
            rx={5}
            fill={i === 0 ? accent : "#151518"}
            fillOpacity={i === 0 ? 0.12 : 1}
            stroke={i === 0 ? accent : line}
          />
          <Label
            x={60}
            y={78 + i * 34}
            size={6.5}
            fill={i === 0 ? accent : muted}
          >
            {file}
          </Label>
        </g>
      ))}

      <path d="M176 112 h20" stroke={accent} strokeWidth={1.2} />
      <path d="M190 106 l7 6 l-7 6" fill="none" stroke={accent} strokeWidth={1.2} />

      <Panel x={212} y={46} w={150} h={132} rx={8} />
      <Bar x={226} y={66} w={96} h={7} fill={paper} />
      <Bar x={226} y={84} w={120} h={4} />
      <Bar x={226} y={96} w={100} h={4} />
      <Bar x={226} y={108} w={112} h={4} />
      <rect x={226} y={126} width={118} height={34} rx={4} fill="#151518" stroke={line} />
      <Label x={236} y={140} fill={accent} size={6}>
        $ pip install
      </Label>
      <Bar x={236} y={148} w={72} h={3} />

      <Label x={38} y={200}>
        GENERATED
      </Label>
      <Label x={362} y={200} anchor="end" fill={accent}>
        PYTHON HELPER
      </Label>
      <Label x={38} y={220} size={6.5}>
        README · INSTALL · USAGE · SCRIPTS
      </Label>
    </g>
  );
}

function Travel() {
  return (
    <g>
      <Label x={40} y={34}>
        ROUTE
      </Label>
      <Label x={360} y={34} anchor="end">
        SCOPE OPEN
      </Label>

      <rect x={40} y={46} width={320} height={140} rx={12} fill="#0d0d0f" stroke={line} />
      <path
        d="M64 76 q26 -18 44 2 q18 20 -4 34 q-22 14 -34 -4 q-10 -16 -6 -32 Z"
        fill="#151518"
        stroke="#2a2a2f"
      />
      <path
        d="M256 64 q30 -8 46 12 q14 18 -4 32 q-20 16 -40 2 q-16 -12 -2 -46 Z"
        fill="#151518"
        stroke="#2a2a2f"
      />

      <path
        d="M118 130 C 168 96, 222 152, 286 96"
        fill="none"
        stroke={accent}
        strokeWidth={1.4}
        strokeDasharray="4 5"
      />
      <circle cx={118} cy={130} r={5} fill={accent} />
      <circle cx={286} cy={96} r={5} fill="none" stroke={accent} strokeWidth={1.6} />
      <path d="M286 96 l-6 18 h12 Z" fill={accent} />

      <Label x={118} y={152} anchor="middle" size={6}>
        START
      </Label>
      <Label x={286} y={84} anchor="middle" size={6} fill={accent}>
        END
      </Label>

      <Label x={40} y={206}>
        DAY 01
      </Label>
      <Bar x={82} y={202} w={72} h={4} />
      <Label x={200} y={206}>
        DAY 02
      </Label>
      <Bar x={242} y={202} w={40} h={4} />
      <Label x={40} y={224} size={6.5}>
        PLANNING · ITINERARY · BUDGET
      </Label>
    </g>
  );
}

function Game() {
  const pixels = [
    [0, 1], [1, 1], [2, 1], [5, 1], [6, 1], [7, 1],
    [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2],
    [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3],
    [2, 4], [3, 4], [4, 4], [5, 4],
    [1, 5], [2, 5], [5, 5], [6, 5],
    [0, 6], [3, 6], [4, 6], [7, 6],
  ];
  return (
    <g>
      <Label x={40} y={34}>
        ONE GAME
      </Label>
      <Label x={360} y={34} anchor="end" fill={accent}>
        PLAYABLE
      </Label>

      {pixels.map(([col, row], i) => (
        <rect
          key={i}
          x={140 + col * 15}
          y={52 + row * 15}
          width={13}
          height={13}
          rx={1}
          fill={row < 3 ? accent : "#8a9a3a"}
        />
      ))}

      <line x1={64} y1={196} x2={336} y2={196} stroke={line} />
      <Label x={64} y={216} size={6.5}>
        SPRITE · INPUT · SCORE
      </Label>

      <circle cx={326} cy={186} r={10} fill="none" stroke={accent} strokeWidth={1.4} />
      <path d="M322 181 l10 5 l-10 5 Z" fill={accent} />
    </g>
  );
}

function CyberSecurity() {
  return (
    <g>
      <Label x={40} y={34}>
        SECURITY
      </Label>
      <Label x={360} y={34} anchor="end" fill={accent}>
        SCOPE OPEN
      </Label>

      <circle cx={200} cy={116} r={76} stroke="#1e1e22" strokeDasharray="3 6" fill="none" />
      <path
        d="M200 62 L252 82 V128 C252 160 228 180 200 192 C172 180 148 160 148 128 V82 Z"
        fill="#151518"
        stroke={accent}
        strokeOpacity={0.7}
        strokeWidth={1.4}
      />
      <circle cx={200} cy={118} r={11} fill="none" stroke={accent} strokeWidth={1.6} />
      <rect x={195} y={126} width={10} height={22} rx={3} fill={accent} />

      {[[200, 40], [276, 82], [276, 150], [200, 192], [124, 150], [124, 82]].map(
        ([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3} fill={i === 0 || i === 3 ? accent : "#4a4a50"} />
        ),
      )}

      <Label x={40} y={214} size={6.5}>
        THREATS · DEFENCE · HARDENING
      </Label>
    </g>
  );
}

const art: Record<string, React.ReactNode> = {
  portfolio: <Portfolio />,
  "trinity-clinic": <TrinityClinic />,
  "trading-bot": <TradingBot />,
  todo: <Todo />,
  calculator: <Calculator />,
  "qr-generator": <QrGenerator />,
  finance: <Finance />,
  chat: <Chat />,
  "algorithm-visualizer": <AlgorithmVisualizer />,
  editor: <Editor />,
  "ai-companion": <AiCompanion />,
  "multi-platform-bot": <MultiPlatformBot />,
  "my-git": <MyGit />,
  "my-redis": <MyRedis />,
  "http-server": <HttpServer />,
  bittorrent: <BitTorrent />,
  "neural-network": <NeuralNetwork />,
  "code-review": <CodeReview />,
  "system-monitor": <SystemMonitor />,
  "doc-generator": <DocGenerator />,
  travel: <Travel />,
  game: <Game />,
  cybersecurity: <CyberSecurity />,
};

/**
 * Concept art for each project: a diagram of the idea, not a fake screenshot.
 * The parent card carries the project name, so the drawing is decorative.
 */
export function ProjectArt({ slug }: { slug: string }) {
  return (
    <svg
      viewBox="0 0 400 240"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      {art[slug] ?? <Portfolio />}
    </svg>
  );
}
