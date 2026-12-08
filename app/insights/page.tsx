import Link from "next/link"
import { ArrowRight, BookOpen, FileText, MessageCircle, Phone } from "lucide-react"
import { contentStore } from "@/lib/supabase"
import { company } from "@/lib/company"
import { abs, breadcrumbs, jsonLd } from "@/lib/schema"
import { toCard } from "@/lib/insights-meta"
import { PageHero } from "@/components/page-hero"
import { InsightsBrowser } from "@/components/insights/insights-browser"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata = {
  title: "Insights: Facade, Glazing & Roofing Guides",
  alternates: { canonical: "/insights" },
  description: "Practical guides on glass facades, structural glazing, cladding and roofing for commercial and institutional buildings, from Roop Glass Solutions, Mumbai.",
}

const systems = [
  { label: "Glass facades", text: "Structural glazing, curtain wall and unitized systems", href: "/catalog?category=glass-facade-systems", image: "/assets/hero/hero-glass-facade.webp" },
  { label: "Slimline partitions", text: "18 mm sightlines, sliding systems and casements", href: "/slimline-partitions", image: "/assets/slimline/slimline-a38-panoramic.webp" },
  { label: "Roofing & domes", text: "Polycarbonate domes, skylights and metal roofing", href: "/roofing", image: "/assets/hero/hero-roofing.webp" },
  { label: "ACP & stone cladding", text: "Exterior cladding for commercial buildings", href: "/catalog?category=acp-aluminium-cladding", image: "/assets/hero/hero-acp-cladding.webp" },
]

export default async function InsightsPage() {
  const posts = (await contentStore.posts()).map(toCard)
  const topicCount = new Set(posts.map((post) => post.topic.id)).size
  const latest = posts.map((post) => post.isoDate).filter(Boolean).sort().pop()
  const latestLabel = latest ? new Date(latest).toLocaleDateString("en-IN", { month: "long", year: "numeric" }) : null

  const schema = [
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Insights – Glass Facade, Cladding & Roofing Guides",
      url: abs("/insights"),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: posts.map((post, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/insights/${post.slug}`), name: post.title })),
      },
    },
  ]

  return (
    <div className="pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <PageHero
        size="lg"
        eyebrow="Insights & guides"
        title={<>Practical guidance for <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">glass, facades &amp; roofing</span></>}
        description="Clear, specification-level explainers from the Roop Glass Solutions team — how systems work, what the numbers mean and how to choose the right one for your building."
        image="/assets/hero/hero-glass-facade.webp"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
      >
        {posts.length > 0 && (
          <dl className="flex flex-wrap gap-3 text-sm">
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 backdrop-blur">
              <BookOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <dt className="sr-only">Guides</dt>
              <dd><span className="font-semibold text-white">{posts.length}</span> <span className="text-slate-300">in-depth {posts.length === 1 ? "guide" : "guides"}</span></dd>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 backdrop-blur">
              <FileText className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <dt className="sr-only">Topics</dt>
              <dd><span className="font-semibold text-white">{topicCount}</span> <span className="text-slate-300">{topicCount === 1 ? "topic" : "topics"}</span></dd>
            </div>
            {latestLabel && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <dt className="text-slate-300">Last updated</dt>
                <dd className="font-semibold text-white">{latestLabel}</dd>
              </div>
            )}
          </dl>
        )}
      </PageHero>

      <section className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {posts.length ? (
          <InsightsBrowser posts={posts} />
        ) : (
          <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-slate-300 bg-white/70 p-10 text-center dark:border-slate-700 dark:bg-slate-900/60">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
              <BookOpen className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">New guides are being prepared</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">For a question about a specific building or system, our team can help directly.</p>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-300">
              Send an inquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      {/* Explore the systems the guides cover */}
      <section className="border-y border-slate-200/80 bg-white/60 py-16 dark:border-slate-800 dark:bg-slate-900/40 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Explore by system</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">See the work behind the guides</h2>
            </div>
            <Link href="/catalog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200">
              All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {systems.map((system) => (
              <Link key={system.href} href={system.href} className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl bg-slate-900 p-6 text-white shadow-lg shadow-slate-900/10 sm:aspect-[3/4]">
                <img src={system.image} alt={`${system.label} – ${system.text}`} loading="lazy" decoding="async" className="motion-zoom absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                <div className="relative">
                  <h3 className="text-lg font-bold">{system.label}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-300">{system.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300">
                    Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ask the team */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="relative isolate overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="page-hero-grid absolute inset-0 -z-10" />
          <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-blue-600/30 blur-3xl" />
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Have a question about your building?</h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Share drawings, opening sizes or site photos. We&apos;ll suggest the facade, glazing, cladding or roofing system that suits the project.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-slate-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> Send an inquiry
            </Link>
            <a href={`tel:${company.phoneE164}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10">
              <Phone className="h-5 w-5" aria-hidden="true" /> {company.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
