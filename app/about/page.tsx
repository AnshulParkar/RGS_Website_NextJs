import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Award, Building2, Check, Clock, Download, ExternalLink, Eye, Mail, Map as MapIcon, MapPin, Phone, UserRound, Users } from "lucide-react"
import { capabilities, company, fullAddress, notableProjects, profiles } from "@/lib/company"
import { abs, breadcrumbs, jsonLd, orgId } from "@/lib/schema"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: { absolute: "About Roop Glass Solutions – 20+ Years in Facades & Glazing" },
  description: "Led by proprietor Shridhar Parkar, Roop Glass Solutions is a Mumbai glazing, facade, cladding and roofing contractor with 20+ years and 100+ clients in Maharashtra.",
  alternates: { canonical: "/about" },
}

const projectImages: Record<string, string> = {
  "association-for-research-in-homoeopathy-airoli": "/assets/projects/arh-airoli/arh-entrance-glass-facade.jpg",
  "global-vipassana-pagoda-gorai": "/assets/Pagoda.png",
  "nmmc-vashi": "/assets/NMMCVashi.png",
  "income-tax-building": "/assets/IncomeTaxBuilding.png",
  "amanora-mall-pune": "/assets/AmanoraMallPune.png",
}

/** Owner-supplied visiting card (Oct 2026, v2). Replace the files in public/ to update it. */
const visitingCard = {
  pdf: "/downloads/roop-glass-solutions-visiting-card.pdf",
  fileName: "Roop-Glass-Solutions-Visiting-Card.pdf",
  size: "246 KB",
  front: "/assets/visiting-card/visiting-card-front.webp",
  back: "/assets/visiting-card/visiting-card-back.webp",
}

export default function AboutPage() {
  const schema = [
    breadcrumbs([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]),
    { "@context": "https://schema.org", "@type": "AboutPage", url: abs("/about"), name: `About ${company.name}`, about: { "@id": orgId }, mainEntity: { "@id": orgId } },
  ]

  return (
    <div className="pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <PageHero
        eyebrow="About us"
        title={<>About <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">Roop Glass Solutions</span></>}
        description={company.description}
        image="/assets/projects/arh-airoli/arh-entrance-glass-facade.jpg"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      >
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm text-slate-200 backdrop-blur"><strong className="text-white">{company.yearsExperience} years</strong> across Maharashtra</span>
          <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm text-slate-200 backdrop-blur"><strong className="text-white">{company.clientsServed}</strong> corporate, public sector &amp; institutional clients</span>
          <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm text-slate-200 backdrop-blur"><span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />{company.hoursText}</span>
        </div>
        <a href={visitingCard.pdf} download={visitingCard.fileName} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-blue-50">
          <Download className="h-4 w-4" aria-hidden="true" /> Download visiting card
          <span className="font-normal text-slate-500">PDF</span>
        </a>
      </PageHero>

      {/* Key facts — short, extractable statements */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Key facts</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Company at a glance</h2>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            [Building2, "Business", "Architectural glazing, facade engineering, cladding & roofing contractor"],
            [UserRound, "Proprietor", company.proprietor],
            [Award, "Experience", `${company.yearsExperience} years of operational history in Maharashtra`],
            [Users, "Clients", `${company.clientsServed} corporate, public sector and institutional clients`],
            [MapIcon, "Service area", company.areaServed.join(", ")],
            [Clock, "Working hours", company.hoursText],
            [Phone, "Phone", company.phone],
            [Mail, "Email", company.email],
            [MapPin, "Office", fullAddress],
          ].map(([Icon, label, value]) => {
            const I = Icon as typeof Phone
            return (
              <div key={label as string} className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-inset ring-blue-600/10 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-400/20">
                  <I className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-sm text-slate-500 dark:text-slate-400">{label as string}</dt>
                  <dd className="mt-0.5 break-words font-semibold text-slate-900 dark:text-white">{value as string}</dd>
                </div>
              </div>
            )
          })}
        </dl>
      </section>

      {/* Visiting card download */}
      <section id="visiting-card" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="relative isolate grid items-center gap-10 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:p-12">
          <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Visiting card</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Keep our details handy</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              Download the visiting card of {company.proprietor}, Proprietor of {company.name}. Both sides in one PDF, ready to save, print or share on WhatsApp.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={visitingCard.pdf} download={visitingCard.fileName} className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5">
                <Download className="h-4 w-4" aria-hidden="true" /> Download PDF
                <span className="text-sm font-normal text-blue-100">({visitingCard.size})</span>
              </a>
              <a href={visitingCard.pdf} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-500/60 dark:hover:text-white">
                <Eye className="h-4 w-4" aria-hidden="true" /> View card
              </a>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:block lg:min-h-[360px] lg:py-6">
            <figure className="overflow-hidden rounded-2xl shadow-xl shadow-slate-900/15 ring-1 ring-black/5 dark:ring-white/10 lg:relative lg:w-[74%] lg:-rotate-2">
              <img src={visitingCard.front} alt={`${company.name} visiting card, front: RGS logo, Architectural Glass & Facade Systems`} width={1400} height={800} loading="lazy" decoding="async" className="h-auto w-full" />
              <figcaption className="sr-only">Front</figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl shadow-xl shadow-slate-900/15 ring-1 ring-black/5 dark:ring-white/10 lg:relative lg:z-10 lg:-mt-16 lg:ml-auto lg:w-[74%] lg:rotate-2">
              <img src={visitingCard.back} alt={`${company.name} visiting card, back: ${company.proprietor}, Proprietor, contact details and areas of expertise`} width={1400} height={800} loading="lazy" decoding="async" className="h-auto w-full" />
              <figcaption className="sr-only">Back</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-y border-slate-200/80 bg-white/60 py-16 dark:border-slate-800 dark:bg-slate-900/40 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Capabilities</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">What we design, fabricate and install</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((group, n) => (
              <div key={group.category} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold tabular-nums text-blue-600 dark:text-blue-400">{String(n + 1).padStart(2, "0")}</span>
                  <h3 className="font-bold text-slate-900 dark:text-white">{group.category}</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notable projects */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">Selected work</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Notable projects</h2>
          </div>
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200">See all projects <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {notableProjects.map((project) => (
            <li key={project.name}>
              <Link href={`/projects/${project.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/10 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/50">
                {projectImages[project.slug] && (
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img src={projectImages[project.slug]} alt={`${project.name}, ${project.location} – ${project.scope}`} loading="lazy" decoding="async" className="motion-zoom h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">{project.location}</p>
                  <p className="mt-1.5 font-bold text-slate-900 transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">{project.name}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{project.scope}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Third-party profiles */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Find Roop Glass Solutions online</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Our verified business listings and project video channel.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {profiles.map((profile) => (
            <li key={profile.name}>
              <a href={profile.url} target="_blank" rel="noopener" className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/50">
                <span><span className="font-semibold text-slate-900 dark:text-white">{profile.name}</span><span className="block text-sm text-slate-500 dark:text-slate-400">{profile.label}</span></span>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-blue-600" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <div className="relative isolate mt-14 overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16">
          <div aria-hidden="true" className="page-hero-grid absolute inset-0 -z-10" />
          <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-blue-600/30 blur-3xl" />
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight">Work with us</h2>
            <p className="mt-3 text-lg leading-8 text-slate-300">Tell us about your building and the glazing, facade, cladding or roofing work you need.</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-blue-50">Send an inquiry <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <a href={`tel:${company.phoneE164}`} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:bg-white/10"><Phone className="h-4 w-4" aria-hidden="true" /> {company.phone}</a>
          </div>
        </div>
      </section>
    </div>
  )
}
