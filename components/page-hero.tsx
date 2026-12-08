import Link from "next/link"
import type { ReactNode } from "react"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Crumb = { label: string; href?: string }

type PageHeroProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  /** Background photograph (kept subtle behind a dark gradient). */
  image?: string
  /** Alt text for the background photograph; defaults to the eyebrow / string title. */
  imageAlt?: string
  breadcrumbs?: Crumb[]
  /** Extra content under the description: chips, stats, buttons. */
  children?: ReactNode
  align?: "left" | "center"
  size?: "md" | "lg"
  /** Extra bottom space so the next element (e.g. a cover image) can overlap the band. */
  overlap?: boolean
  className?: string
}

/**
 * Shared header band for inner pages. Always dark (like the homepage hero) so the
 * brand reads the same in light and dark themes: architectural photo, blueprint grid,
 * a soft blue/cyan glow and a fine glass-edge highlight along the bottom.
 */
export function PageHero({ eyebrow, title, description, image, imageAlt, breadcrumbs, children, align = "left", size = "md", overlap = false, className }: PageHeroProps) {
  const centered = align === "center"
  return (
    <header className={cn("page-hero relative isolate -mt-16 overflow-hidden bg-slate-950 text-white", className)}>
      {image && (
        <img
          src={image}
          alt={imageAlt ?? (typeof title === "string" ? title : eyebrow ?? "Glass facade and glazing work by Roop Glass Solutions")}
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
          loading="eager"
          decoding="async"
        />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/55" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      <div aria-hidden="true" className="page-hero-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -right-32 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-blue-600/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-48 left-1/4 -z-10 h-[360px] w-[360px] rounded-full bg-cyan-500/10 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" />

      <div className={cn("relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", size === "lg" ? "pt-36 md:pt-44" : "pt-32 md:pt-40", overlap ? "pb-28 md:pb-36" : size === "lg" ? "pb-20 md:pb-24" : "pb-16 md:pb-20", centered && "text-center")}>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className={cn("mb-6 flex flex-wrap items-center gap-1 text-sm text-slate-400", centered && "justify-center")}>
            {breadcrumbs.map((crumb, i) => (
              <span key={`${crumb.label}-${i}`} className="inline-flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-white">{crumb.label}</Link>
                ) : (
                  <span aria-current="page" className="line-clamp-1 text-slate-300">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(103,232,249,0.6)]" />
            {eyebrow}
          </p>
        )}
        <h1 className={cn("mt-5 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.05]", centered && "mx-auto")}>
          {title}
        </h1>
        {description && (
          <div className={cn("mt-6 max-w-3xl text-lg leading-8 text-slate-300", centered && "mx-auto")}>{description}</div>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  )
}
