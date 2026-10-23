"use client"

import { useEffect, useRef } from "react"

/** Thin bar under the navbar that fills as the reader moves through the article. */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const target = document.getElementById(targetId)
    if (!target || !bar.current) return
    let frame = 0
    const update = () => {
      frame = 0
      const rect = target.getBoundingClientRect()
      const total = rect.height - window.innerHeight * 0.6
      const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
      bar.current?.style.setProperty("--progress", progress.toFixed(4))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [targetId])

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-16 z-40 h-[3px] bg-transparent">
      <div ref={bar} className="reading-progress h-full bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400" />
    </div>
  )
}
