import type { ReactNode } from 'react'

/**
 * Project illustrations are drawn as quiet product mockups rather than
 * diagrams: real interface copy, believable layouts, muted palettes and
 * ordinary device framing. They should read as stills of software someone
 * actually sat down and designed, not as generated concept art.
 */

const SANS = 'var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif'
const SERIF = 'var(--font-instrument-serif), ui-serif, Georgia, serif'
const MONO = 'var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace'

const INK = '#1b1c18'
const PAPER = '#f6f2e9'
const PAPER_2 = '#ece6d8'
const DIM = '#7d7b71'
const DARK = '#17181b'
const DARK_2 = '#1f2124'
const DARK_LINE = '#303237'
const PALE = '#8d8f89'

function Tx({
  x,
  y,
  children,
  size = 10,
  fill = INK,
  weight = 400,
  anchor = 'start',
  family = 'sans',
  opacity = 1,
  spacing,
}: {
  x: number
  y: number
  children: ReactNode
  size?: number
  fill?: string
  weight?: number
  anchor?: 'start' | 'middle' | 'end'
  family?: 'sans' | 'serif' | 'mono'
  opacity?: number
  spacing?: string
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontSize={size}
      fontWeight={weight}
      textAnchor={anchor}
      opacity={opacity}
      style={{
        fontFamily: family === 'mono' ? MONO : family === 'serif' ? SERIF : SANS,
        letterSpacing: spacing,
      }}
    >
      {children}
    </text>
  )
}

function Backdrop({
  id,
  base = '#0c0d0c',
  glow = '#33473a',
  opacity = 0.5,
  cx = '72%',
  cy = '8%',
}: {
  id: string
  base?: string
  glow?: string
  opacity?: number
  cx?: string
  cy?: string
}) {
  return (
    <>
      <defs>
        <radialGradient id={id} cx={cx} cy={cy} r="95%">
          <stop offset="0%" stopColor={glow} stopOpacity={opacity} />
          <stop offset="58%" stopColor={glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={400} height={240} fill={base} />
      <rect width={400} height={240} fill={`url(#${id})`} />
    </>
  )
}

function AppWindow({
  x,
  y,
  w,
  h,
  title,
  url,
  light = false,
  clipId,
  children,
}: {
  x: number
  y: number
  w: number
  h: number
  title?: string
  url?: string
  light?: boolean
  clipId: string
  children: ReactNode
}) {
  const frame = light ? '#f8f5ee' : DARK
  const bar = light ? '#efe9dd' : DARK_2
  const stroke = light ? '#dcd5c6' : DARK_LINE
  const dim = light ? '#7f7c72' : PALE
  const dot = light ? '#cfc7b7' : '#3d3e43'

  return (
    <g filter="url(#pa-shadow)">
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill={frame}
        stroke={stroke}
      />
      <rect x={x} y={y} width={w} height={28} rx={10} fill={bar} />
      <rect x={x} y={y + 18} width={w} height={10} fill={bar} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 14 + i * 10} cy={y + 14} r={2.6} fill={dot} />
      ))}
      {url ? (
        <>
          <rect
            x={x + w / 2 - 72}
            y={y + 7.5}
            width={144}
            height={13}
            rx={6.5}
            fill={light ? '#e6e0d3' : '#131417'}
          />
          <Tx
            x={x + w / 2}
            y={y + 16.5}
            size={6.4}
            fill={dim}
            anchor="middle"
            family="mono"
          >
            {url}
          </Tx>
        </>
      ) : title ? (
        <Tx x={x + w / 2} y={y + 17.5} size={7} fill={dim} anchor="middle" weight={500}>
          {title}
        </Tx>
      ) : null}
      <line x1={x} y1={y + 28} x2={x + w} y2={y + 28} stroke={stroke} />
      <defs>
        <clipPath id={clipId}>
          <rect x={x} y={y + 28} width={w} height={h - 28} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>{children}</g>
    </g>
  )
}

function Phone({
  x,
  y,
  w,
  h,
  light = true,
  clipId,
  children,
}: {
  x: number
  y: number
  w: number
  h: number
  light?: boolean
  clipId: string
  children: ReactNode
}) {
  return (
    <g filter="url(#pa-shadow)">
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={21}
        fill={light ? '#e9e2d3' : '#15161a'}
        stroke={light ? '#d3cbbb' : '#2c2d32'}
      />
      <rect
        x={x + 4}
        y={y + 4}
        width={w - 8}
        height={h - 8}
        rx={17}
        fill={light ? '#fbf8f2' : '#0d0e10'}
      />
      <defs>
        <clipPath id={clipId}>
          <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} rx={17} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>{children}</g>
      <rect
        x={x + w / 2 - 16}
        y={y + 8}
        width={32}
        height={8}
        rx={4}
        fill="#0a0a0b"
      />
    </g>
  )
}

function StatusBar({
  x,
  y,
  w,
  dark = false,
}: {
  x: number
  y: number
  w: number
  dark?: boolean
}) {
  const fg = dark ? '#e7e3d9' : '#232420'
  return (
    <g>
      <Tx x={x + 10} y={y + 15} size={6.6} fill={fg} weight={600}>
        9:41
      </Tx>
      <g fill={fg} opacity={0.85}>
        <rect x={x + w - 32} y={y + 9} width={1.8} height={4} rx={0.9} />
        <rect x={x + w - 29} y={y + 7.5} width={1.8} height={5.5} rx={0.9} />
        <rect x={x + w - 26} y={y + 6} width={1.8} height={7} rx={0.9} />
        <rect x={x + w - 19} y={y + 8.5} width={7} height={4.5} rx={1.2} />
        <rect x={x + w - 12} y={y + 9} width={1} height={3.5} rx={0.5} />
      </g>
    </g>
  )
}

function Toggle({ x, y, on }: { x: number; y: number; on: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={18}
        height={10}
        rx={5}
        fill={on ? '#6f8b62' : '#3a3b3f'}
      />
      <circle cx={on ? x + 13 : x + 5} cy={y + 5} r={3.2} fill="#f4f2ec" />
    </g>
  )
}

function Portfolio() {
  return (
    <g>
      <Backdrop id="pf-bg" base="#0b0b0c" glow="#3d4a22" opacity={0.4} />
      <AppWindow x={26} y={18} w={348} h={204} url="dev-ashy.com" clipId="pf-clip">
        <rect x={26} y={46} width={348} height={176} fill="#0d0d0e" />
        <Tx x={48} y={63} size={8} fill={PAPER} weight={600}>
          Dev-Ashy
        </Tx>
        <Tx x={150} y={62} size={6.4} fill={PALE}>
          Work
        </Tx>
        <Tx x={184} y={62} size={6.4} fill={PALE}>
          Services
        </Tx>
        <Tx x={232} y={62} size={6.4} fill={PALE}>
          Pricing
        </Tx>
        <rect x={310} y={52} width={44} height={14} rx={7} fill="#d6ff3f" />
        <Tx x={332} y={61.5} size={5.8} fill="#101010" anchor="middle" weight={600}>
          Hire me
        </Tx>

        <Tx x={48} y={92} size={15} fill={PAPER} weight={500} spacing="-0.02em">
          I build software
        </Tx>
        <Tx x={48} y={110} size={15} fill={PAPER} weight={500} spacing="-0.02em">
          that
        </Tx>
        <Tx x={79} y={110} size={16} fill="#d6ff3f" family="serif">
          ships
        </Tx>
        <Tx x={48} y={124} size={6.4} fill={PALE}>
          Mobile apps, desktop tools and AI systems
        </Tx>
        <Tx x={48} y={133} size={6.4} fill={PALE}>
          for small teams that need to move fast.
        </Tx>
        <rect x={48} y={142} width={54} height={14} rx={7} fill="#d6ff3f" />
        <Tx x={75} y={151.5} size={5.6} fill="#121212" anchor="middle" weight={600}>
          Start a project
        </Tx>
        <rect x={108} y={142} width={46} height={14} rx={7} fill="none" stroke="#33342f" />
        <Tx x={131} y={151.5} size={5.6} fill="#d9d6cc" anchor="middle">
          See the work
        </Tx>

        <rect x={236} y={78} width={118} height={64} rx={7} fill="#141516" stroke="#2a2b28" />
        <Tx x={246} y={91} size={5.4} fill={PALE} spacing="0.08em">
          CURRENTLY
        </Tx>
        <Tx x={246} y={104} size={6} fill="#e9e6dc">
          Founder, Dev-Ashy Ltd
        </Tx>
        <Tx x={246} y={115} size={6} fill="#e9e6dc">
          Mobile · Desktop · AI
        </Tx>
        <Tx x={246} y={126} size={6} fill="#e9e6dc">
          1–4 weeks per build
        </Tx>
        <circle cx={348} cy={88} r={2.2} fill="#d6ff3f" />
        <Tx x={344} y={90.5} size={5} fill="#d6ff3f" anchor="end">
          OPEN
        </Tx>

        {[
          { label: 'Trinity Clinic', tag: 'Client build' },
          { label: 'Gold Scalper', tag: 'In build' },
          { label: '24 projects', tag: 'Roadmap' },
        ].map((card, i) => (
          <g key={card.label}>
            <rect
              x={48 + i * 104}
              y={168}
              width={96}
              height={42}
              rx={5}
              fill="#151517"
              stroke="#292a27"
            />
            <rect x={48 + i * 104} y={168} width={96} height={16} rx={5} fill="#1d1e1b" />
            <Tx x={56 + i * 104} y={179} size={5.2} fill="#9b9c92" family="mono">
              {card.tag}
            </Tx>
            <Tx x={56 + i * 104} y={196} size={6.6} fill={PAPER} weight={500}>
              {card.label}
            </Tx>
            <rect
              x={56 + i * 104}
              y={201}
              width={i === 2 ? 40 : 56}
              height={2.4}
              rx={1.2}
              fill="#3a3b36"
            />
          </g>
        ))}
      </AppWindow>
    </g>
  )
}

