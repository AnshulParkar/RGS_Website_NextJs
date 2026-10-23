"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

type Heading = { id: string; text: string }

/** "On this page" list that highlights the section currently being read. */
export function ArticleToc({ headings, className }: { headings: Heading[]; className?: string }) {
  const [active, setActive] = useState(headings[0]?.id)

  useEffect(() => {
    const elements = headings.map((h) => document.getElementById(h.id)).filter((el): el is HTMLElement => !!el)
    if (!elements.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-80px 0px -65% 0px", threshold: 0 }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [headings])

  return (
    <ol className={cn("space-y-0.5 border-l border-slate-200 dark:border-slate-800", className)}>
      {headings.map((heading, i) => {
        const isActive = heading.id === active
        return (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "-ml-px flex gap-3 border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors",
                isActive
                  ? "border-blue-600 font-semibold text-slate-900 dark:border-blue-400 dark:text-white"
                  : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-900 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-white"
              )}
            >
              <span className={cn("w-5 shrink-0 tabular-nums text-xs leading-5", isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-600")}>{String(i + 1).padStart(2, "0")}</span>
              <span>{heading.text}</span>
            </a>
          </li>
        )
      })}
    </ol>
  )
}
