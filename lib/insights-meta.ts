import type { Post } from "@/lib/content"

/** Display helpers for Insights. Topics are derived from the post itself so no schema change is needed. */

export type InsightTopic = { id: string; label: string; href: string; tone: string }

const topics: (InsightTopic & { match: RegExp })[] = [
  { id: "slimline", label: "Slimline Systems", href: "/slimline-partitions", tone: "teal", match: /slimline|sliding|casement|partition/i },
  { id: "roofing", label: "Roofing & Skylights", href: "/roofing", tone: "amber", match: /roof|dome|skylight|polycarbonate|canopy/i },
  { id: "cladding", label: "Cladding", href: "/catalog?category=acp-aluminium-cladding", tone: "violet", match: /cladding|\bacp\b|stone/i },
  { id: "railings", label: "Railings", href: "/catalog?category=glass-structural-railings", tone: "sky", match: /railing|balustrade/i },
  { id: "facades", label: "Facades & Glazing", href: "/catalog?category=glass-facade-systems", tone: "blue", match: /facade|façade|glazing|curtain wall|glass/i },
]

const fallbackTopic: InsightTopic = { id: "guides", label: "Guides", href: "/catalog", tone: "blue" }

/** Topic is decided by the slug and title first (most specific), then the excerpt. */
export function topicFor(post: Pick<Post, "slug" | "title" | "excerpt">): InsightTopic {
  const primary = `${post.slug} ${post.title}`
  const found = topics.find((t) => t.match.test(primary)) || topics.find((t) => t.match.test(post.excerpt || ""))
  if (!found) return fallbackTopic
  const { match: _match, ...topic } = found
  return topic
}

export function readingMinutes(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}

export function formatDate(value?: string | null, month: "long" | "short" = "long") {
  if (!value) return ""
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  return date.toLocaleDateString("en-IN", { year: "numeric", month, day: "numeric" })
}

/** Tailwind classes per tone; written out in full so Tailwind keeps them. */
export const toneClasses: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700 ring-blue-600/15 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-400/25",
  teal: "bg-teal-50 text-teal-700 ring-teal-600/15 dark:bg-teal-500/10 dark:text-teal-300 dark:ring-teal-400/25",
  amber: "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/25",
  violet: "bg-violet-50 text-violet-700 ring-violet-600/15 dark:bg-violet-500/10 dark:text-violet-300 dark:ring-violet-400/25",
  sky: "bg-sky-50 text-sky-700 ring-sky-600/15 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-400/25",
}

/** Card-friendly view of a post, safe to pass to client components. */
export type InsightCard = {
  id: string
  slug: string
  title: string
  excerpt: string
  coverImage: string | null
  date: string
  dateShort: string
  isoDate: string | null
  minutes: number
  topic: InsightTopic
}

export function toCard(post: Post): InsightCard {
  const date = post.publishedAt ? new Date(post.publishedAt) : null
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    coverImage: post.coverImage || null,
    date: formatDate(post.publishedAt),
    dateShort: formatDate(post.publishedAt, "short"),
    isoDate: date && !Number.isNaN(date.getTime()) ? date.toISOString() : null,
    minutes: readingMinutes(post.content || ""),
    topic: topicFor(post),
  }
}
