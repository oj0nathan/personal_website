"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react"
import { motion } from "framer-motion"

const LIVE_URL = "https://oj0nathan-macro-flows-monitor.vercel.app/"
const REPO_URL = "https://github.com/oj0nathan/macro-flows-monitor"

type Shot = {
  src: string
  width: number
  height: number
  title: string
  caption: string
  anchor: string
}

const shots: Shot[] = [
  {
    src: "/images/macro-flows/policy.png",
    width: 2120,
    height: 1086,
    title: "Policy & short rates",
    caption:
      "What fed funds futures price for each FOMC meeting, run through the CME FedWatch method, with the implied policy path compared against 1 day, 1 week and 1 month ago.",
    anchor: "policy",
  },
  {
    src: "/images/macro-flows/decomp.png",
    width: 2120,
    height: 906,
    title: "Rate decomposition",
    caption:
      "Every yield split into its real (TIPS) and breakeven legs. Which leg is moving tells you whether it's a growth/Fed story or an inflation story.",
    anchor: "decomp",
  },
  {
    src: "/images/macro-flows/curve.png",
    width: 2120,
    height: 1011,
    title: "Curve regimes",
    caption:
      "Bull/bear steepener and flattener regimes across every spread on the nominal, real and breakeven curves, plus what has historically followed the current regime.",
    anchor: "curve",
  },
  {
    src: "/images/macro-flows/cross.png",
    width: 2120,
    height: 1242,
    title: "Cross-asset regimes",
    caption:
      "The S&P 500, 10Y yield and dollar classified into 8 macro regimes through time, from easy-money risk-on to tightening shock.",
    anchor: "cross",
  },
  {
    src: "/images/macro-flows/equities.png",
    width: 2120,
    height: 1127,
    title: "Equities vs global rates",
    caption:
      "S&P 500 futures returns attributed to US, German, Japanese and UK 10Y yield moves plus a residual, with rolling R² showing how rates-driven the market is.",
    anchor: "equities",
  },
  {
    src: "/images/macro-flows/fx.png",
    width: 2120,
    height: 1292,
    title: "FX breadth & rate differentials",
    caption:
      "Is the dollar moving, or everyone else? Dollar breadth across 6 majors, its share of FX movement, and each cross split into USD and other-currency strength.",
    anchor: "fx",
  },
  {
    src: "/images/macro-flows/storm.png",
    width: 2120,
    height: 1217,
    title: "Bonds · stocks · oil",
    caption:
      "Co-movement regime of the long bond, S&P 500 and crude futures: when one factor drives all three, bonds stop diversifying a portfolio.",
    anchor: "storm",
  },
  {
    src: "/images/macro-flows/factors.png",
    width: 2120,
    height: 1674,
    title: "Factor flows · the AI trade",
    caption:
      "Single-stock return attribution across hyperscalers, chips, memory, equipment and networking names, split into market, sector, sub-industry and company-specific flows.",
    anchor: "factors",
  },
]

const sources = [
  ["FRED (St. Louis Fed)", "US nominal and TIPS real yields, EFFR, SOFR, target range"],
  ["Yahoo Finance", "MOVE, GVZ, S&P 500, DXY, gold, oil, FX, fed funds futures (ZQ)"],
  ["CFTC Commitments of Traders", "10Y leveraged-fund and gold managed-money positioning"],
  ["Bank of England · Bundesbank · Japan MoF", "Gilt, Bund and JGB yields"],
]

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
})

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h2 className="text-3xl md:text-4xl font-serif text-white mb-6 tracking-tight">{children}</h2>
      <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-transparent mb-8" />
    </>
  )
}