function TrinityClinic() {
  return (
    <g>
      <Backdrop id="tri-bg" base="#101210" glow="#3c5542" opacity={0.55} />
      <AppWindow x={28} y={22} w={344} h={196} light url="trinityclinic.ng" clipId="tri-clip">
        <rect x={28} y={50} width={344} height={168} fill={PAPER} />
        <Tx x={50} y={68} size={9} fill="#2f4d3a" family="serif">
          Trinity Clinic
        </Tx>
        <Tx x={160} y={67} size={6} fill="#6f7268">
          Services
        </Tx>
        <Tx x={200} y={67} size={6} fill="#6f7268">
          Doctors
        </Tx>
        <Tx x={240} y={67} size={6} fill="#6f7268">
          Visit
        </Tx>
        <rect x={310} y={56} width={42} height={15} rx={7.5} fill="#2f4d3a" />
        <Tx x={331} y={65.5} size={5.4} fill="#f7f4ec" anchor="middle" weight={600}>
          Book now
        </Tx>

        <Tx x={50} y={89} size={5.4} fill="#6f7268" spacing="0.1em">
          FAMILY PRACTICE · LEKKI
        </Tx>
        <Tx x={50} y={106} size={15} fill="#23241f" family="serif">
          Care that fits
        </Tx>
        <Tx x={50} y={122} size={15} fill="#23241f" family="serif">
          your day.
        </Tx>
        <Tx x={50} y={136} size={6.2} fill="#6f7268">
          Same-week appointments, honest advice and
        </Tx>
        <Tx x={50} y={145} size={6.2} fill="#6f7268">
          a doctor who remembers your name.
        </Tx>
        <rect x={50} y={154} width={62} height={16} rx={8} fill="#2f4d3a" />
        <Tx x={81} y={164} size={5.6} fill="#f7f4ec" anchor="middle" weight={600}>
          Book a visit
        </Tx>
        <Tx x={120} y={164} size={5.6} fill="#4a4c44">
          Call the clinic
        </Tx>

        <rect x={232} y={82} width={120} height={106} rx={8} fill="#fbf8f1" stroke="#ddd6c6" />
        <Tx x={244} y={96} size={5.2} fill="#7a7c72">
          NEXT AVAILABLE
        </Tx>
        <Tx x={244} y={110} size={10} fill="#23241f" weight={600}>
          Today · 4:20 PM
        </Tx>
        <line x1={244} y1={118} x2={340} y2={118} stroke="#e4ddcd" />
        <circle cx={254} cy={134} r={9} fill="#dce7dc" />
        <Tx x={254} y={137} size={6.4} fill="#2f4d3a" anchor="middle" weight={600}>
          AB
        </Tx>
        <Tx x={268} y={132} size={6.4} fill="#23241f" weight={500}>
          Dr. A. Bello
        </Tx>
        <Tx x={268} y={141} size={5.4} fill="#7a7c72">
          General practice
        </Tx>
        <rect x={244} y={152} width={96} height={16} rx={8} fill="#2f4d3a" />
        <Tx x={292} y={162.5} size={5.6} fill="#f7f4ec" anchor="middle" weight={600}>
          Reserve this slot
        </Tx>
        <Tx x={244} y={180} size={5.2} fill="#7a7c72">
          No payment needed to book
        </Tx>

        <line x1={50} y1={190} x2={340} y2={190} stroke="#e4ddcd" />
        <Tx x={50} y={203} size={5.2} fill="#7a7c72">
          Mon–Sat · 8am–6pm
        </Tx>
        <Tx x={160} y={203} size={5.2} fill="#7a7c72">
          Walk-ins welcome
        </Tx>
        <Tx x={250} y={203} size={5.2} fill="#2f4d3a">
          New patients accepted
        </Tx>
      </AppWindow>
    </g>
  )
}

function TradingBot() {
  const candles = [
    [46, 112, 18, true],
    [62, 118, 24, false],
    [78, 104, 14, true],
    [94, 98, 20, true],
    [110, 108, 22, false],
    [126, 94, 16, true],
    [142, 88, 26, true],
    [158, 100, 18, false],
    [174, 86, 20, true],
    [190, 78, 14, true],
    [206, 90, 24, false],
    [222, 74, 18, true],
    [238, 82, 12, true],
  ] as const

  return (
    <g>
      <Backdrop id="tr-bg" base="#0b0c0d" glow="#3b3324" opacity={0.55} />
      <AppWindow x={24} y={18} w={352} h={204} title="Gold Scalper — XAUUSD" clipId="tr-clip">
        <rect x={24} y={46} width={352} height={176} fill="#101113" />
        <Tx x={42} y={64} size={8} fill="#e8e5dc" weight={600}>
          XAUUSD · M5
        </Tx>
        <Tx x={106} y={64} size={6} fill="#8b8d87">
          2,341.20
        </Tx>
        <Tx x={142} y={64} size={5.6} fill="#7f9b72">
          +0.42%
        </Tx>
        <rect x={316} y={54} width={46} height={13} rx={6.5} fill="#191a1d" stroke="#303237" />
        <circle cx={324} cy={60.5} r={2} fill="#7f9b72" />
        <Tx x={330} y={63} size={5.2} fill="#b9bbb4">
          London
        </Tx>

        {[80, 104, 128, 152].map((y) => (
          <line key={y} x1={42} y1={y} x2={258} y2={y} stroke="#1c1e21" />
        ))}
        {candles.map(([x, y, h, up], i) => (
          <g key={i}>
            <line
              x1={x}
              y1={y - 6}
              x2={x}
              y2={y + h + 5}
              stroke={up ? '#6f9070' : '#a8655a'}
              strokeWidth={1}
            />
            <rect
              x={x - 4}
              y={y}
              width={8}
              height={h}
              rx={1}
              fill={up ? '#6f9070' : '#a8655a'}
              opacity={0.9}
            />
          </g>
        ))}
        {[80, 104, 128, 152].map((y, i) => (
          <Tx key={y} x={262} y={y + 2} size={4.8} fill="#666861" family="mono">
            {['2344.0', '2342.0', '2340.0', '2338.0'][i]}
          </Tx>
        ))}

        <rect x={282} y={76} width={102} height={78} rx={6} fill="#151619" stroke="#2a2c30" />
        <Tx x={292} y={90} size={5.2} fill="#8b8d87">
          OPEN POSITION
        </Tx>
        <Tx x={292} y={104} size={8} fill="#dfe6d6" weight={600}>
          BUY 0.10
        </Tx>
        <Tx x={374} y={104} size={7} fill="#8fb384" anchor="end" weight={600}>
          +$42.60
        </Tx>
        {[
          ['Entry', '2,341.20'],
          ['Stop', '2,338.40'],
          ['Target', '2,346.80'],
        ].map(([label, value], i) => (
          <g key={label}>
            <Tx x={292} y={118 + i * 11} size={5.2} fill="#7c7e78">
              {label}
            </Tx>
            <Tx x={374} y={118 + i * 11} size={5.2} fill="#c9cbc4" anchor="end" family="mono">
              {value}
            </Tx>
          </g>
        ))}
        <rect x={292} y={162} width={82} height={14} rx={7} fill="#202226" stroke="#34363b" />
        <Tx x={333} y={171.5} size={5.2} fill="#b9bbb4" anchor="middle">
          Close position
        </Tx>

        <line x1={42} y1={182} x2={374} y2={182} stroke="#25272b" />
        <Tx x={42} y={196} size={5.2} fill="#71736d" family="mono">
          London session · 09:41 UTC · connected
        </Tx>
        <Tx x={374} y={196} size={5.2} fill="#8fb384" anchor="end" family="mono">
          auto-trading on
        </Tx>
        <Tx x={42} y={209} size={5.2} fill="#5f615b" family="mono">
          09:41:22  entry filled  0.10 lots
        </Tx>
      </AppWindow>
    </g>
  )
}

