import Link from "next/link"
import { ArrowRight, ArrowUpRight, CalendarDays, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import { toneClasses, type InsightCard as Card } from "@/lib/insights-meta"

export function TopicBadge({ topic, className }: { topic: Card["topic"]; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset", toneClasses[topic.tone] || toneClasses.blue, className)}>
      {topic.label}
    </span>
  )
}

export function InsightMeta({ post, className }: { post: Card; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 dark:text-slate-400", className)}>
      {post.isoDate && (
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          <time dateTime={post.isoDate}>{post.date}</time>
        </span>
      )}
      <span className="inline-flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        {post.minutes} min read
      </span>
    </p>
  )
}

function Cover({ post, className, sizes = "small" }: { post: Card; className?: string; sizes?: "small" | "large" }) {
  if (post.coverImage) {
    return (
      <img
        src={post.coverImage}
        alt={post.title}
        loading="lazy"
        decoding="async"
        className={cn("motion-zoom h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]", className)}
      />
    )
  }
  // No cover: branded glass-grid placeholder rather than an empty box.
  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900", className)}>
      <div className="page-hero-grid absolute inset-0" />
      <span className={cn("absolute bottom-4 left-5 font-extrabold tracking-tight text-white/15", sizes === "large" ? "text-7xl" : "text-5xl")}>RGS</span>
    </div>
  )
}

/** Standard grid card. */
export function InsightCard({ post, headingLevel = "h3" }: { post: Card; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/10 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/50 shadow-sm shadow-slate-900/5">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Cover post={post} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
        <TopicBadge topic={post.topic} className="absolute left-4 top-4 bg-white/90 backdrop-blur dark:bg-slate-950/80" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <InsightMeta post={post} />
        <Heading className="mt-3 text-xl font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
          <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0 focus:outline-none">
            {post.title}
          </Link>
        </Heading>
        <p className="mt-3 line-clamp-3 text-[15px] leading-7 text-slate-600 dark:text-slate-400">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-blue-700 dark:text-blue-300">
          Read guide
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}

/** Large lead card for the most recent / pinned guide. */
export function FeaturedInsight({ post }: { post: Card }) {
  return (
    <article className="group relative grid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40 lg:grid-cols-12">
      <div className="relative min-h-[260px] overflow-hidden bg-slate-100 dark:bg-slate-800 sm:min-h-[340px] lg:col-span-7 lg:min-h-[460px]">
        <div className="absolute inset-0">
          <Cover post={post} sizes="large" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/50 via-slate-950/0 to-transparent" />
        <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-slate-950/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
          Featured guide
        </span>
      </div>
      <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
        <TopicBadge topic={post.topic} className="self-start" />
        <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300 sm:text-3xl">
          <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0 focus:outline-none">
            {post.title}
          </Link>
        </h2>
        <p className="mt-4 line-clamp-4 text-base leading-7 text-slate-600 dark:text-slate-400">{post.excerpt}</p>
        <InsightMeta post={post} className="mt-6" />
        <span className="mt-8 inline-flex items-center gap-2 self-start rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-transform duration-300 group-hover:-translate-y-0.5">
          Read the full guide
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}
