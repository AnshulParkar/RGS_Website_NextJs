import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, CalendarDays, Clock, ListOrdered, MessageCircle, Phone } from "lucide-react"
import { contentStore } from "@/lib/supabase"
import { company } from "@/lib/company"
import { abs, breadcrumbs, faqSchema, jsonLd, orgRef } from "@/lib/schema"
import { toCard } from "@/lib/insights-meta"
import { metaDescription, pageTitle } from "@/lib/seo"
import { Markdown, extractHeadings } from "@/components/markdown"
import { PageHero } from "@/components/page-hero"
import { InsightCard, TopicBadge } from "@/components/insights/insight-card"
import { ReadingProgress } from "@/components/insights/reading-progress"
import { ArticleToc } from "@/components/insights/article-toc"
import { ShareButtons } from "@/components/insights/share-buttons"

export const dynamic = "force-dynamic"

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = (await contentStore.posts()).find((item) => item.slug === params.slug)
  if (!post) return {}
  return {
    title: pageTitle(post.title),
    description: metaDescription(post.excerpt),
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, url: `/insights/${post.slug}`, publishedTime: post.publishedAt || undefined, images: post.coverImage ? [post.coverImage] : undefined },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: post.coverImage ? [post.coverImage] : undefined },
  }
}

/** Pull "### question" + answer pairs from a "## Frequently asked questions" section for FAQPage schema. */
function extractFaqs(markdown: string) {
  const section = markdown.split(/\n(?=## )/).find((part) => /^## (frequently asked questions|faqs?)\b/i.test(part.trim()))
  if (!section) return []
  return section.split(/\n(?=### )/).slice(1).map((block) => {
    const [q, ...rest] = block.replace(/^###\s+/, "").split("\n")
    return { q: q.trim(), a: rest.join(" ").replace(/\s+/g, " ").replace(/\*\*|`/g, "").trim() }
  }).filter((faq) => faq.q && faq.a)
}

const relatedFor = (slug: string) =>
  slug.includes("slimline")
    ? { href: "/slimline-partitions", label: "Compare all slimline series", text: "Side-by-side specifications for every series, with photos." }
    : { href: "/catalog", label: "Browse all services", text: "Glazing, facade, cladding, railing and roofing systems we deliver." }

export default async function InsightPage({ params }: { params: { slug: string } }) {
  const posts = await contentStore.posts()
  const post = posts.find((item) => item.slug === params.slug)
  if (!post) notFound()

  const card = toCard(post)
  const headings = extractHeadings(post.content)
  const faqs = extractFaqs(post.content)
  const words = post.content.split(/\s+/).length
  const related = relatedFor(post.slug)
  const others = posts.filter((item) => item.slug !== post.slug).map(toCard)
  // Prefer same-topic guides first, then the most recent of the rest.
  const more = [...others.filter((o) => o.topic.id === card.topic.id), ...others.filter((o) => o.topic.id !== card.topic.id)].slice(0, 3)
  const url = abs(`/insights/${post.slug}`)

  const schema = [
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: post.title, path: `/insights/${post.slug}` }]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      image: post.coverImage ? [abs(post.coverImage)] : undefined,
      datePublished: post.publishedAt || undefined,
      dateModified: post.publishedAt || undefined,
      wordCount: words,
      mainEntityOfPage: url,
      author: orgRef(),
      publisher: orgRef(),
    },
    ...(faqs.length ? [faqSchema(faqs)] : []),
  ]

  return (
    <div className="pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <ReadingProgress targetId="article-body" />

      <article>
        <PageHero
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: card.topic.label }]}
          title={<span className="block max-w-4xl text-[2rem] leading-[1.15] sm:text-[2.6rem] lg:text-5xl lg:leading-[1.1]">{post.title}</span>}
          description={post.excerpt}
          overlap={!!post.coverImage}
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white p-1.5 ring-2 ring-white/20">
                <img src="/favicon.png" alt={`${company.name} logo`} className="h-full w-full object-contain" />
              </span>
              <div className="leading-tight">
                <p className="font-semibold text-white">{company.name}</p>
                <p className="text-sm text-slate-400">Facade, glazing &amp; roofing contractor, Mumbai</p>
              </div>
            </div>
            <span aria-hidden="true" className="hidden h-8 w-px bg-white/15 sm:block" />
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
              {card.isoDate && (
                <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-cyan-300" aria-hidden="true" /><time dateTime={card.isoDate}>{card.date}</time></span>
              )}
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-cyan-300" aria-hidden="true" />{card.minutes} min read</span>
              {headings.length > 0 && (
                <span className="inline-flex items-center gap-1.5"><ListOrdered className="h-4 w-4 text-cyan-300" aria-hidden="true" />{headings.length} sections</span>
              )}
            </div>
          </div>
        </PageHero>

        {post.coverImage && (
          <div className="relative mx-auto -mt-20 max-w-6xl px-4 sm:px-6 md:-mt-28 lg:px-8">
            <figure className="overflow-hidden rounded-3xl bg-slate-200 shadow-2xl shadow-slate-950/30 ring-1 ring-black/5 dark:bg-slate-800 dark:ring-white/10">
              <img src={post.coverImage} alt={post.title} className="aspect-[16/9] max-h-[560px] w-full object-cover sm:aspect-[2/1]" />
            </figure>
          </div>
        )}

        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14 lg:px-8 lg:py-16 xl:grid-cols-[56px_minmax(0,1fr)_300px]">
          {/* Share rail (wide screens) */}
          <aside className="hidden xl:block" aria-label="Share this guide">
            <div className="sticky top-28 flex flex-col items-center gap-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 [writing-mode:vertical-rl]">Share</span>
              <ShareButtons url={url} title={post.title} layout="column" />
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mx-auto max-w-[44rem]">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
                <TopicBadge topic={card.topic} />
                <div className="xl:hidden"><ShareButtons url={url} title={post.title} /></div>
              </div>

              {headings.length > 2 && (
                <details className="group mt-8 rounded-2xl border border-slate-200 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/60 lg:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-900 dark:text-white">
                    <span className="inline-flex items-center gap-2"><ListOrdered className="h-4 w-4 text-blue-600" aria-hidden="true" /> On this page</span>
                    <span className="text-sm font-normal text-slate-500 group-open:hidden">Show</span>
                    <span className="hidden text-sm font-normal text-slate-500 group-open:inline">Hide</span>
                  </summary>
                  <ArticleToc headings={headings} className="mt-4" />
                </details>
              )}

              <div id="article-body">
                <Markdown content={post.content} />
              </div>

              {/* Closing CTA */}
              <section className="relative isolate mt-16 overflow-hidden rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
                {post.coverImage && <img src={post.coverImage} alt={post.title} aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20" />}
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-950 via-slate-950/90 to-blue-950/80" />
                <div aria-hidden="true" className="page-hero-grid absolute inset-0 -z-10" />
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">Planning a project?</p>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Get the right system for your site</h2>
                <p className="mt-3 max-w-xl leading-7 text-slate-300">Share your drawings or opening sizes and our team will recommend a suitable system for your building.</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-blue-50">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send an inquiry
                  </Link>
                  <a href={`tel:${company.phoneE164}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-3 font-semibold transition hover:-translate-y-0.5 hover:bg-white/10">
                    <Phone className="h-4 w-4" aria-hidden="true" /> {company.phone}
                  </a>
                </div>
              </section>

              {/* Publisher box */}
              <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/60 sm:flex-row sm:items-start">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-950 p-2.5">
                  <img src="/favicon.png" alt={`${company.name} logo`} className="h-full w-full object-contain" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Published by</p>
                  <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">{company.name}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {company.tagline}. {company.yearsExperience} years of work across Maharashtra for corporate, public sector and institutional clients.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
                    <Link href="/about" className="text-blue-700 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200">About us</Link>
                    <Link href="/projects" className="text-blue-700 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200">Our projects</Link>
                  </div>
                </div>
              </div>

              <Link href="/insights" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-white">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All insights
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              {headings.length > 2 && (
                <nav aria-label="On this page" className="rounded-2xl border border-slate-200 bg-white/80 p-5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">On this page</p>
                  <div className="max-h-[calc(100vh-24rem)] overflow-y-auto pr-1">
                    <ArticleToc headings={headings} />
                  </div>
                </nav>
              )}
              <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-xl shadow-blue-900/20">
                <div aria-hidden="true" className="absolute -right-10 -top-10 -z-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                <p className="text-lg font-bold leading-snug">Talk to our project team</p>
                <p className="mt-1.5 text-sm leading-6 text-blue-100">{company.hoursText}.</p>
                <a href={`tel:${company.phoneE164}`} className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {company.phone}
                </a>
                <Link href="/contact" className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/10">
                  Send an inquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <Link href={related.href} className="group block rounded-2xl border border-slate-200 bg-white/80 p-5 transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/50">
                <p className="font-semibold text-slate-900 dark:text-white">{related.label}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{related.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300">
                  Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-slate-200/80 bg-white/60 py-16 dark:border-slate-800 dark:bg-slate-900/40 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Keep reading</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">More insights</h2>
              </div>
              <Link href="/insights" className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200">
                View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((item) => (
                <InsightCard key={item.id} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