function Todo() {
  const tasks = [
    { title: 'Send clinic invoice', meta: 'Client work', done: true },
    { title: 'Review trade log', meta: 'Personal', done: true },
    { title: 'Draft project brief', meta: 'Today', done: false },
    { title: 'Call Daniel back', meta: 'Personal', done: false },
  ]
  return (
    <g>
      <Backdrop id="todo-bg" base="#10100e" glow="#3f4a31" opacity={0.55} />
      <Phone x={134} y={10} w={132} h={220} clipId="todo-clip">
        <StatusBar x={138} y={4} w={124} />
        <Tx x={148} y={48} size={15} fill={INK} weight={600} spacing="-0.02em">
          Today
        </Tx>
        <Tx x={148} y={59} size={6} fill={DIM}>
          Tuesday, 4 November
        </Tx>
        <circle cx={250} cy={43} r={8} fill="#e4dfd1" />
        <Tx x={250} y={46} size={5.8} fill="#4d4f46" anchor="middle" weight={600}>
          AR
        </Tx>

        <Tx x={148} y={76} size={5.4} fill={DIM}>
          2 of 4 done
        </Tx>
        <rect x={148} y={81} width={102} height={3} rx={1.5} fill="#e6e0d2" />
        <rect x={148} y={81} width={51} height={3} rx={1.5} fill="#6f8b62" />

        {tasks.map((task, i) => (
          <g key={task.title}>
            <circle
              cx={154}
              cy={102 + i * 26}
              r={5.4}
              fill={task.done ? '#6f8b62' : 'none'}
              stroke={task.done ? '#6f8b62' : '#c9c2b2'}
            />
            {task.done ? (
              <path
                d={`M151.5 ${102 + i * 26} l1.8 1.8 l3.4 -3.6`}
                stroke="#fbf8f2"
                strokeWidth={1.2}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}
            <Tx
              x={166}
              y={100 + i * 26}
              size={7.2}
              fill={task.done ? '#9a978c' : '#2a2b26'}
              weight={500}
            >
              {task.title}
            </Tx>
            <Tx x={166} y={109 + i * 26} size={5.2} fill="#a5a297">
              {task.meta}
            </Tx>
            <line x1={148} y1={116 + i * 26} x2={250} y2={116 + i * 26} stroke="#eee8dc" />
          </g>
        ))}

        <line x1={138} y1={204} x2={262} y2={204} stroke="#e6dfd1" />
        {['Today', 'Upcoming', 'Done'].map((tab, i) => (
          <g key={tab}>
            <circle cx={156 + i * 38} cy={212} r={2} fill={i === 0 ? '#6f8b62' : '#c3bdaf'} />
            <Tx x={156 + i * 38} y={222} size={4.8} fill={i === 0 ? '#3d4b36' : '#a5a297'} anchor="middle">
              {tab}
            </Tx>
          </g>
        ))}
      </Phone>
    </g>
  )
}

function Calculator() {
  const keys = [
    ['AC', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '−'],
    ['1', '2', '3', '+'],
    ['.', '0', '⌫', '='],
  ]
  return (
    <g>
      <Backdrop id="calc-bg" base="#10100e" glow="#4a3a2a" opacity={0.55} />
      <Phone x={136} y={10} w={128} h={220} clipId="calc-clip">
        <StatusBar x={140} y={4} w={120} />
        <Tx x={148} y={48} size={5.4} fill={DIM}>
          Calculator
        </Tx>
        <Tx x={252} y={56} size={7} fill="#a5a297" anchor="end" family="mono">
          1,240.5 × 3
        </Tx>
        <Tx x={252} y={82} size={21} fill={INK} anchor="end" weight={400} spacing="-0.02em">
          3,721.50
        </Tx>

        {keys.map((row, rowIndex) =>
          row.map((key, colIndex) => {
            const isEquals = key === '='
            const isOperator = ['÷', '×', '−', '+', '='].includes(key)
            const isUtility = ['AC', '±', '%'].includes(key)
            return (
              <g key={`${rowIndex}-${colIndex}`}>
                <rect
                  x={146 + colIndex * 27}
                  y={95 + rowIndex * 22}
                  width={23}
                  height={18}
                  rx={5}
                  fill={isEquals ? '#b4674a' : isOperator ? '#eadfd0' : isUtility ? '#e9e4d8' : '#f5f1e7'}
                />
                <Tx
                  x={157.5 + colIndex * 27}
                  y={107 + rowIndex * 22}
                  size={isUtility ? 6.4 : 9}
                  fill={isEquals ? '#fbf8f2' : isOperator ? '#8a4a34' : '#2a2b26'}
                  anchor="middle"
                  weight={isOperator ? 600 : 400}
                >
                  {key}
                </Tx>
              </g>
            )
          }),
        )}
        <line x1={140} y1={208} x2={260} y2={208} stroke="#e6dfd1" />
        <Tx x={200} y={220} size={5} fill="#a5a297" anchor="middle">
          Keyboard supported
        </Tx>
      </Phone>
    </g>
  )
}

function QrGenerator() {
  const modules: [number, number][] = []
  for (let row = 0; row < 21; row += 1) {
    for (let col = 0; col < 21; col += 1) {
      const finder =
        (row < 7 && col < 7) || (row < 7 && col > 13) || (row > 13 && col < 7)
      if (finder) continue
      if ((row * 7 + col * 13 + row * col) % 5 < 2) modules.push([row, col])
    }
  }

  return (
    <g>
      <Backdrop id="qr-bg" base="#0d0e0c" glow="#3b4433" opacity={0.5} />
      <AppWindow x={30} y={22} w={340} h={196} light url="qr.dev-ashy.com" clipId="qr-clip">
        <rect x={30} y={50} width={340} height={168} fill={PAPER} />
        <Tx x={48} y={68} size={9} fill={INK} weight={600}>
          QR Studio
        </Tx>
        <Tx x={352} y={67} size={5.4} fill="#7f7c72" anchor="end">
          New code
        </Tx>

        <Tx x={48} y={88} size={5.2} fill="#7f7c72">
          DESTINATION
        </Tx>
        <rect x={48} y={94} width={152} height={22} rx={6} fill="#fbf8f1" stroke="#dcd5c6" />
        <Tx x={58} y={108} size={6.4} fill="#33342e" family="mono">
          dev-ashy.com/work
        </Tx>

        <Tx x={48} y={132} size={5.2} fill="#7f7c72">
          STYLE
        </Tx>
        <rect x={48} y={138} width={44} height={15} rx={7.5} fill="#e9e3d6" />
        <Tx x={70} y={148} size={5.4} fill="#33342e" anchor="middle">
          Square
        </Tx>
        <rect x={96} y={138} width={48} height={15} rx={7.5} fill="#fff" stroke="#dcd5c6" />
        <Tx x={120} y={148} size={5.4} fill="#7f7c72" anchor="middle">
          Rounded
        </Tx>
        <rect x={48} y={162} width={86} height={18} rx={9} fill={INK} />
        <Tx x={91} y={173.5} size={5.6} fill={PAPER} anchor="middle" weight={500}>
          Download PNG
        </Tx>
        <Tx x={48} y={198} size={5.2} fill="#8f8c81">
          No account. No expiry. Nothing tracked.
        </Tx>

        <rect x={222} y={66} width={122} height={132} rx={8} fill="#fff" stroke="#e1dacb" />
        <g transform="translate(243 78)">
          {modules.map(([row, col], i) => (
            <rect
              key={i}
              x={col * 4}
              y={row * 4}
              width={3.4}
              height={3.4}
              fill="#1f201c"
            />
          ))}
          {[
            [0, 0],
            [14, 0],
            [0, 14],
          ].map(([col, row], i) => (
            <g key={i}>
              <rect
                x={col * 4}
                y={row * 4}
                width={28}
                height={28}
                fill="none"
                stroke="#1f201c"
                strokeWidth={3.4}
              />
              <rect x={col * 4 + 8} y={row * 4 + 8} width={12} height={12} fill="#1f201c" />
            </g>
          ))}
        </g>
        <Tx x={283} y={184} size={5.4} fill="#7f7c72" anchor="middle">
          Scan to open the work page
        </Tx>
      </AppWindow>
    </g>
  )
}

function Finance() {
  const bars = [24, 38, 30, 46, 34, 52, 40]
  return (
    <g>
      <Backdrop id="fin-bg" base="#0e0f0d" glow="#3e4a34" opacity={0.5} />
      <AppWindow x={26} y={20} w={348} h={200} light url="app.money.local" clipId="fin-clip">
        <rect x={26} y={48} width={348} height={172} fill={PAPER} />
        <Tx x={44} y={68} size={10} fill={INK} weight={600}>
          Overview
        </Tx>
        <Tx x={356} y={67} size={5.6} fill="#7f7c72" anchor="end">
          November 2026
        </Tx>

        <rect x={44} y={78} width={148} height={46} rx={7} fill="#ece6d8" />
        <Tx x={56} y={92} size={5.2} fill="#7f7c72">
          TOTAL BALANCE
        </Tx>
        <Tx x={56} y={108} size={14} fill={INK} weight={600} spacing="-0.02em">
          $4,820.50
        </Tx>
        <Tx x={56} y={118} size={5.2} fill="#5f7a53">
          +$312.40 this month
        </Tx>

        <rect x={202} y={78} width={154} height={46} rx={7} fill="#fbf8f1" stroke="#e1dacb" />
        <Tx x={214} y={92} size={5.2} fill="#7f7c72">
          SAVED
        </Tx>
        <Tx x={214} y={108} size={12} fill={INK} weight={600}>
          $940.00
        </Tx>
        <Tx x={214} y={118} size={5.2} fill="#7f7c72">
          Goal · $1,500
        </Tx>

        <rect x={44} y={132} width={148} height={78} rx={7} fill="#fbf8f1" stroke="#e1dacb" />
        <Tx x={56} y={146} size={5.2} fill="#7f7c72">
          CASH FLOW
        </Tx>
        {bars.map((height, i) => (
          <rect
            key={i}
            x={58 + i * 18}
            y={196 - height}
            width={11}
            height={height}
            rx={2}
            fill={i === bars.length - 1 ? '#5f7a53' : '#cfc9ba'}
          />
        ))}
        <line x1={56} y1={197} x2={182} y2={197} stroke="#e1dacb" />
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
          <Tx key={i} x={63.5 + i * 18} y={204} size={4.4} fill="#a5a297" anchor="middle">
            {day}
          </Tx>
        ))}

        <rect x={202} y={132} width={154} height={78} rx={7} fill="#fbf8f1" stroke="#e1dacb" />
        <Tx x={214} y={146} size={5.2} fill="#7f7c72">
          WHERE IT WENT
        </Tx>
        {[
          ['Housing', '1,200', 72],
          ['Food', '420', 30],
          ['Transport', '180', 14],
          ['Subscriptions', '64', 6],
        ].map(([label, value, width], i) => (
          <g key={label}>
            <Tx x={214} y={160 + i * 12} size={5.2} fill="#5c5d55">
              {label}
            </Tx>
            <Tx x={344} y={160 + i * 12} size={5.2} fill="#33342e" anchor="end" family="mono">
              {value}
            </Tx>
            <rect x={214} y={163 + i * 12} width={Number(width)} height={1.6} rx={0.8} fill="#b9c4ac" />
          </g>
        ))}
      </AppWindow>
    </g>
  )
}

