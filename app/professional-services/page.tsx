import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { BookCallLink, BreadcrumbJsonLd, FAQList, JsonLd } from "@/components/site-elements"
import { serviceSchema } from "@/lib/schema"

export const metadata: Metadata = {
  title: "IT Support for Professional Services Firms in Chicago",
  description:
    "Managed IT and cybersecurity for Chicago law firms, accounting practices, insurance agencies, consultancies and agencies — reliable systems, protected client data and practical automation.",
  alternates: { canonical: "/professional-services" },
  openGraph: {
    title: "IT Support for Professional Services Firms | ITSquare Chicago",
    description: "Reliable IT, protected client data and practical automation for Chicago professional services firms.",
    url: "/professional-services",
    images: ["/og-image.png"],
  },
}

const outcomes = [
  {
    title: "Billable hours stay billable",
    text: "Reliable email, files and applications so your team spends time on client work instead of workarounds.",
  },
  {
    title: "Client information is protected",
    text: "Named accounts, multifactor sign-in, managed devices and a clear review of who can reach what.",
  },
  {
    title: "Deadlines don't depend on one laptop",
    text: "Tested backups, documented recovery steps and cloud tools that let the team work securely from anywhere.",
  },
]

const managed = [
  "Email, Teams, SharePoint and OneDrive",
  "Microsoft 365 accounts, permissions and multifactor sign-in",
  "Managed laptops and desktops with updates and endpoint protection",
  "Office networks and secure guest Wi-Fi",
  "Backups and a written recovery plan",
  "Onboarding and offboarding access steps",
  "Workflow automation for recurring administrative tasks",
  "Coordination with practice-management, billing, e-signature and other application vendors",
]

const firmTypes = [
  "Law firms",
  "Accounting and bookkeeping practices",
  "Insurance agencies",
  "Consultancies and advisories",
  "Marketing and creative agencies",
  "Real estate teams",
]

const faqs = [
  {
    question: "Do you support our practice-management or billing software?",
    answer:
      "We manage the IT environment around the applications your firm uses and coordinate with the vendor. The software provider remains responsible for its own product.",
  },
  {
    question: "Can you work with our existing IT provider or internal admin?",
    answer:
      "Yes. We agree responsibilities in writing and work alongside the people already supporting your firm.",
  },
  {
    question: "Do you support hybrid teams?",
    answer:
      "Yes. Cloud tools, secure sign-in and managed devices keep work consistent in the office and at home.",
  },
]

export default function ProfessionalServicesPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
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
          { label: "Professional Services", href: "/professional-services" },
        ]}
      />
      <JsonLd
        data={serviceSchema({
          name: "Managed IT for Professional Services Firms",
          description:
            "Managed IT, cybersecurity and automation for law firms, accounting practices, insurance agencies, consultancies and agencies in Chicago.",
          path: "/professional-services",
        })}
      />
      <JsonLd data={faqSchema} />

      <section className="page-hero">
        <div className="container page-hero__inner page-hero__inner--split">
          <div className="page-hero__copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Industries</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Professional services</span>
            </nav>
            <p className="eyebrow">Industries · Professional services</p>
            <h1 className="page-hero__title">Technology that keeps client work moving.</h1>
            <p className="page-hero__lead">
              Law firms, accountants, agencies and consultancies run on email, files, deadlines and client trust. ITSquare
              keeps those systems reliable, protected and out of the way.
            </p>
            <div className="page-hero__actions">
              <BookCallLink source="professional-services-hero" industry="professional-services" />
              <Link href="/services" className="button button--secondary">
                Explore services
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <aside className="glance-card" aria-label="What you can expect">
            <p className="glance-card__kicker">What you can expect</p>
            <ul>
              <li>
                <Check aria-hidden="true" />
                One accountable partner for offices, devices and vendors
              </li>
              <li>
                <Check aria-hidden="true" />
                Clear scope and monthly pricing in writing
              </li>
              <li>
                <Check aria-hidden="true" />
                Documented work your team can actually use
              </li>
            </ul>
            <p className="glance-card__note">
              Built for firms of roughly 5 to 100 people that rely on Microsoft 365 every day.
            </p>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="pro-outcomes-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Outcomes first</p>
            <h2 id="pro-outcomes-heading">Built around billable hours.</h2>
            <p>Every hour spent fighting technology is an hour that isn&apos;t billable — or recoverable.</p>
          </div>
          <div className="svc-outcomes">
            {outcomes.map((outcome) => (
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
              <h2>What we manage</h2>
              <p>
                The everyday technology behind client work — kept reliable, documented and protected, with one person
                accountable for it.
              </p>
              <ul className="check-grid">
                {managed.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="svc-side">
            <div className="side-card side-card--ink">
              <p className="eyebrow">Start with a conversation</p>
              <h2>Tell us what&apos;s getting in the way.</h2>
              <p>A 15-minute call is enough to understand your environment and whether we&apos;re a good fit.</p>
              <BookCallLink
                className="button--on-dark"
                source="professional-services-sidebar"
                industry="professional-services"
              />
            </div>
            <div className="side-card">
              <p className="glance-card__kicker">Who we work with</p>
              <ul>
                {firmTypes.map((type) => (
                  <li key={type}>
                    <Check aria-hidden="true" />
                    {type}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="pro-faq-heading">
        <div className="container faq-grid">
          <div>
            <p className="eyebrow">Common questions</p>
            <h2 id="pro-faq-heading" className="section-title">
              Clear before you commit.
            </h2>
            <p className="body-copy mt-4">Straight answers for partners and practice managers.</p>
          </div>
          <FAQList items={faqs} />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container cta-band">
          <div>
            <p className="eyebrow">Start with a conversation</p>
            <h2>Let&apos;s talk about your firm&apos;s technology.</h2>
            <p>Tell us what is slowing your team down. We&apos;ll help you understand your options.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <BookCallLink
              className="button--on-dark"
              source="professional-services-cta"
              industry="professional-services"
            />
            <Link href="/contact?industry=professional-services" className="button button--outline-light">
              Send a message
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
