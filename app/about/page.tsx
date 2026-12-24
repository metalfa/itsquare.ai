import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { BookCallLink, BreadcrumbJsonLd, JsonLd } from "@/components/site-elements"

export const metadata: Metadata = {
  title: "About Faycal Ben Sassi and ITSquare",
  description:
    "Meet Faycal Ben Sassi, Chicago-based founder of ITSquare — hands-on IT engineering, networking, cybersecurity and automation, with a competitive tennis background.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Faycal Ben Sassi and ITSquare",
    description: "Founder-led managed IT and cybersecurity in Chicago — one accountable engineer who owns the outcome.",
    images: ["/og-image.png"],
  },
}

const focusAreas = [
  {
    title: "Hands-on IT engineering",
    text: "15 years of independent contractor experience across networking, cabling, systems and field support.",
  },
  {
    title: "Cloud & security",
    text: "AWS Certified Cloud Practitioner and Google Cybersecurity Professional Certificate, applied to everyday business risk.",
  },
  {
    title: "Practical automation",
    text: "Custom workflows and monitoring tools that remove repetitive work while keeping a person in charge of sensitive steps.",
  },
  {
    title: "Sports & athletic clubs",
    text: "A competitive tennis background and a specialization in tennis clubs, pickleball facilities and athletic centers.",
  },
]

const principles = [
  "One accountable point of contact — the engineer doing the work",
  "Plain-English explanations and written scope before anything starts",
  "Documented changes, so your team always knows what was done and why",
  "Sensitive actions keep human approval; automation handles the chores",
  "Third-party vendors coordinated, never blamed and left behind",
]

export default function AboutPage() {
  return (
    <main id="main-content" className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About ITSquare",
          url: "https://itsquare.ai/about",
          mainEntity: {
            "@type": "Person",
            name: "Faycal Ben Sassi",
            jobTitle: "Founder",
            worksFor: { "@type": "Organization", name: "ITSquare" },
          },
        }}
      />

      <section className="page-hero">
        <div className="container founder-split">
          <div className="founder-split__portrait">
            <Image
              src="/faycal-ben-sassi.jpg"
              alt="Faycal Ben Sassi, founder of ITSquare"
              width={1200}
              height={1650}
              priority
              sizes="(max-width: 880px) 100vw, 290px"
            />
          </div>
          <div>
            <p className="eyebrow">About ITSquare</p>
            <h1 className="page-hero__title">Meet the engineer behind ITSquare.</h1>
            <p className="page-hero__lead">
              Faycal Ben Sassi founded ITSquare to give small businesses the kind of technology ownership large companies
              take for granted — explained in plain English, by the person doing the work.
            </p>
            <div className="hero__actions">
              <BookCallLink source="about-hero" industry="general" />
              <Link href="/services" className="button button--secondary">
                Explore our services
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">Why ITSquare exists</p>
            <h2 className="section-title">Technology should be clear, useful and accountable.</h2>
            <p className="body-copy mt-5">
              I started ITSquare because I enjoy solving the technology problems that get in the way of people doing
              their best work.
            </p>
            <p className="body-copy mt-4">
              My background combines hands-on IT engineering, networking, cybersecurity and automation. I also come from
              competitive tennis, which is why helping sports and athletic facilities is particularly meaningful to me.
            </p>
            <p className="body-copy mt-4">
              When you work with ITSquare, you have a direct connection to the person responsible for your technology.
            </p>
            <blockquote className="founder-split__quote">
              “You should not have to referee your technology vendors. One partner should own the outcome.”
            </blockquote>
          </div>
          <ul className="about-points">
            {principles.map((principle) => (
              <li key={principle}>
                <Check aria-hidden="true" />
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="experience-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Experience &amp; credentials</p>
            <h2 id="experience-heading">Hands-on experience, applied practically.</h2>
          </div>
          <div className="credential-grid">
            {focusAreas.map((area) => (
              <article className="outcome-card" key={area.title}>
                <span className="outcome-card__num" aria-hidden="true" />
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container cta-band">
          <div>
            <p className="eyebrow">Start with a conversation</p>
            <h2>Talk directly with the engineer.</h2>
            <p>Fifteen minutes is usually enough to understand your environment and whether ITSquare is a good fit.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <BookCallLink className="button--on-dark" source="about-cta" industry="general" />
            <Link href="/contact" className="button button--outline-light">
              Send a message
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
