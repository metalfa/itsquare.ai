import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { BookCallLink, BreadcrumbJsonLd } from "@/components/site-elements"
import { getService } from "@/lib/services"

export const metadata: Metadata = {
  title: "IT Services for Chicago Small Businesses",
  description:
    "Managed IT, cybersecurity, Microsoft 365, networks and Wi-Fi, IT automation and backup for Chicago small and mid-sized businesses. Explore each service.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "IT Services for Chicago Small Businesses | ITSquare",
    description: "One accountable partner for managed IT, cybersecurity, networks, automation and backup.",
    images: ["/og-image.png"],
  },
}

const groups = [
  {
    num: "01",
    title: "Keep your business running",
    intro: "Reliable day-to-day support for the systems your team touches every hour.",
    slugs: ["managed-it", "networks-wifi", "microsoft-365"],
  },
  {
    num: "02",
    title: "Protect what matters",
    intro: "Practical safeguards for the accounts, devices and data your business depends on.",
    slugs: ["cybersecurity", "backup-recovery"],
  },
  {
    num: "03",
    title: "Make work easier",
    intro: "Small automations that remove repetitive chores without giving up human approval.",
    slugs: ["it-automation"],
  },
]

export default function ServicesPage() {
  return (
    <main id="main-content" className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      />

      <section className="page-hero">
        <div className="container page-hero__inner page-hero__inner--split">
          <div className="page-hero__copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Services</span>
            </nav>
            <p className="eyebrow">Services</p>
            <h1 className="page-hero__title">One partner for the technology your business runs on.</h1>
            <p className="page-hero__lead">
              Six connected services, three simple pillars. Start with the problem that bothers you most — or ask us to
              take ownership of the whole environment.
            </p>
            <div className="page-hero__actions">
              <BookCallLink source="services-hub" industry="general" />
              <Link href="/contact" className="button button--secondary">
                Send a message
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <aside className="glance-card" aria-label="How ITSquare works">
            <p className="glance-card__kicker">How engagements work</p>
            <ul>
              <li>
                <span aria-hidden="true" className="outcome-card__num" />
                One accountable engineer who knows your environment
              </li>
              <li>
                <span aria-hidden="true" className="outcome-card__num" />
                Scope and monthly price agreed in writing
              </li>
              <li>
                <span aria-hidden="true" className="outcome-card__num" />
                Work documented so you always know what changed
              </li>
            </ul>
            <p className="glance-card__note">
              Each service can stand alone. Most clients combine two or three over time.
            </p>
          </aside>
        </div>
      </section>

      {groups.map((group) => (
        <section className="section section--soft" key={group.num} aria-labelledby={`group-${group.num}`}>
          <div className="container">
            <div className="section-head section-head--split">
              <div>
                <p className="eyebrow">Pillar {group.num}</p>
                <h2 id={`group-${group.num}`}>{group.title}</h2>
              </div>
              <p>{group.intro}</p>
            </div>
            <div className="industry-cards">
              {group.slugs.map((slug) => {
                const service = getService(slug)
                if (!service) return null
                return (
                  <article className="industry-card" key={service.slug}>
                    <span className="industry-card__kicker">Service</span>
                    <h3>{service.name}</h3>
                    <p>{service.summary}</p>
                    <Link className="text-link" href={`/services/${service.slug}`}>
                      Explore {service.name}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </article>
                )
              })}
              {group.num === "03" && (
                <article className="industry-card">
                  <span className="industry-card__kicker">Not sure where to start?</span>
                  <h3>Ask a real engineer.</h3>
                  <p>
                    Tell us what keeps going wrong. We&apos;ll explain which service fits — and if none of them do, we&apos;ll
                    say so.
                  </p>
                  <Link className="text-link" href="/contact">
                    Start a conversation
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </article>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container cta-band">
          <div>
            <p className="eyebrow">Start with a conversation</p>
            <h2>Not sure which service you need?</h2>
            <p>Tell us what is getting in the way. Fifteen minutes is usually enough to point you in the right direction.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <BookCallLink className="button--on-dark" source="services-cta" industry="general" />
            <Link href="/contact" className="button button--outline-light">
              Send a message
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