function Chat() {
  return (
    <g>
      <Backdrop id="chat-bg" base="#0d0e0c" glow="#39453b" opacity={0.5} />
      <AppWindow x={24} y={18} w={352} h={204} light url="chat.tebashi.local" clipId="chat-clip">
        <rect x={24} y={46} width={352} height={176} fill={PAPER} />
        <rect x={24} y={46} width={104} height={176} fill="#ece6d9" />
        <Tx x={38} y={66} size={7.4} fill={INK} weight={600}>
          Tebashi
        </Tx>
        <Tx x={38} y={88} size={5.2} fill="#8f8c81">
          CHANNELS
        </Tx>
        {['# general', '# build-log', '# design'].map((channel, i) => (
          <g key={channel}>
            <rect
              x={32}
              y={94 + i * 15}
              width={88}
              height={13}
              rx={4}
              fill={i === 1 ? '#dcd5c5' : 'none'}
            />
            <Tx
              x={40}
              y={103 + i * 15}
              size={5.6}
              fill={i === 1 ? '#33342e' : '#7f7c72'}
              weight={i === 1 ? 500 : 400}
            >
              {channel}
            </Tx>
          </g>
        ))}
        <Tx x={38} y={154} size={5.2} fill="#8f8c81">
          DIRECT
        </Tx>
        {['Sam O.', 'Ada'].map((name, i) => (
          <g key={name}>
            <circle cx={42} cy={166 + i * 15} r={4.6} fill={i === 0 ? '#c7b8a0' : '#b7c5ad'} />
            <Tx x={51} y={168 + i * 15} size={5.6} fill="#5c5d55">
              {name}
            </Tx>
          </g>
        ))}

        <Tx x={142} y={66} size={7.4} fill={INK} weight={600}>
          # build-log
        </Tx>
        <circle cx={354} cy={63} r={1.8} fill="#6f8b62" />
        <Tx x={348} y={66} size={5} fill="#7f7c72" anchor="end">
          3 online
        </Tx>
        <line x1={128} y1={76} x2={376} y2={76} stroke="#e4ddcd" />

        <circle cx={144} cy={92} r={7.4} fill="#c7b8a0" />
        <Tx x={144} y={94.5} size={5.6} fill="#4b3f30" anchor="middle" weight={600}>
          S
        </Tx>
        <Tx x={157} y={91} size={6} fill={INK} weight={600}>
          Sam O.
        </Tx>
        <Tx x={180} y={91} size={4.8} fill="#a5a297">
          09:38
        </Tx>
        <Tx x={157} y={102} size={6} fill="#4c4d45">
          Deploy finished. Build took 12 seconds.
        </Tx>

        <circle cx={144} cy={122} r={7.4} fill="#b7c5ad" />
        <Tx x={144} y={124.5} size={5.6} fill="#3a4a33" anchor="middle" weight={600}>
          A
        </Tx>
        <Tx x={157} y={121} size={6} fill={INK} weight={600}>
          Ada
        </Tx>
        <Tx x={174} y={121} size={4.8} fill="#a5a297">
          09:39
        </Tx>
        <Tx x={157} y={132} size={6} fill="#4c4d45">
          Clinic page is live on staging. Booking flow
        </Tx>
        <Tx x={157} y={141} size={6} fill="#4c4d45">
          works on my phone.
        </Tx>

        <rect x={228} y={154} width={132} height={30} rx={9} fill="#e4ecd9" />
        <Tx x={240} y={166} size={6} fill="#3f4d36">
          Nice. I&apos;ll review after lunch and
        </Tx>
        <Tx x={240} y={176} size={6} fill="#3f4d36">
          send the client the link.
        </Tx>

        <rect x={142} y={196} width={220} height={17} rx={8.5} fill="#fbf8f1" stroke="#ddd6c6" />
        <Tx x={152} y={207} size={5.6} fill="#a5a297">
          Message #build-log
        </Tx>
        <circle cx={352} cy={204.5} r={6} fill="#6f8b62" />
        <path d="M349 204.5 l6 0 M352 201.5 l3 3 l-3 3" stroke="#fbf8f2" strokeWidth={0.9} fill="none" />
      </AppWindow>
    </g>
  )
}

function AlgorithmVisualizer() {
  const bars = [42, 64, 52, 76, 40, 84, 58, 68, 48, 72]
  return (
    <g>
      <Backdrop id="alg-bg" base="#0d0e0c" glow="#384437" opacity={0.5} />
      <AppWindow x={26} y={20} w={348} h={200} light url="sort.visual.local" clipId="alg-clip">
        <rect x={26} y={48} width={348} height={172} fill={PAPER} />
        <Tx x={44} y={68} size={8} fill={INK} weight={600}>
          Bubble sort
        </Tx>
        <Tx x={100} y={68} size={5.6} fill="#8f8c81">
          · step 14
        </Tx>
        <g>
          <circle cx={286} cy={64} r={7} fill={INK} />
          <path d="M284 61 l5 3 l-5 3 Z" fill={PAPER} />
          <circle cx={306} cy={64} r={7} fill="none" stroke="#d6cfc0" />
          <path d="M303 61 l6 3 l-6 3 Z" fill="#7f7c72" />
          <circle cx={326} cy={64} r={7} fill="none" stroke="#d6cfc0" />
          <path d="M323 62 h6 M326 59 v6" stroke="#7f7c72" strokeWidth={1} />
        </g>

        <rect x={44} y={80} width={200} height={98} rx={6} fill="#fbf8f1" stroke="#e1dacb" />
        <line x1={56} y1={166} x2={232} y2={166} stroke="#e1dacb" />
        {bars.map((height, i) => (
          <rect
            key={i}
            x={58 + i * 17}
            y={166 - height}
            width={12}
            height={height}
            rx={2}
            fill={i === 4 || i === 5 ? '#b4674a' : '#c3cabb'}
          />
        ))}
        {bars.map((height, i) => (
          <Tx
            key={i}
            x={64 + i * 17}
            y={173}
            size={4.2}
            fill="#a5a297"
            anchor="middle"
            family="mono"
          >
            {height}
          </Tx>
        ))}

        <rect x={252} y={80} width={104} height={98} rx={6} fill="#f2ede2" />
        <Tx x={262} y={94} size={4.8} fill="#8f8c81" family="mono">
          PSEUDOCODE
        </Tx>
        {[
          'for i from 0 to n:',
          '  for j from 0 to n-i:',
          '    if a[j] > a[j+1]:',
          '      swap(a[j], a[j+1])',
          '    end',
          '  end',
          'end',
        ].map((line, i) => (
          <Tx
            key={i}
            x={262}
            y={106 + i * 9.5}
            size={4.6}
            fill={i === 2 ? '#8a4a34' : '#6d6e66'}
            family="mono"
          >
            {line}
          </Tx>
        ))}

        <line x1={44} y1={190} x2={356} y2={190} stroke="#e4ddcd" />
        <Tx x={44} y={203} size={5.2} fill="#8f8c81">
          14 of 45 steps · 38 comparisons · 12 swaps
        </Tx>
        <Tx x={356} y={203} size={5.2} fill="#5f7a53" anchor="end">
          1.2× speed
        </Tx>
      </AppWindow>
    </g>
  )
}

function Editor() {
  return (
    <g>
      <Backdrop id="ed-bg" base="#0e0f0d" glow="#3c4538" opacity={0.5} />
      <AppWindow x={26} y={20} w={348} h={200} light title="notes.md — Editor" clipId="ed-clip">
        <rect x={26} y={48} width={348} height={172} fill={PAPER} />
        <Tx x={44} y={66} size={5.6} fill="#7f7c72" family="mono">
          notes.md
        </Tx>
        <circle cx={338} cy={63} r={1.8} fill="#6f8b62" />
        <Tx x={332} y={66} size={5} fill="#7f7c72" anchor="end">
          Saved
        </Tx>
        <line x1={198} y1={48} x2={198} y2={220} stroke="#e4ddcd" />
        <line x1={26} y1={74} x2={374} y2={74} stroke="#e4ddcd" />

        {[
          ['#', ' Shipping log'],
          ['-', ' Clinic build: staging'],
          ['-', ' Bot: flat, no trades'],
          ['**', 'Focus** for tomorrow'],
          ['1.', ' Review bot logs'],
          ['2.', ' Send the invoice'],
          ['', ''],
          ['>', ' Ship the small thing first.'],
        ].map(([mark, text], i) => (
          <g key={i}>
            <Tx x={44} y={90 + i * 15} size={5.6} fill="#b1ada2" family="mono">
              {mark}
            </Tx>
            <Tx
              x={62}
              y={90 + i * 15}
              size={5.8}
              fill={i === 0 ? '#2b2c27' : i === 7 ? '#7f7c72' : '#4c4d45'}
              weight={i === 3 ? 600 : 400}
              family={i === 0 || i === 7 ? 'mono' : 'sans'}
            >
              {text}
            </Tx>
          </g>
        ))}
        <rect x={62} y={166} width={1} height={9} fill="#b4674a" />

        <Tx x={216} y={90} size={12} fill={INK} family="serif">
          Shipping log
        </Tx>
        <line x1={216} y1={96} x2={356} y2={96} stroke="#e4ddcd" />
        {['Clinic build: staging', 'Bot: flat, no trades'].map((line, i) => (
          <g key={line}>
            <circle cx={220} cy={106 + i * 11} r={1.4} fill="#7f7c72" />
            <Tx x={228} y={108 + i * 11} size={5.6} fill="#4c4d45">
              {line}
            </Tx>
          </g>
        ))}
        <Tx x={216} y={130} size={5.6} fill="#2b2c27" weight={600}>
          Focus for tomorrow
        </Tx>
        {['Review bot logs', 'Send the invoice'].map((line, i) => (
          <Tx key={line} x={220} y={142 + i * 11} size={5.6} fill="#4c4d45">
            {i + 1}. {line}
          </Tx>
        ))}
        <line x1={216} y1={158} x2={232} y2={158} stroke="#c9c2b2" />
        <Tx x={216} y={170} size={5.6} fill="#7f7c72" family="serif">
          Ship the small thing first.
        </Tx>
        <Tx x={216} y={190} size={4.8} fill="#a5a297">
          Preview updates as you type
        </Tx>
      </AppWindow>
    </g>
  )
}

