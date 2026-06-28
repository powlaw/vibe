import Image from "next/image"
import Link from "next/link"
import {
  Globe,
  Terminal,
  LayoutGrid,
  Sparkles,
  GitFork,
  BarChart3,
  Code2,
  Layers,
  ArrowRight,
  BookOpen,
} from "lucide-react"
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text"
import { BlurFade } from "@/components/ui/blur-fade"

const projects = [
  {
    name: "Personal Portfolio",
    description:
      "A blazing-fast personal site built with Next.js 15, MDX-powered blog, and interactive resume. Deployed to the edge.",
    href: "https://1chooo.com",
    cta: "Visit site",
    Icon: Globe,
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-linear-to-br from-violet-400/30 to-indigo-600/30 blur-2xl" />
        <div className="absolute bottom-4 left-4 flex gap-1">
          {["Next.js", "MDX", "Tailwind"].map((t) => (
            <span
              key={t}
              className="rounded bg-violet-100 px-1.5 py-0.5 text-[10px] font-medium text-violet-700 dark:bg-violet-900/40 dark:text-violet-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    name: "Bento Stats Demo",
    description:
      "Interactive responsive bento grid — drag to resize and watch the layout reflow across mobile, tablet, laptop, and desktop.",
    href: "/bento",
    cta: "Open demo",
    Icon: LayoutGrid,
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute right-4 top-4 grid grid-cols-3 gap-1.5 opacity-60">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="rounded bg-linear-to-br from-amber-400/60 to-orange-500/60"
              style={{ height: i % 3 === 1 ? 28 : 20 }}
            />
          ))}
        </div>
        <div className="absolute bottom-4 right-4 flex gap-1">
          {["MOBILE", "TABLET", "DESKTOP"].map((b) => (
            <span
              key={b}
              className="rounded bg-orange-100 px-1.5 py-0.5 text-[10px] font-medium text-orange-700 dark:bg-orange-900/40 dark:text-orange-300"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    name: "CLI Dashboard",
    description:
      "Terminal-first productivity suite with real-time git stats, PR status, and workspace switcher — all in your shell.",
    href: "https://github.com/1chooo",
    cta: "View source",
    Icon: Terminal,
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <pre className="absolute left-4 top-4 text-[10px] leading-5 text-emerald-600/70 dark:text-emerald-400/60">
          {`$ vibe run --watch\n✓ workspaces  12\n✓ prs         4\n✓ emails      28`}
        </pre>
      </div>
    ),
  },
  {
    name: "AI Writing Copilot",
    description:
      "LLM-powered writing assistant that drafts, rewrites, and summarises — built on top of the Vercel AI SDK.",
    href: "https://github.com/1chooo",
    cta: "See repo",
    Icon: Sparkles,
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-4 -top-4 h-32 w-32 rounded-full bg-linear-to-br from-pink-400/30 to-rose-500/30 blur-2xl" />
        <div className="absolute right-4 top-4 flex flex-col gap-1.5 opacity-60">
          {[80, 55, 90, 40].map((w, i) => (
            <div
              key={i}
              className="h-2 rounded-full bg-linear-to-r from-pink-400 to-rose-500"
              style={{ width: w }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    name: "Analytics Platform",
    description:
      "Self-hosted web analytics with a clean dashboard, real-time visitor maps, and a Postgres-backed events pipeline.",
    href: "https://github.com/1chooo",
    cta: "View demo",
    Icon: BarChart3,
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-6 right-4 flex items-end gap-1 opacity-70">
          {[30, 50, 40, 70, 55, 80, 65].map((h, i) => (
            <div
              key={i}
              className="w-4 rounded-t bg-linear-to-t from-blue-500 to-cyan-400"
              style={{ height: h * 0.6 }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    name: "Open Source Libs",
    description:
      "A collection of TypeScript utilities, React hooks, and CLI tools — all MIT-licensed and published to npm.",
    href: "https://github.com/1chooo",
    cta: "Browse GitHub",
    Icon: Code2,
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute right-6 top-4 flex gap-2 opacity-60">
          {["utils", "hooks", "cli", "types"].map((pkg) => (
            <div
              key={pkg}
              className="rounded-full border border-green-400/40 bg-green-50/60 px-2 py-1 text-[10px] font-mono text-green-700 dark:bg-green-900/20 dark:text-green-400"
            >
              @1chooo/{pkg}
            </div>
          ))}
        </div>
        <div className="absolute bottom-4 right-6 flex items-center gap-1 text-xs text-muted-foreground opacity-60">
          <GitFork className="h-3 w-3" />
          <span>MIT License</span>
        </div>
      </div>
    ),
  },
  {
    name: "Design System",
    description:
      "A token-based design system with Storybook docs, accessibility audits, and Figma sync — ready to drop into any project.",
    href: "https://github.com/1chooo",
    cta: "Explore",
    Icon: Layers,
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute right-4 top-4 grid grid-cols-4 gap-1.5 opacity-60">
          {[
            "bg-violet-400",
            "bg-indigo-400",
            "bg-sky-400",
            "bg-cyan-400",
            "bg-emerald-400",
            "bg-amber-400",
            "bg-orange-400",
            "bg-rose-400",
          ].map((c, i) => (
            <div key={i} className={`h-6 w-6 rounded ${c}`} />
          ))}
        </div>
      </div>
    ),
  },
  {
    name: "Dev Blog",
    description:
      "Long-form writing on systems design, frontend performance, AI tooling, and the craft of shipping software fast.",
    href: "https://1chooo.com",
    cta: "Read posts",
    Icon: BookOpen,
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-4 top-4 flex flex-col gap-2 opacity-50">
          {["Building Bento Grids", "Next.js 16 Gotchas", "Vibe Coding 101"].map(
            (title) => (
              <div key={title} className="flex items-center gap-1.5">
                <div className="h-1 w-1 rounded-full bg-foreground" />
                <span className="text-[10px] font-medium">{title}</span>
              </div>
            )
          )}
        </div>
      </div>
    ),
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-24 text-center">
        {/* background glow */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-linear-to-br from-violet-400/20 to-indigo-600/20 blur-3xl" />
        </div>

        <BlurFade delay={0} inView>
          <div className="mb-6 flex items-center justify-center">
            <div className="relative h-20 w-20 overflow-hidden rounded-full ring-2 ring-border">
              <Image
                src="https://github.com/1chooo.png"
                alt="Hugo Lin"
                fill
                sizes="80px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <div className="mb-2 flex items-center justify-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight">Hugo Lin</h1>
            <Badge variant="secondary" className="font-mono text-xs">
              @1chooo
            </Badge>
          </div>
          <a
            href="https://1chooo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground underline-offset-4 hover:underline"
          >
            1chooo.com ↗
          </a>
        </BlurFade>

        <BlurFade delay={0.2} inView>
          <p className="mt-6 max-w-lg text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Everything I{" "}
            <AnimatedGradientText
              colorFrom="#f59e0b"
              colorTo="#8b5cf6"
              speed={0.8}
            >
              Vibe Coded
            </AnimatedGradientText>
          </p>
          <p className="mt-4 max-w-md text-base text-muted-foreground">
            A living showcase of projects, tools, and experiments — built fast,
            shipped often, and always open source.
          </p>
        </BlurFade>

        <BlurFade delay={0.3} inView>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" render={<Link href="/bento" />} nativeButton={false}>
              <LayoutGrid className="h-4 w-4" />
              Open Bento Demo
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={
                <a
                  href="https://github.com/1chooo"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              nativeButton={false}
            >
              <GitFork className="h-4 w-4" />
              GitHub
            </Button>
          </div>
        </BlurFade>
      </section>

      {/* ── Projects Showcase ── */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <BlurFade delay={0.4} inView>
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Vibe Coded Results
            </h2>
            <p className="mt-2 text-muted-foreground">
              {projects.length} projects shipped — each one a different vibe
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.5} inView>
          <BentoGrid>
            {projects.map((project) => (
              <BentoCard key={project.name} {...project} />
            ))}
          </BentoGrid>
        </BlurFade>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>
          Built by{" "}
          <a
            href="https://1chooo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            @1chooo
          </a>{" "}
          · Vibe coded with Next.js, shadcn/ui & MagicUI
        </p>
      </footer>
    </main>
  )
}
