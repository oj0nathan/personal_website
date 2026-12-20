"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"
import { SkillIcon } from "@/components/about/skills"

/**
 * The toolbox as a glowing timeline: one main line runs left to right, branches for each kind of
 * skill split off it, pick up their skills as they go, and rejoin it. Every growing tip trails
 * sparkles, and each skill bursts into view as its branch reaches it. Replays on each visit.
 */

const W = 500
const H = 360
const MAIN_Y = 180
const START_X = 20
const END_X = 482

type Branch = { id: string; color: string; y: number; d: string; nodes: { name: string; x: number }[] }

const MAIN_COLOR = "#60A5FA"

// Every path only ever moves rightwards, so one clip that slides right grows them all in step.
const BRANCHES: Branch[] = [
  {
    id: "design",
    color: "#F472B6",
    y: 62,
    d: `M50 ${MAIN_Y} C80 ${MAIN_Y} 80 62 112 62 H250 C282 62 282 ${MAIN_Y} 314 ${MAIN_Y}`,
    nodes: [
      { name: "Figma", x: 128 },
      { name: "Canva", x: 165 },
      { name: "Claude Design", x: 202 },
      { name: "UI/UX", x: 238 },
    ],
  },
  {
    id: "office",
    color: "#34D399",
    y: 122,
    d: `M160 ${MAIN_Y} C184 ${MAIN_Y} 184 122 208 122 H300 C326 122 326 ${MAIN_Y} 352 ${MAIN_Y}`,
    nodes: [
      { name: "PowerPoint", x: 222 },
      { name: "Excel", x: 255 },
      { name: "Word", x: 288 },
    ],
  },
  {
    id: "tools",
    color: "#FB923C",
    y: 300,
    d: `M88 ${MAIN_Y} C120 ${MAIN_Y} 120 300 152 300 H418 C446 300 446 ${MAIN_Y} 474 ${MAIN_Y}`,
    nodes: [
      { name: "Git", x: 166 },
      { name: "GitHub", x: 201 },
      { name: "Jira", x: 236 },
      { name: "Vercel", x: 271 },
      { name: "Power Automate", x: 306 },
      { name: "Claude Code", x: 341 },
      { name: "Copilot agents", x: 376 },
      { name: "VS Code", x: 408 },
    ],
  },
  {
    id: "testing",
    color: "#FACC15",
    y: 240,
    d: `M236 ${MAIN_Y} C258 ${MAIN_Y} 258 240 280 240 H364 C388 240 388 ${MAIN_Y} 412 ${MAIN_Y}`,
    nodes: [
      { name: "Vitest", x: 302 },
      { name: "Playwright", x: 342 },
    ],
  },
]

const MAIN: Branch = { id: "main", color: MAIN_COLOR, y: MAIN_Y, d: `M${START_X} ${MAIN_Y} H${END_X}`, nodes: [] }
const PATHS = [MAIN, ...BRANCHES]

const SPEED = 120 // px of timeline per second
const HOLD_MS = 2600
const FADE_MS = 500

type Pt = { x: number; y: number }
type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; color: string; star: boolean }

/** Points every ~1px along each path, so the tip at a given x is a quick lookup. */
function samplePaths() {
  return PATHS.map((p) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path")
    el.setAttribute("d", p.d)
    const len = el.getTotalLength()
    const pts: Pt[] = []
    for (let s = 0; s <= len; s += 1) {
      const q = el.getPointAtLength(s)
      pts.push({ x: q.x, y: q.y })
    }
    return pts
  })
}

function tipAt(pts: Pt[], x: number): Pt | null {
  if (x < pts[0].x || x > pts[pts.length - 1].x) return null
  let lo = 0
  let hi = pts.length - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (pts[mid].x < x) lo = mid + 1
    else hi = mid
  }
  return pts[lo]
}