function AiCompanion() {
  return (
    <g>
      <Backdrop id="ai-bg" base="#0d0e0c" glow="#3c4a3b" opacity={0.55} />
      <AppWindow x={26} y={20} w={348} h={200} light url="companion.local" clipId="ai-clip">
        <rect x={26} y={48} width={348} height={172} fill={PAPER} />
        <rect x={268} y={48} width={106} height={172} fill="#ece6d9" />
        <circle cx={44} cy={64} r={7} fill="#b7c5ad" />
        <Tx x={44} y={66.5} size={5.6} fill="#3a4a33" anchor="middle" weight={600}>
          A
        </Tx>
        <Tx x={57} y={63} size={7} fill={INK} weight={600}>
          Ada
        </Tx>
        <circle cx={82} cy={60} r={1.6} fill="#6f8b62" />
        <Tx x={86} y={63} size={4.8} fill="#7f7c72">
          here
        </Tx>
        <line x1={26} y1={76} x2={268} y2={76} stroke="#e4ddcd" />

        <rect x={40} y={86} width={150} height={25} rx={7} fill="#fbf8f1" stroke="#e1dacb" />
        <Tx x={50} y={96} size={5.6} fill="#4c4d45">
          Morning. Want yesterday, short?
        </Tx>
        <Tx x={50} y={105} size={5.2} fill="#8f8c81">
          I kept the details.
        </Tx>

        <rect x={142} y={118} width={112} height={21} rx={7} fill="#e4ecd9" />
        <Tx x={198} y={131} size={5.6} fill="#3f4d36" anchor="middle">
          Short version.
        </Tx>

        <rect x={40} y={146} width={188} height={37} rx={7} fill="#fbf8f1" stroke="#e1dacb" />
        <Tx x={50} y={157} size={5.6} fill="#4c4d45">
          Invoice sent. Bot stayed flat. Two builds
        </Tx>
        <Tx x={50} y={166} size={5.6} fill="#4c4d45">
          left this week: docs and the HTTP server.
        </Tx>
        <Tx x={50} y={176} size={5} fill="#8f8c81">
          Same order as last time.
        </Tx>

        <rect x={40} y={196} width={208} height={16} rx={8} fill="#fbf8f1" stroke="#ddd6c6" />
        <Tx x={50} y={206} size={5.4} fill="#a5a297">
          Reply to Ada
        </Tx>

        <Tx x={280} y={66} size={5.2} fill="#8f8c81">
          MEMORY
        </Tx>
        {[
          'Prefers short answers',
          'Runs Dev-Ashy Ltd',
          'Works London hours',
          'Building 24 projects',
          'No calls before 10am',
        ].map((item, i) => (
          <g key={item}>
            <circle cx={284} cy={80 + i * 18} r={1.6} fill="#8fa482" />
            <Tx x={292} y={82 + i * 18} size={5.2} fill="#5c5d55">
              {item}
            </Tx>
          </g>
        ))}
        <line x1={280} y1={172} x2={362} y2={172} stroke="#ded7c7" />
        <Tx x={280} y={186} size={4.8} fill="#a5a297">
          Learned from this chat
        </Tx>
      </AppWindow>
    </g>
  )
}

function MultiPlatformBot() {
  const channels = [
    { name: 'Discord', handle: '@relay#4021', on: true, accent: '#7c8fa8' },
    { name: 'Telegram', handle: '@relay_bot', on: true, accent: '#7fa6a0' },
    { name: 'WhatsApp', handle: 'Not connected', on: false, accent: '#8f8f88' },
  ]
  return (
    <g>
      <Backdrop id="bot-bg" base="#0c0d0e" glow="#35424a" opacity={0.55} />
      <AppWindow x={26} y={20} w={348} h={200} title="Relay — channels" clipId="bot-clip">
        <rect x={26} y={48} width={348} height={172} fill="#121316" />
        <Tx x={44} y={68} size={8} fill="#e9e6dc" weight={600}>
          Channels
        </Tx>
        <rect x={300} y={57} width={56} height={14} rx={7} fill="#191b1e" stroke="#2e3135" />
        <circle cx={309} cy={64} r={2} fill="#7f9b72" />
        <Tx x={314} y={66.5} size={4.8} fill="#a9aba4">
          all normal
        </Tx>

        {channels.map((channel, i) => (
          <g key={channel.name}>
            <rect
              x={44}
              y={80 + i * 38}
              width={186}
              height={32}
              rx={6}
              fill="#17181b"
              stroke="#292b2f"
            />
            <circle cx={58} cy={96 + i * 38} r={8} fill={channel.accent} opacity={0.85} />
            <Tx
              x={58}
              y={98.5 + i * 38}
              size={6}
              fill="#141519"
              anchor="middle"
              weight={700}
            >
              {channel.name.charAt(0)}
            </Tx>
            <Tx x={72} y={94 + i * 38} size={6.2} fill="#dfdcd3" weight={500}>
              {channel.name}
            </Tx>
            <Tx x={72} y={103 + i * 38} size={5} fill={channel.on ? '#8b8d87' : '#6d6f69'}>
              {channel.handle}
            </Tx>
            <Toggle x={200} y={91 + i * 38} on={channel.on} />
            <circle cx={58} cy={112 + i * 38} r={2} fill={channel.on ? '#7f9b72' : '#5b5d57'} />
            <Tx x={64} y={114 + i * 38} size={4.4} fill="#6d6f69">
              {channel.on ? 'connected' : 'waiting for access'}
            </Tx>
          </g>
        ))}
        <Tx x={44} y={206} size={5} fill="#6d6f69">
          One service. Same answers on every channel.
        </Tx>

        <rect x={244} y={80} width={112} height={86} rx={6} fill="#17181b" stroke="#292b2f" />
        <Tx x={256} y={94} size={5} fill="#8b8d87">
          MESSAGES · 7 DAYS
        </Tx>
        <Tx x={256} y={108} size={11} fill="#e9e6dc" weight={600}>
          3,204
        </Tx>
        <polyline
          points="256,146 270,140 284,144 298,132 312,136 326,124 342,116"
          fill="none"
          stroke="#7f9b72"
          strokeWidth={1.4}
        />
        <circle cx={342} cy={116} r={2.4} fill="#7f9b72" />
        <line x1={256} y1={152} x2={344} y2={152} stroke="#292b2f" />
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
          <Tx key={i} x={258 + i * 14.5} y={161} size={4.2} fill="#6d6f69" anchor="middle">
            {day}
          </Tx>
        ))}
        <Tx x={256} y={184} size={4.6} fill="#6d6f69">
          98.6% delivered
        </Tx>
        <Tx x={256} y={193} size={4.6} fill="#6d6f69">
          Median reply 1.4s
        </Tx>
      </AppWindow>
    </g>
  )
}

function MyGit() {
  return (
    <g>
      <Backdrop id="git-bg" base="#0b0c0c" glow="#3c3a2c" opacity={0.5} />
      <AppWindow x={26} y={18} w={348} h={204} title="mygit — bash" clipId="git-clip">
        <rect x={26} y={46} width={348} height={176} fill="#121315" />
        {[
          ['$ mygit init', 'prompt'],
          ['Initialised empty repository in .mygit/', 'dim'],
          ['', 'dim'],
          ['$ mygit add .', 'prompt'],
          ['staged 4 files', 'dim'],
          ['', 'dim'],
          ['$ mygit commit -m "parse index entries"', 'prompt'],
          ['[main 3f7d4a1] parse index entries', 'out'],
          [' 4 files changed, 212 insertions(+)', 'dim'],
          ['', 'dim'],
          ['$ mygit log', 'prompt'],
          ['3f7d4a1  parse index entries     2m ago', 'out'],
          ['c40b8e2  write tree objects      1h ago', 'dim'],
          ['7d2e0a9  read blob contents      yesterday', 'dim'],
        ].map(([line, tone], i) => (
          <Tx
            key={i}
            x={42}
            y={64 + i * 11}
            size={6.4}
            fill={
              tone === 'prompt' ? '#a9c59a' : tone === 'out' ? '#d9d6cc' : '#777972'
            }
            family="mono"
          >
            {line}
          </Tx>
        ))}
      </AppWindow>
    </g>
  )
}

function MyRedis() {
  return (
    <g>
      <Backdrop id="redis-bg" base="#0c0c0c" glow="#43342f" opacity={0.5} />
      <AppWindow x={26} y={18} w={348} h={204} title="redis-cli — 6379" clipId="redis-clip">
        <rect x={26} y={46} width={348} height={176} fill="#121315" />
        <line x1={278} y1={46} x2={278} y2={222} stroke="#292b2f" />
        {[
          ['$ redis-cli -p 6379', '#a9c59a'],
          ['127.0.0.1:6379> SET user:1 "ashraf"', '#d9d6cc'],
          ['OK', '#777972'],
          ['127.0.0.1:6379> GET user:1', '#d9d6cc'],
          ['"ashraf"', '#b9d3aa'],
          ['127.0.0.1:6379> EXPIRE session 60', '#d9d6cc'],
          ['(integer) 1', '#777972'],
          ['127.0.0.1:6379> TTL session', '#d9d6cc'],
          ['(integer) 58', '#b9d3aa'],
          ['127.0.0.1:6379> DEL count', '#d9d6cc'],
          ['(integer) 1', '#777972'],
        ].map(([line, fill], i) => (
          <Tx key={i} x={40} y={64 + i * 12.5} size={6.2} fill={fill} family="mono">
            {line}
          </Tx>
        ))}
        <Tx x={40} y={212} size={5} fill="#5f615b" family="mono">
          in-memory · persistence on
        </Tx>

        <Tx x={290} y={64} size={4.8} fill="#6d6f69" family="mono">
          STATS
        </Tx>
        {[
          ['keys', '3'],
          ['hits', '1,204'],
          ['misses', '12'],
          ['avg', '0.4ms'],
          ['uptime', '6h 12m'],
        ].map(([label, value], i) => (
          <g key={label}>
            <Tx x={290} y={80 + i * 15} size={5} fill="#6d6f69" family="mono">
              {label}
            </Tx>
            <Tx x={362} y={80 + i * 15} size={5.6} fill="#d1cec4" anchor="end" family="mono">
              {value}
            </Tx>
          </g>
        ))}
        <rect x={290} y={164} width={72} height={26} rx={4} fill="#17181a" stroke="#292b2f" />
        <Tx x={298} y={175} size={4.6} fill="#8fa482" family="mono">
          TTL 58s
        </Tx>
        <rect x={298} y={179} width={56} height={2.4} rx={1.2} fill="#2b2d30" />
        <rect x={298} y={179} width={48} height={2.4} rx={1.2} fill="#7f9b72" />
      </AppWindow>
    </g>
  )
}

