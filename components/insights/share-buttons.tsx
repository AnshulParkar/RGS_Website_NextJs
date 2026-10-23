"use client"

import { useState } from "react"
import { Check, Link2, Linkedin, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

/** Plain share links (no third-party scripts) plus copy-link. */
export function ShareButtons({ url, title, layout = "row" }: { url: string; title: string; layout?: "row" | "column" }) {
  const [copied, setCopied] = useState(false)
  const encodedUrl = encodeURIComponent(url)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable: ignore */
    }
  }

  const button = "inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/60 dark:hover:text-white"

  return (
    <div className={cn("flex items-center gap-2", layout === "column" && "flex-col")}>
      <a className={button} href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp" title="Share on WhatsApp">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </a>
      <a className={button} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" title="Share on LinkedIn">
        <Linkedin className="h-4 w-4" aria-hidden="true" />
      </a>
      <button type="button" onClick={copy} className={cn(button, copied && "border-emerald-300 text-emerald-600 dark:border-emerald-500/50 dark:text-emerald-400")} aria-label={copied ? "Link copied" : "Copy link"} title={copied ? "Link copied" : "Copy link"}>
        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? "Link copied to clipboard" : ""}</span>
    </div>
  )
}
