import type { Metadata } from "next"
import Link from "next/link"
import { CatalogBrowser } from "@/components/catalog-browser"
import { contentStore } from "@/lib/supabase"
import { breadcrumbs, jsonLd } from "@/lib/schema"
import { PageHero } from "@/components/page-hero"
import { categoryLandingPages, metaDescription, pageTitle } from "@/lib/seo"

export const dynamic = "force-dynamic"
export const revalidate = 0

const catalogTitle = "Glazing, Facade, Cladding & Roofing Services"
const catalogDescription = "Structural glazing, curtain walls, ACP & stone cladding, glass railings, partitions, glass flooring, polycarbonate domes and metal roofing by Roop Glass Solutions."

/**
 * /catalog?category=<slug> is linked from the site as a category landing view, so each valid category gets its own
 * title, description and self-referencing canonical (otherwise every filter URL duplicates the /catalog metadata).
 */
export async function generateMetadata({ searchParams }: { searchParams?: { category?: string } }): Promise<Metadata> {
  const slug = typeof searchParams?.category === "string" ? searchParams.category : undefined
  const category = slug ? (await contentStore.categories()).find((item) => item.slug === slug) : undefined
  if (!category) return { title: catalogTitle, description: catalogDescription, alternates: { canonical: "/catalog" } }
  const path = categoryLandingPages[category.slug] ?? `/catalog?category=${category.slug}`
  const description = metaDescription(
    category.description && category.description.length >= 60
      ? `${category.description} By Roop Glass Solutions, Mumbai.`
      : `${category.name} by Roop Glass Solutions — design, fabrication and installation for commercial and institutional buildings across Mumbai, Navi Mumbai, Thane and Pune.`,
  )
  // "Services" keeps category titles distinct from same-named service pages (e.g. ACP & Aluminium Cladding).
  const title = pageTitle(`${category.name} Services in Mumbai`)
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${category.name} Services in Mumbai`, description, url: path },
  }
}

export default async function CatalogPage({ searchParams }: { searchParams?: { category?: string } }) {
  const [categories, services] = await Promise.all([
    contentStore.categories(),
    contentStore.services(),
  ])
  const activeCategory = categories.find((item) => item.slug === searchParams?.category)

  return (
    <div className="pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs([{ name: "Home", path: "/" }, { name: "Services catalog", path: "/catalog" }, ...(activeCategory ? [{ name: activeCategory.name, path: `/catalog?category=${activeCategory.slug}` }] : [])]))} />
      <PageHero
        eyebrow="Services catalog"
        title={activeCategory ? `${activeCategory.name} services in Mumbai` : "Glazing, facade, cladding and roofing services"}
        image="/assets/hero/hero-acp-cladding.webp"
        imageAlt="ACP cladding on a commercial building facade by Roop Glass Solutions"
        breadcrumbs={activeCategory ? [{ label: "Home", href: "/" }, { label: "Services", href: "/catalog" }, { label: activeCategory.name }] : [{ label: "Home", href: "/" }, { label: "Services" }]}
        description={<>Everything Roop Glass Solutions designs, fabricates and installs — from structural glazing and curtain walls to ACP cladding, glass railings, glass flooring, polycarbonate domes and metal roofing. Each requirement is reviewed for the individual project.</>}
      />
      <section className="max-w-7xl mx-auto px-4 pt-14 grid md:grid-cols-2 gap-5">
        {[
          { href: "/roofing", label: "Roofing systems", text: "Polycarbonate domes, skylights, metal roofing sheets, glass canopies and roof frameworks.", image: "/assets/projects/arh-airoli/arh-skylight-dome.jpg" },
          { href: "/slimline-partitions", label: "Aluminium glass slimline partitions", text: "18 mm sightlines, panels up to 4 m, sliding doors, windows and casements — with full specifications.", image: "/assets/slimline/slimline-a38-panoramic.webp" },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="group relative overflow-hidden rounded-2xl min-h-[180px] flex items-end">
            <img src={item.image} alt={item.label} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent" />
            <span className="relative p-6 text-white">
              <span className="block text-xl font-bold">{item.label} →</span>
              <span className="mt-1 block text-sm text-white/80">{item.text}</span>
            </span>
          </Link>
        ))}
      </section>
      <section className="max-w-7xl mx-auto px-4 py-14">
        <CatalogBrowser categories={categories} services={services} initialCategory={searchParams?.category} />
      </section>
    </div>
  )
}