function HttpServer() {
  return (
    <g>
      <Backdrop id="http-bg" base="#0c0c0c" glow="#35423c" opacity={0.5} />
      <AppWindow x={26} y={18} w={206} h={204} title="server — :8080" clipId="http-clip">
        <rect x={26} y={46} width={206} height={176} fill="#121315" />
        {[
          ['$ ./server 8080', '#a9c59a'],
          ['listening on :8080', '#777972'],
          ['', '#777972'],
          ['GET /            200  1.4ms', '#d9d6cc'],
          ['GET /app.css     200  0.6ms', '#d9d6cc'],
          ['GET /main.js     404  0.3ms', '#b07a6d'],
          ['GET /main.js     200  0.8ms', '#d9d6cc'],
          ['GET /favicon.ico 200  0.2ms', '#d9d6cc'],
          ['', '#777972'],
          ['served 5 requests', '#777972'],
        ].map(([line, fill], i) => (
          <Tx key={i} x={38} y={64 + i * 13} size={5.6} fill={fill} family="mono">
            {line}
          </Tx>
        ))}
      </AppWindow>

      <g filter="url(#pa-shadow)">
        <rect x={246} y={40} width={128} height={152} rx={8} fill={PAPER} stroke="#d9d2c2" />
        <rect x={246} y={40} width={128} height={20} rx={8} fill="#ece6d9" />
        <rect x={246} y={52} width={128} height={8} fill="#ece6d9" />
        <circle cx={256} cy={50} r={1.8} fill="#c2bcae" />
        <circle cx={263} cy={50} r={1.8} fill="#c2bcae" />
        <rect x={274} y={44} width={92} height={12} rx={6} fill="#fbf8f1" />
        <Tx x={281} y={52.5} size={4.8} fill="#8f8c81" family="mono">
          localhost:8080
        </Tx>
        <Tx x={262} y={86} size={15} fill={INK} family="serif">
          It works.
        </Tx>
        <Tx x={262} y={100} size={5.6} fill="#6d6e66">
          A small server, built from the
        </Tx>
        <Tx x={262} y={109} size={5.6} fill="#6d6e66">
          socket up. No framework.
        </Tx>
        <rect x={262} y={120} width={52} height={13} rx={6.5} fill="#2f4d3a" />
        <Tx x={288} y={129} size={4.8} fill={PAPER} anchor="middle">
          GET /index.html
        </Tx>
        <line x1={262} y1={144} x2={358} y2={144} stroke="#e4ddcd" />
        <Tx x={262} y={157} size={4.6} fill="#8f8c81" family="mono">
          200 OK · 12ms
        </Tx>
        <Tx x={262} y={170} size={4.6} fill="#8f8c81" family="mono">
          text/html · 1.2 KB
        </Tx>
      </g>
    </g>
  )
}

function BitTorrent() {
  return (
    <g>
      <Backdrop id="bt-bg" base="#0c0c0d" glow="#3b3a2d" opacity={0.5} />
      <AppWindow x={26} y={18} w={348} h={204} title="torrent — debian-12.5.iso" clipId="bt-clip">
        <rect x={26} y={46} width={348} height={176} fill="#121315" />
        <Tx x={42} y={66} size={7.4} fill="#e8e5dc" weight={500}>
          debian-12.5.0-amd64.iso
        </Tx>
        <Tx x={358} y={66} size={7} fill="#a9c59a" anchor="end" weight={600}>
          64%
        </Tx>
        <rect x={42} y={74} width={316} height={5} rx={2.5} fill="#26282c" />
        <rect x={42} y={74} width={202} height={5} rx={2.5} fill="#7f9b72" />

        <Tx x={42} y={92} size={5} fill="#8b8d87" family="mono">
          ↓ 2.4 MB/s
        </Tx>
        <Tx x={118} y={92} size={5} fill="#8b8d87" family="mono">
          ↑ 180 KB/s
        </Tx>
        <Tx x={196} y={92} size={5} fill="#8b8d87" family="mono">
          14 peers
        </Tx>
        <Tx x={358} y={92} size={5} fill="#8b8d87" anchor="end" family="mono">
          812 / 1,264 pieces
        </Tx>

        <line x1={42} y1={100} x2={358} y2={100} stroke="#25272b" />
        <Tx x={42} y={112} size={4.6} fill="#6d6f69" family="mono">
          PEER
        </Tx>
        <Tx x={182} y={112} size={4.6} fill="#6d6f69" anchor="end" family="mono">
          DOWN
        </Tx>
        <Tx x={252} y={112} size={4.6} fill="#6d6f69" anchor="end" family="mono">
          UP
        </Tx>
        <Tx x={358} y={112} size={4.6} fill="#6d6f69" anchor="end" family="mono">
          STATE
        </Tx>
        {[
          ['peer 04 · 82.14', '1.2 MB/s', '24 KB/s', 'active'],
          ['peer 11 · 41.07', '620 KB/s', '48 KB/s', 'active'],
          ['peer 02 · 19.88', '410 KB/s', '12 KB/s', 'choked'],
          ['peer 07 · 63.21', '180 KB/s', '60 KB/s', 'active'],
          ['peer 15 · 90.44', '—', '—', 'idle'],
        ].map(([peer, down, up, state], i) => (
          <g key={peer}>
            <Tx x={42} y={126 + i * 14} size={5.2} fill="#b9bbb4" family="mono">
              {peer}
            </Tx>
            <Tx x={182} y={126 + i * 14} size={5.2} fill="#9b9d97" anchor="end" family="mono">
              {down}
            </Tx>
            <Tx x={252} y={126 + i * 14} size={5.2} fill="#9b9d97" anchor="end" family="mono">
              {up}
            </Tx>
            <Tx
              x={358}
              y={126 + i * 14}
              size={5.2}
              fill={state === 'active' ? '#8fb384' : '#6d6f69'}
              anchor="end"
              family="mono"
            >
              {state}
            </Tx>
          </g>
        ))}
        <line x1={42} y1={202} x2={358} y2={202} stroke="#25272b" />
        <Tx x={42} y={214} size={4.8} fill="#6d6f69" family="mono">
          piece 812 verified · no errors · 64% complete
        </Tx>
      </AppWindow>
    </g>
  )
}

function NeuralNetwork() {
  return (
    <g>
      <Backdrop id="nn-bg" base="#0d0e0c" glow="#3d423a" opacity={0.5} />
      <AppWindow x={26} y={20} w={348} h={200} light title="train.ipynb" clipId="nn-clip">
        <rect x={26} y={48} width={348} height={172} fill={PAPER} />
        <Tx x={44} y={64} size={5.4} fill="#7f7c72" family="mono">
          Python 3 · numpy only
        </Tx>
        <circle cx={352} cy={61} r={2} fill="#6f8b62" />
        <Tx x={346} y={64} size={4.8} fill="#7f7c72" anchor="end">
          kernel idle
        </Tx>

        <rect x={42} y={74} width={192} height={60} rx={5} fill="#f2ede2" />
        <Tx x={52} y={86} size={4.4} fill="#8f8c81" family="mono">
          In [4]
        </Tx>
        {[
          'for epoch in range(12):',
          '    loss = train_step(x, y)',
          '    print(epoch, round(loss, 4))',
        ].map((line, i) => (
          <Tx key={i} x={52} y={100 + i * 10} size={5} fill="#4c4d45" family="mono">
            {line}
          </Tx>
        ))}
        <rect x={42} y={140} width={192} height={50} rx={5} fill="#fbf8f1" stroke="#e1dacb" />
        <Tx x={52} y={152} size={4.4} fill="#8f8c81" family="mono">
          Out [4]
        </Tx>
        {[
          ['0', '0.6931'],
          ['4', '0.3124'],
          ['8', '0.1206'],
          ['11', '0.0842'],
        ].map(([epoch, loss], i) => (
          <Tx key={epoch} x={52} y={164 + i * 7} size={4.6} fill="#5c5d55" family="mono">
            {epoch.padStart(2, ' ')}   loss {loss}
          </Tx>
        ))}

        <rect x={246} y={74} width={112} height={104} rx={5} fill="#fbf8f1" stroke="#e1dacb" />
        <Tx x={256} y={88} size={4.8} fill="#8f8c81">
          TRAINING LOSS
        </Tx>
        <polyline
          points="256,108 270,120 284,112 298,128 312,120 326,138 340,132 348,146"
          fill="none"
          stroke="#7c8fa8"
          strokeWidth={1.3}
        />
        <polyline
          points="256,108 270,118 284,108 298,116 312,104 326,112 340,102 348,108"
          fill="none"
          stroke="#c3b8a4"
          strokeWidth={1}
          strokeDasharray="2 2"
        />
        <line x1={256} y1={160} x2={348} y2={160} stroke="#e1dacb" />
        <Tx x={256} y={171} size={4.4} fill="#8f8c81" family="mono">
          epoch 11 · lr 0.01
        </Tx>

        <line x1={42} y1={192} x2={358} y2={192} stroke="#e4ddcd" />
        <Tx x={44} y={205} size={5} fill="#7f7c72">
          94.2% test accuracy · 2 hidden layers · 128 units
        </Tx>
        <Tx x={356} y={205} size={5} fill="#5f7a53" anchor="end">
          trained in 4.8s
        </Tx>
      </AppWindow>
    </g>
  )
}

