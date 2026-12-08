// Helpers that keep <title> and meta description within the lengths search engines display
// (Semrush flags titles over 70 characters; Google truncates descriptions around 155–160).

const BRAND_SUFFIX = " | Roop Glass Solutions"
const MAX_TITLE = 70
const MAX_DESCRIPTION = 160

const clipAtWord = (text: string, max: number) => {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(" ") > 40 ? cut.lastIndexOf(" ") : cut.length).replace(/[\s,;:–—-]+$/, "")}…`
}

/**
 * Returns a value for Metadata.title that never renders longer than 70 characters:
 * keeps the brand suffix when it fits, otherwise falls back to the short form before a colon/dash,
 * then to the bare title, and finally clips at a word boundary.
 */
export function pageTitle(base: string): string | { absolute: string } {
  const title = base.trim()
  if ((title + BRAND_SUFFIX).length <= MAX_TITLE) return title
  const short = title.split(/\s*[:–—|]\s*|\s+-\s+/)[0].trim()
  if (short !== title && short.length >= 20 && (short + BRAND_SUFFIX).length <= MAX_TITLE) return short
  if (title.length <= MAX_TITLE) return { absolute: title }
  return { absolute: clipAtWord(title, MAX_TITLE) }
}

/** Plain-text meta description clipped to ~160 characters at a word boundary. */
export const metaDescription = (text: string) => clipAtWord(text.replace(/\s+/g, " ").trim(), MAX_DESCRIPTION)

/** Categories that have their own landing page: the filtered catalog view points its canonical there. */
export const categoryLandingPages: Record<string, string> = {
  "roofing-frameworks": "/roofing",
  "aluminium-glass-slimline-partitions": "/slimline-partitions",
}
