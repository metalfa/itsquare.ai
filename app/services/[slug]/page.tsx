import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check } from "lucide-react"
import { BookCallLink, BreadcrumbJsonLd, FAQList, JsonLd } from "@/components/site-elements"
import { serviceSchema } from "@/lib/schema"
import { getService, services, type Service } from "@/lib/services"

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return { title: "Service not found", robots: { index: false, follow: true } }
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.metaTitle} | ITSquare`,
      description: service.metaDescription,
      url: `/services/${service.slug}`,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `ITSquare — ${service.name}` }],
    },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const related = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((item): item is Service => Boolean(item))

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }

  return (
    <main id="main-content" className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name, href: `/services/${service.slug}` },
        ]}
      />
      <JsonLd
        data={serviceSchema({
          name: service.name,
          description: service.metaDescription,
          path: `/services/${service.slug}`,
        })}
      />
      {service.faqs.length > 0 && <JsonLd data={faqSchema} />}

      <section className="page-hero">
        <div className="container page-hero__inner page-hero__inner--split">
          <div className="page-hero__copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.name}</span>
            </nav>
            <p className="eyebrow">{service.eyebrow}</p>
            <h1 className="page-hero__title">{service.headline}</h1>
            <p className="page-hero__lead">{service.lead}</p>
            <div className="page-hero__actions">
              <BookCallLink source={`service-${service.slug}`} industry="general" />
              <Link href="/services" className="button button--secondary">
                All services
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <aside className="glance-card" aria-label="What you can expect">
            <p className="glance-card__kicker">What you can expect</p>
            <ul>
              {service.outcomes.map((outcome) => (
                <li key={outcome.title}>
                  <Check aria-hidden="true" />
                  {outcome.title}
                </li>
              ))}
            </ul>
            <p className="glance-card__note">
              Monthly scope is agreed in writing before work begins. No long-term commitment is needed for the first
              conversation.
            </p>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="outcomes-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Outcomes first</p>
            <h2 id="outcomes-heading">{service.outcomesHeading}</h2>
            <p>{service.outcomesIntro}</p>
          </div>
          <div className="svc-outcomes">
            {service.outcomes.map((outcome) => (
              <article className="outcome-card" key={outcome.title}>
                <span className="outcome-card__num" aria-hidden="true" />
                <h3>{outcome.title}</h3>
                <p>{outcome.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container svc-body">
          <div className="svc-main">
            <div className="svc-block">
              <h2>{service.includedHeading}</h2>
              <ul className="check-grid">
                {service.included.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="svc-block">
              <h2>{service.approachHeading}</h2>
              <ol className="approach-list">
                {service.approach.map((step) => (
                  <li key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="svc-side">
            <div className="side-card side-card--ink">
              <p className="eyebrow">Start with a conversation</p>
              <h2>Tell us what&apos;s getting in the way.</h2>
              <p>
                A 15-minute call is enough to understand your environment and whether we&apos;re a good fit. No pressure to
                commit.
              </p>
              <BookCallLink className="button--on-dark" source={`service-${service.slug}-sidebar`} industry="general" />
            </div>
            <div className="side-card">
              <p className="glance-card__kicker">Related services</p>
              <ul>
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/services/${item.slug}`}>
                      {item.name}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="side-card">
              <p className="glance-card__kicker">Industries we serve</p>
              <ul>
                {service.relatedIndustries.map((industry) => (
                  <li key={industry.href}>
                    <Link href={industry.href}>
                      {industry.label}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className="section" aria-labelledby="service-faq-heading">
          <div className="container faq-grid">
            <div>
              <p className="eyebrow">Common questions</p>
              <h2 id="service-faq-heading" className="section-title">
                Clear before you commit.
              </h2>
              <p className="body-copy mt-4">Straight answers about this service.</p>
            </div>
            <FAQList items={service.faqs} />
          </div>
        </section>
      )}

      <section className="section section--soft">
        <div className="container cta-band">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2>Let&apos;s talk about your environment.</h2>
            <p>A short conversation, a clear next step, and no pressure to commit.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <BookCallLink className="button--on-dark" source={`service-${service.slug}-cta`} industry="general" />
            <Link href="/contact" className="button button--outline-light">
              Send a message
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