function CodeReview() {
  return (
    <g>
      <Backdrop id="cr-bg" base="#0d0e0d" glow="#3b4136" opacity={0.5} />
      <AppWindow x={26} y={20} w={348} h={200} light title="Review · #42" clipId="cr-clip">
        <rect x={26} y={48} width={348} height={172} fill={PAPER} />
        <Tx x={44} y={68} size={7.6} fill={INK} weight={600}>
          Guard the user lookup
        </Tx>
        <Tx x={356} y={67} size={5.2} fill="#7f7c72" anchor="end">
          dev-ashy / api · #42
        </Tx>
        <rect x={316} y={74} width={40} height={15} rx={7.5} fill="#e4ecd9" />
        <Tx x={336} y={84.5} size={5.6} fill="#3f4d36" anchor="middle" weight={600}>
          8 / 10
        </Tx>

        <rect x={44} y={96} width={196} height={104} rx={5} fill="#fbf8f1" stroke="#e1dacb" />
        {[
          ['', 'export function findUser(id) {', '#6d6e66'],
          ['-', '  return db.users[id].email', '#a8655a'],
          ['+', '  const user = db.users[id]', '#5f7a53'],
          ['+', '  if (!user) return null', '#5f7a53'],
          ['+', '  return user.email', '#5f7a53'],
          ['', '}', '#6d6e66'],
          ['', '', '#6d6e66'],
          ['', '// caller handles null', '#a5a297'],
        ].map(([sign, line, fill], i) => (
          <g key={i}>
            <Tx x={52} y={112 + i * 11} size={4.6} fill={fill} family="mono">
              {sign}
            </Tx>
            <Tx x={60} y={112 + i * 11} size={5} fill={fill} family="mono">
              {line}
            </Tx>
          </g>
        ))}

        <rect x={252} y={96} width={106} height={68} rx={5} fill="#f2ede2" />
        <circle cx={264} cy={108} r={6} fill="#b7c5ad" />
        <Tx x={264} y={110.5} size={5} fill="#3a4a33" anchor="middle" weight={600}>
          A
        </Tx>
        <Tx x={275} y={107} size={5.4} fill={INK} weight={600}>
          Ada
        </Tx>
        <Tx x={292} y={107} size={4.4} fill="#a5a297">
          2m
        </Tx>
        <Tx x={264} y={122} size={5} fill="#4c4d45">
          Guard looks right. Should we
        </Tx>
        <Tx x={264} y={131} size={5} fill="#4c4d45">
          log the missing id too?
        </Tx>
        <rect x={264} y={140} width={82} height={13} rx={6.5} fill="#fff" stroke="#dcd5c6" />
        <Tx x={305} y={149} size={4.4} fill="#7f7c72" anchor="middle">
          Reply
        </Tx>

        <rect x={252} y={172} width={106} height={28} rx={5} fill="#fbf8f1" stroke="#e1dacb" />
        <Tx x={262} y={184} size={4.6} fill="#8f8c81">
          FIX FIRST
        </Tx>
        <Tx x={262} y={194} size={4.8} fill="#4c4d45">
          Log the unknown id
        </Tx>
        <Tx x={44} y={212} size={4.8} fill="#8f8c81">
          0 blockers · 1 suggestion · 2 files changed
        </Tx>
      </AppWindow>
    </g>
  )
}

function SystemMonitor() {
  const rows = [
    { label: 'CPU', value: 62, tone: '#7f9b72', points: '256,78 264,74 272,80 280,72 288,76 296,70 304,74 312,68 320,72 328,66 336,70 344,64' },
    { label: 'Memory', value: 48, tone: '#8a94a8', points: '256,96 264,94 272,98 280,92 288,96 296,90 304,94 312,88 320,92 328,90 336,86 344,88' },
    { label: 'Disk', value: 74, tone: '#b09a6f', points: '256,114 264,112 272,114 280,110 288,112 296,108 304,110 312,106 320,108 328,104 336,106 344,102' },
  ]
  return (
    <g>
      <Backdrop id="sys-bg" base="#0b0c0d" glow="#343d44" opacity={0.55} />
      <AppWindow x={26} y={20} w={348} h={200} title="Activity — this machine" clipId="sys-clip">
        <rect x={26} y={48} width={348} height={172} fill="#121316" />
        <Tx x={44} y={68} size={8} fill="#e9e6dc" weight={600}>
          System
        </Tx>
        <circle cx={330} cy={63} r={2} fill="#7f9b72" />
        <Tx x={336} y={66} size={4.8} fill="#a9aba4">
          live
        </Tx>
        <Tx x={356} y={66} size={4.8} fill="#6d6f69" anchor="end">
          09:41
        </Tx>

        {rows.map((row, i) => (
          <g key={row.label}>
            <Tx x={44} y={86 + i * 20} size={5.4} fill="#9b9d97">
              {row.label}
            </Tx>
            <rect x={80} y={80 + i * 20} width={130} height={3.4} rx={1.7} fill="#25272b" />
            <rect
              x={80}
              y={80 + i * 20}
              width={(row.value / 100) * 130}
              height={3.4}
              rx={1.7}
              fill={row.tone}
            />
            <Tx x={216} y={86 + i * 20} size={5} fill="#8b8d87" anchor="end" family="mono">
              {row.value}%
            </Tx>
            <polyline points={row.points} fill="none" stroke={row.tone} strokeWidth={0.9} opacity={0.75} />
          </g>
        ))}

        <line x1={44} y1={148} x2={228} y2={148} stroke="#25272b" />
        <Tx x={44} y={160} size={4.6} fill="#6d6f69">
          PROCESS
        </Tx>
        <Tx x={228} y={160} size={4.6} fill="#6d6f69" anchor="end">
          MEMORY
        </Tx>
        {[
          ['Chrome', '1.2 GB'],
          ['node', '480 MB'],
          ['postgres', '220 MB'],
          ['WindowServer', '180 MB'],
        ].map(([name, mem], i) => (
          <g key={name}>
            <Tx x={44} y={174 + i * 11} size={5} fill="#b9bbb4">
              {name}
            </Tx>
            <Tx x={228} y={174 + i * 11} size={5} fill="#8b8d87" anchor="end" family="mono">
              {mem}
            </Tx>
          </g>
        ))}

        <rect x={244} y={80} width={114} height={74} rx={6} fill="#17181b" stroke="#292b2f" />
        <Tx x={254} y={94} size={4.8} fill="#8b8d87">
          PREDICTION
        </Tx>
        <Tx x={254} y={108} size={6} fill="#dfe6d6" weight={500}>
          Memory may reach 90%
        </Tx>
        <Tx x={254} y={117} size={6} fill="#dfe6d6" weight={500}>
          in about 18 minutes.
        </Tx>
        <Tx x={254} y={131} size={4.8} fill="#9b9d97">
          Close two tabs or add swap.
        </Tx>
        <Tx x={254} y={144} size={4.4} fill="#6d6f69">
          based on 7 days of history
        </Tx>

        <line x1={44} y1={210} x2={358} y2={210} stroke="#25272b" />
        <Tx x={44} y={220} size={4.6} fill="#6d6f69" family="mono">
          load 1.84 · 8 cores · 16 GB
        </Tx>
      </AppWindow>
    </g>
  )
}

function DocGenerator() {
  return (
    <g>
      <Backdrop id="doc-bg" base="#0d0e0c" glow="#3a4436" opacity={0.5} />
      <AppWindow x={26} y={20} w={348} h={200} light title="docgen — myredis" clipId="doc-clip">
        <rect x={26} y={48} width={348} height={172} fill={PAPER} />
        <rect x={42} y={62} width={146} height={140} rx={6} fill="#141517" />
        {[
          ['$ docgen ./myredis', '#a9c59a'],
          ['reading 14 files...', '#777972'],
          ['found 3 entry points', '#d9d6cc'],
          ['writing README.md', '#d9d6cc'],
          ['writing INSTALL.md', '#d9d6cc'],
          ['writing USAGE.md', '#d9d6cc'],
          ['', '#777972'],
          ['done in 1.2s', '#a9c59a'],
        ].map(([line, fill], i) => (
          <Tx key={i} x={52} y={78 + i * 12} size={5.2} fill={fill} family="mono">
            {line}
          </Tx>
        ))}
        <Tx x={52} y={186} size={4.6} fill="#6d6f69" family="mono">
          python helper ready
        </Tx>

        <rect x={202} y={62} width={156} height={140} rx={6} fill="#fbf8f1" stroke="#e1dacb" />
        <Tx x={214} y={78} size={4.4} fill="#a5a297">
          README.md
        </Tx>
        <Tx x={214} y={94} size={10} fill={INK} family="serif">
          myredis
        </Tx>
        <Tx x={214} y={106} size={5.2} fill="#5c5d55">
          A small Redis clone in Python.
        </Tx>
        <line x1={214} y1={112} x2={346} y2={112} stroke="#e4ddcd" />
        <Tx x={214} y={124} size={5.4} fill={INK} weight={600}>
          Install
        </Tx>
        <rect x={214} y={130} width={132} height={14} rx={3} fill="#f2ede2" />
        <Tx x={221} y={140} size={5} fill="#6d6e66" family="mono">
          pip install myredis
        </Tx>
        <Tx x={214} y={156} size={5.4} fill={INK} weight={600}>
          Usage
        </Tx>
        <rect x={214} y={162} width={132} height={24} rx={3} fill="#f2ede2" />
        <Tx x={221} y={172} size={5} fill="#6d6e66" family="mono">
          redis-cli -p 6379
        </Tx>
        <Tx x={221} y={181} size={5} fill="#6d6e66" family="mono">
          &gt; SET user:1 ashraf
        </Tx>
      </AppWindow>
    </g>
  )
}

