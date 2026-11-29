import type { ComponentType, ReactNode } from "react";

/**
 * Abstract line-art visuals for the project cards, used until real
 * screenshots exist (a card shows its `thumbnail` instead when one is set).
 * They illustrate each project's concept only — they are not screenshots.
 *
 * Shared style: 16:9 canvas, faint dot grid, 1.5px rounded accent strokes,
 * soft accent-tinted fills. Colors come from theme tokens, so they follow
 * dark and light mode. Decorative, so hidden from assistive technology.
 */

function Frame({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 320 180"
      className="block h-auto w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={`${id}-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.9" className="fill-accent" fillOpacity="0.16" />
        </pattern>
      </defs>
      <rect width="320" height="180" fill={`url(#${id}-dots)`} />
      <g strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* ChessWala — a chess board (a knight move) and a search tree (MCTS)  */
/* ------------------------------------------------------------------ */

const SQUARE = 14;
const BOARD_X = 36;
const BOARD_Y = 34;
const FROM = { r: 6, c: 1 };
const TO = { r: 4, c: 2 }; // (6,1) -> (4,2) is a legal knight move

const darkSquares = Array.from({ length: 64 }, (_, n) => ({
  r: Math.floor(n / 8),
  c: n % 8,
})).filter(({ r, c }) => (r + c) % 2 === 1);

const squareCenter = (r: number, c: number) => ({
  x: BOARD_X + c * SQUARE + SQUARE / 2,
  y: BOARD_Y + r * SQUARE + SQUARE / 2,
});

export function ChessVisual() {
  const from = squareCenter(FROM.r, FROM.c);
  const to = squareCenter(TO.r, TO.c);

  return (
    <Frame id="chess">
      {/* Board */}
      <rect
        x={BOARD_X}
        y={BOARD_Y}
        width={SQUARE * 8}
        height={SQUARE * 8}
        rx="3"
        className="fill-bg-secondary stroke-accent"
        strokeOpacity="0.9"
      />
      {darkSquares.map(({ r, c }) => (
        <rect
          key={`sq-${r}-${c}`}
          x={BOARD_X + c * SQUARE}
          y={BOARD_Y + r * SQUARE}
          width={SQUARE}
          height={SQUARE}
          className="fill-accent-muted stroke-none"
        />
      ))}
      {[FROM, TO].map(({ r, c }, i) => (
        <rect
          key={`hl-${i}`}
          x={BOARD_X + c * SQUARE}
          y={BOARD_Y + r * SQUARE}
          width={SQUARE}
          height={SQUARE}
          className="fill-accent stroke-none"
          fillOpacity="0.5"
        />
      ))}
      {/* The knight's L-shaped move */}
      <path
        d={`M${from.x} ${from.y}V${to.y}H${to.x}`}
        fill="none"
        className="stroke-accent"
        strokeWidth={2}
      />
      <path
        d={`M${to.x - 5} ${to.y - 4}L${to.x} ${to.y}L${to.x - 5} ${to.y + 4}`}
        fill="none"
        className="stroke-accent"
        strokeWidth={2}
      />

      {/* Search tree */}
      <path d="M232 48L196 92M232 48L232 92M232 48L268 92" fill="none" className="stroke-accent" strokeOpacity="0.35" />
      <path d="M232 92L214 134M232 92L250 134" fill="none" className="stroke-accent" strokeOpacity="0.35" />
      <path d="M232 48L232 92L250 134" fill="none" className="stroke-accent" strokeOpacity="0.95" strokeWidth={2} />
      <circle cx="250" cy="134" r="11" fill="none" className="stroke-accent" strokeOpacity="0.3" />
      {[
        [232, 48, true],
        [196, 92, false],
        [232, 92, true],
        [268, 92, false],
        [214, 134, false],
        [250, 134, true],
      ].map(([cx, cy, active]) => (
        <circle
          key={`t-${cx}-${cy}`}
          cx={cx as number}
          cy={cy as number}
          r="6"
          className={active ? "fill-accent stroke-accent" : "fill-bg-secondary stroke-accent"}
          strokeOpacity={active ? 1 : 0.7}
        />
      ))}
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* StudyMind AI — documents and video → model → chat, quiz, graph      */
/* ------------------------------------------------------------------ */

export function StudyMindVisual() {
  return (
    <Frame id="study">
      {/* Sources: a document and a video */}
      <rect x="24" y="48" width="52" height="36" rx="6" className="fill-bg-secondary stroke-accent" strokeOpacity="0.9" />
      <path d="M32 58H62M32 66H56M32 74H62" fill="none" className="stroke-accent" strokeOpacity="0.6" />
      <rect x="24" y="96" width="52" height="36" rx="6" className="fill-bg-secondary stroke-accent" strokeOpacity="0.9" />
      <path d="M44 106L58 114L44 122Z" className="fill-accent stroke-none" />

      {/* Sources → model */}
      <path d="M78 66C96 66 98 86 112 88" fill="none" className="stroke-accent" strokeOpacity="0.6" strokeDasharray="2 5" />
      <path d="M78 114C96 114 98 94 112 92" fill="none" className="stroke-accent" strokeOpacity="0.6" strokeDasharray="2 5" />

      {/* The model */}
      <rect x="105" y="55" width="70" height="70" rx="18" fill="none" className="stroke-accent" strokeOpacity="0.25" strokeDasharray="3 5" />
      <rect x="112" y="62" width="56" height="56" rx="14" className="fill-accent-muted stroke-accent" strokeOpacity="0.9" />
      <path
        d="M140 76C140.7 84.5 145.5 89.3 154 90C145.5 90.7 140.7 95.5 140 104C139.3 95.5 134.5 90.7 126 90C134.5 89.3 139.3 84.5 140 76Z"
        className="fill-accent stroke-none"
      />

      {/* Model → outputs */}
      <path d="M172 90C196 90 200 52 222 52" fill="none" className="stroke-accent" strokeOpacity="0.6" strokeDasharray="2 5" />
      <path d="M172 90H222" fill="none" className="stroke-accent" strokeOpacity="0.6" strokeDasharray="2 5" />
      <path d="M172 90C196 90 200 128 222 128" fill="none" className="stroke-accent" strokeOpacity="0.6" strokeDasharray="2 5" />

      {/* Outputs: chat, quiz, knowledge graph */}
      <rect x="222" y="38" width="74" height="28" rx="9" className="fill-bg-secondary stroke-accent" strokeOpacity="0.9" />
      <path d="M230 48H280M230 56H262" fill="none" className="stroke-accent" strokeOpacity="0.7" />
      <rect x="222" y="76" width="74" height="28" rx="8" className="fill-accent-muted stroke-accent" strokeOpacity="0.9" />
      <rect x="230" y="84" width="10" height="10" rx="2" fill="none" className="stroke-accent" strokeOpacity="0.9" />
      <path d="M232 89L234.5 91.5L238 86.5" fill="none" className="stroke-accent" />
      <path d="M246 86H284M246 94H270" fill="none" className="stroke-accent" strokeOpacity="0.7" />
      <rect x="222" y="114" width="74" height="28" rx="8" className="fill-bg-secondary stroke-accent" strokeOpacity="0.9" />
      <path d="M238 131L258 122L280 134" fill="none" className="stroke-accent" strokeOpacity="0.6" />
      <circle cx="238" cy="131" r="3.5" className="fill-accent stroke-none" />
      <circle cx="258" cy="122" r="3.5" className="fill-accent stroke-none" />
      <circle cx="280" cy="134" r="3.5" className="fill-accent stroke-none" />
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Smart Institutional Operations — a web dashboard and a mobile app   */
/* ------------------------------------------------------------------ */

export function InstitutionVisual() {
  return (
    <Frame id="inst">
      {/* Web dashboard */}
      <rect x="38" y="44" width="156" height="92" rx="10" className="fill-bg-secondary stroke-accent" strokeOpacity="0.9" />
      <path d="M38 62H194" fill="none" className="stroke-accent" strokeOpacity="0.35" />
      <circle cx="50" cy="53" r="2.2" className="fill-accent stroke-none" fillOpacity="0.8" />
      <circle cx="59" cy="53" r="2.2" className="fill-accent stroke-none" fillOpacity="0.5" />
      <circle cx="68" cy="53" r="2.2" className="fill-accent stroke-none" fillOpacity="0.3" />
      <rect x="46" y="70" width="28" height="58" rx="4" className="fill-accent-muted stroke-none" />
      <rect x="82" y="70" width="32" height="18" rx="3" className="fill-accent-muted stroke-accent" strokeOpacity="0.5" />
      <rect x="118" y="70" width="32" height="18" rx="3" className="fill-accent-muted stroke-accent" strokeOpacity="0.5" />
      <rect x="154" y="70" width="32" height="18" rx="3" className="fill-accent-muted stroke-accent" strokeOpacity="0.5" />
      <path d="M82 100H186M82 110H168M82 120H178" fill="none" className="stroke-accent" strokeOpacity="0.6" />

      {/* Sync between web and mobile */}
      <path d="M196 90H220" fill="none" className="stroke-accent" strokeOpacity="0.6" strokeDasharray="2 5" />

      {/* Mobile app */}
      <rect x="222" y="38" width="60" height="104" rx="12" className="fill-bg-secondary stroke-accent" strokeOpacity="0.9" />
      <path d="M244 46H260" fill="none" className="stroke-accent" strokeOpacity="0.5" />
      <rect x="230" y="56" width="44" height="20" rx="5" className="fill-accent-muted stroke-none" />
      <path d="M232 86H272M232 96H262M232 106H268M232 116H258" fill="none" className="stroke-accent" strokeOpacity="0.6" />
      <circle cx="252" cy="131" r="3" className="fill-accent stroke-none" fillOpacity="0.7" />
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Fallback for any project added later without a visual or thumbnail  */
/* ------------------------------------------------------------------ */

function GenericVisual() {
  return (
    <Frame id="generic">
      <rect x="88" y="44" width="144" height="92" rx="10" className="fill-bg-secondary stroke-accent" strokeOpacity="0.9" />
      <path d="M88 62H232" fill="none" className="stroke-accent" strokeOpacity="0.35" />
      <path d="M104 80H200M104 92H176M104 104H188" fill="none" className="stroke-accent" strokeOpacity="0.6" />
    </Frame>
  );
}

const VISUALS: Record<string, ComponentType> = {
  "studymind-ai": StudyMindVisual,
  chesswala: ChessVisual,
  "smart-institutional-operations": InstitutionVisual,
};

export default function ProjectVisual({ slug }: { slug: string }) {
  const Visual = VISUALS[slug] ?? GenericVisual;
  return <Visual />;
}
