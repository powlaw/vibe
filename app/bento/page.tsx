"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Monitor, Tablet, Smartphone, Laptop } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Breakpoint = "mobile" | "tablet" | "laptop" | "desktop"

interface BreakpointConfig {
  label: string
  icon: React.ElementType
  width: number
  gridCols: number
  areas: string[][]
}

const BREAKPOINTS: Record<Breakpoint, BreakpointConfig> = {
  mobile: {
    label: "MOBILE",
    icon: Smartphone,
    width: 468,
    gridCols: 1,
    areas: [
      ["workspaces"],
      ["emails"],
      ["prs"],
      ["brand"],
      ["runs"],
      ["contacts"],
      ["records"],
    ],
  },
  tablet: {
    label: "TABLET",
    icon: Tablet,
    width: 768,
    gridCols: 2,
    areas: [
      ["workspaces", "emails"],
      ["prs", "brand"],
      ["runs", "contacts"],
      ["records", "records"],
    ],
  },
  laptop: {
    label: "LAPTOP",
    icon: Laptop,
    width: 1024,
    gridCols: 3,
    areas: [
      ["workspaces", "emails", "prs"],
      ["brand", "brand", "runs"],
      ["contacts", "records", "records"],
    ],
  },
  desktop: {
    label: "DESKTOP",
    icon: Monitor,
    width: 1280,
    gridCols: 4,
    areas: [
      ["workspaces", "emails", "prs", "brand"],
      ["runs", "contacts", "records", "records"],
    ],
  },
}

interface StatCard {
  id: string
  label: string
  color: string
  badgeColor: string
  value: string
  trend: string
  bars: number[]
}

const CARDS: StatCard[] = [
  {
    id: "workspaces",
    label: "WORKSPACES",
    color: "bg-amber-50 dark:bg-amber-950/30 border-amber-200/60 dark:border-amber-800/40",
    badgeColor: "bg-amber-400 text-amber-950",
    value: "12",
    trend: "+3 this week",
    bars: [4, 7, 5, 9, 6, 8, 12],
  },
  {
    id: "emails",
    label: "EMAILS",
    color: "bg-blue-50 dark:bg-blue-950/30 border-blue-200/60 dark:border-blue-800/40",
    badgeColor: "bg-blue-400 text-blue-950",
    value: "284",
    trend: "48 unread",
    bars: [20, 35, 28, 42, 31, 50, 44],
  },
  {
    id: "prs",
    label: "PRS",
    color: "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200/60 dark:border-emerald-800/40",
    badgeColor: "bg-emerald-400 text-emerald-950",
    value: "7",
    trend: "2 need review",
    bars: [1, 3, 2, 5, 4, 6, 7],
  },
  {
    id: "brand",
    label: "BRAND",
    color: "bg-violet-50 dark:bg-violet-950/30 border-violet-200/60 dark:border-violet-800/40",
    badgeColor: "bg-violet-400 text-violet-950",
    value: "94%",
    trend: "consistency score",
    bars: [70, 78, 82, 88, 85, 91, 94],
  },
  {
    id: "runs",
    label: "RUNS",
    color: "bg-teal-50 dark:bg-teal-950/30 border-teal-200/60 dark:border-teal-800/40",
    badgeColor: "bg-teal-400 text-teal-950",
    value: "1,204",
    trend: "↑ 18% vs last month",
    bars: [80, 95, 88, 110, 100, 120, 115],
  },
  {
    id: "contacts",
    label: "CONTACTS",
    color: "bg-slate-50 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-700/40",
    badgeColor: "bg-slate-400 text-slate-950",
    value: "349",
    trend: "12 new this month",
    bars: [30, 33, 35, 38, 40, 43, 45],
  },
  {
    id: "records",
    label: "RECORDS",
    color: "bg-rose-50 dark:bg-rose-950/30 border-rose-200/60 dark:border-rose-800/40",
    badgeColor: "bg-rose-400 text-rose-950",
    value: "5,891",
    trend: "↓ 2% this week",
    bars: [50, 60, 55, 65, 58, 62, 59],
  },
]

function MiniBarChart({ bars, color }: { bars: number[]; color: string }) {
  const max = Math.max(...bars)
  return (
    <div className="flex h-8 shrink-0 items-end gap-0.5">
      {bars.map((v, i) => (
        <div
          key={i}
          className={cn("w-2 rounded-t opacity-70 transition-all", color)}
          style={{ height: `${(v / max) * 100}%` }}
        />
      ))}
    </div>
  )
}

const BAR_COLORS: Record<string, string> = {
  workspaces: "bg-amber-400",
  emails: "bg-blue-400",
  prs: "bg-emerald-400",
  brand: "bg-violet-400",
  runs: "bg-teal-400",
  contacts: "bg-slate-400",
  records: "bg-rose-400",
}