function Travel() {
  return (
    <g>
      <Backdrop id="trav-bg" base="#10100e" glow="#4a3b31" opacity={0.55} />
      <Phone x={134} y={10} w={132} h={220} clipId="trav-clip">
        <StatusBar x={138} y={4} w={124} />
        <Tx x={148} y={46} size={14} fill={INK} family="serif">
          Lisbon
        </Tx>
        <Tx x={148} y={57} size={5.4} fill={DIM}>
          12–16 Nov · 2 travellers
        </Tx>
        <circle cx={250} cy={42} r={8} fill="#e6d8c8" />
        <Tx x={250} y={45} size={5.4} fill="#7a4a34" anchor="middle">
          4
        </Tx>

        <rect x={142} y={64} width={116} height={54} rx={6} fill="#e7eee2" />
        <path d="M142 96 q30 -14 58 2 q32 16 58 -6 v26 h-116 Z" fill="#d3e0cc" />
        <path d="M142 78 q34 8 46 22 q16 18 40 10" fill="none" stroke="#fbf8f2" strokeWidth={3} />
        <path d="M164 64 q6 26 -4 54" fill="none" stroke="#fbf8f2" strokeWidth={2.4} />
        <path d="M230 64 q-4 24 8 54" fill="none" stroke="#fbf8f2" strokeWidth={2} />
        <circle cx={204} cy={92} r={5} fill="#b4674a" />
        <circle cx={204} cy={92} r={2} fill="#fbf8f2" />
        <Tx x={148} y={76} size={4.8} fill="#4c5d48">
          Alfama
        </Tx>

        <rect x={142} y={126} width={38} height={15} rx={7.5} fill="#4c5d48" />
        <Tx x={161} y={136} size={4.8} fill="#fbf8f2" anchor="middle">
          Day 1
        </Tx>
        <rect x={184} y={126} width={36} height={15} rx={7.5} fill="#fbf8f2" stroke="#ddd6c6" />
        <Tx x={202} y={136} size={4.8} fill="#7f7c72" anchor="middle">
          Day 2
        </Tx>
        <rect x={224} y={126} width={34} height={15} rx={7.5} fill="#fbf8f2" stroke="#ddd6c6" />
        <Tx x={241} y={136} size={4.8} fill="#7f7c72" anchor="middle">
          Day 3
        </Tx>

        {[
          ['09:30', 'Coffee at Seixas', 'Baixa · 10 min walk'],
          ['11:00', 'Castelo de São Jorge', 'Booked · 2 tickets'],
          ['14:30', 'Lunch in Alfama', 'Table for two'],
        ].map(([time, title, meta], i) => (
          <g key={title}>
            <Tx x={148} y={154 + i * 21} size={4.8} fill="#8f8c81" family="mono">
              {time}
            </Tx>
            <Tx x={174} y={154 + i * 21} size={6} fill={INK} weight={500}>
              {title}
            </Tx>
            <Tx x={174} y={162 + i * 21} size={4.6} fill="#8f8c81">
              {meta}
            </Tx>
            <line x1={148} y1={166 + i * 21} x2={250} y2={166 + i * 21} stroke="#eee8dc" />
          </g>
        ))}

        <line x1={138} y1={204} x2={262} y2={204} stroke="#e6dfd1" />
        <Tx x={148} y={215} size={4.6} fill="#8f8c81">
          €420 of €600 planned
        </Tx>
        <rect x={148} y={219} width={102} height={2.4} rx={1.2} fill="#e6e0d2" />
        <rect x={148} y={219} width={71} height={2.4} rx={1.2} fill="#4c5d48" />
      </Phone>
    </g>
  )
}

function Game() {
  const tiles = [
    [92, 168],
    [112, 168],
    [132, 168],
    [152, 168],
    [172, 168],
    [192, 168],
    [212, 168],
    [232, 168],
    [252, 168],
    [272, 168],
    [292, 168],
    [312, 168],
  ]
  return (
    <g>
      <Backdrop id="game-bg" base="#0d0e0c" glow="#3d432f" opacity={0.5} />
      <AppWindow x={26} y={18} w={348} h={204} title="platformer — level 1" clipId="game-clip">
        <rect x={26} y={46} width={348} height={176} fill="#d9e2cf" />
        <rect x={26} y={46} width={348} height={46} fill="#c6d4b9" />
        <circle cx={320} cy={68} r={12} fill="#e8dcc0" />
        <path d="M26 118 q44 -22 88 0 q44 22 88 0 q48 -24 100 0 v104 h-276 Z" fill="#b4c4a4" />
        <path d="M26 142 q58 -18 116 2 q60 18 120 -2 q40 -12 66 0 v78 h-302 Z" fill="#95a986" />

        {tiles.map(([x, y], i) => (
          <g key={i}>
            <rect x={x} y={y} width={20} height={20} rx={1} fill="#6f7f5e" />
            <rect x={x} y={y} width={20} height={6} rx={1} fill="#8a9b75" />
          </g>
        ))}
        <rect x={92} y={168} width={240} height={12} fill="#59684c" />
        <rect x={92} y={188} width={240} height={32} fill="#4a5540" />

        {[118, 142, 166].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={138 - i * 6} r={4} fill="#d3a94f" />
            <circle cx={x} cy={138 - i * 6} r={1.6} fill="#f0dca4" />
          </g>
        ))}
        <rect x={208} y={150} width={20} height={18} fill="#7a5a3c" />
        <rect x={212} y={146} width={12} height={4} fill="#9b7550" />

        <g>
          <rect x={128} y={144} width={12} height={16} rx={2} fill="#b4674a" />
          <rect x={130} y={136} width={8} height={8} rx={2} fill="#e0c4a4" />
          <rect x={128} y={132} width={12} height={5} rx={2} fill="#3f4d48" />
          <rect x={126} y={148} width={4} height={8} fill="#3f4d48" />
          <rect x={138} y={148} width={4} height={8} fill="#3f4d48" />
        </g>

        <Tx x={40} y={64} size={6.4} fill="#2f3a2c" family="mono">
          SCORE 01240
        </Tx>
        <Tx x={360} y={64} size={6.4} fill="#2f3a2c" anchor="end" family="mono">
          TIME 1:32
        </Tx>
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${168 + i * 10} 60 l3 3 l3 -3 l-3 -3 Z`}
            fill="#b4674a"
          />
        ))}
        <rect x={40} y={206} width={320} height={1} fill="#6f7f5e" opacity={0.5} />
        <Tx x={40} y={218} size={4.6} fill="#3f4a3a" family="mono">
          arrows to move · space to jump · esc to pause
        </Tx>
      </AppWindow>
    </g>
  )
}

function CyberSecurity() {
  return (
    <g>
      <Backdrop id="sec-bg" base="#0b0c0d" glow="#3a3f42" opacity={0.55} />
      <AppWindow x={26} y={20} w={348} h={200} title="Security review — dev-ashy.com" clipId="sec-clip">
        <rect x={26} y={48} width={348} height={172} fill="#121316" />
        <Tx x={44} y={68} size={8} fill="#e9e6dc" weight={600}>
          Findings
        </Tx>
        <Tx x={356} y={67} size={4.8} fill="#6d6f69" anchor="end">
          scanned 2 hours ago
        </Tx>

        {[
          ['TLS configuration', 'Pass', '#7f9b72', 'TLS 1.2 and 1.3, no weak ciphers.'],
          ['Dependency audit', '2 medium', '#b09a6f', 'Two transitive packages behind.'],
          ['Session cookies', '1 high', '#b0675a', 'Missing HttpOnly and Secure flags.'],
          ['Security headers', 'Pass', '#7f9b72', 'CSP, HSTS and frame options set.'],
        ].map(([title, badge, tone, detail], i) => (
          <g key={title}>
            <rect
              x={44}
              y={80 + i * 31}
              width={190}
              height={26}
              rx={5}
              fill="#17181b"
              stroke="#292b2f"
            />
            <Tx x={54} y={92 + i * 31} size={5.6} fill="#dfdcd3" weight={500}>
              {title}
            </Tx>
            <Tx x={54} y={101 + i * 31} size={4.4} fill="#7f817b">
              {detail}
            </Tx>
            <rect x={196} y={85 + i * 31} width={30} height={11} rx={5.5} fill={tone} opacity={0.18} />
            <Tx x={211} y={93 + i * 31} size={4.2} fill={tone} anchor="middle" weight={600}>
              {badge}
            </Tx>
          </g>
        ))}

        <rect x={246} y={80} width={112} height={78} rx={6} fill="#17181b" stroke="#292b2f" />
        <Tx x={258} y={94} size={4.8} fill="#8b8d87">
          SCORE
        </Tx>
        <Tx x={258} y={120} size={24} fill="#e9e6dc" weight={600} spacing="-0.03em">
          82
        </Tx>
        <Tx x={286} y={120} size={7} fill="#6d6f69">
          /100
        </Tx>
        <Tx x={258} y={136} size={4.8} fill="#9b9d97">
          3 findings · 1 high
        </Tx>
        <Tx x={258} y={146} size={4.8} fill="#9b9d97">
          2 medium · 0 low
        </Tx>

        <rect x={246} y={166} width={112} height={34} rx={6} fill="#17181b" stroke="#292b2f" />
        <Tx x={258} y={179} size={4.4} fill="#8b8d87">
          NEXT
        </Tx>
        <Tx x={258} y={190} size={4.8} fill="#dfdcd3">
          Set HttpOnly and Secure
        </Tx>
        <Tx x={258} y={198} size={4.8} fill="#dfdcd3">
          on the session cookie.
        </Tx>

        <line x1={44} y1={210} x2={358} y2={210} stroke="#25272b" />
        <Tx x={44} y={220} size={4.6} fill="#6d6f69" family="mono">
          last fix 6 days ago · next scan scheduled friday
        </Tx>
      </AppWindow>
    </g>
  )
}

const art: Record<string, () => ReactNode> = {
  portfolio: Portfolio,
  'trinity-clinic': TrinityClinic,
  'trading-bot': TradingBot,
  todo: Todo,
  calculator: Calculator,
  'qr-generator': QrGenerator,
  finance: Finance,
  chat: Chat,
  'algorithm-visualizer': AlgorithmVisualizer,
  editor: Editor,
  'ai-companion': AiCompanion,
  'multi-platform-bot': MultiPlatformBot,
  'my-git': MyGit,
  'my-redis': MyRedis,
  'http-server': HttpServer,
  bittorrent: BitTorrent,
  'neural-network': NeuralNetwork,
  'code-review': CodeReview,
  'system-monitor': SystemMonitor,
  'doc-generator': DocGenerator,
  travel: Travel,
  game: Game,
  cybersecurity: CyberSecurity,
}

/**
 * A still of the product, not a diagram of the idea. Real layouts, real copy,
 * muted colour. The parent card carries the name, so the drawing is decorative.
 */
export function ProjectArt({ slug }: { slug: string }) {
  const Art = art[slug] ?? Portfolio
  return (
    <svg
      viewBox="0 0 400 240"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <defs>
        <filter id="pa-shadow" x="-25%" y="-25%" width="150%" height="160%">
          <feDropShadow
            dx="0"
            dy="7"
            stdDeviation="9"
            floodColor="#000000"
            floodOpacity="0.45"
          />
        </filter>
      </defs>
      <Art />
    </svg>
  )
}
