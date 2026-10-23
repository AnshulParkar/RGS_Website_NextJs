import { ProjectBrowser } from "@/components/project-browser"
import { contentStore } from "@/lib/supabase"
import { PageHero } from "@/components/page-hero"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata = {
  title: "Projects – Facade, Cladding & Roofing Work",
  description: "Projects by Roop Glass Solutions including ARH Airoli, Global Vipassana Pagoda, NMMC Vashi & Airoli, the Income Tax Building Mumbai and Amanora Mall Pune.",
  alternates: { canonical: "/projects" },
}

export default async function ProjectsPage() {
  const [categories, projects] = await Promise.all([
    contentStore.categories(),
    contentStore.projects(),
  ])

  return (
    <div className="pt-16">
      <PageHero
        eyebrow="Project portfolio"
        title="Commercial projects"
        description="Explore a selection of commercial work by Roop Glass Solutions. Open a project to view its approved information and images."
        image="/assets/projects/arh-airoli/arh-structural-glazing-wall.jpg"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />
      <section className="max-w-7xl mx-auto px-4 py-14">
        <ProjectBrowser categories={categories} projects={projects} />
      </section>
    </div>
  )
}