function BentoStatCard({
  card,
  cols,
}: {
  card: StatCard
  cols: number
}) {
  const isNarrow = cols >= 3   // ≤ ~140 px per cell
  const isTight  = cols >= 4   // ≤ ~103 px per cell

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-xl border transition-all duration-200 hover:shadow-md",
        isNarrow ? "gap-1.5 p-2" : "gap-2 p-3",
        card.color
      )}
    >
      {/* badge row */}
      <div className="flex min-w-0 items-start justify-between gap-1">
        <span
          className={cn(
            "min-w-0 shrink rounded font-bold tracking-wider",
            isTight ? "px-1 py-px text-[8px]" : "px-1.5 py-0.5 text-[9px]",
            card.badgeColor
          )}
        >
          {/* Show short label on very tight cards */}
          {isTight ? card.label.slice(0, 4) : card.label}
        </span>
        {/* hide chart when too narrow */}
        {!isNarrow && (
          <MiniBarChart bars={card.bars} color={BAR_COLORS[card.id]} />
        )}
      </div>

      {/* value */}
      <p
        className={cn(
          "min-w-0 font-bold tabular-nums leading-none",
          isTight ? "text-base" : isNarrow ? "text-lg" : "text-xl"
        )}
      >
        {card.value}
      </p>

      {/* trend — only when cards are wide enough to read it */}
      {!isNarrow && (
        <p className="min-w-0 text-[10px] leading-snug text-muted-foreground">
          {card.trend}
        </p>
      )}
    </div>
  )
}

function BentoGrid({
  bp,
  cards,
}: {
  bp: BreakpointConfig
  cards: StatCard[]
}) {
  const cardMap = Object.fromEntries(cards.map((c) => [c.id, c]))

  // Collect unique cards in order, respecting spanning
  const rendered = new Set<string>()
  const rows = bp.areas

  return (
    <div
      className="transition-all duration-500"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${bp.gridCols}, 1fr)`,
        gap: "0.5rem",
      }}
    >
      {rows.map((row, ri) =>
        row.map((id, ci) => {
          if (rendered.has(`${id}-${ri}`)) return null
          // Calculate colspan
          const colSpan = row.filter((x) => x === id).length
          const firstIdx = row.indexOf(id)
          if (ci !== firstIdx) return null
          rendered.add(`${id}-${ri}`)
          const card = cardMap[id]
          if (!card) return null
          return (
            <div
              key={`${id}-${ri}-${ci}`}
              className="min-w-0 overflow-hidden"
              style={{ gridColumn: `span ${colSpan}` }}
            >
              <BentoStatCard card={card} cols={bp.gridCols} />
            </div>
          )
        })
      )}
    </div>
  )
}

export default function BentoPage() {
  const [active, setActive] = useState<Breakpoint>("mobile")
  const bp = BREAKPOINTS[active]

  return (
    <main className="flex min-h-screen flex-col items-center bg-background px-4 py-10">
      {/* back nav */}
      <div className="mb-8 w-full max-w-2xl">
        <Button variant="ghost" size="sm" render={<Link href="/" />} nativeButton={false}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </div>

      {/* header */}
      <div className="mb-2 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Vibe Coding Demo
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight">
          Bento Stats
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          switch breakpoints · watch the layout reflow
        </p>
      </div>

      {/* breakpoint tabs */}
      <div className="mb-8 mt-4 flex gap-1 rounded-xl border border-border bg-muted/50 p-1">
        {(Object.entries(BREAKPOINTS) as [Breakpoint, BreakpointConfig][]).map(
          ([key, cfg]) => {
            const Icon = cfg.icon
            return (
              <button
                key={key}
                onClick={() => setActive(key)}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wide transition-all",
                  active === key
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-3 w-3" />
                {cfg.label}
              </button>
            )
          }
        )}
      </div>

      {/* demo frame — always capped at mobile width */}
      <div className="w-full max-w-[468px]">
        {/* width indicator */}
        <div className="mb-2 flex items-center justify-between text-[10px] text-muted-foreground">
          <span className="font-mono">max-w: 468px</span>
          <span className="font-mono">simulates: {bp.width}px</span>
        </div>

        {/* frame border */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-[0_0_0_1px_rgba(0,0,0,.04),0_4px_16px_rgba(0,0,0,.08)] dark:shadow-[0_0_0_1px_rgba(255,255,255,.06),0_4px_16px_rgba(0,0,0,.4)]">
          <BentoGrid bp={bp} cards={CARDS} />
        </div>

        {/* css hint */}
        <div className="mt-4 rounded-xl border border-border bg-muted/40 p-3 font-mono text-[11px] leading-5 text-muted-foreground">
          <span className="text-purple-500 dark:text-purple-400">
            {"/* "}
            {bp.label.toLowerCase()} layout
            {" */"}
          </span>
          <br />
          <span className="text-foreground/80">{".bento"}</span>{" "}
          {"{"}
          <br />
          {"  "}
          <span className="text-sky-500 dark:text-sky-400">
            grid-template-columns
          </span>
          {": "}
          <span className="text-amber-500 dark:text-amber-400">
            repeat({bp.gridCols}, 1fr)
          </span>
          {";"}
          <br />
          {"  "}
          <span className="text-sky-500 dark:text-sky-400">gap</span>
          {": "}
          <span className="text-amber-500 dark:text-amber-400">0.5rem</span>
          {";"}
          <br />
          {"}"}
        </div>
      </div>

      {/* footer */}
      <p className="mt-10 text-xs text-muted-foreground">
        Built by{" "}
        <a
          href="https://1chooo.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-foreground"
        >
          @1chooo
        </a>
      </p>
    </main>
  )
}
