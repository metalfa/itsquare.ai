import type { Metadata } from "next"
import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { LeadForm, type LeadIndustry } from "@/components/lead-form"
import { BookCallLink, BreadcrumbJsonLd, CalendlyEmbed } from "@/components/site-elements"
import { site } from "@/lib/site"

const leadIndustries: LeadIndustry[] = ["sports", "healthcare", "professional-services"]

export const metadata: Metadata = {
  title: "Contact ITSquare in Chicago",
  description:
    "Tell ITSquare what's getting in the way. Book a 15-minute call or send a message about managed IT, cybersecurity or IT for sports and athletic clubs.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact ITSquare in Chicago",
    description: "Tell us what's happening. We'll help you understand your options and whether ITSquare is the right fit.",
    images: ["/og-image.png"],
  },
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ industry?: string }> }) {
  const { industry: industryParam } = await searchParams
  const industry: LeadIndustry = leadIndustries.includes(industryParam as LeadIndustry)
    ? (industryParam as LeadIndustry)
    : "general"
  const source = industry === "general" ? "contact-page" : `contact-page-${industry}`
  const formIntro =
    industry === "sports"
      ? "Tell us about your club, its front desk and where technology gets in the way."
      : "All fields marked * are required. Tell us a little about your business and what needs fixing."

  return (
    <main id="main-content" className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Contact</span>
            </nav>
            <p className="eyebrow">Contact</p>
            <h1 className="page-hero__title">What&apos;s getting in the way of your business?</h1>
            <p className="page-hero__lead">
              Tell us what&apos;s happening. We&apos;ll help you understand your options and whether ITSquare is the right
              fit.
            </p>
            <div className="home-hero__meta">
              <span>Chicago-based</span>
              <span>Onsite in Chicagoland</span>
              <span>Remote nationwide</span>
              <span>We reply within one business day</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container about-grid">
          <div className="form-card">
            <h2 className="form-card__title">Send a message</h2>
            <p className="form-card__sub">{formIntro}</p>
            <LeadForm
              source={source}
              industry={industry}
              subject={
                industry === "sports"
                  ? "Club IT Review inquiry"
                  : industry === "professional-services"
                    ? "Professional services IT inquiry"
                    : undefined
              }
            />
          </div>

          <div className="stack-16">
            <div className="side-card side-card--ink">
              <p className="eyebrow">Prefer to choose a time?</p>
              <h2>Book a 15-minute call.</h2>
              <p>
                Pick a slot that suits you. The booking form is provided by Calendly and opens in the frame below.
              </p>
              <BookCallLink className="button--on-dark" source="contact-page-sidebar" industry="general" />
            </div>

            <CalendlyEmbed />

            <div className="side-card">
              <p className="glance-card__kicker">Other ways to reach us</p>
              <ul>
                <li>
                  <a href={`mailto:${site.email}`}>
                    <Mail aria-hidden="true" />
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={site.phoneHref}>
                    <Phone aria-hidden="true" />
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <span className="inline-flex items-center gap-2">
                    <MapPin aria-hidden="true" className="size-4" />
                    {site.location} and nearby suburbs
                  </span>
                </li>
              </ul>
              <p className="form-note">
                Please don&apos;t include passwords, patient information or confidential member information in any message.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
