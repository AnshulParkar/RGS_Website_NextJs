import Link from "next/link"
import type { ReactNode } from "react"

// Minimal, dependency-free Markdown renderer for Insights articles (server component).
// Supports: ## / ### headings, paragraphs, - and 1. lists, | tables |, > quotes, **bold**, *italic*, `code`, [links](url).
// Plain-text posts (no Markdown) render as paragraphs, so older posts keep working.
// Under a "## Frequently asked questions" heading, each "### question" and its answer render as one card.

export const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

export function extractHeadings(markdown: string) {
  return markdown.split("\n").filter((line) => /^##\s/.test(line)).map((line) => {
    const text = line.replace(/^##\s+/, "").trim()
    return { id: slugify(text), text }
  })
}

const linkClass = "font-medium text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition-colors hover:text-blue-800 hover:decoration-blue-600 dark:text-blue-300 dark:decoration-blue-500/40 dark:hover:text-blue-200"

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  let last = 0
  let match: RegExpExecArray | null
  let i = 0
  while ((match = re.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index))
    const token = match[0]
    const key = `${keyBase}-${i++}`
    if (token.startsWith("**")) out.push(<strong key={key} className="font-semibold text-slate-900 dark:text-white">{token.slice(2, -2)}</strong>)
    else if (token.startsWith("`")) out.push(<code key={key} className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-slate-800 ring-1 ring-inset ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">{token.slice(1, -1)}</code>)
    else if (token.startsWith("[")) {
      const [, label, href] = token.match(/\[([^\]]+)\]\(([^)]+)\)/) || []
      out.push(href?.startsWith("/")
        ? <Link key={key} href={href} className={linkClass}>{label}</Link>
        : <a key={key} href={href} target="_blank" rel="noopener" className={linkClass}>{label}</a>)
    } else out.push(<em key={key}>{token.slice(1, -1)}</em>)
    last = match.index + token.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

const cells = (row: string) => row.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim())

type Block = { kind: "h2" | "h3" | "body"; node: ReactNode; text?: string }

const isFaqHeading = (text: string) => /^(frequently asked questions|faqs?)\b/i.test(text.trim())

export function Markdown({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n")
  const blocks: Block[] = []
  let i = 0
  let k = 0
  let h2Count = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }
    const key = `b${k++}`
    if (/^###\s/.test(line)) {
      const text = line.replace(/^###\s+/, "")
      blocks.push({ kind: "h3", text, node: <h3 key={key} id={slugify(text)} className="mt-10 scroll-mt-28 text-xl font-bold tracking-tight text-slate-900 dark:text-white">{inline(text, key)}</h3> })
      i++
    } else if (/^##\s/.test(line)) {
      const text = line.replace(/^##\s+/, "")
      const first = h2Count++ === 0
      blocks.push({
        kind: "h2",
        text,
        node: (
          <h2 key={key} id={slugify(text)} className={`scroll-mt-28 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-[1.9rem] md:leading-tight ${first ? "mt-12" : "mt-16 border-t border-slate-200 pt-12 dark:border-slate-800"}`}>
            <span aria-hidden="true" className="mb-4 block h-1 w-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />
            {inline(text, key)}
          </h2>
        ),
      })
      i++
    } else if (/^\|/.test(line)) {
      const rows: string[] = []
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++])
      const [head, , ...body] = rows
      blocks.push({
        kind: "body",
        node: (
          <figure key={key} className="not-prose my-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-slate-900 text-white dark:bg-slate-800">
                  <tr>{cells(head).map((cell, c) => <th key={c} scope="col" className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">{inline(cell, `${key}h${c}`)}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {body.map((row, r) => <tr key={r} className="transition-colors odd:bg-slate-50/60 hover:bg-blue-50/60 dark:odd:bg-slate-800/20 dark:hover:bg-blue-500/5">{cells(row).map((cell, c) => c === 0
                    ? <th key={c} scope="row" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{inline(cell, `${key}${r}${c}`)}</th>
                    : <td key={c} className="px-4 py-3 text-slate-600 dark:text-slate-300">{inline(cell, `${key}${r}${c}`)}</td>)}</tr>)}
                </tbody>
              </table>
            </div>
          </figure>
        ),
      })
    } else if (/^>\s?/.test(line)) {
      const quote: string[] = []
      while (i < lines.length && /^>\s?/.test(lines[i])) quote.push(lines[i++].replace(/^>\s?/, ""))
      blocks.push({ kind: "body", node: <blockquote key={key} className="my-8 rounded-r-2xl border-l-4 border-blue-500 bg-blue-50/70 px-6 py-5 text-slate-800 dark:bg-blue-500/10 dark:text-slate-200">{inline(quote.join(" "), key)}</blockquote> })
    } else if (/^\s*[-*]\s/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\s*[-*]\s/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ""))
      blocks.push({
        kind: "body",
        node: (
          <ul key={key} className="my-6 space-y-3">
            {items.map((item, n) => (
              <li key={n} className="relative pl-7">
                <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-2 w-2 rounded-sm bg-gradient-to-br from-blue-600 to-cyan-400" />
                {inline(item, `${key}${n}`)}
              </li>
            ))}
          </ul>
        ),
      })
    } else if (/^\s*\d+\.\s/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\s*\d+\.\s/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+\.\s+/, ""))
      blocks.push({
        kind: "body",
        node: (
          <ol key={key} className="my-6 space-y-3">
            {items.map((item, n) => (
              <li key={n} className="relative pl-11">
                <span aria-hidden="true" className="absolute left-0 top-0.5 flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700 ring-1 ring-inset ring-blue-600/15 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-400/25">{n + 1}</span>
                {inline(item, `${key}${n}`)}
              </li>
            ))}
          </ol>
        ),
      })
    } else {
      const para: string[] = []
      while (i < lines.length && lines[i].trim() && !/^(#{2,3}\s|\||>|\s*[-*]\s|\s*\d+\.\s)/.test(lines[i])) para.push(lines[i++].trim())
      blocks.push({ kind: "body", node: <p key={key} className="my-6">{inline(para.join(" "), key)}</p> })
    }
  }

  // Group FAQ questions (### under the FAQ ##) with their answers into cards.
  const out: ReactNode[] = []
  let inFaq = false
  for (let b = 0; b < blocks.length; b++) {
    const block = blocks[b]
    if (block.kind === "h2") inFaq = isFaqHeading(block.text || "")
    if (inFaq && block.kind === "h3") {
      const answer: ReactNode[] = []
      while (blocks[b + 1]?.kind === "body") answer.push(blocks[++b].node)
      const id = slugify(block.text || "")
      out.push(
        <div key={`faq-${b}`} className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 [&>p:first-of-type]:mt-3 [&>p:last-child]:mb-0 [&>p]:text-base [&>p]:leading-7">
          <h3 id={id} className="flex scroll-mt-28 gap-3 text-lg font-bold text-slate-900 dark:text-white">
            <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-600 text-xs font-bold text-white">Q</span>
            {inline(block.text || "", `faq${b}`)}
          </h3>
          <div className="pl-9 text-base leading-7 [&>*:first-child]:mt-3 [&>*:last-child]:mb-0">{answer}</div>
        </div>
      )
      continue
    }
    out.push(block.node)
  }

  return <div className="article-body text-[1.0625rem] leading-8 text-slate-700 dark:text-slate-300">{out}</div>
}
