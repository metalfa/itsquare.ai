import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { HeroEnvironment } from "@/components/hero-environment"
import {
  ContactSection,
  FounderSection,
  HowItWorksSection,
  ProblemSection,
  ServicesSection,
  SportsSpotlight,
  TrustSection,
} from "@/components/home-sections"
import { BookCallLink, JsonLd } from "@/components/site-elements"
import { WorkflowDemo } from "@/components/workflow-demo"
import { organizationSchema } from "@/lib/schema"

export const metadata: Metadata = {
  title: { absolute: "Managed IT Services & Cybersecurity in Chicago | ITSquare" },
  description:
    "Chicago-based managed IT and cybersecurity for small and mid-sized businesses. One accountable partner for reliable networks, protected accounts, tested backups and practical automation.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Managed IT Services & Cybersecurity in Chicago | ITSquare",
    description:
      "One accountable IT partner for Chicago businesses — reliable networks, protected accounts, tested backups and practical automation.",
    url: "/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ITSquare — managed IT and cybersecurity in Chicago" }],
  },
}

export default function HomePage() {
  return (
    <main id="main-content" className="page-shell">
      <JsonLd data={organizationSchema} />

      <section className="home-hero">
        <div className="container home-hero__grid">
          <div>
            <p className="eyebrow">Managed IT &amp; cybersecurity in Chicago</p>
            <h1 className="home-hero__title">
              Your business runs on technology.
              <span>We keep it running.</span>
            </h1>
            <p className="home-hero__lead">
              From everyday IT headaches to cybersecurity and automation, ITSquare takes ownership of your technology so
              your team can focus on running the business.
            </p>
            <div className="home-hero__actions">
              <BookCallLink source="home-hero" industry="general" />
              <Link
                href="/services"
                className="button button--secondary"
                data-analytics="explore_services"
                data-analytics-source="home-hero"
              >
                Explore our services
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <p className="home-hero__meta">
              <span>Chicago-based</span>
              <span>Founder-led</span>
              <span>Straightforward advice</span>
            </p>
          </div>
          <HeroEnvironment />
        </div>
      </section>

      <ProblemSection />
      <ServicesSection />

      <section className="section section--soft" aria-labelledby="difference-heading">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">The ITSquare difference</p>
              <h2 id="difference-heading">IT support that learns from every problem.</h2>
            </div>
            <p>
              We look for the pattern behind recurring issues, document what fixed it and automate the repetitive parts.
              Explore two examples of how that works in practice.
            </p>
          </div>
          <WorkflowDemo />
          <p className="workflow__note">
            Illustrative examples of possible workflows, not a promise of autonomous remediation. Sensitive actions
            always keep human approval, and no system can guarantee that every issue is prevented.
          </p>
        </div>
      </section>

      <SportsSpotlight />
      <FounderSection />
      <HowItWorksSection />
      <TrustSection />
      <ContactSection />
    </main>
  )
}
