import { ContactForm } from "@/components/contact-form"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { company, fullAddress } from "@/lib/company"
import { PageHero } from "@/components/page-hero"

export const metadata = {
  title: "Contact – Facade, Glazing & Roofing Inquiries",
  alternates: { canonical: "/contact" },
  description: `Contact Roop Glass Solutions, Mumbai, for glass facade, structural glazing, ACP and stone cladding, glass railing, partition and roofing inquiries. Call ${company.phone}, ${company.hoursText.toLowerCase()}.`,
}

const details = [
  { icon: Phone, title: "Phone", body: <a className="hover:text-blue-700 dark:hover:text-blue-300" href={`tel:${company.phoneE164}`}>{company.phone}</a> },
  { icon: Mail, title: "Email", body: <a className="break-all hover:text-blue-700 dark:hover:text-blue-300" href={`mailto:${company.email}`}>{company.email}</a> },
  { icon: MapPin, title: "Office", body: <p>{fullAddress}</p> },
  { icon: Clock, title: "Working hours", body: <p>{company.hoursText}</p> },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-16">
      <PageHero
        eyebrow="Contact us"
        title="Contact Roop Glass Solutions"
        description="For commercial glass, facade, cladding, railing, roofing and project inquiries."
        image="/assets/projects/arh-airoli/arh-glazed-corridor.jpg"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            {details.map(({ icon: Icon, title, body }) => (
              <Card key={title} className="border-slate-200/80 bg-white/80 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                <CardContent className="flex gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-inset ring-blue-600/10 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-400/20">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-semibold text-slate-900 dark:text-white">{title}</h2>
                    <div className="mt-0.5 text-slate-600 dark:text-slate-400">{body}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card className="light-gradient-border bg-white/70 dark:bg-slate-900/60">
            <CardContent className="p-6 md:p-8">
              <h2 className="mb-2 text-2xl font-bold">Send an inquiry</h2>
              <p className="mb-7 text-slate-600 dark:text-slate-400">Tell us about your commercial project or question.</p>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
