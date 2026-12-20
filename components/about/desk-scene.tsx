"use client"

import { SkillTimeline } from "@/components/about/skill-timeline"

/**
 * A flat illustration of me at my desk, in a quarter-zip, with the skills timeline running on the
 * monitor. Drawn in a 620×480 space; the timeline sits over the screen as live HTML/canvas.
 */

const VW = 620
const VH = 480
// Inner screen area, in scene units.
const SCREEN = { x: 300, y: 82, w: 290, h: 196 }

const pct = (v: number, of: number) => `${(v / of) * 100}%`

const SKIN = "#EDBF9C"
const SKIN_SHADE = "#D9A47F"
const HAIR = "#14151B"
const ZIP = "#3B5280"
const ZIP_LIGHT = "#4C67A0"
const DENIM = "#1F2A47"

const GLYPHS = [
  { t: "</>", x: 352, c: "#60A5FA", d: 0 },
  { t: "{ }", x: 470, c: "#F472B6", d: 1.4 },
  { t: "✓", x: 548, c: "#34D399", d: 2.6 },
  { t: "git", x: 410, c: "#FB923C", d: 3.6 },
]

export function DeskScene() {
  return (
    <div className="relative aspect-[620/480] w-full">
      <style>{`
        @keyframes ds-steam { 0% { opacity: 0; transform: translateY(6px) } 30% { opacity: .55 } 100% { opacity: 0; transform: translateY(-18px) } }
        @keyframes ds-type { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-1.6px) } }
        @keyframes ds-float { 0% { opacity: 0; transform: translate(0, 0) rotate(0deg) } 15% { opacity: .9 } 100% { opacity: 0; transform: translate(14px, -70px) rotate(18deg) } }
        @keyframes ds-blink { 0%,94%,100% { transform: scaleY(1) } 97% { transform: scaleY(.1) } }
        .ds-steam { animation: ds-steam 2.8s ease-out infinite; transform-box: fill-box }
        .ds-type-a { animation: ds-type .16s ease-in-out infinite }
        .ds-type-b { animation: ds-type .16s ease-in-out .08s infinite }
        @keyframes ds-sweat { 0% { opacity: 0; transform: translateY(0) } 15% { opacity: .9 } 80% { opacity: .9 } 100% { opacity: 0; transform: translateY(16px) } }
        @keyframes ds-tap { 0%,100% { opacity: 0 } 40% { opacity: .9 } }
        .ds-sweat { animation: ds-sweat 1.6s ease-in infinite; transform-box: fill-box }
        .ds-tap { animation: ds-tap .32s steps(2) infinite }
        .ds-float { animation: ds-float 5s ease-out infinite; transform-box: fill-box; transform-origin: center }
        .ds-blink { animation: ds-blink 4.5s infinite; transform-box: fill-box; transform-origin: center }
        @media (prefers-reduced-motion: reduce) { .ds-steam, .ds-type-a, .ds-type-b, .ds-float, .ds-blink, .ds-sweat, .ds-tap { animation: none } }
      `}</style>

      <svg viewBox={`0 0 ${VW} ${VH}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="ds-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#1D4ED8" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ds-screenlight" cx="0%" cy="50%" r="100%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ds-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E1424" />
            <stop offset="100%" stopColor="#070A12" />
          </linearGradient>
          <pattern id="ds-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#ffffff" opacity="0.05" />
          </pattern>
        </defs>

        {/* Backdrop: a soft halo behind the screen and a faint dot grid. */}
        <rect width={VW} height={VH} fill="url(#ds-dots)" />
        <circle cx={430} cy={190} r={230} fill="url(#ds-halo)" />
        <rect x={0} y={420} width={VW} height={60} fill="url(#ds-floor)" />
        <ellipse cx={330} cy={432} rx={260} ry={10} fill="#000" opacity="0.35" />

        {/* Chair */}
        <rect x={128} y={238} width={16} height={112} rx={8} fill="#1E3A8A" transform="rotate(-8 136 294)" />
        <rect x={132} y={338} width={92} height={14} rx={7} fill="#2563EB" />
        <rect x={174} y={352} width={8} height={44} fill="#334155" />
        <path d="M140 404 L216 404 M178 396 L150 412 M178 396 L206 412" stroke="#334155" strokeWidth={6} strokeLinecap="round" />
        <circle cx={146} cy={414} r={6} fill="#0F172A" />
        <circle cx={210} cy={414} r={6} fill="#0F172A" />
        <circle cx={178} cy={414} r={6} fill="#0F172A" />

        {/* Legs */}
        <path d="M178 338 L270 344" stroke={DENIM} strokeWidth={30} strokeLinecap="round" />
        <path d="M270 344 L266 410" stroke={DENIM} strokeWidth={24} strokeLinecap="round" />
        <path d="M252 408 h34 a8 8 0 0 1 0 16 h-38 a6 6 0 0 1 -6 -6 z" fill="#F1F5F9" />
        <rect x={246} y={420} width={48} height={4} rx={2} fill="#CBD5E1" />

        {/* Upper body hunched towards the screen */}
        <g transform="rotate(7 200 334)">
        {/* Torso in the quarter-zip, turned towards the viewer */}
        <path d="M150 222 Q200 204 250 222 L246 290 L240 332 L162 334 L154 290 Z" fill={ZIP} />
        <path d="M228 214 Q244 218 250 222 L246 290 L240 332 L226 332 L234 288 Z" fill={ZIP_LIGHT} opacity="0.6" />
        {/* Ribbed hem */}
        <path d="M162 322 L240 320 L240 334 L162 336 Z" fill="#2F4268" />

        {/* Far arm, also on the keyboard */}
        <g className="ds-type-b">
          <path d="M158 232 L172 290 L262 300" stroke="#33476F" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx={268} cy={300} r={7.5} fill={SKIN_SHADE} />
        </g>

        {/* Neck, then the stand-up collar, white tee at the open zip, and the zip itself */}
        <rect x={190} y={182} width={20} height={30} rx={7} fill={SKIN_SHADE} />
        <path d="M180 206 Q200 196 220 206 L222 222 Q210 212 200 226 Q190 212 178 222 Z" fill={ZIP_LIGHT} />
        <path d="M193 212 L207 212 L200 226 Z" fill="#F8FAFC" />
        <path d="M200 226 L200 290" stroke="#94A3B8" strokeWidth={2} />
        <rect x={197.5} y={240} width={5} height={11} rx={1.5} fill="#CBD5E1" />

        {/* Near arm reaching across to the keyboard */}
        <g className="ds-type-a">
          <path d="M240 228 L262 288 L296 312" stroke={ZIP_LIGHT} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x={286} y={305} width={14} height={14} rx={3} fill="#2F4268" transform="rotate(32 293 312)" />
          <circle cx={304} cy={316} r={7.5} fill={SKIN} />
        </g>

        {/* Head, facing out: round face, short sides, fuller top with a light fringe, big smile */}
        <ellipse cx={171} cy={154} rx={5.5} ry={8.5} fill={SKIN_SHADE} />
        <ellipse cx={229} cy={154} rx={5.5} ry={8.5} fill={SKIN_SHADE} />
        <path d="M171 140 Q170 176 186 188 Q200 196 214 188 Q230 176 229 140 Q229 110 200 108 Q171 110 171 140 Z" fill={SKIN} />
        {/* Short, faded sides */}
        <path d="M171 146 Q169 130 176 120 L180 134 Q176 138 175 150 Z" fill="#2A2C33" />
        <path d="M229 146 Q231 130 224 120 L220 134 Q224 138 225 150 Z" fill="#2A2C33" />
        {/* Top, with volume and a fringe falling just onto the forehead */}
        <path
          d="M174 134 Q170 112 186 102 Q202 94 218 100 Q232 106 228 132 Q222 122 210 124 Q200 120 190 126 Q181 128 174 134 Z"
          fill={HAIR}
        />
        <path d="M184 124 Q196 114 214 118 Q206 122 200 130 Q194 126 184 124 Z" fill={HAIR} />
        <path d="M188 106 Q200 100 214 104" stroke="#3A3D47" strokeWidth={2} fill="none" strokeLinecap="round" />
        {/* Brows */}
        <path d="M181 136 L195 141" stroke={HAIR} strokeWidth={3.4} strokeLinecap="round" />
        <path d="M205 141 L219 136" stroke={HAIR} strokeWidth={3.4} strokeLinecap="round" />
        <path d="M199 136 L200 141" stroke={SKIN_SHADE} strokeWidth={1.4} strokeLinecap="round" />
        {/* Smiling eyes */}
        <g className="ds-blink">
          <ellipse cx={189} cy={149} rx={4.6} ry={3.4} fill="#FFFFFF" />
          <ellipse cx={211} cy={149} rx={4.6} ry={3.4} fill="#FFFFFF" />
          <circle cx={191.6} cy={149.6} r={2.2} fill="#14151B" />
          <circle cx={213.6} cy={149.6} r={2.2} fill="#14151B" />
          <path d="M184 147 Q189 144.6 194 146.4" stroke="#14151B" strokeWidth={2.4} strokeLinecap="round" fill="none" />
          <path d="M206 146.4 Q211 144.6 216 147" stroke="#14151B" strokeWidth={2.4} strokeLinecap="round" fill="none" />
        </g>
        {/* Nose and cheeks */}
        <path d="M200 153 Q203 161 198.5 163" stroke={SKIN_SHADE} strokeWidth={2} strokeLinecap="round" fill="none" />
        <ellipse cx={181} cy={163} rx={5} ry={3} fill="#E8957F" opacity="0.35" />
        <ellipse cx={219} cy={163} rx={5} ry={3} fill="#E8957F" opacity="0.35" />
        {/* Wide, toothy smile */}
        <path d="M190 174 Q198 171 208 173" stroke="#8B4A3A" strokeWidth={2.2} strokeLinecap="round" fill="none" />
        <path d="M205 173 Q209 179 212 175 Q211 172 208 172.5 Z" fill="#E8798A" />
        {/* Screen light on the side of the face nearest the monitor */}
        <ellipse cx={226} cy={152} rx={26} ry={40} fill="url(#ds-screenlight)" />
        {/* Sweat */}
        <path className="ds-sweat" d="M230 126 q-4 7 0 9 q4 -2 0 -9 z" fill="#93C5FD" />
        <path className="ds-sweat" style={{ animationDelay: ".8s" }} d="M171 132 q-3.5 6 0 8 q3.5 -2 0 -8 z" fill="#93C5FD" />
        </g>

        {/* Tap marks flicking over the keys */}
        <g className="ds-tap" stroke="#E2E8F0" strokeWidth={1.6} strokeLinecap="round">
          <path d="M296 306 l-3 -6 M304 304 l0 -7 M312 306 l3 -6" />
        </g>
        <g className="ds-tap" style={{ animationDelay: ".16s" }} stroke="#E2E8F0" strokeWidth={1.6} strokeLinecap="round">
          <path d="M318 306 l-3 -6 M326 304 l0 -7 M334 306 l3 -6" />
        </g>

        {/* Desk */}
        <rect x={232} y={326} width={380} height={10} rx={3} fill="#475569" />
        <rect x={232} y={326} width={380} height={3} rx={1.5} fill="#64748B" />
        <rect x={252} y={336} width={8} height={96} fill="#334155" />
        <rect x={592} y={336} width={8} height={96} fill="#334155" />

        {/* Keyboard */}
        <rect x={280} y={318} width={92} height={8} rx={2} fill="#CBD5E1" />
        {Array.from({ length: 10 }, (_, k) => (
          <rect key={k} x={284 + k * 8.6} y={319.5} width={6} height={2.2} rx={0.6} fill="#94A3B8" />
        ))}

        {/* Mug and steam */}
        <rect x={384} y={300} width={22} height={26} rx={3} fill="#2563EB" />
        <rect x={384} y={308} width={22} height={5} fill="#F8FAFC" />
        <path d="M406 306 q10 0 10 8 q0 8 -10 8" stroke="#2563EB" strokeWidth={4} fill="none" />
        <path className="ds-steam" d="M392 294 q-5 -7 0 -14 q5 -7 0 -14" stroke="#CBD5E1" strokeWidth={2} fill="none" strokeLinecap="round" />
        <path className="ds-steam" style={{ animationDelay: "1.3s" }} d="M399 294 q-5 -7 0 -14 q5 -7 0 -14" stroke="#CBD5E1" strokeWidth={2} fill="none" strokeLinecap="round" />

        {/* Books and a pen pot */}
        <rect x={522} y={316} width={64} height={10} rx={2} fill="#F472B6" />
        <rect x={528} y={306} width={54} height={10} rx={2} fill="#E2E8F0" />
        <path d="M554 282 L548 260 M562 282 L564 258 M570 282 L578 262" stroke="#FB923C" strokeWidth={3} strokeLinecap="round" />
        <path d="M562 282 L564 258" stroke="#60A5FA" strokeWidth={3} strokeLinecap="round" />
        <rect x={546} y={280} width={30} height={26} rx={3} fill="#1E3A8A" />

        {/* Monitor */}
        <rect x={430} y={286} width={20} height={36} fill="#1E293B" />
        <rect x={400} y={320} width={80} height={7} rx={3} fill="#334155" />
        <rect x={290} y={72} width={310} height={216} rx={10} fill="#0B1120" stroke="#1E293B" strokeWidth={3} />
        <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={4} fill="#05070C" />
        <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={4} fill="url(#ds-halo)" opacity="0.6" />

        {/* Code glyphs drifting up out of the screen */}
        {GLYPHS.map((g) => (
          <text
            key={g.t}
            className="ds-float"
            style={{ animationDelay: `${g.d}s` }}
            x={g.x}
            y={70}
            fill={g.c}
            fontFamily="ui-monospace, monospace"
            fontWeight={700}
            fontSize={16}
          >
            {g.t}
          </text>
        ))}
      </svg>

      {/* The live timeline, fitted inside the screen. */}
      <div
        className="absolute flex items-center justify-center"
        style={{ left: pct(SCREEN.x, VW), top: pct(SCREEN.y, VH), width: pct(SCREEN.w, VW), height: pct(SCREEN.h, VH) }}
      >
        <SkillTimeline className="h-[96%]" />
      </div>
    </div>
  )
}
