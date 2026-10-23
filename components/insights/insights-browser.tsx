"use client"

import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import type { InsightCard as Card } from "@/lib/insights-meta"
import { FeaturedInsight, InsightCard } from "@/components/insights/insight-card"

export function InsightsBrowser({ posts }: { posts: Card[] }) {
  const [topic, setTopic] = useState("all")

  const topics = useMemo(() => {
    const seen = new Map<string, { id: string; label: string; count: number }>()
    for (const post of posts) {
      const entry = seen.get(post.topic.id) || { id: post.topic.id, label: post.topic.label, count: 0 }
      entry.count++
      seen.set(post.topic.id, entry)
    }
    return Array.from(seen.values())
  }, [posts])

  const visible = topic === "all" ? posts : posts.filter((post) => post.topic.id === topic)
  const [featured, ...rest] = visible

  return (
    <div>
      {topics.length > 1 && (
        <div role="toolbar" aria-label="Filter guides by topic" className="mb-10 flex flex-wrap items-center gap-2">
          {[{ id: "all", label: "All guides", count: posts.length }, ...topics].map((item) => {
            const active = topic === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(item.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                  active
                    ? "border-transparent bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-900"
                    : "border-slate-200 bg-white/80 text-slate-600 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-blue-500/60 dark:hover:text-white"
                )}
              >
                {item.label}
                <span className={cn("rounded-full px-1.5 text-xs tabular-nums", active ? "bg-white/20 dark:bg-slate-900/10" : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400")}>{item.count}</span>
              </button>
            )
          })}
        </div>
      )}

      {featured && <FeaturedInsight post={featured} />}

      {rest.length > 0 && (
        <div className="mt-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">More guides</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{rest.length} {rest.length === 1 ? "article" : "articles"}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <InsightCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