export function SkillTimeline({ className = "w-full" }: { className?: string }) {
  const uid = useId().replace(/:/g, "")
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [head, setHead] = useState(START_X)
  const [faded, setFaded] = useState(false)
  const [visit, setVisit] = useState(0)
  const samples = useRef<Pt[][] | null>(null)

  const nodes = useMemo(
    () =>
      BRANCHES.flatMap((b) => b.nodes.map((n) => ({ ...n, y: b.y, color: b.color, branch: b.id }))),
    [],
  )

  // Start whenever the section arrives; stop while it is away.
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    let on = false
    const io = new IntersectionObserver(
      ([e]) => {
        if (!on && e.intersectionRatio >= 0.5) {
          on = true
          setVisit((v) => v + 1)
        } else if (on && !e.isIntersecting) {
          on = false
          setVisit(0)
        }
      },
      { threshold: [0, 0.5] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visit) {
      setHead(START_X)
      return
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHead(END_X + 40)
      return
    }
    samples.current ??= samplePaths()
    const pts = samples.current
    const canvas = canvasRef.current!
    const ctx = canvas.getContext("2d")!
    let particles: Particle[] = []
    let raf = 0
    let last = performance.now()
    let x = START_X
    let phase: "grow" | "hold" | "fade" = "grow"
    let phaseAt = last
    const reached = new Set<number>()

    const fit = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.round(r.width * dpr)
      canvas.height = Math.round(r.height * dpr)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(canvas)

    const spawn = (p: Pt, color: string, n: number, speed: number, life: number) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const v = speed * (0.3 + Math.random())
        particles.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(a) * v - SPEED * 0.25,
          vy: Math.sin(a) * v,
          life: life * (0.5 + Math.random() * 0.7),
          max: 0,
          size: 0.6 + Math.random() * 1.6,
          color,
          star: Math.random() < 0.22,
        })
        particles[particles.length - 1].max = particles[particles.length - 1].life
      }
    }

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      if (phase === "grow") {
        x += SPEED * dt
        PATHS.forEach((p, i) => {
          const t = tipAt(pts[i], x)
          if (t) spawn(t, i === 0 ? "#BFDBFE" : p.color, 2, 22, 0.9)
        })
        nodes.forEach((n, i) => {
          if (!reached.has(i) && x >= n.x) {
            reached.add(i)
            spawn({ x: n.x, y: n.y }, n.color, 16, 55, 0.8)
          }
        })
        setHead(x)
        if (x >= END_X + 40) {
          phase = "hold"
          phaseAt = now
        }
      } else {
        // Finished: the whole tree twinkles gently.
        if (Math.random() < 0.5) {
          const i = Math.floor(Math.random() * PATHS.length)
          const p = pts[i][Math.floor(Math.random() * pts[i].length)]
          particles.push({ x: p.x, y: p.y, vx: 0, vy: -4, life: 0.9, max: 0.9, size: 1 + Math.random() * 1.4, color: PATHS[i].color, star: true })
        }
        if (phase === "hold" && now - phaseAt > HOLD_MS) {
          phase = "fade"
          phaseAt = now
          setFaded(true)
        } else if (phase === "fade" && now - phaseAt > FADE_MS) {
          phase = "grow"
          x = START_X
          reached.clear()
          particles = []
          setHead(x)
          setFaded(false)
        }
      }

      // Sparkles, drawn in the same 500×360 space as the lines.
      const s = canvas.width / W
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.setTransform(s, 0, 0, s, 0, 0)
      ctx.globalCompositeOperation = "lighter"
      particles = particles.filter((p) => (p.life -= dt) > 0)
      for (const p of particles) {
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.vx *= 0.96
        p.vy *= 0.96
        const a = Math.min(1, p.life / p.max) ** 1.2
        ctx.globalAlpha = a
        ctx.fillStyle = p.color
        ctx.strokeStyle = p.color
        if (p.star) {
          const r = p.size * 2.6
          ctx.lineWidth = 0.7
          ctx.beginPath()
          ctx.moveTo(p.x - r, p.y)
          ctx.lineTo(p.x + r, p.y)
          ctx.moveTo(p.x, p.y - r)
          ctx.lineTo(p.x, p.y + r)
          ctx.stroke()
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [visit, nodes])

  const tips = samples.current
    ? PATHS.map((p, i) => ({ p, t: tipAt(samples.current![i], head) })).filter((v) => v.t)
    : []

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label="My skills drawn as a timeline: branches for design, office, developer tools and testing split from a main line and rejoin it."
      // Sizes below are in container widths (cqw) so the whole piece scales, down to a monitor screen.
      className={`relative aspect-[500/360] transition-opacity duration-500 [container-type:inline-size] ${className}`}
      style={{ opacity: faded ? 0 : 1 }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <filter id={`glow${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <clipPath id={`grow${uid}`}>
            <rect x={0} y={0} width={head} height={H} />
          </clipPath>
        </defs>
        {/* Faint guide of the whole tree, so the eye knows where the branches will go. */}
        {PATHS.map((p) => (
          <path key={`g${p.id}`} d={p.d} stroke="white" strokeOpacity={0.04} strokeWidth={1} fill="none" />
        ))}
        <g clipPath={`url(#grow${uid})`}>
          {PATHS.map((p) => (
            <g key={p.id}>
              <path d={p.d} stroke={p.color} strokeWidth={p.id === "main" ? 9 : 7} strokeOpacity={0.45} fill="none" filter={`url(#glow${uid})`} />
              <path d={p.d} stroke={p.id === "main" ? "#DBEAFE" : p.color} strokeWidth={p.id === "main" ? 2.4 : 1.8} strokeLinecap="round" fill="none" />
            </g>
          ))}
        </g>
        {tips.map(({ p, t }) => (
          <g key={`tip${p.id}`}>
            <circle cx={t!.x} cy={t!.y} r={7} fill={p.color} opacity={0.5} filter={`url(#glow${uid})`} />
            <circle cx={t!.x} cy={t!.y} r={2.4} fill="white" />
          </g>
        ))}
      </svg>

      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />

      {nodes.map((n) => {
        const since = head - n.x
        const on = since >= 0
        // The name flashes up as the branch reaches the skill, then settles out of the way.
        const label = on ? Math.max(0, 1 - since / 34) : 0
        const above = n.branch !== "tools" && n.branch !== "testing"
        return (
          <div
            key={n.name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%` }}
          >
            <div
              className="grid place-items-center rounded-full border bg-[#05070c]"
              style={{
                width: "5.2cqw",
                height: "5.2cqw",
                borderColor: `${n.color}99`,
                boxShadow: on ? `0 0 12px ${n.color}aa` : "none",
                transform: `scale(${on ? 1 : 0})`,
                transition: "transform 300ms cubic-bezier(.34,1.56,.64,1), box-shadow 300ms",
              }}
            >
              <SkillIcon name={n.name} className="size-[2.8cqw]" />
            </div>
            <span
              className="pointer-events-none absolute left-1/2 whitespace-nowrap font-mono text-[2.3cqw] text-white"
              style={{
                opacity: label,
                transform: `translate(-50%, ${above ? "-150%" : "150%"})`,
                top: above ? 0 : "auto",
                bottom: above ? "auto" : 0,
                textShadow: `0 0 8px ${n.color}`,
              }}
            >
              {n.name}
            </span>
          </div>
        )
      })}
    </div>
  )
}