export default function MacroDashboardPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-12 md:px-8 md:py-16">
        {/* Back button */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-white/50 hover:text-blue-400 transition-colors text-sm mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>

        {/* Hero */}
        <motion.header {...fade(0)}>
          <p className="text-xs tracking-[0.3em] uppercase text-blue-400/80 mb-4">Free macro intelligence · live</p>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 tracking-tight leading-[1.05]">
            Macro Flows{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600">Monitor</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 font-light mb-8 max-w-4xl leading-relaxed">
            Rate regimes, the priced Fed path, curve regimes, cross-asset linkage, equities, gold, FX and AI-trade factor
            flows, rebuilt from free public data every few hours.
          </p>

          <div className="flex flex-wrap gap-3 mb-12">
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-blue-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-400 transition-colors"
            >
              Open the live monitor <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 hover:border-blue-400/60 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" /> Source on GitHub
            </a>
          </div>
        </motion.header>

        {/* Hero screenshot */}
        <motion.a
          {...fade(0.1)}
          href={LIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block mb-20 rounded-xl overflow-hidden border border-white/10 hover:border-blue-500/50 transition-colors shadow-[0_0_80px_-20px_rgba(59,130,246,0.35)]"
        >
          <Image
            src="/images/macro-flows/hero.png"
            alt="Macro Flows Monitor overview: regime tape for the 10Y, gold, 2s10s, cross-asset, S&P, bond-stock-oil and sector regimes, above the 10Y rate regime gauges"
            width={2160}
            height={1140}
            priority
            className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.01]"
          />
        </motion.a>

        {/* TL;DR */}
        <motion.section {...fade(0.15)} className="mb-20">
          <SectionTitle>TL;DR</SectionTitle>
          <div className="space-y-6 text-base md:text-lg text-white/70 leading-relaxed">
            <p>
              <strong className="text-white font-semibold">Built:</strong> A free, auto-refreshing macro terminal with 10
              sections, from the US 10Y rate regime to single-stock factor flows in the AI trade
            </p>
            <p>
              <strong className="text-white font-semibold">Read at a glance:</strong> A regime tape up top, then every
              chart comes with what it measures, where it is now, why it matters and what each outcome means
            </p>
            <p>
              <strong className="text-white font-semibold">Trust:</strong> Rebuilt every 3 hours; if a source fails, that
              section keeps its last good data and is flagged as stale
            </p>
            <p>
              <strong className="text-white font-semibold">Stack:</strong> GitHub Actions → Python models → static JSON →
              Vercel, with draggable, zoomable TradingView Lightweight Charts
            </p>
          </div>
        </motion.section>

        {/* Screenshots */}
        <motion.section {...fade(0.2)} className="mb-20">
          <SectionTitle>Inside the Monitor</SectionTitle>
          <div className="space-y-16">
            {shots.map((shot) => (
              <figure key={shot.src}>
                <a
                  href={`${LIVE_URL}#${shot.anchor}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-lg overflow-hidden border border-white/10 hover:border-blue-500/50 transition-colors"
                >
                  <Image
                    src={shot.src}
                    alt={`${shot.title} section of the Macro Flows Monitor`}
                    width={shot.width}
                    height={shot.height}
                    sizes="(min-width: 1024px) 960px, 100vw"
                    className="w-full h-auto"
                  />
                </a>
                <figcaption className="mt-4">
                  <span className="text-white font-semibold">{shot.title}.</span>{" "}
                  <span className="text-sm md:text-base text-white/55 leading-relaxed">{shot.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </motion.section>

        {/* Why I Built This */}
        <motion.section {...fade(0.25)} className="mb-20">
          <SectionTitle>Why I Built This</SectionTitle>
          <div className="space-y-6 text-base text-white/70 leading-relaxed max-w-3xl">
            <p>
              As a macro analyst I wanted the views a terminal gives you, like the priced Fed path, what is driving a
              yield move or whether the dollar or everyone else is moving, without paying for a terminal.
            </p>
            <p>
              This is the third version. I first prototyped it as a{" "}
              <a
                href="https://globalmacrodashboard.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 underline"
              >
                Streamlit dashboard
              </a>
              , then rebuilt it as a FRED → Postgres → Grafana stack. Both stored data well but mostly showed levels. The
              Macro Flows Monitor turns the same free data into regimes and attributions, so each chart answers a
              question instead of just plotting a series.
            </p>
          </div>
        </motion.section>

        {/* How it works */}
        <motion.section {...fade(0.3)} className="mb-12">
          <div className="p-6 bg-white/[0.02] border border-white/10 rounded-lg">
            <h3 className="text-lg font-semibold text-white/90 mb-4">How it works</h3>
            <p className="font-mono text-xs md:text-sm text-blue-300/90 mb-4 overflow-x-auto whitespace-nowrap">
              GitHub Actions (every 3h) → scripts/build.py → public/data.json → Vercel redeploy
            </p>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              A Python build script pulls free data, runs the regime and attribution models, and writes a single JSON
              file. The site itself is static HTML, CSS and JavaScript with no build step, so it is fast and costs
              nothing to host. No API keys are needed for any source.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {sources.map(([name, use]) => (
                <div key={name} className="rounded-md border border-white/5 bg-white/[0.02] p-3">
                  <p className="text-sm text-white/90">{name}</p>
                  <p className="text-xs text-white/50 mt-1">{use}</p>
                </div>
              ))}
            </div>
            <p className="text-white/40 text-xs mt-6">For research and education only, not investment advice.</p>
          </div>
        </motion.section>
      </div>
    </main>
  )
}
